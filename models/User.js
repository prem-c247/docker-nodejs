const mongoose = require('mongoose');

/**
 * User Mongoose Schema
 * Represents the structure of a User document in MongoDB.
 */
const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true // Removes whitespace from both ends
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true, // Prevents duplicate email signups
    trim: true,
    lowercase: true, // Stores the email in lowercase
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address']
  },
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters long']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long']
  }
}, {
  // Automatically adds 'createdAt' and 'updatedAt' fields to the schema
  timestamps: true 
});

module.exports = mongoose.model('User', userSchema);
