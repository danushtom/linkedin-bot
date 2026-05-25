import { Router } from 'express';
import {
    getAllBots,
    getBotById,
    createBot,
    updateBot,
    deleteBot,
    toggleBotStatus,
} from '../controllers/bot.controller';

const router = Router();

router.get('/', getAllBots);
router.get('/:id', getBotById);
router.post('/', createBot);
router.patch('/:id', updateBot);
router.delete('/:id', deleteBot);
router.post('/:id/toggle', toggleBotStatus);

export default router;
