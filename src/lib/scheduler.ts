
import schedule from 'node-schedule';

// Simulated scraper function
async function scrapeEvents() {
    console.log('----------------------------------------');
    console.log(`[${new Date().toISOString()}] Starting scheduled scraping job...`);

    // Simulate fetching data from external sources
    const sources = ['Devfolio', 'Unstop', 'LinkedIn'];

    for (const source of sources) {
        console.log(`Scanning ${source} for new events...`);
        // Simulate delay
        await new Promise(resolve => setTimeout(resolve, 500));
    }

    console.log(`[${new Date().toISOString()}] Job completed. Found 0 new events.`);
    console.log('----------------------------------------');
}

// Function to initialize the scheduler
export function initScheduler() {
    // Run every minute for demonstration purposes (Cron syntax: * * * * *)
    // In production, might be '0 0 * * *' (Midnight daily)
    const job = schedule.scheduleJob('*/1 * * * *', function () {
        scrapeEvents();
    });

    console.log('Scheduler initialized. Job set to run every minute.');
    return job;
}
