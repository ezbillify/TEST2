const bcrypt = require("bcryptjs");

const { env } = require("../config/env");
const { createUser, findUserByEmail, findUserById } = require("../models/userModel");
const AppError = require("../utils/appError");
const { normalizeUserRole, sanitizeUser } = require("../utils/serializers");
const generateToken = require("../utils/generateToken");

const registerUser = async ({ name, email, password, role }) => {
  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw new AppError("User already exists", 409);
  }

  const hashedPassword = await bcrypt.hash(password, env.bcryptSaltRounds);
  const user = await createUser({
    name,
    email,
    password: hashedPassword,
    role: normalizeUserRole(role)
  });

  return {
    user: sanitizeUser(user),
    token: generateToken({
      id: user.id,
      role: user.role
    })
  };
};

const loginUser = async ({ email, password }) => {
  const user = await findUserByEmail(email, true);
  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new AppError("Invalid email or password", 401);
  }

  return {
    user: sanitizeUser(user),
    token: generateToken({
      id: user.id,
      role: user.role
    })
  };
};

const getAuthenticatedUser = async (userId) => {
  const user = await findUserById(userId);
  if (!user) {
    throw new AppError("User no longer exists", 401);
  }

  return sanitizeUser(user);
};

module.exports = {
  getAuthenticatedUser,
  loginUser,
  registerUser
};
