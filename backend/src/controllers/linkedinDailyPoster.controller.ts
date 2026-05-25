import { Request, Response } from 'express';
import { prisma } from '../config/database';
import { asyncHandler, AppError } from '../utils/errorHandler';
import { aiEngine } from '../services/aiEngine';
import { contentQueue } from '../config/queue';
import { logger } from '../utils/logger';

/**
 * STEP 1: Get all content buckets
 */
export const getContentBuckets = asyncHandler(async (req: Request, res: Response) => {
    const buckets = await prisma.contentBucket.findMany({
        include: {
            templates: true,
        },
    });

    res.json({
        status: 'success',
        data: { buckets },
    });
});

/**
 * STEP 2: Generate topics for a bucket (STEP 3 from linkedin-dailyposter.md)
 */
export const generateTopics = asyncHandler(async (req: Request, res: Response) => {
    const { bucket, count = 10 } = req.body;

    if (!bucket) {
        throw new AppError('Bucket name is required', 400);
    }

    logger.info(`Generating ${count} topics for bucket: ${bucket}`);

    // Generate topics using AI
    const topics = await aiEngine.generateTopics({ bucket, count });

    // Save topics to database
    const savedTopics = await Promise.all(
        topics.map((topic) =>
            prisma.topic.create({
                data: {
                    bucket,
                    topic,
                    outline: [],
                    used: false,
                },
            })
        )
    );

    res.json({
        status: 'success',
        message: `Generated ${topics.length} topics for ${bucket}`,
        data: { topics: savedTopics },
    });
});

/**
 * STEP 3: Get unused topics for a bucket
 */
export const getUnusedTopics = asyncHandler(async (req: Request, res: Response) => {
    const { bucket } = req.query;

    const where: any = { used: false };
    if (bucket) where.bucket = bucket;

    const topics = await prisma.topic.findMany({
        where,
        orderBy: { createdAt: 'desc' },
    });

    res.json({
        status: 'success',
        data: { topics },
    });
});

/**
 * STEP 4: Generate outline for a topic (STEP 4 from linkedin-dailyposter.md)
 */
export const generateOutline = asyncHandler(async (req: Request, res: Response) => {
    const { topicId } = req.body;

    if (!topicId) {
        throw new AppError('Topic ID is required', 400);
    }

    const topic = await prisma.topic.findUnique({
        where: { id: topicId },
    });

    if (!topic) {
        throw new AppError('Topic not found', 404);
    }

    logger.info(`Generating outline for topic: ${topic.topic}`);

    // Generate outline using AI
    const outline = await aiEngine.generateOutline({
        topic: topic.topic,
        bucket: topic.bucket,
    });

    // Update topic with outline
    const updatedTopic = await prisma.topic.update({
        where: { id: topicId },
        data: { outline },
    });

    res.json({
        status: 'success',
        message: 'Outline generated successfully',
        data: { topic: updatedTopic },
    });
});

/**
 * STEP 5: Generate final post (STEP 5 from linkedin-dailyposter.md)
 */
export const generateFinalPost = asyncHandler(async (req: Request, res: Response) => {
    const { topicId, templateType, tone, audience } = req.body;

    if (!topicId) {
        throw new AppError('Topic ID is required', 400);
    }

    const topic = await prisma.topic.findUnique({
        where: { id: topicId },
    });

    if (!topic) {
        throw new AppError('Topic not found', 404);
    }

    if (!topic.outline || topic.outline.length === 0) {
        throw new AppError('Topic must have an outline first. Generate outline before creating post.', 400);
    }

    logger.info(`Generating final post for topic: ${topic.topic}`);

    // Generate final post using AI
    const finalPost = await aiEngine.generatePost({
        topic: topic.topic,
        outline: topic.outline,
        templateType: templateType || 'hook_value_cta',
        tone,
        audience,
    });

    // Find the LinkedIn bot
    let bot = await prisma.bot.findFirst({
        where: { platform: 'linkedin' },
    });

    if (!bot) {
        // Create default LinkedIn bot if doesn't exist
        bot = await prisma.bot.create({
            data: {
                botId: 'linkedin_daily_poster',
                platform: 'linkedin',
                status: 'enabled',
                tone: tone || 'professional_friendly',
            },
        });
    }

    // STEP 6: Store as draft (STEP 6 from linkedin-dailyposter.md)
    const draft = await prisma.draft.create({
        data: {
            botId: bot.id,
            bucket: topic.bucket,
            topic: topic.topic,
            outline: topic.outline,
            finalPost,
            templateType: templateType || 'hook_value_cta',
            status: 'draft',
        },
    });

    // Mark topic as used
    await prisma.topic.update({
        where: { id: topicId },
        data: { used: true },
    });

    res.json({
        status: 'success',
        message: 'Post generated and saved as draft',
        data: { draft },
    });
});

/**
 * Complete workflow: Generate everything at once
 */
export const generateCompletePost = asyncHandler(async (req: Request, res: Response) => {
    const { bucket, templateType, tone, audience } = req.body;

    if (!bucket) {
        throw new AppError('Bucket name is required', 400);
    }

    logger.info(`Starting complete post generation for bucket: ${bucket}`);

    // STEP 3: Generate topics
    const topics = await aiEngine.generateTopics({ bucket, count: 1 });
    const topicText = topics[0];

    // STEP 4: Generate outline
    const outline = await aiEngine.generateOutline({
        topic: topicText,
        bucket,
    });

    // STEP 5: Generate final post
    const finalPost = await aiEngine.generatePost({
        topic: topicText,
        outline,
        templateType: templateType || 'hook_value_cta',
        tone,
        audience,
    });

    // Find or create LinkedIn bot
    let bot = await prisma.bot.findFirst({
        where: { platform: 'linkedin' },
    });

    if (!bot) {
        bot = await prisma.bot.create({
            data: {
                botId: 'linkedin_daily_poster',
                platform: 'linkedin',
                status: 'enabled',
                tone: tone || 'professional_friendly',
            },
        });
    }

    // STEP 6: Store as draft
    const draft = await prisma.draft.create({
        data: {
            botId: bot.id,
            bucket,
            topic: topicText,
            outline,
            finalPost,
            templateType: templateType || 'hook_value_cta',
            status: 'draft',
        },
    });

    // Save topic for reference
    await prisma.topic.create({
        data: {
            bucket,
            topic: topicText,
            outline,
            used: true,
        },
    });

    res.json({
        status: 'success',
        message: 'Complete post generated successfully',
        data: {
            topic: topicText,
            outline,
            draft,
        },
    });
});

/**
 * Trigger automated daily content generation
 */
export const triggerDailyGeneration = asyncHandler(async (req: Request, res: Response) => {
    const bot = await prisma.bot.findFirst({
        where: { platform: 'linkedin', status: 'enabled' },
    });

    if (!bot) {
        throw new AppError('No enabled LinkedIn bot found', 404);
    }

    // Add to content generation queue
    await contentQueue.add('generate-content', { botId: bot.id });

    logger.info('Daily content generation triggered');

    res.json({
        status: 'success',
        message: 'Daily content generation triggered',
    });
});
