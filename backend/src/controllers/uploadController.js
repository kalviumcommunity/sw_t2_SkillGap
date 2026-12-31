
const path = require("path");
const {
  getRecommendations
} = require("../services/recommendationService");

const { extractText } = require("../services/documentParser");
const { extractSkills } = require("../services/skillExtractor");
const { compareSkills } = require("../services/skillMatcher");

const uploadDocuments = async (req, res) => {
  try {
    const resume = req.files?.resume?.[0];
    const jobDescription = req.files?.jobDescription?.[0];

    if (!resume || !jobDescription) {
      return res.status(400).json({
        success: false,
        message: "Both resume and job description are required."
      });
    }

    // Extract text from documents
    const resumeText = await extractText(
      resume.path,
      path.extname(resume.originalname).toLowerCase()
    );

    const jobDescriptionText = await extractText(
      jobDescription.path,
      path.extname(jobDescription.originalname).toLowerCase()
    );

    // Extract skills from both documents
    const resumeSkills = extractSkills(resumeText);

    const jobDescriptionSkills = extractSkills(jobDescriptionText);

    // Compare resume skills with required skills
    const analysis = compareSkills(
      resumeSkills,
      jobDescriptionSkills
    );
    const recommendations = getRecommendations(
      analysis.missingSkills
    );

    return res.status(200).json({
      success: true,
      message: "Skill gap analysis completed successfully.",

      files: {
        resume: {
          filename: resume.filename,
          originalName: resume.originalname
        },
        jobDescription: {
          filename: jobDescription.filename,
          originalName: jobDescription.originalname
        }
      },

      extractedSkills: {
        resumeSkills,
        jobDescriptionSkills
      },

      analysis,

      recommendations
    });

  } catch (error) {
    console.error("Document analysis error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message ||
        "Something went wrong while processing documents."
    });
  }
};

module.exports = { uploadDocuments };
