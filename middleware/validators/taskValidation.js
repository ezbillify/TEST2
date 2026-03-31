const { body, param } = require("express-validator");

const validate = require("../validate");

const taskStatusValues = ["pending", "in_progress", "completed"];

const createTaskValidation = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ min: 2, max: 150 })
    .withMessage("Title must be between 2 and 150 characters"),
  body("description")
    .optional({ nullable: true })
    .isString()
    .withMessage("Description must be a string")
    .isLength({ max: 1000 })
    .withMessage("Description cannot exceed 1000 characters"),
  body("status")
    .optional()
    .isIn(taskStatusValues)
    .withMessage('Status must be one of "pending", "in_progress", or "completed"'),
  validate
];

const updateTaskValidation = [
  param("id")
    .trim()
    .notEmpty()
    .withMessage("Task id is required")
    .isUUID()
    .withMessage("Task id must be a valid UUID"),
  body()
    .custom((value) => {
      const allowedFields = ["title", "description", "status"];
      return Object.keys(value).some((key) => allowedFields.includes(key));
    })
    .withMessage("At least one of title, description, or status is required"),
  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Title cannot be empty")
    .isLength({ min: 2, max: 150 })
    .withMessage("Title must be between 2 and 150 characters"),
  body("description")
    .optional({ nullable: true })
    .isString()
    .withMessage("Description must be a string")
    .isLength({ max: 1000 })
    .withMessage("Description cannot exceed 1000 characters"),
  body("status")
    .optional()
    .isIn(taskStatusValues)
    .withMessage('Status must be one of "pending", "in_progress", or "completed"'),
  validate
];

const taskIdValidation = [
  param("id")
    .trim()
    .notEmpty()
    .withMessage("Task id is required")
    .isUUID()
    .withMessage("Task id must be a valid UUID"),
  validate
];

module.exports = {
  createTaskValidation,
  taskIdValidation,
  updateTaskValidation
};
