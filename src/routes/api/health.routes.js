import express from 'express';
const router = express.Router();
import { getHealth } from '../../controllers/api/health.controller.js';

/**
 * @swagger
 * tags:
 *   name: Health
 *   description: Service health checking status metrics
 */

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Get service health status
 *     description: Returns detailed health status of Node-app instance, MongoDB database link connection, Redis Cache server, Memory use, and System diagnostics load.
 *     tags: [Health]
 *     parameters:
 *       - in: query
 *         name: format
 *         schema:
 *           type: string
 *         required: false
 *         description: Set to 'json' to force a JSON response payload instead of visual dashboard.
 *     responses:
 *       200:
 *         description: Service is healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 healthy:
 *                   type: boolean
 *                   example: true
 *                 status:
 *                   type: string
 *                   example: healthy
 *       503:
 *         description: Service is unhealthy (Database or Cache connection down)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 healthy:
 *                   type: boolean
 *                   example: false
 *                 status:
 *                   type: string
 *                   example: unhealthy
 */
router.get('/', getHealth);

export default router;
