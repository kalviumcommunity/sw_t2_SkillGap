// This file contains the actual logic for comparing skills. We'll make the comparison case-insensitive and ignore extra spaces.
function analyzeSkills(studentSkills, requiredSkills) {
  const studentSkillMap = new Map(
    studentSkills.map(skill => [
      skill.trim().toLowerCase(),
      skill.trim()
    ])
  );

  const matchedSkills = [];
  const missingSkills = [];

  for (const skill of requiredSkills) {
    const normalizedSkill = skill.trim().toLowerCase();

    if (studentSkillMap.has(normalizedSkill)) {
      matchedSkills.push(studentSkillMap.get(normalizedSkill));
    } else {
      missingSkills.push(skill.trim());
    }
  }

  const matchingPercentage = requiredSkills.length === 0
    ? 0
    : Math.round((matchedSkills.length / requiredSkills.length) * 100);

  return {
    matchedSkills,
    missingSkills,
    matchingPercentage
  };
}

module.exports = { analyzeSkills };
