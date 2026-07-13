import * as userRepository from '../repositories/user.repository.js';
import * as cacheService from './cache.service.js';
import logger from '../utils/logger.js';
import config from '../config/app.config.js';
import { CACHE_KEYS } from '../constants/cacheKeys.js';

/**
 * Fetch all users (utilizing Cache-Aside pattern)
 */
export const getAllUsers = async () => {
  // 1. Try to read from Cache
  const cachedUsers = await cacheService.get(CACHE_KEYS.USER.ALL);
  if (cachedUsers) {
    logger.info('[Redis] Cache HIT — serving users list');
    return {
      source: 'cache',
      data: JSON.parse(cachedUsers)
    };
  }

  logger.info('[Redis] Cache MISS — fetching users from Database');
  
  // 2. Fetch from Database
  const users = await userRepository.findAll();

  // 3. Write back to Cache
  await cacheService.set(CACHE_KEYS.USER.ALL, users, config.redis.ttl);
  logger.info(`[Redis] Stored users in cache (TTL: ${config.redis.ttl}s)`);

  return {
    source: 'database',
    data: users
  };
};

/**
 * Create a new user (with Cache Invalidation)
 */
export const createUser = async (userData) => {
  // Check if username or email already exists to handle custom conflict
  const existingEmail = await userRepository.findOne({ email: userData.email.toLowerCase() });
  const existingUsername = await userRepository.findOne({ username: userData.username.trim() });
  
  if (existingEmail || existingUsername) {
    const error = new Error('A user with this username or email already exists');
    error.statusCode = 409; // Conflict
    throw error;
  }

  // 1. Create in DB
  const user = await userRepository.create(userData);

  // 2. Invalidate Cache
  await cacheService.del(CACHE_KEYS.USER.ALL);
  logger.info('[Redis] Cache invalidated due to new user creation');

  return user;
};
