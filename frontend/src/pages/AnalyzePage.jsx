import { useState } from "react";
import "../App.css";


function AnalyzePage() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");


  // Validate selected file
  const validateFile = (file) => {
    if (!file) return "Please select a file.";


    const allowedExtensions = [".pdf", ".docx"];
    const extension = file.name
      .substring(file.name.lastIndexOf("."))
      .toLowerCase();


    if (!allowedExtensions.includes(extension)) {
      return "Only PDF and DOCX files are allowed.";
    }


    if (file.size > 5 * 1024 * 1024) {
      return "File size must be below 5 MB.";
    }


    return null;
  };


  const handleResumeChange = (event) => {
    const file = event.target.files[0];


    setMessage("");


    const error = validateFile(file);


    if (error) {
      setResume(null);
      event.target.value = "";
      setMessage(error);
      setMessageType("error");
      return;
    }


    setResume(file);
  };


  const handleJobDescriptionChange = (event) => {
    const file = event.target.files[0];


    setMessage("");


    const error = validateFile(file);


    if (error) {
      setJobDescription(null);
      event.target.value = "";
      setMessage(error);
      setMessageType("error");
      return;
    }


    setJobDescription(file);
  };


  // Upload both files to backend
  const handleUpload = async () => {
    if (!resume || !jobDescription) {
      setMessage("Please select both resume and job description.");
      setMessageType("error");
      return;
    }


    const formData = new FormData();


    formData.append("resume", resume);
    formData.append("jobDescription", jobDescription);


    try {
      setLoading(true);
      setMessage("");


      const response = await fetch(
        "http://localhost:5000/api/upload",
        {
          method: "POST",
          body: formData
        }
      );


      const data = await response.json();


      if (!response.ok) {
        throw new Error(data.message || "Upload failed.");
      }


      setMessage("Documents uploaded successfully!");
      setMessageType("success");


      console.log("Upload response:", data);


    } catch (error) {
      setMessage(error.message || "Unable to connect to backend.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="page-container upload-page">


      <div className="upload-header">
        <h1>SkillGap Analysis</h1>
        <p>
          Upload your resume and the company job description
          to begin your skill gap analysis.
        </p>
      </div>


      <div className="upload-container">


        {/* Resume Upload */}
        <div className="upload-card">
          <h2>Upload Your Resume</h2>


          <p>Choose your resume in PDF or DOCX format.</p>


          <input
            type="file"
            accept=".pdf,.docx"
            onChange={handleResumeChange}
          />


          {resume && (
            <p className="selected-file">
              Selected: {resume.name}
            </p>
          )}
        </div>


        {/* Job Description Upload */}
        <div className="upload-card">
          <h2>Upload Job Description</h2>


          <p>Choose the company's job description.</p>


          <input
            type="file"
            accept=".pdf,.docx"
            onChange={handleJobDescriptionChange}
          />


          {jobDescription && (
            <p className="selected-file">
              Selected: {jobDescription.name}
            </p>
          )}
        </div>


      </div>


      <button
        className="upload-button"
        onClick={handleUpload}
        disabled={loading}
      >
        {loading ? "Uploading..." : "Upload Documents"}
      </button>


      {message && (
        <p className={`upload-message ${messageType}`}>
          {message}
        </p>
      )}


    </div>
  );
}


export default AnalyzePage;