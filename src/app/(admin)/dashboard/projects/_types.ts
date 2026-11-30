import type { IconType } from "react-icons";

export type DashboardProject = {
  _id?: string;
  name: string;
  description: string;
  liveLink: string;
  repoLink: string;
  image: string;
  skills: string[];
  order?: number;
};

export type ProjectField =
  "name" | "description" | "liveLink" | "repoLink" | "image" | "order";

export type ProjectSkillOption = {
  value: string;
  label: string;
  color: string;
  icon: IconType;
};

export const emptyProject: DashboardProject = {
  name: "",
  description: "",
  liveLink: "",
  repoLink: "",
  image: "",
  skills: [],
};

export function isDashboardProject(value: unknown): value is DashboardProject {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const project = value as Record<string, unknown>;

  return (
    (project._id === undefined || typeof project._id === "string") &&
    typeof project.name === "string" &&
    typeof project.description === "string" &&
    typeof project.liveLink === "string" &&
    typeof project.repoLink === "string" &&
    typeof project.image === "string" &&
    Array.isArray(project.skills) &&
    project.skills.every((skill) => typeof skill === "string") &&
    (project.order === undefined ||
      (typeof project.order === "number" &&
        Number.isSafeInteger(project.order) &&
        project.order >= 0))
  );
}
