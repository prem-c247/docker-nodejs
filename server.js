const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');

// Load environment variables from .env file
dotenv.config();

// Initialize the Express app
const app = express();

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// Establish MongoDB connection
// Handled by our db.js config file using mongoose
connectDB();

// Serve static assets from the public directory
app.use(express.static('public'));

// Register User routes under the '/users' endpoint
app.use('/users', userRoutes);

// Determine the port (fallback to 3000 if not specified in .env)
const PORT = process.env.PORT || 3000;

// Start listening for requests
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
