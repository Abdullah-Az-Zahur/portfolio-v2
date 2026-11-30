"use client";

import { useEffect, useState } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiCode,
  FiPlus,
  FiSave,
  FiTrash2,
} from "react-icons/fi";

type ManagedSnippet = {
  id: string;
  title: string;
  description: string;
  path: string;
  isActive: boolean;
  order: number;
};

function orderedSnippets(snippets: ManagedSnippet[]) {
  return snippets.map((snippet, order) => ({ ...snippet, order }));
}

export default function DashboardSnippetsPage() {
  const [snippets, setSnippets] = useState<ManagedSnippet[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadSnippets() {
      try {
        const response = await fetch("/api/dashboard/github-snippets");
        const data = await response.json();
        if (!response.ok || !Array.isArray(data.snippets)) {
          setMessage(data.message ?? "Unable to load code snippets.");
          return;
        }
        setSnippets(orderedSnippets(data.snippets));
      } catch {
        setMessage("Unable to reach the code snippets API.");
      } finally {
        setLoading(false);
      }
    }

    void loadSnippets();
  }, []);

  function updateSnippet(
    id: string,
    field: "title" | "description" | "path" | "isActive",
    value: string | boolean,
  ) {
    setSnippets((current) =>
      current.map((snippet) =>
        snippet.id === id ? { ...snippet, [field]: value } : snippet,
      ),
    );
  }

  function addSnippet() {
    const id = `snippet-${crypto.randomUUID()}`;
    setSnippets((current) =>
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
    setSnippets((current) =>
      orderedSnippets(current.filter((snippet) => snippet.id !== id)),
    );
  }

  function moveSnippet(index: number, offset: -1 | 1) {
    const nextIndex = index + offset;
    if (nextIndex < 0 || nextIndex >= snippets.length) return;

    const next = [...snippets];
    [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
    setSnippets(orderedSnippets(next));
  }

  async function saveSnippets() {
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch("/api/dashboard/github-snippets", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ snippets }),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message ?? "Unable to save code snippets.");
        return;
      }

      setSnippets(orderedSnippets(data.snippets));
      setMessage(
        "Snippet settings saved. The public showcase will refresh shortly.",
      );
    } catch {
      setMessage("Unable to reach the code snippets API.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <FiCode className="h-5 w-5 text-cyan-300" />
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">
                GitHub showcase
              </p>
              <h1 className="mt-1 text-2xl font-semibold text-white">
                Manage code snippets
              </h1>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={addSnippet}
              disabled={loading || snippets.length >= 12}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FiPlus className="h-4 w-4" />
              Add snippet
            </button>
            <button
              type="button"
              onClick={() => void saveSnippets()}
              disabled={loading || saving}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FiSave className="h-4 w-4" />
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-400">
          Choose which source files appear on About, edit their descriptions,
          enable or hide them, and change their order. Code is fetched from the
          public <code className="text-cyan-200">main</code> branch, so source
          changes appear automatically after they are pushed.
        </p>
        <p className="mt-2 text-xs leading-5 text-slate-500">
          Use a path under <code>src/</code> ending in .ts, .tsx, .js, .jsx,
          .py, .php, .go, .rs, .java, or .css. Maximum 12 snippets.
        </p>
      </section>

      {message && (
        <p
          role="status"
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300"
        >
          {message}
        </p>
      )}

      {loading ? (
        <p role="status" className="text-sm text-slate-400">
          Loading snippet settings...
        </p>
      ) : snippets.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 p-8 text-center text-sm text-slate-400">
          No snippets configured. Add one to start the showcase.
        </div>
      ) : (
        <div className="space-y-4">
          {snippets.map((snippet, index) => (
            <article
              key={snippet.id}
              className="rounded-2xl border border-white/10 bg-[#081524] p-5"
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <p className="text-sm font-medium text-slate-200">
                  Snippet {index + 1}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Move snippet ${index + 1} up`}
                    onClick={() => moveSnippet(index, -1)}
                    disabled={index === 0}
                    className="rounded-lg border border-white/10 p-2 text-slate-300 hover:border-cyan-400/40 disabled:opacity-40"
                  >
                    <FiArrowUp aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Move snippet ${index + 1} down`}
                    onClick={() => moveSnippet(index, 1)}
                    disabled={index === snippets.length - 1}
                    className="rounded-lg border border-white/10 p-2 text-slate-300 hover:border-cyan-400/40 disabled:opacity-40"
                  >
                    <FiArrowDown aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove snippet ${index + 1}`}
                    onClick={() => removeSnippet(snippet.id)}
                    className="rounded-lg border border-rose-400/20 p-2 text-rose-300 hover:bg-rose-400/10"
                  >
                    <FiTrash2 aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-400">
                  Title
                  <input
                    value={snippet.title}
                    onChange={(event) =>
                      updateSnippet(snippet.id, "title", event.target.value)
                    }
                    maxLength={120}
                    className="w-full rounded-xl border border-white/10 bg-[#07111f] px-3 py-2.5 text-slate-100 outline-none focus:border-cyan-400/50"
                  />
                </label>
                <label className="space-y-2 text-sm text-slate-400">
                  Repository file path
                  <input
                    value={snippet.path}
                    onChange={(event) =>
                      updateSnippet(snippet.id, "path", event.target.value)
                    }
                    placeholder="src/lib/example.ts"
                    className="w-full rounded-xl border border-white/10 bg-[#07111f] px-3 py-2.5 font-mono text-sm text-slate-100 outline-none focus:border-cyan-400/50"
                  />
                </label>
                <label className="space-y-2 text-sm text-slate-400 md:col-span-2">
                  Description
                  <textarea
                    value={snippet.description}
                    onChange={(event) =>
                      updateSnippet(
                        snippet.id,
                        "description",
                        event.target.value,
                      )
                    }
                    maxLength={500}
                    rows={3}
                    className="w-full resize-y rounded-xl border border-white/10 bg-[#07111f] px-3 py-2.5 text-slate-100 outline-none focus:border-cyan-400/50"
                  />
                </label>
              </div>

              <label className="mt-4 inline-flex items-center gap-2 text-sm text-slate-300">
                <input
                  type="checkbox"
                  checked={snippet.isActive}
                  onChange={(event) =>
                    updateSnippet(snippet.id, "isActive", event.target.checked)
                  }
                  className="h-4 w-4 accent-cyan-400"
                />
                Show this snippet on About
              </label>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
