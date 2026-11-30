"use client";

import { useCallback, useEffect, useState } from "react";
import type { RepositorySnippet, SnippetLoadStatus } from "./types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isRepositorySnippet(value: unknown): value is RepositorySnippet {
  if (!isRecord(value)) return false;
  if (
    typeof value.id !== "string" ||
    typeof value.title !== "string" ||
    typeof value.description !== "string" ||
    typeof value.path !== "string" ||
    (value.language !== null && typeof value.language !== "string") ||
    typeof value.url !== "string" ||
    typeof value.code !== "string"
  ) {
    return false;
  }

  try {
    const url = new URL(value.url);
    return (
      url.protocol === "https:" &&
      url.hostname === "github.com" &&
      url.pathname.startsWith("/Abdullah-Az-Zahur/portfolio-v2/blob/main/")
    );
  } catch {
    return false;
  }
}

function parseRepositorySnippets(value: unknown): RepositorySnippet[] {
  if (!Array.isArray(value) || !value.every(isRepositorySnippet)) {
    throw new Error("The code snippet response has an invalid format.");
  }
  return value;
}

function readErrorMessage(value: unknown) {
  return isRecord(value) && typeof value.message === "string"
    ? value.message
    : "Unable to load code snippets.";
}

export function useGithubSnippets() {
  const [snippets, setSnippets] = useState<RepositorySnippet[]>([]);
  const [status, setStatus] = useState<SnippetLoadStatus>("loading");
  const [error, setError] = useState("");

  const fetchSnippets = useCallback(async (signal?: AbortSignal) => {
    const response = await fetch("/api/github-snippets", { signal });
    const data: unknown = await response.json();
    if (!response.ok) throw new Error(readErrorMessage(data));
    return parseRepositorySnippets(data);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchSnippets(controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return;
        setSnippets(data);
        setStatus("ready");
      })
      .catch((loadError: unknown) => {
        if (controller.signal.aborted) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load code snippets.",
        );
        setStatus("error");
      });

    return () => controller.abort();
  }, [fetchSnippets]);

  const retryLoading = useCallback(async () => {
    setError("");
    setStatus("loading");
    try {
      setSnippets(await fetchSnippets());
      setStatus("ready");
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load code snippets.",
      );
      setStatus("error");
    }
  }, [fetchSnippets]);

  return { snippets, status, error, retryLoading };
}
