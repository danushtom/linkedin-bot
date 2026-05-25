import { Request, Response } from 'express';
import { prisma } from '../config/database';
import { asyncHandler, AppError } from '../utils/errorHandler';
import { postQueue } from '../config/queue';
import { logger } from '../utils/logger';

/**
 * Get all posts
 */
export const getAllPosts = asyncHandler(async (req: Request, res: Response) => {
    const { status, platform } = req.query;

    const where: any = {};
    if (status) where.status = status;
    if (platform) where.platform = platform;

    const posts = await prisma.draft.findMany({
        where,
        include: { bot: true },
        orderBy: { scheduledFor: 'asc' },
    });

    res.json({
        status: 'success',
        data: { posts },
    });
});

/**
 * Get post by ID
 */
export const getPostById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const post = await prisma.draft.findUnique({
        where: { id },
        include: { bot: true },
    });

    if (!post) {
        throw new AppError('Post not found', 404);
    }

    res.json({
        status: 'success',
        data: { post },
    });
});

/**
 * Create a new scheduled post (MVP feature)
 */
export const createPost = asyncHandler(async (req: Request, res: Response) => {
    const { content, platform, scheduledAt } = req.body;

    // Validate required fields
    if (!content || !platform || !scheduledAt) {
        throw new AppError('content, platform, and scheduledAt are required', 400);
    }

    // Find or create bot for this platform
    let bot = await prisma.bot.findFirst({
        where: { platform: platform.toLowerCase() },
    });

    if (!bot) {
        // Create a default bot for this platform
        bot = await prisma.bot.create({
            data: {
                botId: `${platform.toLowerCase()}_default`,
                platform: platform.toLowerCase(),
                status: 'enabled',
            },
        });
    }

    // Create the post
    const post = await prisma.draft.create({
        data: {
            botId: bot.id,
            bucket: 'manual',
            topic: 'Manual post',
            outline: [],
            finalPost: content,
            status: 'PENDING',
            scheduledFor: new Date(scheduledAt),
        },
    });

    // Calculate delay for queue
    const delay = new Date(scheduledAt).getTime() - Date.now();

    if (delay > 0) {
        // Schedule for future
        await postQueue.add('publish-post', { draftId: post.id }, { delay });
        logger.info(`Post scheduled for ${scheduledAt}`);
    } else {
        // Post immediately
        await postQueue.add('publish-post', { draftId: post.id });
        logger.info('Post queued for immediate publishing');
    }

    res.status(201).json({
        status: 'success',
        data: { post },
    });
});

/**
 * Update post
 */
export const updatePost = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { content, scheduledAt, status } = req.body;

    const updateData: any = {};
    if (content) updateData.finalPost = content;
    if (scheduledAt) updateData.scheduledFor = new Date(scheduledAt);
    if (status) updateData.status = status;

    const post = await prisma.draft.update({
        where: { id },
        data: updateData,
    });

    logger.info(`Post updated: ${id}`);

    res.json({
        status: 'success',
        data: { post },
    });
});

/**
 * Delete post
 */
export const deletePost = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    await prisma.draft.delete({
        where: { id },
    });

    logger.info(`Post deleted: ${id}`);

    res.status(204).send();
});
