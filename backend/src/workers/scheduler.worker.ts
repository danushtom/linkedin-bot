import cron from 'node-cron';
import { schedulerService } from '../services/scheduler';
import { logger } from '../utils/logger';
import { config } from '../config';
import { connectDatabase } from '../config/database';

// Import workers to initialize them
import '../workers/queue.worker';

async function startScheduler() {
    // Connect to database
    await connectDatabase();

    if (!config.scheduler.enabled) {
        logger.warn('Scheduler is disabled in configuration');
        return;
    }

    logger.info('🚀 Starting scheduler worker...');

    // Check for scheduled posts every minute
    cron.schedule('* * * * *', async () => {
        logger.debug('Running scheduled posts check...');
        try {
            await schedulerService.checkAndPostScheduledDrafts();
        } catch (error) {
            logger.error('Error in scheduled posts check:', error);
        }
    });

    // Generate content for all bots daily at 00:00
    cron.schedule('0 0 * * *', async () => {
        logger.info('Running daily content generation...');
        try {
            await schedulerService.generateContentForAllBots();
        } catch (error) {
            logger.error('Error in daily content generation:', error);
        }
    });

    logger.info('✅ Scheduler worker started successfully');
    logger.info('📅 Scheduled tasks:');
    logger.info('  - Check for scheduled posts: Every minute');
    logger.info('  - Generate content for all bots: Daily at 00:00');
}

// Start the scheduler
startScheduler().catch((error) => {
    logger.error('Failed to start scheduler:', error);
    process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', () => {
    logger.info('Scheduler worker shutting down...');
    process.exit(0);
});

process.on('SIGTERM', () => {
    logger.info('Scheduler worker shutting down...');
    process.exit(0);
});
