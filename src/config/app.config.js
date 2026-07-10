import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT, 10) || 3000,
  mongoose: {
    uri: process.env.MONGO_URI,
    options: {}
  },
  redis: {
    url: process.env.REDIS_URL || null,
    ttl: parseInt(process.env.CACHE_TTL_SECONDS, 10) || 60
  }
};

export default config;
