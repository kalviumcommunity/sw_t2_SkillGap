
const learningResources = require("../data/learningResources");

const getRecommendations = (missingSkills) => {
  return missingSkills.map((skill) => {
    return {
      skill,
      resources: learningResources[skill] || []
    };
  });
};

module.exports = { getRecommendations };
