import { Router } from 'express';
import {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
} from '../controllers/post.controller';

const router = Router();

// MVP Routes - matching requirements.md
router.get('/', getAllPosts);        // GET /api/posts
router.get('/:id', getPostById);     // GET /api/posts/:id
router.post('/', createPost);        // POST /api/posts
router.patch('/:id', updatePost);    // PATCH /api/posts/:id
router.delete('/:id', deletePost);   // DELETE /api/posts/:id

export default router;
