const express = require("express");

const {
  createTaskHandler,
  deleteTaskHandler,
  getTasksHandler,
  updateTaskHandler
} = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");
const {
  createTaskValidation,
  taskIdValidation,
  updateTaskValidation
} = require("../middleware/validators/taskValidation");

const router = express.Router();

router.use(protect);

router.post("/", createTaskValidation, createTaskHandler);
router.get("/", getTasksHandler);
router.put("/:id", updateTaskValidation, updateTaskHandler);
router.delete("/:id", taskIdValidation, deleteTaskHandler);

module.exports = router;
