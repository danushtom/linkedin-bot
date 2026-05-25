import { Queue, Worker, QueueEvents } from 'bullmq';
import Redis from 'ioredis';
import { config } from './index';
import { logger } from '../utils/logger';

// Redis connection
const connection = new Redis({
    host: config.redis.host,
    port: config.redis.port,
    password: config.redis.password,
    maxRetriesPerRequest: null,
});

// Content Generation Queue
export const contentQueue = new Queue('content-generation', {
    connection,
    defaultJobOptions: {
        attempts: 3,
        backoff: {
            type: 'exponential',
            delay: 2000,
        },
        removeOnComplete: 100,
        removeOnFail: 50,
    },
});

// Post Publishing Queue
export const postQueue = new Queue('post-publishing', {
    connection,
    defaultJobOptions: {
        attempts: 3,
        backoff: {
            type: 'exponential',
            delay: 5000,
        },
        removeOnComplete: 100,
        removeOnFail: 50,
    },
});

// Analytics Queue
export const analyticsQueue = new Queue('analytics-fetch', {
    connection,
    defaultJobOptions: {
        attempts: 2,
        backoff: {
            type: 'fixed',
            delay: 10000,
        },
        removeOnComplete: 50,
        removeOnFail: 25,
    },
});

// Queue Events for monitoring
const contentQueueEvents = new QueueEvents('content-generation', { connection });
const postQueueEvents = new QueueEvents('post-publishing', { connection });
const analyticsQueueEvents = new QueueEvents('analytics-fetch', { connection });

// Event listeners
contentQueueEvents.on('completed', ({ jobId }) => {
    logger.info(`Content generation job ${jobId} completed`);
});

contentQueueEvents.on('failed', ({ jobId, failedReason }) => {
    logger.error(`Content generation job ${jobId} failed: ${failedReason}`);
});

postQueueEvents.on('completed', ({ jobId }) => {
    logger.info(`Post publishing job ${jobId} completed`);
});

postQueueEvents.on('failed', ({ jobId, failedReason }) => {
    logger.error(`Post publishing job ${jobId} failed: ${failedReason}`);
});

analyticsQueueEvents.on('completed', ({ jobId }) => {
    logger.info(`Analytics fetch job ${jobId} completed`);
});

analyticsQueueEvents.on('failed', ({ jobId, failedReason }) => {
    logger.error(`Analytics fetch job ${jobId} failed: ${failedReason}`);
});

// Graceful shutdown
export const closeQueues = async (): Promise<void> => {
    await contentQueue.close();
    await postQueue.close();
    await analyticsQueue.close();
    await connection.quit();
    logger.info('Queues closed');
};

process.on('SIGINT', async () => {
    await closeQueues();
});

process.on('SIGTERM', async () => {
    await closeQueues();
});
