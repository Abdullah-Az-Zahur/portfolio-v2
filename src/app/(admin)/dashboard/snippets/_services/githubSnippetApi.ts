import {
  parseGithubSnippetConfigs,
  type GithubSnippetConfig,
} from "@/shared/data/githubSnippets";

const endpoint = "/api/dashboard/github-snippets";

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

function readSnippets(data: unknown) {
  if (!isRecord(data)) {
    throw new Error("The server returned an invalid snippet response.");
  }
  return parseGithubSnippetConfigs(data.snippets);
}

export async function fetchDashboardSnippets(signal?: AbortSignal) {
  const response = await fetch(endpoint, { signal });
  const data = await readResponseData(
    response,
    "Unable to load code snippets.",
  );
  return readSnippets(data);
}

export async function saveDashboardSnippets(snippets: GithubSnippetConfig[]) {
  const response = await fetch(endpoint, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ snippets }),
  });
  const data = await readResponseData(
    response,
    "Unable to save code snippets.",
  );
  return readSnippets(data);
}
