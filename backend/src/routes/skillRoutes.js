
const express = require("express");
const router = express.Router();

const {
  analyzeStudentSkills
} = require("../controllers/skillController");

router.post("/analyze", analyzeStudentSkills);

module.exports = router;
