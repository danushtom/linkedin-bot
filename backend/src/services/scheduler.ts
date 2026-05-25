import { prisma } from '../config/database';
import { contentQueue, postQueue } from '../config/queue';
import { logger } from '../utils/logger';
import { aiEngine } from './aiEngine';

export class SchedulerService {
    /**
     * Main content generation cycle
     * Picks a bot → bucket → generates topic → outline → final post → saves as draft
     */
    async runContentGenerationCycle(botId: string): Promise<void> {
        try {
            logger.info(`Starting content generation cycle for bot: ${botId}`);

            // Get bot configuration
            const bot = await prisma.bot.findUnique({
                where: { id: botId },
            });

            if (!bot || bot.status !== 'enabled') {
                logger.warn(`Bot ${botId} is not enabled or not found`);
                return;
            }

            // Get schedule for this bot
            const schedule = await prisma.schedule.findUnique({
                where: { botId: bot.botId },
            });

            if (!schedule || !schedule.enabled) {
                logger.warn(`No active schedule found for bot: ${botId}`);
                return;
            }

            // Get current bucket from rotation
            const currentBucket = schedule.bucketRotation[schedule.currentIndex];
            logger.info(`Selected bucket: ${currentBucket}`);

            // Check if we have unused topics for this bucket
            let topic = await prisma.topic.findFirst({
                where: {
                    bucket: currentBucket,
                    used: false,
                },
            });

            // If no unused topics, generate new ones
            if (!topic) {
                logger.info(`No unused topics found, generating new topics for: ${currentBucket}`);
                const topics = await aiEngine.generateTopics({
                    bucket: currentBucket,
                    count: 10,
                });

                // Save topics to database
                await Promise.all(
                    topics.map((topicText) =>
                        prisma.topic.create({
                            data: {
                                bucket: currentBucket,
                                topic: topicText,
                                outline: [],
                                used: false,
                            },
                        })
                    )
                );

                // Get the first topic
                topic = await prisma.topic.findFirst({
                    where: {
                        bucket: currentBucket,
                        used: false,
                    },
                });
            }

            if (!topic) {
                logger.error('Failed to get or generate topics');
                return;
            }

            // Generate outline if not exists
            let outline = topic.outline;
            if (!outline || outline.length === 0) {
                logger.info(`Generating outline for topic: ${topic.topic}`);
                outline = await aiEngine.generateOutline({
                    topic: topic.topic,
                    bucket: currentBucket,
                });

                // Update topic with outline
                await prisma.topic.update({
                    where: { id: topic.id },
                    data: { outline },
                });
            }

            // Get a template for this bucket
            const bucketData = await prisma.contentBucket.findUnique({
                where: { bucket: currentBucket },
                include: { templates: true },
            });

            const template = bucketData?.templates[0];
            const templateType = template?.type || 'hook_value_cta';

            // Generate final post
            logger.info(`Generating final post for topic: ${topic.topic}`);
            const finalPost = await aiEngine.generatePost({
                topic: topic.topic,
                outline,
                templateType,
                tone: bot.tone,
            });

            // Calculate scheduled time
            const scheduledFor = this.calculateNextPostTime(schedule);

            // Create draft
            const draft = await prisma.draft.create({
                data: {
                    botId: bot.id,
                    status: 'scheduled',
                    bucket: currentBucket,
                    topic: topic.topic,
                    outline,
                    finalPost,
                    templateType,
                    scheduledFor,
                },
            });

            // Mark topic as used
            await prisma.topic.update({
                where: { id: topic.id },
                data: { used: true },
            });

            // Update schedule rotation index
            const nextIndex = (schedule.currentIndex + 1) % schedule.bucketRotation.length;
            await prisma.schedule.update({
                where: { id: schedule.id },
                data: { currentIndex: nextIndex },
            });

            logger.info(`Draft created successfully: ${draft.id}, scheduled for: ${scheduledFor}`);

            // Queue for posting at scheduled time
            await postQueue.add(
                'publish-post',
                { draftId: draft.id },
                {
                    delay: scheduledFor.getTime() - Date.now(),
                }
            );
        } catch (error) {
            logger.error('Error in content generation cycle:', error);
            throw error;
        }
    }

    /**
     * Check and post scheduled drafts
     */
    async checkAndPostScheduledDrafts(): Promise<void> {
        try {
            const now = new Date();

            // Find drafts that are scheduled and due
            const draftsDue = await prisma.draft.findMany({
                where: {
                    status: 'scheduled',
                    scheduledFor: {
                        lte: now,
                    },
                },
                include: {
                    bot: true,
                },
            });

            logger.info(`Found ${draftsDue.length} drafts due for posting`);

            for (const draft of draftsDue) {
                await postQueue.add('publish-post', { draftId: draft.id });
            }
        } catch (error) {
            logger.error('Error checking scheduled drafts:', error);
        }
    }

    /**
     * Calculate next post time based on schedule
     */
    private calculateNextPostTime(schedule: any): Date {
        const now = new Date();
        const [hours, minutes] = schedule.time.split(':').map(Number);

        const scheduledDate = new Date(now);
        scheduledDate.setHours(hours, minutes, 0, 0);

        // If time has passed today, schedule for tomorrow
        if (scheduledDate <= now) {
            scheduledDate.setDate(scheduledDate.getDate() + 1);
        }

        // Handle weekly schedules
        if (schedule.frequency === 'weekly' && schedule.daysOfWeek.length > 0) {
            const currentDay = scheduledDate.getDay();
            const nextDay = schedule.daysOfWeek.find((day: number) => day > currentDay);

            if (nextDay !== undefined) {
                scheduledDate.setDate(scheduledDate.getDate() + (nextDay - currentDay));
            } else {
                // Next occurrence is next week
                const firstDay = schedule.daysOfWeek[0];
                scheduledDate.setDate(scheduledDate.getDate() + (7 - currentDay + firstDay));
            }
        }

        return scheduledDate;
    }

    /**
     * Generate content for all enabled bots
     */
    async generateContentForAllBots(): Promise<void> {
        try {
            const enabledBots = await prisma.bot.findMany({
                where: { status: 'enabled' },
            });

            logger.info(`Generating content for ${enabledBots.length} enabled bots`);

            for (const bot of enabledBots) {
                await contentQueue.add('generate-content', { botId: bot.id });
            }
        } catch (error) {
            logger.error('Error generating content for all bots:', error);
        }
    }
}

export const schedulerService = new SchedulerService();
