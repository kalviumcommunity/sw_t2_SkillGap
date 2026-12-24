import { useState } from "react";


function AnalyzePage() {
  const [existingSkills, setExistingSkills] = useState("");
  const [requiredSkills, setRequiredSkills] = useState("");
  const [results, setResults] = useState(null);


  const handleAnalyze = () => {
    const studentSkills = existingSkills
      .split(",")
      .map(skill => skill.trim())
      .filter(Boolean);


    const jobSkills = requiredSkills
      .split(",")
      .map(skill => skill.trim())
      .filter(Boolean);


    if (!studentSkills.length || !jobSkills.length) {
      alert("Please enter both skill lists.");
      return;
    }


    const studentSkillMap = new Map(
      studentSkills.map(skill => [
        skill.toLowerCase(),
        skill
      ])
    );


    const matchedSkills = [];
    const missingSkills = [];


    jobSkills.forEach(skill => {
      if (studentSkillMap.has(skill.toLowerCase())) {
        matchedSkills.push(skill);
      } else {
        missingSkills.push(skill);
      }
    });


    const matchingPercentage = Math.round(
      matchedSkills.length / jobSkills.length * 100
    );


    setResults({
      matchedSkills,
      missingSkills,
      matchingPercentage
    });
  };


  return (
    <main className="page-container">
      <h1>Analyze Your Skills</h1>
      <p>Enter your skills and compare them with job requirements.</p>


      <section className="input-section">
        <div className="form-group">
          <label>Existing Skills</label>
          <textarea
            value={existingSkills}
            onChange={e => setExistingSkills(e.target.value)}
            placeholder="Python, Java, SQL, HTML"
          />
        </div>


        <div className="form-group">
          <label>Required Job Skills</label>
          <textarea
            value={requiredSkills}
            onChange={e => setRequiredSkills(e.target.value)}
            placeholder="Python, SQL, React, Node.js"
          />
        </div>


        <button onClick={handleAnalyze}>
          Analyze Skills
        </button>
      </section>


      {results && (
        <section className="results-section">
          <h2>Analysis Results</h2>


          <div className="percentage">
            <h3>{results.matchingPercentage}%</h3>
            <p>Skill Match</p>
          </div>


          <div className="result-columns">
            <div className="result-card">
              <h3>Matched Skills</h3>
              {results.matchedSkills.length ? (
                <ul>
                  {results.matchedSkills.map(skill => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              ) : <p>No matched skills.</p>}
            </div>


            <div className="result-card">
              <h3>Missing Skills</h3>
              {results.missingSkills.length ? (
                <ul>
                  {results.missingSkills.map(skill => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              ) : <p>No missing skills.</p>}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}


export default AnalyzePage;