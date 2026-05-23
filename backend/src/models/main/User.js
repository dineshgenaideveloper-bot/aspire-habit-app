const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    tenantId: { type: String, required: true, index: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: String,
    workType: {
      type: String,
      enum: ["IT", "CIVIL", "FARMER", "MECHANIC", "OTHER"],
      default: "IT",
    },
    password: { type: String, required: true, select: false },
    otp: String,
    otpExpire: Date,
    role: { type: String, enum: ["admin", "user"], default: "user" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);