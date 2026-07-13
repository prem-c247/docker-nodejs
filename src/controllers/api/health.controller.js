import { collectHealthData } from '../../services/health.service.js';

/**
 * Controller to handle the live health check dashboard and API.
 */
export const getHealth = async (req, res) => {
  try {
    const data = await collectHealthData();
    const statusCode = data.healthy ? 200 : 503;

    // Check if the client requested JSON format
    const wantsJson =
      req.query.format === 'json' ||
      (req.headers.accept &&
        req.headers.accept.includes('application/json') &&
        !req.headers.accept.includes('text/html'));

    if (wantsJson) {
      return res.status(statusCode).json(data);
    }

    // Compute formatting values for Handlebars rendering
    const statusColor = data.healthy ? '#22c55e' : '#ef4444';
    const statusBg = data.healthy ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)';
    const dbColor = data.database.status === 'connected' ? '#22c55e' : '#ef4444';
    const dbDot = data.database.status === 'connected' ? '#22c55e' : '#ef4444';

    const dbPingFmt = data.database.ping_ms !== null ? `${data.database.ping_ms} ms` : 'N/A';
    const dbPingClass = data.database.ping_ms !== null ? 'green' : 'red';
    const dbStatusClass = data.database.status === 'connected' ? 'green' : 'red';

    const redisBorderColor = data.redis.status === 'connected' ? '#22c55e' : '#ef4444';
    const redisDotColor =
      data.redis.status === 'connected'
        ? '#22c55e'
        : data.redis.status === 'not configured'
        ? '#64748b'
        : '#ef4444';
    const redisLabelColor = redisDotColor;

    const redisPingFmt = data.redis.ping_ms !== null ? `${data.redis.ping_ms} ms` : 'N/A';
    const redisPingClass = data.redis.ping_ms !== null ? 'green' : 'red';
    const redisStatusClass =
      data.redis.status === 'connected'
        ? 'green'
        : data.redis.status === 'not configured'
        ? ''
        : 'red';

    const heapPct = Math.round((data.memory.heap_used_mb / data.memory.heap_total_mb) * 100);
    const heapClass = heapPct > 85 ? 'danger' : heapPct > 65 ? 'warn' : '';

    const osPct = Math.round(
      ((data.memory.os_total_mb - data.memory.os_free_mb) / data.memory.os_total_mb) * 100
    );
    const osClass = osPct > 85 ? 'danger' : osPct > 65 ? 'warn' : '';

    const loadAvg0 = data.system.load_avg[0] !== undefined ? data.system.load_avg[0] : 'N/A';
    const loadAvg1 = data.system.load_avg[1] !== undefined ? data.system.load_avg[1] : 'N/A';
    const loadAvg2 = data.system.load_avg[2] !== undefined ? data.system.load_avg[2] : 'N/A';
    const loadAvg0Class = data.system.load_avg[0] > 2 ? 'red' : 'green';

    return res.status(statusCode).render('health/dashboard', {
      layout: false,
      app: data.app,
      database: data.database,
      redis: data.redis,
      system: data.system,
      memory: data.memory,
      timestamp: data.timestamp,
      response_time_ms: data.response_time_ms,
      status: data.status,
      statusBg,
      statusColor,
      dbColor,
      dbDot,
      dbPingFmt,
      dbPingClass,
      dbStatusClass,
      redisBorderColor,
      redisDotColor,
      redisLabelColor,
      redisPingFmt,
      redisPingClass,
      redisStatusClass,
      heapPct,
      heapClass,
      osPct,
      osClass,
      loadAvg0,
      loadAvg1,
      loadAvg2,
      loadAvg0Class
    });
  } catch (error) {
    return res.status(500).json({ status: 'unhealthy', error: error.message });
  }
};
