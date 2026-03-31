const {
  createTaskForUser,
  deleteTaskForUser,
  getTasksForUser,
  updateTaskForUser
} = require("../services/taskService");
const { successResponse } = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const createTaskHandler = asyncHandler(async (req, res) => {
  const task = await createTaskForUser({
    ...req.body,
    userId: req.user.id
  });

  return successResponse(res, 201, "Task created successfully", { task });
});

const getTasksHandler = asyncHandler(async (req, res) => {
  const tasks = await getTasksForUser(req.user);

  return successResponse(res, 200, "Tasks fetched successfully", { tasks });
});

const updateTaskHandler = asyncHandler(async (req, res) => {
  const task = await updateTaskForUser({
    taskId: req.params.id,
    user: req.user,
    payload: req.body
  });

  return successResponse(res, 200, "Task updated successfully", { task });
});

const deleteTaskHandler = asyncHandler(async (req, res) => {
  await deleteTaskForUser({
    taskId: req.params.id,
    user: req.user
  });

  return successResponse(res, 200, "Task deleted successfully");
});

module.exports = {
  createTaskHandler,
  deleteTaskHandler,
  getTasksHandler,
  updateTaskHandler
};
