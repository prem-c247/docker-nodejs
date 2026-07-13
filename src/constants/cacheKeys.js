/**
 * Centralized Cache Keys and Key Generators for Redis Caching.
 */
export const CACHE_KEYS = {
  USER: {
    ALL: 'users:all',
    BY_ID: (id) => `users:${id}`
  }
};
