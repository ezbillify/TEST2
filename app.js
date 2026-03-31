const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const { env } = require("./config/env");
const { stream } = require("./config/logger");
const rateLimiter = require("./config/rateLimiter");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const userRoutes = require("./routes/userRoutes");
const notFound = require("./middleware/notFoundMiddleware");
const errorHandler = require("./middleware/errorMiddleware");
const { successResponse } = require("./utils/apiResponse");

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.clientUrl
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(rateLimiter);
app.use(morgan(env.nodeEnv === "production" ? "combined" : "dev", { stream }));

app.get("/api/v1/health", (req, res) => {
  return successResponse(res, 200, "Server is running", {
    environment: env.nodeEnv
  });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);
app.use("/api/v1/users", userRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
