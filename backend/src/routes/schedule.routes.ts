import { Router } from 'express';
import {
    getAllSchedules,
    getScheduleByBotId,
    upsertSchedule,
    deleteSchedule,
    triggerContentGeneration,
} from '../controllers/schedule.controller';

const router = Router();

router.get('/', getAllSchedules);
router.get('/:botId', getScheduleByBotId);
router.post('/', upsertSchedule);
router.delete('/:botId', deleteSchedule);
router.post('/trigger', triggerContentGeneration);

export default router;
