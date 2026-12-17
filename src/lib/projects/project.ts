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

type ProjectStringField =
  "name" | "description" | "liveLink" | "repoLink" | "image";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readOptionalString(
  payload: Record<string, unknown>,
  key: ProjectStringField,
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

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new ProjectInputError(`Project ${field} must be a valid HTTPS URL.`);
  }

  if (
    url.protocol !== "https:" ||
    !url.hostname ||
    url.username ||
    url.password
  ) {
    throw new ProjectInputError(`Project ${field} must be a valid HTTPS URL.`);
  }
}

function validateImagePath(value: string) {
  if (!value || (value.startsWith("/") && !value.startsWith("//"))) return;
  validateHttpsUrl(value, "image");
}

export function parseProjectInput(value: unknown): ProjectInput {
  if (!isRecord(value)) {
    throw new ProjectInputError("Project payload must be an object.");
  }

  const name = readOptionalString(value, "name", 100);
  const description = readOptionalString(value, "description", 2000);

  if (!name || !description) {
    throw new ProjectInputError("Project name and description are required.");
  }

  const liveLink = readOptionalString(value, "liveLink", 2048);
  const repoLink = readOptionalString(value, "repoLink", 2048);
  const image = readOptionalString(value, "image", 2048);
  validateHttpsUrl(liveLink, "live link");
  validateHttpsUrl(repoLink, "repository link");
  validateImagePath(image);

  const rawSkills = value.skills ?? [];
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

  const order = value.order ?? 0;
  if (typeof order !== "number" || !Number.isSafeInteger(order) || order < 0) {
    throw new ProjectInputError(
      "Project order must be a non-negative integer.",
    );
  }

  return { name, description, liveLink, repoLink, image, skills, order };
}
