
const path = require("path");
const { extractText } = require("../services/documentParser");

const uploadDocuments = async (req, res) => {
  try {
    const resume = req.files?.resume?.[0];
    const jobDescription = req.files?.jobDescription?.[0];

    // Check whether both files are uploaded
    if (!resume || !jobDescription) {
      return res.status(400).json({
        success: false,
        message: "Both resume and job description are required."
      });
    }

    console.log("Resume file:", resume.originalname);
    console.log("Job Description file:", jobDescription.originalname);

    // Extract text from both documents
    const resumeText = await extractText(
      resume.path,
      path.extname(resume.originalname).toLowerCase()
    );

    const jobDescriptionText = await extractText(
      jobDescription.path,
      path.extname(jobDescription.originalname).toLowerCase()
    );

    console.log("Resume text length:", resumeText.length);
    console.log("Job Description text length:", jobDescriptionText.length);

    return res.status(200).json({
      success: true,
      message: "Documents uploaded and text extracted successfully!",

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

      extractedText: {
        resumeText,
        jobDescriptionText
      }
    });

  } catch (error) {
    console.error("Upload/Extraction error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message || "Something went wrong while processing documents."
    });
  }
};

module.exports = { uploadDocuments };
