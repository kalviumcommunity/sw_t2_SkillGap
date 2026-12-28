const pool = require("./config/db");
const express = require("express");
const cors = require("cors");
const uploadRoutes = require("./routes/uploadRoutes");
require("dotenv").config();

const skillRoutes = require("./routes/skillRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/upload", uploadRoutes);

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");


    res.status(200).json({
      status: "healthy",
      application: "running",
      database: "connected"
    });
  } catch (error) {
    console.error("Database health check failed:", error.message);


    res.status(503).json({
      status: "unhealthy",
      application: "running",
      database: "disconnected"
    });
  }
});

// Skill analysis routes
app.use("/api/skills", skillRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`SkillGap server running on port ${PORT}`);
});
