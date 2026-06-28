const express = require('express');
const router = express.Router();
const { getUsers, createUser } = require('../controllers/userController');

// Map endpoints to controller methods
// GET /users -> Retrieves list of users
// POST /users -> Creates a new user
router.route('/')
  .get(getUsers)
  .post(createUser);

module.exports = router;
