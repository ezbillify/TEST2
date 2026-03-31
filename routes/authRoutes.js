const express = require("express");

const { register, login } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const { loginValidation, registerValidation } = require("../middleware/validators/authValidation");
const { successResponse } = require("../utils/apiResponse");

const router = express.Router();

router.post("/register", registerValidation, register);
router.post("/login", loginValidation, login);
router.get("/me", protect, (req, res) => {
  return successResponse(res, 200, "Authenticated user fetched successfully", {
    user: req.user
  });
});

module.exports = router;
