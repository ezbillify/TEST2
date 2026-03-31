const { body, param } = require("express-validator");

const validate = require("../validate");

const userIdValidation = [
  param("id")
    .trim()
    .notEmpty()
    .withMessage("User id is required")
    .isUUID()
    .withMessage("User id must be a valid UUID"),
  validate
];

const updateUserRoleValidation = [
  param("id")
    .trim()
    .notEmpty()
    .withMessage("User id is required")
    .isUUID()
    .withMessage("User id must be a valid UUID"),
  body("role")
    .notEmpty()
    .withMessage("Role is required")
    .isIn(["user", "admin"])
    .withMessage('Role must be either "user" or "admin"'),
  validate
];

module.exports = {
  updateUserRoleValidation,
  userIdValidation
};
