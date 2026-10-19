
export function parseSkills(skills) {
  if (!skills || !skills.trim()) {
    return [];
  }

  return skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);
}

export function hasContent(item) {
  return Object.values(item).some(
    (value) =>
      typeof value === "string" && value.trim() !== ""
  );
}
