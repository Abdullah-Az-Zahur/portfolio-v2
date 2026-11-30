"use client";

import { useEffect, useState } from "react";
import type { GithubSnippetConfig } from "@/shared/data/githubSnippets";
import {
  fetchDashboardSnippets,
  saveDashboardSnippets,
} from "../_services/githubSnippetApi";

type SnippetField = "title" | "description" | "path" | "isActive";

function orderedSnippets(snippets: GithubSnippetConfig[]) {
  return snippets.map((snippet, order) => ({ ...snippet, order }));
}

export function useSnippetManager() {
  const [items, setItems] = useState<GithubSnippetConfig[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetchDashboardSnippets(controller.signal)
      .then((snippets) => {
        if (!controller.signal.aborted) {
          setItems(orderedSnippets(snippets));
        }
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setMessage(
          error instanceof Error
            ? error.message
            : "Unable to reach the code snippets API.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, []);

  function updateSnippet(
    id: string,
    field: SnippetField,
    value: string | boolean,
  ) {
    setItems((current) =>
      current.map((snippet) =>
        snippet.id === id ? { ...snippet, [field]: value } : snippet,
      ),
    );
  }

  function addSnippet() {
    const id = `snippet-${crypto.randomUUID()}`;
    setItems((current) =>
      orderedSnippets([
        ...current,
        {
          id,
          title: "",
          description: "",
          path: "",
          isActive: true,
          order: current.length,
        },
      ]),
    );
    setMessage("New snippet added. Fill in its details and save.");
  }

  function removeSnippet(id: string) {
    setItems((current) =>
      orderedSnippets(current.filter((snippet) => snippet.id !== id)),
    );
  }

  function moveSnippet(index: number, offset: -1 | 1) {
    const nextIndex = index + offset;
    if (nextIndex < 0 || nextIndex >= items.length) return;

    const next = [...items];
    [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
    setItems(orderedSnippets(next));
  }

  async function saveSnippets() {
    setIsSaving(true);
    setMessage("");

    try {
      const savedSnippets = await saveDashboardSnippets(items);
      setItems(orderedSnippets(savedSnippets));
      setMessage(
        "Snippet settings saved. The public showcase will refresh shortly.",
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to reach the code snippets API.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return {
    items,
    isLoading,
    isSaving,
    message,
    addSnippet,
    removeSnippet,
    moveSnippet,
    updateSnippet,
    saveSnippets,
  };
}
