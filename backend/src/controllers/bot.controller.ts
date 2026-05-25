import { Request, Response } from 'express';
import { prisma } from '../config/database';
import { asyncHandler, AppError } from '../utils/errorHandler';
import { logger } from '../utils/logger';

/**
 * Get all bots
 */
export const getAllBots = asyncHandler(async (req: Request, res: Response) => {
    const bots = await prisma.bot.findMany({
        orderBy: { createdAt: 'desc' },
    });

    res.json({
        status: 'success',
        data: { bots },
    });
});

/**
 * Get bot by ID
 */
export const getBotById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const bot = await prisma.bot.findUnique({
        where: { id },
        include: {
            drafts: {
                orderBy: { createdAt: 'desc' },
                take: 10,
            },
        },
    });

    if (!bot) {
        throw new AppError('Bot not found', 404);
    }

    res.json({
        status: 'success',
        data: { bot },
    });
});

/**
 * Create a new bot
 */
export const createBot = asyncHandler(async (req: Request, res: Response) => {
    const {
        botId,
        platform,
        schedule,
        tone,
        aiModel,
        accessToken,
        refreshToken,
        expiresAt,
    } = req.body;

    // Validate required fields
    if (!botId || !platform) {
        throw new AppError('botId and platform are required', 400);
    }

    // Check if bot with same botId already exists
    const existingBot = await prisma.bot.findUnique({
        where: { botId },
    });

    if (existingBot) {
        throw new AppError('Bot with this botId already exists', 400);
    }

    const bot = await prisma.bot.create({
        data: {
            botId,
            platform,
            schedule,
            tone,
            aiModel,
            accessToken,
            refreshToken,
            expiresAt: expiresAt ? new Date(expiresAt) : undefined,
        },
    });

    logger.info(`Bot created: ${bot.botId}`);

    res.status(201).json({
        status: 'success',
        data: { bot },
    });
});

/**
 * Update bot
 */
export const updateBot = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const updateData = req.body;

    const bot = await prisma.bot.update({
        where: { id },
        data: updateData,
    });

    logger.info(`Bot updated: ${bot.botId}`);

    res.json({
        status: 'success',
        data: { bot },
    });
});

/**
 * Delete bot
 */
export const deleteBot = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    await prisma.bot.delete({
        where: { id },
    });

    logger.info(`Bot deleted: ${id}`);

    res.status(204).send();
});

/**
 * Toggle bot status
 */
export const toggleBotStatus = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const bot = await prisma.bot.findUnique({
        where: { id },
    });

    if (!bot) {
        throw new AppError('Bot not found', 404);
    }

    const newStatus = bot.status === 'enabled' ? 'disabled' : 'enabled';

    const updatedBot = await prisma.bot.update({
        where: { id },
        data: { status: newStatus },
    });

    logger.info(`Bot ${bot.botId} status changed to: ${newStatus}`);

    res.json({
        status: 'success',
        data: { bot: updatedBot },
    });
});
