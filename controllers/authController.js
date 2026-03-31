const { loginUser, registerUser } = require("../services/authService");
const { successResponse } = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const register = asyncHandler(async (req, res) => {
  const session = await registerUser(req.body);

  return successResponse(res, 201, "User registered successfully", session);
});

const login = asyncHandler(async (req, res) => {
  const session = await loginUser(req.body);

  return successResponse(res, 200, "Login successful", session);
});

module.exports = {
  register,
  login
};
