const express = require("express");
const app = express();
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();
app.use(express.json());

// Routes
const authRoutes = require("../routes/authRoutes");
const taskRoutes = require("../routes/taskRoutes");

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1", taskRoutes);

// DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB connected"));

app.listen(5000, () => console.log("Server running"));