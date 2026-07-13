import httpStatus from '../constants/httpStatus.js';
import messages from '../constants/messages.js';
import * as apiResponse from '../utils/apiResponse.js';
import logger from '../utils/logger.js';
import config from '../config/app.config.js';

/**
 * Global Error Handler middleware.
 */
const errorHandler = (err, req, res, next) => {
  let { statusCode, message } = err;
  
  if (!statusCode) {
    statusCode = httpStatus.INTERNAL_SERVER_ERROR;
    message = messages.SYSTEM.SERVER_ERROR;
  }

  res.locals.errorMessage = err.message;

  const response = {
    success: false,
    message,
    ...(config.env === 'development' && { stack: err.stack })
  };

  if (config.env === 'development' || statusCode >= 500) {
    logger.error(err);
  }

  return res.status(statusCode).json(response);
};

export default errorHandler;
