const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");
const app = express();
const executionRoutes = require("./routes/executionRoutes");

app.use("/api/execution", executionRoutes);
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/assignments", assignmentRoutes);

module.exports = app;