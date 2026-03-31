const express = require("express");

const {
  deleteUserHandler,
  getUserByIdHandler,
  getUsersHandler,
  updateUserRoleHandler
} = require("../controllers/userController");
const { authorize, protect } = require("../middleware/authMiddleware");
const {
  updateUserRoleValidation,
  userIdValidation
} = require("../middleware/validators/userValidation");

const router = express.Router();

router.use(protect, authorize("admin"));

router.get("/", getUsersHandler);
router.get("/:id", userIdValidation, getUserByIdHandler);
router.patch("/:id/role", updateUserRoleValidation, updateUserRoleHandler);
router.delete("/:id", userIdValidation, deleteUserHandler);

module.exports = router;
