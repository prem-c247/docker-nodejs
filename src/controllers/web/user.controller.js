import * as userService from '../../services/user.service.js';
import asyncHandler from '../../utils/asyncHandler.js';

/**
 * Render the main user management dashboard page.
 */
export const renderUsersIndex = asyncHandler(async (req, res) => {
  const result = await userService.getAllUsers();
  
  // Format users with initials for the avatar badge
  const users = result.data.map(user => {
    const userObj = user.toObject ? user.toObject() : user;
    const firstInitial = userObj.firstName ? userObj.firstName.charAt(0) : '';
    const lastInitial = userObj.lastName ? userObj.lastName.charAt(0) : '';
    return {
      ...userObj,
      initials: (firstInitial + lastInitial).toUpperCase()
    };
  });

  return res.render('users/index', {
    users
  });
});
