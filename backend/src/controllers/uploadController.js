const uploadDocuments = (req, res) => {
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

    return res.status(200).json({
      success: true,
      message: "Documents uploaded successfully!",

      files: {
        resume: {
          filename: resume.filename,
          originalName: resume.originalname,
          path: resume.path
        },

        jobDescription: {
          filename: jobDescription.filename,
          originalName: jobDescription.originalname,
          path: jobDescription.path
        }
      }
    });

  } catch (error) {
    console.error("Upload error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while uploading files."
    });
  }
};

module.exports = { uploadDocuments };