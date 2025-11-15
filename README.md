# RecapIt — Automated DSA Revision Bot

RecapIt is a smart, full-stack SaaS application built to solve one major problem for coders: **forgetting previously solved DSA problems**.

It automates spaced repetition for LeetCode by fetching your solved questions and sending you curated flashcards at your chosen frequency — directly via a Telegram bot.  
Stay sharp, stay consistent, stay interview-ready.

---

## Key Features

### Google Authentication  
Secure login using NextAuth (Google Provider).

### Automatic LeetCode Sync  
Connects to the LeetCode GraphQL API to fetch all your solved problems and sync them into the database.

### Telegram Bot Integration  
Links your web account to your Telegram account using a **secure, one-time token**.

### Automated Flashcards  
A scheduled cron job automatically:
- Re-syncs your latest solves  
- Checks your revision frequency (Daily / Weekly / Never)  
- Selects a random set of questions  
- Sends them as formatted flashcards via Telegram  

### User Dashboard  
A clean, responsive dashboard to:
- Set your LeetCode username  
- Manage your revision frequency  
- View your synced question stats  

---

## Tech Stack

### Frontend & Backend
- Next.js (App Router)
- TypeScript
- Tailwind CSS v4

### Database
- PostgreSQL (Neon)
- Prisma ORM

### Bot & Scheduler
- Node.js
- node-telegram-bot-api
- node-cron

### Deployment
- Web App → Vercel  
- Bot & Scheduler → Render (Background Workers)

---

## How It Works (Locally)

### 1️⃣ Run the Web App
```bash
npm run dev
```

### 2️⃣ Run the Telegram Bot (Listener)
```bash
node bot/index.js
```

### 3️⃣ Run the Scheduler (Cron Job)
```bash
node bot/scheduler.js
```

---
