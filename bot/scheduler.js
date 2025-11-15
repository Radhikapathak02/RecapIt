const cron = require('node-cron');
const { sendDailyRevision } = require('./sendRevision.js');

console.log('Cron Scheduler (v2) is running.');
console.log('Waiting to send daily revisions at 9 AM...');

cron.schedule(
  '0 9 * * *',
  async () => {
    console.log(`[${new Date().toLocaleString()}] Cron job triggered. Running revision script...`);

    try {
      await sendDailyRevision();
      console.log('Revision script completed successfully. Waiting for the next run...');
    } catch (error) {
      console.error('Error while running the revision script:', error);
    }
  },
  {
    scheduled: true,
    timezone: 'Asia/Kolkata',
  }
);
