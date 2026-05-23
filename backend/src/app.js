const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const habitRoutes = require("./routes/habit.routes");
const dashboardRoutes = require("./routes/dashboard.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/habits", habitRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/", (req, res) => {
  res.send("ASPIRE_HABBIT API running");
});

module.exports = app;