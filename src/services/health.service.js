import mongoose from 'mongoose';
import os from 'os';
import { getRedis } from '../config/redis.js';

/**
 * Gather all system, database, cache, and memory diagnostics.
 * @returns {Promise<Object>} Diagnostic data object.
 */
export const collectHealthData = async () => {
  const startTime = Date.now();

  const dbStateMap = { 0: 'disconnected', 1: 'connected', 2: 'connecting', 3: 'disconnecting' };
  const dbState = mongoose.connection.readyState;
  const dbStatus = dbStateMap[dbState] || 'unknown';
  const dbHealthy = dbState === 1;

  let dbPingMs = null;
  let dbError = null;
  if (dbHealthy) {
    try {
      const pingStart = Date.now();
      await mongoose.connection.db.admin().ping();
      dbPingMs = Date.now() - pingStart;
    } catch (err) {
      dbError = err.message;
    }
  }

  let redisPingMs = null;
  let redisError = null;
  let redisStatus = 'not configured';
  const redisClient = getRedis();
  if (redisClient) {
    try {
      const rStart = Date.now();
      await redisClient.ping();
      redisPingMs = Date.now() - rStart;
      redisStatus = 'connected';
    } catch (err) {
      redisStatus = 'error';
      redisError = err.message;
    }
  }

  const memUsage = process.memoryUsage();
  const toMB = (bytes) => parseFloat((bytes / 1024 / 1024).toFixed(2));

  const healthy = dbHealthy && !dbError && !redisError;

  return {
    healthy,
    status: healthy ? 'healthy' : 'unhealthy',
    app: {
      name: process.env.npm_package_name || 'docker-nodejs',
      version: process.env.APP_VERSION || process.env.npm_package_version || '1.0.0',
      environment: process.env.NODE_ENV || 'development',
      node: process.version,
    },
    database: {
      status: dbError ? 'error' : dbStatus,
      ping_ms: dbPingMs,
      ...(dbError && { error: dbError }),
    },
    redis: {
      status: redisStatus,
      ping_ms: redisPingMs,
      ...(redisError && { error: redisError }),
    },
    system: {
      platform: os.platform(),
      arch: os.arch(),
      hostname: os.hostname(),
      uptime_seconds: Math.floor(process.uptime()),
      load_avg: os.loadavg().map((v) => parseFloat(v.toFixed(2))),
    },
    memory: {
      heap_used_mb: toMB(memUsage.heapUsed),
      heap_total_mb: toMB(memUsage.heapTotal),
      rss_mb: toMB(memUsage.rss),
      external_mb: toMB(memUsage.external),
      os_free_mb: toMB(os.freemem()),
      os_total_mb: toMB(os.totalmem()),
    },
    timestamp: new Date().toISOString(),
    response_time_ms: Date.now() - startTime,
  };
};
