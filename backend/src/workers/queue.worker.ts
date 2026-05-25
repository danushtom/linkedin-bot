import { Worker, Job } from 'bullmq';
import { config } from '../config';
import { prisma } from '../config/database';
import { postService } from '../services/postService';
import { logger } from '../utils/logger';
import Redis from 'ioredis';

const connection = new Redis({
    host: config.redis.host,
    port: config.redis.port,
    password: config.redis.password,
    maxRetriesPerRequest: null,
});

// Content Generation Worker
export const contentWorker = new Worker(
    'content-generation',
    async (job: Job) => {
        const { botId } = job.data;
        logger.info(`Processing content generation job for bot: ${botId}`);

        const { schedulerService } = await import('../services/scheduler');
        await schedulerService.runContentGenerationCycle(botId);

        return { success: true, botId };
    },
    {
        connection,
        concurrency: 2,
    }
);

// Post Publishing Worker
export const postWorker = new Worker(
    'post-publishing',
    async (job: Job) => {
        const { draftId } = job.data;
        logger.info(`Processing post publishing job for draft: ${draftId}`);

        try {
            // Get draft with bot info
            const draft = await prisma.draft.findUnique({
                where: { id: draftId },
                include: { bot: true },
            });

            if (!draft) {
                throw new Error(`Draft ${draftId} not found`);
            }

            if (draft.status === 'posted') {
                logger.warn(`Draft ${draftId} already posted`);
                return { success: true, alreadyPosted: true };
            }

            // Check if bot has access token
            if (!draft.bot.accessToken) {
                throw new Error(`Bot ${draft.bot.botId} has no access token`);
            }

            // Post to platform
            const result = await postService.post(
                draft.bot.platform,
                { text: draft.finalPost },
                draft.bot.accessToken
            );

            if (result.success) {
                // Update draft status
                await prisma.draft.update({
                    where: { id: draftId },
                    data: {
                        status: 'posted',
                        platformPostId: result.platformPostId,
                        postedAt: new Date(),
                    },
                });

                logger.info(`Draft ${draftId} posted successfully`);
                return { success: true, platformPostId: result.platformPostId };
            } else {
                // Update draft with error
                await prisma.draft.update({
                    where: { id: draftId },
                    data: {
                        status: 'failed',
                        attempts: draft.attempts + 1,
                        lastError: result.error,
                    },
                });

                throw new Error(result.error);
            }
        } catch (error: any) {
            logger.error(`Error posting draft ${draftId}:`, error);

            // Update draft
            await prisma.draft.update({
                where: { id: draftId },
                data: {
                    status: 'failed',
                    attempts: { increment: 1 },
                    lastError: error.message,
                },
            });

            throw error;
        }
    },
    {
        connection,
        concurrency: 1,
    }
);

// Analytics Worker
export const analyticsWorker = new Worker(
    'analytics-fetch',
    async (job: Job) => {
        const { draftId } = job.data;
        logger.info(`Processing analytics fetch job for draft: ${draftId}`);

        try {
            const draft = await prisma.draft.findUnique({
                where: { id: draftId },
                include: { bot: true },
            });

            if (!draft || !draft.platformPostId || !draft.bot.accessToken) {
                throw new Error('Draft not found or missing platform data');
            }

            // Fetch analytics from platform
            const analytics = await postService.getAnalytics(
                draft.bot.platform,
                draft.platformPostId,
                draft.bot.accessToken
            );

            // Save analytics
            await prisma.analytics.create({
                data: {
                    botId: draft.botId,
                    postId: draft.platformPostId,
                    platform: draft.bot.platform,
                    impressions: analytics.impressions || 0,
                    likes: analytics.likes || 0,
                    comments: analytics.comments || 0,
                    shares: analytics.shares || 0,
                    clicks: analytics.clicks || 0,
                    category: draft.bucket,
                    topic: draft.topic,
                    postedAt: draft.postedAt || new Date(),
                },
            });

            logger.info(`Analytics saved for draft: ${draftId}`);
            return { success: true };
        } catch (error: any) {
            logger.error(`Error fetching analytics for draft ${draftId}:`, error);
            throw error;
        }
    },
    {
        connection,
        concurrency: 1,
    }
);

// Worker event handlers
contentWorker.on('completed', (job) => {
    logger.info(`Content generation job ${job.id} completed`);
});

contentWorker.on('failed', (job, err) => {
    logger.error(`Content generation job ${job?.id} failed:`, err);
});

postWorker.on('completed', (job) => {
    logger.info(`Post publishing job ${job.id} completed`);
});

postWorker.on('failed', (job, err) => {
    logger.error(`Post publishing job ${job?.id} failed:`, err);
});

analyticsWorker.on('completed', (job) => {
    logger.info(`Analytics fetch job ${job.id} completed`);
});

analyticsWorker.on('failed', (job, err) => {
    logger.error(`Analytics fetch job ${job?.id} failed:`, err);
});

logger.info('✅ Workers initialized');
