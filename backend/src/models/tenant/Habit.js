const mongoose = require("mongoose");

const habitSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
    },

    workType: {
      type: String,
      enum: ["IT", "CIVIL", "FARMER", "MECHANIC", "OTHER"],
      required: true,
    },

    habitCategory: {
      type: String,
      enum: [
        "Health",
        "Skill",
        "Productivity",
        "Safety",
        "Learning",
        "Work Discipline",
        "Finance",
        "Other",
      ],
      default: "Productivity",
    },

    goalType: {
      type: String,
      enum: ["daily", "weekly"],
      default: "daily",
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    reminderTime: {
      type: String,
    },

    targetDaysPerWeek: {
      type: Number,
      default: 7,
    },

    completedDates: [
      {
        type: Date,
      },
    ],

    streakCount: {
      type: Number,
      default: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = habitSchema;