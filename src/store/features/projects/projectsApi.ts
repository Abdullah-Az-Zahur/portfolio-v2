import type { PublicProject } from "@/shared/types/project";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPublicProject(value: unknown): value is PublicProject {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    Number.isSafeInteger(value.id) &&
    value.id > 0 &&
    typeof value.name === "string" &&
    typeof value.liveLink === "string" &&
    typeof value.repoLink === "string" &&
    typeof value.image === "string" &&
    typeof value.description === "string" &&
    Array.isArray(value.skills) &&
    value.skills.every((skill) => typeof skill === "string")
  );
}

export async function fetchProjects(): Promise<PublicProject[]> {
  const response = await fetch("/api/projects");
  let data: unknown;

  try {
    data = await response.json();
  } catch {
    throw new Error("The projects response is invalid.");
  }

  if (!response.ok) {
    const message =
      isRecord(data) && typeof data.message === "string"
        ? data.message
        : "Unable to load projects.";
    throw new Error(message);
  }

  if (
    !isRecord(data) ||
    !Array.isArray(data.projects) ||
    !data.projects.every(isPublicProject)
  ) {
    throw new Error("The projects response is invalid.");
  }

  return data.projects;
}
