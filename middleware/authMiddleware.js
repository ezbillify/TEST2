const jwt = require("jsonwebtoken");

const { env } = require("../config/env");
const { getAuthenticatedUser } = require("../services/authService");
const { errorResponse } = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return errorResponse(res, 401, "Authentication token is required");
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, env.jwtSecret);
    req.user = await getAuthenticatedUser(decoded.id);
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return errorResponse(res, 401, "Invalid or expired token");
    }

    throw error;
  }

  return next();
});

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return errorResponse(res, 401, "Authentication is required");
    }

    if (!allowedRoles.includes(req.user.role)) {
      return errorResponse(res, 403, "You are not authorized to access this resource");
    }

    return next();
  };
};

module.exports = {
  protect,
  authorize
};
