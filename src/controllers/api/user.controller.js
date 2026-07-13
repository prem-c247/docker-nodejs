import * as userService from '../../services/user.service.js';
import httpStatus from '../../constants/httpStatus.js';
import messages from '../../constants/messages.js';
import asyncHandler from '../../utils/asyncHandler.js';
import * as apiResponse from '../../utils/apiResponse.js';

/**
 * @desc    Get all users — served from Redis cache when available
 * @route   GET /api/v1/users
 * @access  Public
 */
export const getUsers = asyncHandler(async (req, res) => {
  const result = await userService.getAllUsers();
  
  // Set custom header or metadata in response for source tracking
  res.setHeader('X-Cache-Source', result.source);

  return apiResponse.success(
    res, 
    result.data, 
    messages.USER.FETCHED, 
    httpStatus.OK
  );
});

/**
 * @desc    Create a new user + invalidate Redis cache
 * @route   POST /api/v1/users
 * @access  Public
 */
export const createUser = asyncHandler(async (req, res) => {
  // Body is already validated by Joi middleware before reaching here
  const savedUser = await userService.createUser(req.body);
  
  return apiResponse.success(
    res, 
    savedUser, 
    messages.USER.CREATED, 
    httpStatus.CREATED
  );
});
