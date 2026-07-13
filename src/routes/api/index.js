import express from 'express';
import v1Routes from './v1/index.js';
import healthRoutes from './health.routes.js';

const router = express.Router();

// Mount Health Check endpoint at /health
router.use('/health', healthRoutes);

// Mount API version namespaces under /api/v1
router.use('/api/v1', v1Routes);

export default router;
