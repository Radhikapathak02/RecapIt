const TelegramBot = require('node-telegram-bot-api');
const dotenv = require('dotenv');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
dotenv.config({ path: '.env' });

const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
  console.error('Error: TELEGRAM_BOT_TOKEN not found in .env file.');
  process.exit(1);
}

const bot = new TelegramBot(token);

const LEETCODE_SLUGS_QUERY = `
query recentAcSubmissions($username: String!) {
  recentAcSubmissionList(username: $username) {
    title
    titleSlug
  }
}
`;

const LEETCODE_QUESTION_QUERY = `
query questionData($titleSlug: String!) {
  question(titleSlug: $titleSlug) {
    title
    titleSlug
    difficulty
    topicTags {
      name
    }
  }
}
`;

async function getQuestionDetails(slug) {
  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Referer': `https://leetcode.com/problems/${slug}/`,
        'Origin': 'https://leetcode.com',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/109.0.0.0 Safari/537.36',
      },
      body: JSON.stringify({
        query: LEETCODE_QUESTION_QUERY,
        variables: { titleSlug: slug },
        operationName: 'questionData',
      }),
    });

    if (!response.ok) return null;

    const data = await response.json();
    if (data.errors) return null;

    return data.data.question;
  } catch (e) {
    return null;
  }
}

async function syncUserData(user) {
  console.log(`Starting auto-sync for user ${user.email}...`);

  try {
    const username = user.leetcodeUsername.toLowerCase();

    const listResponse = await fetch("https://leetcode.com/graphql", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Referer': `https://leetcode.com/${username}`,
        'Origin': 'https://leetcode.com',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/109.0.0.0 Safari/537.36',
      },
      body: JSON.stringify({
        query: LEETCODE_SLUGS_QUERY,
        variables: { username },
        operationName: 'recentAcSubmissions',
      }),
    });

    if (!listResponse.ok) throw new Error('Slug retrieval failed.');
    const listData = await listResponse.json();
    if (listData.errors) throw new Error('Slug GraphQL error.');

    const submissions = listData.data?.recentAcSubmissionList;
    if (!submissions) throw new Error('Invalid API format: submissions missing.');

    const slugsMap = new Map();
    for (const sub of submissions) {
      if (sub && sub.titleSlug && !slugsMap.has(sub.titleSlug)) {
        slugsMap.set(sub.titleSlug, sub.title);
      }
    }

    const uniqueSlugs = Array.from(slugsMap.keys());
    console.log(`${uniqueSlugs.length} unique slugs found. Fetching details...`);

    let questionsToSave = [];

    for (const slug of uniqueSlugs) {
      const details = await getQuestionDetails(slug);
      if (details) questionsToSave.push(details);
      await new Promise((res) => setTimeout(res, 100));
    }

    console.log(`${questionsToSave.length} question details fetched.`);

    let syncCount = 0;

    for (const q of questionsToSave) {
      await prisma.solvedQuestion.upsert({
        where: {
          userId_titleSlug: { userId: user.id, titleSlug: q.titleSlug },
        },
        update: {
          title: q.title,
          difficulty: q.difficulty,
          topics: q.topicTags.map((tag) => tag.name),
        },
        create: {
          userId: user.id,
          titleSlug: q.titleSlug,
          title: q.title,
          difficulty: q.difficulty,
          topics: q.topicTags.map((tag) => tag.name),
        },
      });
      syncCount++;
    }

    console.log(`Synced ${syncCount} questions for ${user.email}.`);
    return true;
  } catch (error) {
    console.error(`Sync failed for ${user.email}:`, error.message);
    return false;
  }
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

async function sendDailyRevision() {
  console.log('Daily revision script started.');

  const today = new Date();
  const dayOfWeek = today.getDay();
  console.log(`Today is day index: ${dayOfWeek} (0 = Sunday)`);

  try {
    const usersToNotify = await prisma.user.findMany({
      where: {
        telegramChatId: { not: null },
        leetcodeUsername: { not: null },
        revisionFrequency: { not: 'NEVER' },
      },
    });

    if (usersToNotify.length === 0) {
      console.log('No active users to notify.');
      return;
    }

    console.log(`Checking ${usersToNotify.length} active users...`);

    for (const user of usersToNotify) {
      let shouldSend = false;

      if (user.revisionFrequency === 'DAILY') {
        shouldSend = true;
      } else if (user.revisionFrequency === 'WEEKLY' && dayOfWeek === 0) {
        shouldSend = true;
      }

      if (!shouldSend) {
        console.log(
          `Skipping user ${user.email} (Frequency: ${user.revisionFrequency})`
        );
        continue;
      }

      console.log(`Sending revision to ${user.email}...`);
      await syncUserData(user);

      const allQuestionIds = await prisma.solvedQuestion.findMany({
        where: { userId: user.id },
        select: { id: true },
      });

      if (allQuestionIds.length === 0) {
        console.log(`No saved questions for ${user.email}.`);
        continue;
      }

      const shuffledQuestionIds = shuffleArray(allQuestionIds);
      const questionsToReviewIds = shuffledQuestionIds
        .slice(0, 3)
        .map((q) => q.id);

      const questionsToReview = await prisma.solvedQuestion.findMany({
        where: { id: { in: questionsToReviewIds } },
      });

      if (questionsToReview.length === 0) continue;

      let message = `🔔 **Your ${user.revisionFrequency} Revision** 🔔\n\nYour new solved questions have been synced.\nHere are ${questionsToReview.length} questions to review:\n\n`;

      questionsToReview.forEach((q, index) => {
        message += `--- ( ${index + 1} ) ---\n`;
        message += `**Title:** ${q.title}\n`;
        message += `**Difficulty:** ${q.difficulty}\n`;
        message += `**Topics:** ${q.topics.join(', ')}\n`;
        message += `**Link:** https://leetcode.com/problems/${q.titleSlug}/\n\n`;
      });

      message += `Happy Coding! 🚀`;

      await bot.sendMessage(user.telegramChatId, message, {
        parse_mode: 'Markdown',
        disable_web_page_preview: true,
      });

      console.log(`Sent revision message to ${user.email}.`);
    }
  } catch (error) {
    console.error('Error in revision script:', error);
  } finally {
    await prisma.$disconnect();
    console.log('Script finished. Database connection closed.');
  }
}

module.exports = { sendDailyRevision };
