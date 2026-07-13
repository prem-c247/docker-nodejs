import express from 'express';
const router = express.Router();
import { getUsers, createUser } from '../../../controllers/api/user.controller.js';
import validate from '../../../middlewares/validate.middleware.js';
import * as userValidation from '../../../validations/user.validation.js';

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management and retrieval
 */

/**
 * @swagger
 * /api/v1/users:
 *   get:
 *     summary: Retrieve all users
 *     description: Fetches all registered users. Utilizes a Redis cache-aside caching mechanism to return cached data when available.
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: A JSON array of users
 *         headers:
 *           X-Cache-Source:
 *             schema:
 *               type: string
 *             description: Source of data retrieval ('cache' or 'database')
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Users retrieved successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *       500:
 *         description: Internal Server Error
 * 
 *   post:
 *     summary: Create a new user
 *     description: Stores a user in MongoDB and invalidates the cached users list in Redis.
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserCreateInput'
 *     responses:
 *       201:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: User created successfully
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: Bad Request (Missing fields or Validation Error)
 *       409:
 *         description: Conflict (Email or Username already exists)
 *       500:
 *         description: Internal Server Error
 */
router.route('/')
  .get(getUsers)
  .post(validate(userValidation.createUser), createUser);

export default router;
