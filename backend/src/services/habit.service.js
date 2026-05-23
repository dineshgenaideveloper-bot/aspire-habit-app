const getTenantConnection = require("../config/tenantConnection");
const habitSchema = require("../models/tenant/Habit");

const getHabitModel = async (tenantId) => {
  const connection = await getTenantConnection(tenantId);
  return connection.models.Habit || connection.model("Habit", habitSchema);
};

const createHabit = async (tenantId, userId, payload) => {
  const Habit = await getHabitModel(tenantId);

  return Habit.create({
    userId,
    title: payload.title,
    description: payload.description,
    workType: payload.workType,
    habitCategory: payload.habitCategory,
    goalType: payload.goalType,
    priority: payload.priority,
    reminderTime: payload.reminderTime,
    targetDaysPerWeek: payload.targetDaysPerWeek,
  });
};

const getHabits = async (tenantId, userId) => {
  const Habit = await getHabitModel(tenantId);

  return Habit.find({
    userId,
    isActive: true,
  }).sort({ createdAt: -1 });
};

const updateHabit = async (tenantId, userId, habitId, payload) => {
  const Habit = await getHabitModel(tenantId);

  const habit = await Habit.findOneAndUpdate(
    {
      _id: habitId,
      userId,
    },
    {
      title: payload.title,
      description: payload.description,
      workType: payload.workType,
      habitCategory: payload.habitCategory,
      goalType: payload.goalType,
      priority: payload.priority,
      reminderTime: payload.reminderTime,
      targetDaysPerWeek: payload.targetDaysPerWeek,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!habit) {
    throw new Error("Habit not found");
  }

  return habit;
};

const markHabitCompleted = async (tenantId, userId, habitId) => {
  const Habit = await getHabitModel(tenantId);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const habit = await Habit.findOne({
    _id: habitId,
    userId,
  });

  if (!habit) {
    throw new Error("Habit not found");
  }

  const alreadyCompleted = habit.completedDates.some((date) => {
    const completedDate = new Date(date);
    completedDate.setHours(0, 0, 0, 0);
    return completedDate.getTime() === today.getTime();
  });

  if (!alreadyCompleted) {
    habit.completedDates.push(today);
    habit.streakCount += 1;
  }

  await habit.save();
  return habit;
};

const deleteHabit = async (tenantId, userId, habitId) => {
  const Habit = await getHabitModel(tenantId);

  return Habit.findOneAndUpdate(
    {
      _id: habitId,
      userId,
    },
    {
      isActive: false,
    },
    {
      new: true,
    }
  );
};

module.exports = {
  createHabit,
  getHabits,
  updateHabit,
  markHabitCompleted,
  deleteHabit,
};