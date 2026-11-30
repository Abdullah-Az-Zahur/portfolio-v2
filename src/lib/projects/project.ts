export type ProjectInput = {
  name: string;
  description: string;
  liveLink: string;
  repoLink: string;
  image: string;
  skills: string[];
  order: number;
};

export class ProjectInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ProjectInputError";
  }
}

function readOptionalString(
  payload: Record<string, unknown>,
  key: string,
  maxLength: number,
) {
  const value = payload[key];
  if (value === undefined) return "";
  if (typeof value !== "string" || value.trim().length > maxLength) {
    throw new ProjectInputError(`Project ${key} is invalid.`);
  }
  return value.trim();
}

function validateHttpsUrl(value: string, field: string) {
  if (!value) return;

  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      !url.hostname ||
      url.username ||
      url.password
    ) {
      throw new Error();
    }
  } catch {
    throw new ProjectInputError(`Project ${field} must be a valid HTTPS URL.`);
  }
}

function validateImagePath(value: string) {
  if (!value || (value.startsWith("/") && !value.startsWith("//"))) return;
  validateHttpsUrl(value, "image");
}

export function parseProjectInput(value: unknown): ProjectInput {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new ProjectInputError("Project payload must be an object.");
  }

  const payload = value as Record<string, unknown>;
  const name = readOptionalString(payload, "name", 100);
  const description = readOptionalString(payload, "description", 2000);

  if (!name || !description) {
    throw new ProjectInputError("Project name and description are required.");
  }

  const liveLink = readOptionalString(payload, "liveLink", 2048);
  const repoLink = readOptionalString(payload, "repoLink", 2048);
  const image = readOptionalString(payload, "image", 2048);
  validateHttpsUrl(liveLink, "live link");
  validateHttpsUrl(repoLink, "repository link");
  validateImagePath(image);

  const rawSkills = payload.skills ?? [];
  if (
    !Array.isArray(rawSkills) ||
    rawSkills.length > 30 ||
    rawSkills.some(
      (skill) =>
        typeof skill !== "string" || !skill.trim() || skill.trim().length > 40,
    )
  ) {
    throw new ProjectInputError("Project skills are invalid.");
  }

  const skills = rawSkills.map((skill) => skill.trim());
  if (new Set(skills).size !== skills.length) {
    throw new ProjectInputError("Project skills must be unique.");
  }

  const order = payload.order ?? 0;
  if (typeof order !== "number" || !Number.isSafeInteger(order) || order < 0) {
    throw new ProjectInputError(
      "Project order must be a non-negative integer.",
    );
  }

  return { name, description, liveLink, repoLink, image, skills, order };
}
