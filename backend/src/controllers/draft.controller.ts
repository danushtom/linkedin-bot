import { Request, Response } from 'express';
import { prisma } from '../config/database';
import { asyncHandler, AppError } from '../utils/errorHandler';
import { aiEngine } from '../services/aiEngine';
import { postQueue } from '../config/queue';
import { logger } from '../utils/logger';

/**
 * Get all drafts
 */
export const getAllDrafts = asyncHandler(async (req: Request, res: Response) => {
    const { status, botId } = req.query;

    const where: any = {};
    if (status) where.status = status;
    if (botId) where.botId = botId;

    const drafts = await prisma.draft.findMany({
        where,
        include: { bot: true },
        orderBy: { createdAt: 'desc' },
    });

    res.json({
        status: 'success',
        data: { drafts },
    });
});

/**
 * Get draft by ID
 */
export const getDraftById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const draft = await prisma.draft.findUnique({
        where: { id },
        include: { bot: true },
    });

    if (!draft) {
        throw new AppError('Draft not found', 404);
    }

    res.json({
        status: 'success',
        data: { draft },
    });
});

/**
 * Create a manual draft
 */
export const createDraft = asyncHandler(async (req: Request, res: Response) => {
    const { botId, bucket, topic, outline, finalPost, scheduledFor } = req.body;

    if (!botId || !finalPost) {
        throw new AppError('botId and finalPost are required', 400);
    }

    const draft = await prisma.draft.create({
        data: {
            botId,
            bucket: bucket || 'manual',
            topic: topic || 'Manual post',
            outline: outline || [],
            finalPost,
            status: scheduledFor ? 'scheduled' : 'draft',
            scheduledFor: scheduledFor ? new Date(scheduledFor) : undefined,
        },
    });

    // If scheduled, add to queue
    if (scheduledFor) {
        const delay = new Date(scheduledFor).getTime() - Date.now();
        await postQueue.add('publish-post', { draftId: draft.id }, { delay });
    }

    logger.info(`Draft created: ${draft.id}`);

    res.status(201).json({
        status: 'success',
        data: { draft },
    });
});

/**
 * Update draft
 */
export const updateDraft = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const updateData = req.body;

    const draft = await prisma.draft.update({
        where: { id },
        data: updateData,
    });

    logger.info(`Draft updated: ${draft.id}`);

    res.json({
        status: 'success',
        data: { draft },
    });
});

/**
 * Delete draft
 */
export const deleteDraft = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    await prisma.draft.delete({
        where: { id },
    });

    logger.info(`Draft deleted: ${id}`);

    res.status(204).send();
});

/**
 * Refine draft content using AI
 */
export const refineDraft = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { instructions } = req.body;

    if (!instructions) {
        throw new AppError('Refinement instructions are required', 400);
    }

    const draft = await prisma.draft.findUnique({
        where: { id },
    });

    if (!draft) {
        throw new AppError('Draft not found', 404);
    }

    const refinedPost = await aiEngine.refinePost(draft.finalPost, instructions);

    const updatedDraft = await prisma.draft.update({
        where: { id },
        data: { finalPost: refinedPost },
    });

    logger.info(`Draft refined: ${id}`);

    res.json({
        status: 'success',
        data: { draft: updatedDraft },
    });
});

/**
 * Publish draft immediately
 */
export const publishDraft = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const draft = await prisma.draft.findUnique({
        where: { id },
    });

    if (!draft) {
        throw new AppError('Draft not found', 404);
    }

    if (draft.status === 'posted') {
        throw new AppError('Draft already posted', 400);
    }

    // Add to queue for immediate publishing
    await postQueue.add('publish-post', { draftId: id });

    // Update status
    await prisma.draft.update({
        where: { id },
        data: { status: 'scheduled' },
    });

    logger.info(`Draft queued for publishing: ${id}`);

    res.json({
        status: 'success',
        message: 'Draft queued for publishing',
    });
});
