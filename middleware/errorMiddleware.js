const { Prisma } = require("@prisma/client");

const { logger } = require("../config/logger");
const { errorResponse } = require("../utils/apiResponse");

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error";

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      statusCode = 409;
      message = "A record with the provided unique field already exists";
    }

    if (err.code === "P2025") {
      statusCode = 404;
      message = "Requested resource was not found";
    }
  }

  logger.error(`${req.method} ${req.originalUrl} -> ${message}`);

  return errorResponse(res, statusCode, message, err.details ? { errors: err.details } : undefined);
};

module.exports = errorHandler;
