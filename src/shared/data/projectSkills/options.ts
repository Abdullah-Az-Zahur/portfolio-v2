import { projectSkillDefinitions } from "./definitions";
import { normalizeSkill } from "./normalizeSkill";

function findAvailableSkill(
  aliases: string[],
  availableSkills: string[],
): string | undefined {
  return availableSkills.find((skill) =>
    aliases.some((alias) => normalizeSkill(alias) === normalizeSkill(skill)),
  );
}

export function getProjectSkillOptions(availableSkills: string[]) {
  return projectSkillDefinitions.map((definition) => {
    const value = findAvailableSkill(definition.aliases, availableSkills);
    return { ...definition, value: value ?? definition.label };
  });
}

export function getAvailableProjectSkillOptions(availableSkills: string[]) {
  return projectSkillDefinitions.flatMap((definition) => {
    const value = findAvailableSkill(definition.aliases, availableSkills);
    return value ? [{ ...definition, value }] : [];
  });
}

export function projectHasSkill(
  projectSkills: string[],
  selectedSkill: string,
) {
  const definition = projectSkillDefinitions.find(
    (item) => item.label === selectedSkill,
  );
  const aliases = definition?.aliases ?? [selectedSkill];
  return projectSkills.some((skill) =>
    aliases.some((alias) => normalizeSkill(alias) === normalizeSkill(skill)),
  );
}
