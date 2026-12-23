
const { analyzeSkills } = require("../utils/skillMatcher");

const analyzeStudentSkills = (req, res) => {
  try {
    const { studentSkills, requiredSkills } = req.body;

    // Validate input
    if (!Array.isArray(studentSkills) || !Array.isArray(requiredSkills)) {
      return res.status(400).json({
        success: false,
        message: "studentSkills and requiredSkills must be arrays."
      });
    }

    const validSkills = [...studentSkills, ...requiredSkills].every(
      skill => typeof skill === "string" && skill.trim().length > 0
    );

    if (!validSkills) {
      return res.status(400).json({
        success: false,
        message: "All skills must be non-empty strings."
      });
    }

    const result = analyzeSkills(studentSkills, requiredSkills);

    return res.status(200).json({
      success: true,
      ...result
    });

  } catch (error) {
    console.error("Skill analysis error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error."
    });
  }
};

module.exports = { analyzeStudentSkills };
