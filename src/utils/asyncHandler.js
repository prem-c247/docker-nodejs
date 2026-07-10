/**
 * Wraps async Express handlers to catch unhandled rejections/exceptions
 * and forwards them to the global error middleware.
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
