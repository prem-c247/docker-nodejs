import Redis from 'ioredis';

let redis = null;

/**
 * Creates and returns a Redis client connected to REDIS_URL.
 * Returns null (gracefully) if REDIS_URL is not configured.
 */
export const connectRedis = () => {
  if (!process.env.REDIS_URL) {
    console.warn('REDIS_URL not set — Redis client disabled');
    return null;
  }

  redis = new Redis(process.env.REDIS_URL, {
    lazyConnect: true,
    maxRetriesPerRequest: 1,
    connectTimeout: 5000,
  });

  redis.on('connect', () => console.log('Redis Connected'));
  redis.on('error', (err) => console.error(`Redis Error: ${err.message}`));

  return redis;
};

export const getRedis = () => redis;
