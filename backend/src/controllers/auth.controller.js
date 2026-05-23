const authService = require("../services/auth.service");

const register = async (req, res) => {
  try {
    const user = await authService.registerUser(req.body);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const result = await authService.loginUser(req.body);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};


const bcrypt = require("bcryptjs");
const User = require("../models/main/User");
const { sendOtpMail } = require("../services/mail.service");

const getMe = async (req, res) => {
  res.json({
    success: true,
    data: req.user,
  });
};

const updateProfile = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.user._id,
    {
      name: req.body.name,
      phone: req.body.phone,
      workType: req.body.workType,
    },
    { new: true }
  );

  res.json({
    success: true,
    message: "Profile updated",
    data: user,
  });
};

const changePassword = async (req, res) => {
  const user = await User.findById(req.user._id).select("+password");

  const isMatch = await bcrypt.compare(req.body.oldPassword, user.password);

  if (!isMatch) {
    return res.status(400).json({
      success: false,
      message: "Old password incorrect",
    });
  }

  user.password = await bcrypt.hash(req.body.newPassword, 10);
  await user.save();

  res.json({
    success: true,
    message: "Password changed successfully",
  });
};

const sendForgotOtp = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "Email not found",
    });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  user.otp = otp;
  user.otpExpire = Date.now() + 10 * 60 * 1000;
  await user.save();

  await sendOtpMail(user.email, otp);

  res.json({
    success: true,
    message: "OTP sent to email",
  });
};

const verifyOtp = async (req, res) => {
  const user = await User.findOne({
    email: req.body.email,
    otp: req.body.otp,
    otpExpire: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({
      success: false,
      message: "Invalid or expired OTP",
    });
  }

  res.json({
    success: true,
    message: "OTP verified",
  });
};

const resetPassword = async (req, res) => {
  const user = await User.findOne({
    email: req.body.email,
    otp: req.body.otp,
    otpExpire: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({
      success: false,
      message: "Invalid or expired OTP",
    });
  }

  user.password = await bcrypt.hash(req.body.newPassword, 10);
  user.otp = undefined;
  user.otpExpire = undefined;
  await user.save();

  res.json({
    success: true,
    message: "Password reset successful",
  });
};

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
  sendForgotOtp,
  verifyOtp,
  resetPassword,
};

