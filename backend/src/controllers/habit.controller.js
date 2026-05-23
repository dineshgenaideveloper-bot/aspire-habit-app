const habitService = require("../services/habit.service");

const createHabit = async (req, res) => {
  try {
    const habit = await habitService.createHabit(
      req.tenantId,
      req.user._id,
      req.body
    );

    res.status(201).json({
      success: true,
      message: "Habit created successfully",
      data: habit,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getHabits = async (req, res) => {
  try {
    const habits = await habitService.getHabits(req.tenantId, req.user._id);

    res.status(200).json({
      success: true,
      data: habits,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateHabit = async (req, res) => {
  try {
    const habit = await habitService.updateHabit(
      req.tenantId,
      req.user._id,
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Habit updated successfully",
      data: habit,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const markCompleted = async (req, res) => {
  try {
    const habit = await habitService.markHabitCompleted(
      req.tenantId,
      req.user._id,
      req.params.id
    );

    res.status(200).json({
      success: true,
      message: "Habit marked completed",
      data: habit,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteHabit = async (req, res) => {
  try {
    const habit = await habitService.deleteHabit(
      req.tenantId,
      req.user._id,
      req.params.id
    );

    res.status(200).json({
      success: true,
      message: "Habit deleted successfully",
      data: habit,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = {
  createHabit,
  getHabits,
  updateHabit,
  markCompleted,
  deleteHabit,
};