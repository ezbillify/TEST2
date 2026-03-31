const {
  deleteUserById,
  findAllUsers,
  findUserById,
  updateUserById
} = require("../models/userModel");
const AppError = require("../utils/appError");
const { normalizeUserRole, sanitizeUser } = require("../utils/serializers");

const getAllUsers = async () => {
  const users = await findAllUsers();
  return users.map(sanitizeUser);
};

const getUserById = async (userId) => {
  const user = await findUserById(userId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  return sanitizeUser(user);
};

const updateUserRole = async ({ userId, role }) => {
  const user = await findUserById(userId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  const updatedUser = await updateUserById(userId, {
    role: normalizeUserRole(role)
  });

  return sanitizeUser(updatedUser);
};

const deleteUserAccount = async (userId) => {
  const user = await findUserById(userId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  await deleteUserById(userId);
};

module.exports = {
  deleteUserAccount,
  getAllUsers,
  getUserById,
  updateUserRole
};
