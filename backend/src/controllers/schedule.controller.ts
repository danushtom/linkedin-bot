import { Request, Response } from 'express';
import { prisma } from '../config/database';
import { asyncHandler, AppError } from '../utils/errorHandler';
import { contentQueue } from '../config/queue';
import { logger } from '../utils/logger';

/**
 * Get all schedules
 */
export const getAllSchedules = asyncHandler(async (req: Request, res: Response) => {
    const schedules = await prisma.schedule.findMany({
        orderBy: { createdAt: 'desc' },
    });

    res.json({
        status: 'success',
        data: { schedules },
    });
});

/**
 * Get schedule by bot ID
 */
export const getScheduleByBotId = asyncHandler(async (req: Request, res: Response) => {
    const { botId } = req.params;

    const schedule = await prisma.schedule.findUnique({
        where: { botId },
    });

    if (!schedule) {
        throw new AppError('Schedule not found', 404);
    }

    res.json({
        status: 'success',
        data: { schedule },
    });
});

/**
 * Create or update schedule
 */
export const upsertSchedule = asyncHandler(async (req: Request, res: Response) => {
    const {
        botId,
        frequency,
        time,
        timezone,
        daysOfWeek,
        bucketRotation,
        enabled,
    } = req.body;

    if (!botId || !frequency || !time) {
        throw new AppError('botId, frequency, and time are required', 400);
    }

    const schedule = await prisma.schedule.upsert({
        where: { botId },
        update: {
            frequency,
            time,
            timezone,
            daysOfWeek,
            bucketRotation,
            enabled,
        },
        create: {
            botId,
            frequency,
            time,
            timezone: timezone || 'UTC',
            daysOfWeek: daysOfWeek || [],
            bucketRotation: bucketRotation || [],
            enabled: enabled !== undefined ? enabled : true,
        },
    });

    logger.info(`Schedule upserted for bot: ${botId}`);

    res.json({
        status: 'success',
        data: { schedule },
    });
});

/**
 * Delete schedule
 */
export const deleteSchedule = asyncHandler(async (req: Request, res: Response) => {
    const { botId } = req.params;

    await prisma.schedule.delete({
        where: { botId },
    });

    logger.info(`Schedule deleted for bot: ${botId}`);

    res.status(204).send();
});

/**
 * Trigger content generation manually
 */
export const triggerContentGeneration = asyncHandler(async (req: Request, res: Response) => {
    const { botId } = req.body;

    if (!botId) {
        throw new AppError('botId is required', 400);
    }

    // Find the bot's database ID
    const bot = await prisma.bot.findUnique({
        where: { botId },
    });

    if (!bot) {
        throw new AppError('Bot not found', 404);
    }

    // Add to content generation queue
    await contentQueue.add('generate-content', { botId: bot.id });

    logger.info(`Content generation triggered for bot: ${botId}`);

    res.json({
        status: 'success',
        message: 'Content generation triggered',
    });
});
