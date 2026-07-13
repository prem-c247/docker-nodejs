import { getRedis } from '../config/redis.js';
import logger from '../utils/logger.js';
import config from '../config/app.config.js';

/**
 * Get value from Redis cache.
 */
export const get = async (key) => {
  try {
    const redis = getRedis();
    if (!redis) return null;
    return await redis.get(key);
  } catch (err) {
    logger.error(`Redis Cache Get Error [key: ${key}]: ${err.message}`);
    return null;
  }
};

/**
 * Set value in Redis cache with TTL.
 */
export const set = async (key, value, ttlSeconds = config.redis.ttl) => {
  try {
    const redis = getRedis();
    if (!redis) return false;
    await redis.setex(key, ttlSeconds, JSON.stringify(value));
    return true;
  } catch (err) {
    logger.error(`Redis Cache Set Error [key: ${key}]: ${err.message}`);
    return false;
  }
};

/**
 * Delete key from Redis cache.
 */
export const del = async (key) => {
  try {
    const redis = getRedis();
    if (!redis) return false;
    await redis.del(key);
    return true;
  } catch (err) {
    logger.error(`Redis Cache Delete Error [key: ${key}]: ${err.message}`);
    return false;
  }
};
