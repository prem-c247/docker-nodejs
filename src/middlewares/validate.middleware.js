import Joi from 'joi';
import httpStatus from '../constants/httpStatus.js';
import * as apiResponse from '../utils/apiResponse.js';

/**
 * Middleware factory that validates request parts using Joi schemas.
 */
const validate = (schema) => (req, res, next) => {
  const validKeys = ['params', 'query', 'body'];
  const object = {};
  
  validKeys.forEach((key) => {
    if (schema[key]) {
      object[key] = req[key];
    }
  });

  const { value, error } = Joi.compile(schema)
    .prefs({ errors: { label: 'key' }, abortEarly: false })
    .validate(object);

  if (error) {
    const errorDetails = error.details.map((detail) => ({
      field: detail.path.join('.'),
      message: detail.message
    }));
    return apiResponse.error(res, 'Validation Error', httpStatus.BAD_REQUEST, errorDetails);
  }

  // Assign validated values back to request
  Object.assign(req, value);
  return next();
};

export default validate;
