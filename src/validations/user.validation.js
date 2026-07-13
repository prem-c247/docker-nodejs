import Joi from 'joi';

export const createUser = {
  body: Joi.object().keys({
    firstName: Joi.string().required().trim().messages({
      'any.required': 'First name is required',
      'string.empty': 'First name cannot be empty'
    }),
    lastName: Joi.string().required().trim().messages({
      'any.required': 'Last name is required',
      'string.empty': 'Last name cannot be empty'
    }),
    email: Joi.string().required().email().trim().lowercase().messages({
      'any.required': 'Email is required',
      'string.email': 'Please enter a valid email address',
      'string.empty': 'Email cannot be empty'
    }),
    username: Joi.string().required().min(3).trim().messages({
      'any.required': 'Username is required',
      'string.min': 'Username must be at least 3 characters long',
      'string.empty': 'Username cannot be empty'
    }),
    password: Joi.string().required().min(6).messages({
      'any.required': 'Password is required',
      'string.min': 'Password must be at least 6 characters long',
      'string.empty': 'Password cannot be empty'
    })
  })
};
