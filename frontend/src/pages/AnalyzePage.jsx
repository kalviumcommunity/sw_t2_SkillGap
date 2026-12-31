import { useState } from "react";
import "../App.css";


function AnalyzePage() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState(null);


  const [resumeText, setResumeText] = useState("");
  const [jobDescriptionText, setJobDescriptionText] = useState("");


  const [resumeSkills, setResumeSkills] = useState([]);
  const [jobDescriptionSkills, setJobDescriptionSkills] = useState([]);
  const [matchedSkills, setMatchedSkills] = useState([]);
  const [missingSkills, setMissingSkills] = useState([]);
  const [matchingPercentage, setMatchingPercentage] = useState(0);
  const [analysisCompleted, setAnalysisCompleted] = useState(false);
  const [recommendations, setRecommendations] = useState([]);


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


  const resetResults = () => {
    setResumeText("");
    setJobDescriptionText("");
    setResumeSkills([]);
    setJobDescriptionSkills([]);
    setMatchedSkills([]);
    setMissingSkills([]);
    setMatchingPercentage(0);
    setAnalysisCompleted(false);
    setRecommendations([]);
  };


  const handleResumeChange = (event) => {
    const file = event.target.files[0];


    setMessage("");
    resetResults();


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
    resetResults();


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


  // Upload documents and receive skill analysis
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
      resetResults();


      const response = await fetch(
        "http://localhost:5000/api/upload",
        {
          method: "POST",
          body: formData
        }
      );


      const data = await response.json();


      if (!response.ok || !data.success) {
        throw new Error(data.message || "Upload failed.");
      }


      // Store extracted document text if backend returns it
      if (data.extractedText) {
        setResumeText(data.extractedText.resumeText || "");
        setJobDescriptionText(
          data.extractedText.jobDescriptionText || ""
        );
      }


      // Store extracted skills
      setResumeSkills(data.extractedSkills?.resumeSkills || []);
      setJobDescriptionSkills(
        data.extractedSkills?.jobDescriptionSkills || []
      );


      // Store comparison results
      setMatchedSkills(data.analysis?.matchedSkills || []);
      setMissingSkills(data.analysis?.missingSkills || []);
      setRecommendations(data.recommendations || []);
      setMatchingPercentage(
        data.analysis?.matchingPercentage ?? 0
      );


      setAnalysisCompleted(true);


      setMessage("Skill gap analysis completed successfully!");
      setMessageType("success");


      console.log("Analysis response:", data);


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
        {loading ? "Analyzing Skills..." : "Analyze Skills"}
      </button>


      {message && (
        <p className={`upload-message ${messageType}`}>
          {message}
        </p>
      )}


      {/* Skill Analysis Results */}
      {analysisCompleted && (
        <div className="extracted-results">


          <h2>Skill Analysis Results</h2>


          <div className="text-card">
            <h3>Resume Skills</h3>
            {resumeSkills.length > 0 ? (
              <ul>
                {resumeSkills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            ) : (
              <p>No recognized skills found in resume.</p>
            )}
          </div>


          <div className="text-card">
            <h3>Required Job Skills</h3>
            {jobDescriptionSkills.length > 0 ? (
              <ul>
                {jobDescriptionSkills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            ) : (
              <p>No recognized skills found in job description.</p>
            )}
          </div>


          <div className="text-card">
            <h3>Matched Skills</h3>
            {matchedSkills.length > 0 ? (
              <ul>
                {matchedSkills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            ) : (
              <p>No matched skills found.</p>
            )}
          </div>


          <div className="text-card">
            <h3>Missing Skills</h3>
            {missingSkills.length > 0 ? (
              <ul>
                {missingSkills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            ) : (
              <p>No missing skills found.</p>
            )}
          </div>

          {/* Learning Resource Recommendations */}
<div className="text-card">
  <h3>Recommended Learning Resources</h3>


  {recommendations.length > 0 ? (
    recommendations.map((item) => (
      <div key={item.skill}>
        <h4>{item.skill}</h4>


        {item.resources.length > 0 ? (
          <ul>
            {item.resources.map((resource, index) => (
              <li key={`${item.skill}-${index}`}>
                            <a
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {resource.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p>No learning resources available yet.</p>
                    )}
                  </div>
                ))
              ) : (
                <p>No learning recommendations available.</p>
              )}
            </div>
            
            
                      <div className="text-card">
            <h3>Matching Percentage</h3>
            <h2>{matchingPercentage}%</h2>
          </div>


        </div>
      )}


      {/* Extracted Text (optional) */}
      {resumeText && jobDescriptionText && (
        <div className="extracted-results">


          <h2>Document Extraction Results</h2>


          <div className="text-card">
            <h3>Resume Text</h3>
            <pre>{resumeText}</pre>
          </div>


          <div className="text-card">
            <h3>Job Description Text</h3>
            <pre>{jobDescriptionText}</pre>
          </div>


        </div>
      )}


    </div>
  );
}


export default AnalyzePage;