const { PrismaClient } = require("@prisma/client");
const { env } = require("./env");
const { logger } = require("./logger");

const prisma = new PrismaClient({
  log: env.nodeEnv === "development" ? ["query", "info", "warn", "error"] : ["error"]
});

const connectDB = async () => {
  await prisma.$connect();
  logger.info("Database connected successfully");
};

const disconnectDB = async () => {
  await prisma.$disconnect();
  logger.info("Database disconnected");
};

module.exports = {
  prisma,
  connectDB,
  disconnectDB
};
