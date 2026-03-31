const {
  deleteUserAccount,
  getAllUsers,
  getUserById,
  updateUserRole
} = require("../services/userService");
const { successResponse } = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const getUsersHandler = asyncHandler(async (req, res) => {
  const users = await getAllUsers();

  return successResponse(res, 200, "Users fetched successfully", { users });
});

const getUserByIdHandler = asyncHandler(async (req, res) => {
  const user = await getUserById(req.params.id);

  return successResponse(res, 200, "User fetched successfully", { user });
});

const updateUserRoleHandler = asyncHandler(async (req, res) => {
  const user = await updateUserRole({
    userId: req.params.id,
    role: req.body.role
  });

  return successResponse(res, 200, "User role updated successfully", { user });
});

const deleteUserHandler = asyncHandler(async (req, res) => {
  await deleteUserAccount(req.params.id);

  return successResponse(res, 200, "User deleted successfully");
});

module.exports = {
  deleteUserHandler,
  getUserByIdHandler,
  getUsersHandler,
  updateUserRoleHandler
};
