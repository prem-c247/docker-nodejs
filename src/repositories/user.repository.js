import User from '../models/user.model.js';

/**
 * Find all users in MongoDB.
 */
export const findAll = async () => {
  return User.find({});
};

/**
 * Find a user by ID.
 */
export const findById = async (id) => {
  return User.findById(id);
};

/**
 * Find a user by query criteria.
 */
export const findOne = async (criteria) => {
  return User.findOne(criteria);
};

/**
 * Create a new user document.
 */
export const create = async (userData) => {
  const user = new User(userData);
  return user.save();
};

/**
 * Delete user by ID.
 */
export const deleteById = async (id) => {
  return User.findByIdAndDelete(id);
};
