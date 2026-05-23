const getTenantConnection = require("../config/tenantConnection");
const habitSchema = require("../models/tenant/Habit");

const getHabitModel = async (tenantId) => {
  const connection = await getTenantConnection(tenantId);
  return connection.models.Habit || connection.model("Habit", habitSchema);
};

const getDashboard = async (req, res) => {
  const Habit = await getHabitModel(req.tenantId);

  const habits = await Habit.find({
    userId: req.user._id,
    isActive: true,
  });

  const totalHabits = habits.length;
  const completedToday = habits.filter((habit) => {
    const today = new Date().toDateString();
    return habit.completedDates.some(
      (date) => new Date(date).toDateString() === today
    );
  }).length;

  const totalStreak = habits.reduce(
    (sum, habit) => sum + habit.streakCount,
    0
  );

  const workTypeStats = ["IT", "CIVIL", "FARMER", "MECHANIC"].map((type) => ({
    name: type,
    habits: habits.filter((h) => h.workType === type).length,
  }));

  res.json({
    success: true,
    data: {
      totalHabits,
      completedToday,
      totalStreak,
      workTypeStats,
    },
  });
};

module.exports = { getDashboard };