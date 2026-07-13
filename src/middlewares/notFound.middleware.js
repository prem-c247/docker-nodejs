import httpStatus from '../constants/httpStatus.js';
import messages from '../constants/messages.js';
import * as apiResponse from '../utils/apiResponse.js';

/**
 * Handle resource or route not found.
 */
const notFound = (req, res, next) => {
  return apiResponse.error(res, messages.SYSTEM.ROUTE_NOT_FOUND, httpStatus.NOT_FOUND);
};

export default notFound;
