const express = require("express");
const auth = require("../middleware/auth");
const habitController = require("../controllers/habit.controller");

const router = express.Router();

router.use(auth);

router.post("/", habitController.createHabit);
router.get("/", habitController.getHabits);
router.put("/:id", habitController.updateHabit);
router.patch("/:id/complete", habitController.markCompleted);
router.delete("/:id", habitController.deleteHabit);

module.exports = router;