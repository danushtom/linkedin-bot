import { Router } from 'express';
import {
    getContentBuckets,
    generateTopics,
    getUnusedTopics,
    generateOutline,
    generateFinalPost,
    generateCompletePost,
    triggerDailyGeneration,
} from '../controllers/linkedinDailyPoster.controller';

const router = Router();

// LinkedIn Daily Poster Workflow Routes
router.get('/buckets', getContentBuckets);                    // STEP 1: Get content buckets
router.post('/topics/generate', generateTopics);              // STEP 3: Generate topics
router.get('/topics/unused', getUnusedTopics);                // Get unused topics
router.post('/outline/generate', generateOutline);            // STEP 4: Generate outline
router.post('/post/generate', generateFinalPost);             // STEP 5 & 6: Generate final post and save
router.post('/post/generate-complete', generateCompletePost); // Complete workflow (all steps)
router.post('/trigger-daily', triggerDailyGeneration);        // Trigger automated generation

export default router;
