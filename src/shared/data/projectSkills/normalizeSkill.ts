export function normalizeSkill(skill: string) {
  return skill.toLowerCase().replace(/[^a-z0-9]/g, "");
}
