const { connectDB, disconnectDB } = require("./config/db");
const { env } = require("./config/env");
const { logger } = require("./config/logger");
const app = require("./app");

const startServer = async () => {
  await connectDB();

  app.listen(env.port, () => {
    logger.info(`Server listening on port ${env.port}`);
  });
};

startServer().catch(async (error) => {
  logger.error(`Failed to start server: ${error.message}`);
  await disconnectDB();
  process.exit(1);
});

process.on("SIGINT", async () => {
  await disconnectDB();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await disconnectDB();
  process.exit(0);
});
