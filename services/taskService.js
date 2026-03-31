const {
  createTask,
  deleteTaskById,
  findTaskById,
  findTasks,
  updateTaskById
} = require("../models/taskModel");
const AppError = require("../utils/appError");
const { normalizeTaskStatus, sanitizeTask } = require("../utils/serializers");

const canAccessTask = (task, user) => {
  return user.role === "admin" || task.userId === user.id;
};

const createTaskForUser = async ({ title, description, status, userId }) => {
  const task = await createTask({
    title,
    description: description || null,
    status: normalizeTaskStatus(status),
    userId
  });

  return sanitizeTask(task);
};

const getTasksForUser = async (user) => {
  const tasks = await findTasks(user);
  return tasks.map(sanitizeTask);
};

const updateTaskForUser = async ({ taskId, user, payload }) => {
  const existingTask = await findTaskById(taskId);

  if (!existingTask) {
    throw new AppError("Task not found", 404);
  }

  if (!canAccessTask(existingTask, user)) {
    throw new AppError("You are not authorized to modify this task", 403);
  }

  const updatedTask = await updateTaskById(taskId, {
    ...(payload.title !== undefined ? { title: payload.title } : {}),
    ...(payload.description !== undefined ? { description: payload.description || null } : {}),
    ...(payload.status !== undefined ? { status: normalizeTaskStatus(payload.status) } : {})
  });

  return sanitizeTask(updatedTask);
};

const deleteTaskForUser = async ({ taskId, user }) => {
  const existingTask = await findTaskById(taskId);

  if (!existingTask) {
    throw new AppError("Task not found", 404);
  }

  if (!canAccessTask(existingTask, user)) {
    throw new AppError("You are not authorized to delete this task", 403);
  }

  await deleteTaskById(taskId);
};

module.exports = {
  createTaskForUser,
  deleteTaskForUser,
  getTasksForUser,
  updateTaskForUser
};
