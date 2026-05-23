const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/main/User");

const generateTenantId = () => {
  return "TENANT_" + Date.now();
};

const registerUser = async (payload) => {
  const existingUser = await User.findOne({ email: payload.email });

  if (existingUser) {
    throw new Error("Email already registered");
  }

  const hashedPassword = await bcrypt.hash(payload.password, 10);

  const user = await User.create({
    tenantId: payload.tenantId || generateTenantId(),
    name: payload.name,
    email: payload.email,
    password: hashedPassword,
    role: payload.role || "user",
  });

  return user;
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign(
    {
      id: user._id,
      tenantId: user.tenantId,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    }
  );

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      tenantId: user.tenantId,
    },
  };
};

module.exports = {
  registerUser,
  loginUser,
};