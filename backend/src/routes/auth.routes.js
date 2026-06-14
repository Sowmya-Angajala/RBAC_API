const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");

const validate = require("../middleware/validation.middleware");

const {
  registerValidation,
  loginValidation,
} = require("../validators/auth.validator");

router.post(
  "/register",
  registerValidation,
  validate,
  authController.register
);

router.post(
  "/login",
  loginValidation,
  validate,
  authController.login
);

router.post(
  "/refresh-token",
  authController.refreshToken
);

router.post(
  "/logout",
  authController.logout
);

module.exports = router;