import express from 'express';
import userRoutes from './user.routes.js';

const router = express.Router();

// Mount resources under v1 namespace
router.use('/users', userRoutes);

export default router;
