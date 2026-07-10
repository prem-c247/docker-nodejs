const messages = {
  USER: {
    CREATED: 'User created successfully',
    FETCHED: 'Users retrieved successfully',
    NOT_FOUND: 'User not found',
    ALREADY_EXISTS: 'A user with this username or email already exists',
    VALIDATION_ERROR: 'Invalid user details provided'
  },
  SYSTEM: {
    ROUTE_NOT_FOUND: 'Requested route not found',
    SERVER_ERROR: 'Internal server error occurred',
    HEALTHY: 'System is healthy',
    UNHEALTHY: 'System is unhealthy'
  }
};

export default messages;
