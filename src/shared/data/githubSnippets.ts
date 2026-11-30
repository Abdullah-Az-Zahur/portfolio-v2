export type GithubSnippetConfig = {
  id: string;
  title: string;
  description: string;
  path: string;
  isActive: boolean;
  order: number;
};

export const GITHUB_REPOSITORY = "Abdullah-Az-Zahur/portfolio-v2";
export const GITHUB_BRANCH = "main";

function encodeSnippetPath(path: string) {
  return path.split("/").map(encodeURIComponent).join("/");
}

export function getGithubSnippetRawUrl(path: string) {
  return `https://raw.githubusercontent.com/${GITHUB_REPOSITORY}/${GITHUB_BRANCH}/${encodeSnippetPath(path)}`;
}

export function getGithubSnippetSourceUrl(path: string) {
  return `https://github.com/${GITHUB_REPOSITORY}/blob/${GITHUB_BRANCH}/${encodeSnippetPath(path)}`;
}

export const defaultGithubSnippets: GithubSnippetConfig[] = [
  {
    id: "public-project-cache",
    title: "Cached public project loader",
    description:
      "Loads project data from MongoDB and caches the result with a five-minute revalidation window and a tag for on-demand invalidation.",
    path: "src/lib/projects/getPublicProjects.ts",
    isActive: true,
    order: 0,
  },
  {
    id: "mongodb-connection",
    title: "Reusable MongoDB connection",
    description:
      "Reuses a connection and in-flight connection promise across requests, then clears failed connection state so later attempts can recover.",
    path: "src/lib/mongodb/connect.ts",
    isActive: true,
    order: 1,
  },
  {
    id: "project-skill-matching",
    title: "Alias-aware project skill matching",
    description:
      "Normalizes technology names and matches aliases so filters work consistently across different spellings and labels.",
    path: "src/shared/data/projectSkills.ts",
    isActive: true,
    order: 2,
  },
];

const languageByExtension: Record<string, string> = {
  ts: "TypeScript",
  tsx: "TypeScript",
  js: "JavaScript",
  jsx: "JavaScript",
  py: "Python",
  php: "PHP",
  go: "Go",
  rs: "Rust",
  java: "Java",
  css: "CSS",
};

export function getGithubSnippetLanguage(path: string) {
  const extension = path.split(".").pop()?.toLowerCase() ?? "";
  return languageByExtension[extension] ?? null;
}

export function parseGithubSnippetConfigs(
  value: unknown,
): GithubSnippetConfig[] {
  if (!Array.isArray(value)) throw new Error("Snippets must be an array.");
  if (value.length > 12)
    throw new Error("A maximum of 12 snippets is allowed.");

  const ids = new Set<string>();
  const paths = new Set<string>();

  return value.map((item, index) => {
    if (!item || typeof item !== "object") {
      throw new Error(`Snippet ${index + 1} must be an object.`);
    }

    const snippet = item as Record<string, unknown>;
    const id = typeof snippet.id === "string" ? snippet.id.trim() : "";
    const title = typeof snippet.title === "string" ? snippet.title.trim() : "";
    const description =
      typeof snippet.description === "string" ? snippet.description.trim() : "";
    const path = typeof snippet.path === "string" ? snippet.path.trim() : "";
    const pathSegments = path.split("/");
    const isSafePath =
      pathSegments[0] === "src" &&
      pathSegments.length > 1 &&
      pathSegments.every(
        (segment) =>
          segment.length > 0 &&
          segment !== "." &&
          segment !== ".." &&
          /^[A-Za-z0-9_.-]+$/.test(segment),
      );
    const order =
      typeof snippet.order === "number" ? snippet.order : Number.NaN;

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || id.length > 80) {
      throw new Error(`Snippet ${index + 1} has an invalid id.`);
    }
    if (ids.has(id)) {
      throw new Error(`Snippet id "${id}" is duplicated.`);
    }
    if (!title || title.length > 120) {
      throw new Error(
        `Snippet ${index + 1} needs a title under 120 characters.`,
      );
    }
    if (description.length > 500) {
      throw new Error(`Snippet "${title}" description is too long.`);
    }
    if (!isSafePath || !getGithubSnippetLanguage(path)) {
      throw new Error(
        `Snippet "${title}" must use a supported source file path under src/.`,
      );
    }
    if (paths.has(path)) {
      throw new Error(`Source path "${path}" is duplicated.`);
    }
    if (typeof snippet.isActive !== "boolean") {
      throw new Error(`Snippet "${title}" needs an active/inactive setting.`);
    }
    if (!Number.isInteger(order) || order < 0) {
      throw new Error(`Snippet "${title}" has an invalid display order.`);
    }

    ids.add(id);
    paths.add(path);
    return { id, title, description, path, isActive: snippet.isActive, order };
  });
}
