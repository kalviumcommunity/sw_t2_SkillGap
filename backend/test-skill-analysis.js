
const { extractSkills } = require("./src/services/skillExtractor");
const { compareSkills } = require("./src/services/skillMatcher");

const resumeText = `
Developed web applications using Python and React.
Created APIs using Node.js.
Worked with PostgreSQL.
`;

const jobDescriptionText = `
Required skills include Python, React, Node.js,
Docker and MongoDB.
`;

const resumeSkills = extractSkills(resumeText);
const jobDescriptionSkills = extractSkills(jobDescriptionText);

const analysis = compareSkills(resumeSkills, jobDescriptionSkills);

console.log("Resume Skills:", resumeSkills);
console.log("Required Skills:", jobDescriptionSkills);
console.log("Analysis:", analysis);
