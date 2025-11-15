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

const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start (.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const token = match[1];

  console.log(`Connection attempt... Chat ID: ${chatId}, Token: ${token}`);

  try {
    const user = await prisma.user.findUnique({
      where: { telegramConnectToken: token },
    });

    if (!user) {
      console.log('Error: Invalid token.');
      bot.sendMessage(
        chatId,
        'Invalid or expired code. Please generate a new code from your dashboard.'
      );
      return;
    }

    await prisma.user.update({
      where: { id: user.id },
      data: {
        telegramChatId: String(chatId),
        telegramConnectToken: null,
      },
    });

    console.log(`SUCCESS! User ${user.email} is now connected to Chat ID ${chatId}.`);

    bot.sendMessage(
      chatId,
      `Connection successful!\nYour account (${user.email}) is now linked to this chat.`
    );

  } catch (error) {
    console.error('Database update error:', error);
    bot.sendMessage(chatId, 'A server error occurred. Please try again later.');
  }
});

bot.on('message', (msg) => {
  if (msg.text && !msg.text.startsWith('/start')) {
    const chatId = msg.chat.id;
    bot.sendMessage(
      chatId,
      'Welcome to the RecapIt bot. Please generate a connection code from your dashboard and send it using `/start <code>`.'
    );
  }
});

console.log('RecapIt Telegram Bot (v2) is running...');
