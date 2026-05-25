import { Router } from 'express';
import botRoutes from './bot.routes';
import draftRoutes from './draft.routes';
import scheduleRoutes from './schedule.routes';
import postRoutes from './post.routes';
import linkedinDailyPosterRoutes from './linkedinDailyPoster.routes';

const router = Router();

// LinkedIn Daily Poster Bot (linkedin-dailyposter.md)
router.use('/linkedin-daily-poster', linkedinDailyPosterRoutes);

// MVP Routes (requirements.md)
router.use('/posts', postRoutes);

// Advanced Routes (for multi-bot management)
router.use('/bots', botRoutes);
router.use('/drafts', draftRoutes);
router.use('/schedules', scheduleRoutes);

// Health check
router.get('/health', (req, res) => {
    res.json({
        status: 'success',
        message: 'API is running',
        timestamp: new Date().toISOString(),
    });
});

export default router;
