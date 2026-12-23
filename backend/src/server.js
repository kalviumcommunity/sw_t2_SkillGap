
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const skillRoutes = require("./routes/skillRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    message: "SkillGap API is running"
  });
});

// Skill analysis routes
app.use("/api/skills", skillRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`SkillGap server running on port ${PORT}`);
});
