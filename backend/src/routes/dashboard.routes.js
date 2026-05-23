const express = require("express");
const auth = require("../middleware/auth");
const dashboardController = require("../controllers/dashboard.controller");

const router = express.Router();

router.get("/", auth, dashboardController.getDashboard);

module.exports = router;