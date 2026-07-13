import httpStatus from '../constants/httpStatus.js';

/**
 * Send standard API response format.
 */
export const success = (res, data = null, message = 'Success', statusCode = httpStatus.OK) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
};

/**
 * Send standard API error response format.
 */
export const error = (res, message = 'Error occurred', statusCode = httpStatus.INTERNAL_SERVER_ERROR, errors = null) => {
  return res.status(statusCode).json({
    success: false,
    message,
    ...(errors && { errors })
  });
};
