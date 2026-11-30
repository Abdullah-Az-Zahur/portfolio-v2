import { DashboardProject, isDashboardProject } from "../_types";

type ProjectPayload = Omit<DashboardProject, "_id">;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function readResponseData(response: Response, fallback: string) {
  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new Error(fallback);
  }

  if (!response.ok) {
    const message =
      isRecord(data) && typeof data.message === "string"
        ? data.message
        : fallback;
    throw new Error(message);
  }
  return data;
}

export async function fetchDashboardProjects(signal?: AbortSignal) {
  const response = await fetch("/api/dashboard/projects", { signal });
  const data = await readResponseData(response, "Unable to load projects.");
  if (!isRecord(data) || !Array.isArray(data.projects)) {
    throw new Error("The projects response has an invalid format.");
  }
  if (!data.projects.every(isDashboardProject)) {
    throw new Error("The projects response has an invalid format.");
  }
  return data.projects;
}

export async function saveDashboardProject(
  project: ProjectPayload,
  id?: string,
) {
  const response = await fetch(
    id ? `/api/dashboard/projects/${id}` : "/api/dashboard/projects",
    {
      method: id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(project),
    },
  );
  const data = await readResponseData(response, "Unable to save this project.");

  if (
    !isRecord(data) ||
    !isDashboardProject(data.project) ||
    !data.project._id
  ) {
    throw new Error("The saved project response has an invalid format.");
  }
  return data.project;
}

export async function deleteDashboardProject(id: string) {
  const response = await fetch(`/api/dashboard/projects/${id}`, {
    method: "DELETE",
  });
  await readResponseData(response, "Unable to delete this project.");
}

export async function uploadDashboardProjectImage(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });
  const data = await readResponseData(response, "Unable to upload image.");
  if (!isRecord(data) || typeof data.url !== "string" || !data.url) {
    throw new Error("The upload response has an invalid format.");
  }
  return data.url;
}

export async function saveDashboardProjectOrder(ids: string[]) {
  const response = await fetch("/api/dashboard/projects/reorder", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ids }),
  });
  await readResponseData(response, "Unable to save project order.");
}
