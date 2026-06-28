const User = require('../models/User');

/**
 * @desc    Get all users from MongoDB
 * @route   GET /users
 * @access  Public
 */
const getUsers = async (req, res) => {
  try {
    const users = await User.find({});
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ 
      message: 'Failed to retrieve users', 
      error: error.message 
    });
  }
};

/**
 * @desc    Store a new user in MongoDB
 * @route   POST /users
 * @access  Public
 */
const createUser = async (req, res) => {
  try {
    const { firstName, lastName, email, username, password } = req.body;

    // Validate request body
    if (!firstName || !lastName || !email || !username || !password) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Create a new User document
    const user = new User({
      firstName,
      lastName,
      email,
      username,
      password
    });

    // Save user to the database
    const savedUser = await user.save();
    
    // Return the created user document
    res.status(201).json(savedUser);
  } catch (error) {
    // Catch unique constraint violation error from Mongoose (code 11000)
    if (error.code === 11000) {
      return res.status(400).json({ 
        message: 'A user with this username or email already exists' 
      });
    }
    
    res.status(500).json({ 
      message: 'Failed to store user', 
      error: error.message 
    });
  }
};

module.exports = {
  getUsers,
  createUser
};
