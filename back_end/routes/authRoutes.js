// routes/authroutes.js (CommonJS)
const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController.js");
const rateLimit = require("express-rate-limit");

// Chặn spam gửi OTP: tối đa 5 lần trong 1 phút
const limiterSend = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  message: "Bạn đã gửi quá nhiều OTP, vui lòng thử lại sau",
});

// Chặn spam verify: tối đa 10 lần trong 1 phút
const limiterVerify = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: "Bạn thử mã quá nhiều lần, vui lòng thử lại sau",
});

router.post("/send-code", limiterSend, authController.sendOtp);
router.post("/verify-code", limiterVerify, authController.verifyOtp);
router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/check-username", authController.checkUsername);

module.exports = router; // <-- CJS export
