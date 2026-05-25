import { Router } from 'express';
import {
    getAllDrafts,
    getDraftById,
    createDraft,
    updateDraft,
    deleteDraft,
    refineDraft,
    publishDraft,
} from '../controllers/draft.controller';

const router = Router();

router.get('/', getAllDrafts);
router.get('/:id', getDraftById);
router.post('/', createDraft);
router.patch('/:id', updateDraft);
router.delete('/:id', deleteDraft);
router.post('/:id/refine', refineDraft);
router.post('/:id/publish', publishDraft);

export default router;
