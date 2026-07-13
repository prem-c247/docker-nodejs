import express from 'express';
import userWebRoutes from './user.routes.js';

const router = express.Router();

// Mount resource-specific web routes
router.use('/', userWebRoutes);

// Future resource view paths can be mounted here:
// router.use('/products', productWebRoutes);
// router.use('/profile', profileWebRoutes);

export default router;
