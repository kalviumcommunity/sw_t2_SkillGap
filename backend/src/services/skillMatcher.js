
const compareSkills = (resumeSkills, requiredSkills) => {
  const resumeSet = new Set(resumeSkills);
  const requiredSet = new Set(requiredSkills);

  const matchedSkills = [...requiredSet].filter(
    (skill) => resumeSet.has(skill)
  );

  const missingSkills = [...requiredSet].filter(
    (skill) => !resumeSet.has(skill)
  );

  const totalRequiredSkills = requiredSet.size;

  const matchingPercentage =
    totalRequiredSkills === 0
      ? 0
      : Math.round(
          (matchedSkills.length / totalRequiredSkills) * 100
        );

  return {
    matchedSkills,
    missingSkills,
    totalRequiredSkills,
    matchingPercentage
  };
};

module.exports = { compareSkills };
