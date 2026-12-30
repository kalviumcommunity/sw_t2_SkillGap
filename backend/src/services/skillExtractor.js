
const skills = require("../data/skills");

const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

const extractSkills = (text) => {
  if (!text || typeof text !== "string") {
    return [];
  }

  const extractedSkills = [];

  for (const [skill, aliases] of Object.entries(skills)) {
    const terms = [skill, ...aliases];

    const found = terms.some((term) => {
      const escapedTerm = escapeRegex(term);

      const regex = new RegExp(
        `(^|[^a-z0-9])${escapedTerm}(?=$|[^a-z0-9])`,
        "i"
      );

      return regex.test(text);
    });

    if (found) {
      extractedSkills.push(skill);
    }
  }

  return extractedSkills;
};

module.exports = { extractSkills };
