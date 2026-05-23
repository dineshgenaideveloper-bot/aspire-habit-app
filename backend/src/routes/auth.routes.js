const express = require("express");
const authController = require("../controllers/auth.controller");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/register", authController.register);
router.post("/login", authController.login);

router.get("/me", auth, authController.getMe);
router.put("/profile", auth, authController.updateProfile);
router.put("/change-password", auth, authController.changePassword);

router.post("/forgot-password/send-otp", authController.sendForgotOtp);
router.post("/forgot-password/verify-otp", authController.verifyOtp);
router.post("/forgot-password/reset-password", authController.resetPassword);

module.exports = router;