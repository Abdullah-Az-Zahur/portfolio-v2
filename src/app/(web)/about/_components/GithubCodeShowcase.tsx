"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import hljs from "highlight.js/lib/common";
import Link from "next/link";
import { FiExternalLink, FiMessageCircle } from "react-icons/fi";

type RepositorySnippet = {
  id: string;
  title: string;
  description: string;
  path: string;
  language: string;
  url: string;
  code: string;
};

function HighlightedCode({ code }: { code: string }) {
  const highlightedCode = useMemo(() => hljs.highlightAuto(code).value, [code]);

  return (
    <pre className="snippet-code max-h-64 overflow-auto rounded-xl border border-white/10 bg-[#07111f] p-4 text-xs leading-5 text-slate-300 light:border-[#d7e0e9] light:bg-[#f8fafc] light:text-slate-700">
      <code dangerouslySetInnerHTML={{ __html: highlightedCode }} />
    </pre>
  );
}

export default function GithubCodeShowcase() {
  const [snippets, setSnippets] = useState<RepositorySnippet[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [error, setError] = useState("");
  const [expandedSnippets, setExpandedSnippets] = useState<Set<string>>(
    () => new Set(),
  );

  const fetchSnippets = useCallback(async (): Promise<RepositorySnippet[]> => {
    const response = await fetch("/api/github-snippets");
    const data = await response.json();
    if (!response.ok || !Array.isArray(data)) {
      throw new Error(data.message ?? "Unable to load code snippets.");
    }
    return data as RepositorySnippet[];
  }, []);

  useEffect(() => {
    let active = true;
    fetchSnippets()
      .then((data) => {
        if (!active) return;
        setSnippets(data);
        setStatus("ready");
      })
      .catch((loadError: unknown) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load code snippets.",
        );
        setStatus("error");
      });

    return () => {
      active = false;
    };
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

  return (
    <aside
      aria-labelledby="snippet-showcase-heading"
      className="min-w-0 border-t border-(--app-border-color) pt-6 light:border-[#cbd6e3] xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0"
    >
      <h2
        id="snippet-showcase-heading"
        className="mb-5 font-mono text-sm text-[#93a7bd] light:text-[#52657d]"
      >
        {"// Code from GitHub:"}
      </h2>

      {status === "loading" ? (
        <div role="status" className="space-y-5">
          {[0, 1].map((item) => (
            <div
              key={item}
              className="animate-pulse rounded-xl border border-(--app-border-color) p-4 light:border-[#cbd6e3]"
            >
              <div className="mb-4 h-3 w-1/3 rounded bg-white/10 light:bg-slate-200" />
              <div className="h-28 rounded-lg bg-white/5 light:bg-slate-100" />
            </div>
          ))}
          <span className="sr-only">Loading code from GitHub</span>
        </div>
      ) : status === "error" ? (
        <div role="alert" className="rounded-xl border border-rose-400/20 p-5">
          <p className="text-sm text-rose-300 light:text-rose-700">{error}</p>
          <button
            type="button"
            onClick={() => void retryLoading()}
            className="mt-3 text-sm text-cyan-300 underline underline-offset-4 light:text-cyan-700"
          >
            Try again
          </button>
        </div>
      ) : snippets.length === 0 ? (
        <div className="rounded-xl border border-dashed border-(--app-border-color) bg-white/[0.02] p-5 light:border-[#cbd6e3] light:bg-white/50">
          <p className="text-sm leading-6 text-[#93a7bd] light:text-[#52657d]">
            No repository snippets are available right now.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {snippets.map((snippet) => {
            const isExpanded = expandedSnippets.has(snippet.id);

            return (
              <article
                key={snippet.id}
                className="overflow-hidden rounded-xl border border-white/10 bg-[#081524]/65 p-4 light:border-[#d7e0e9] light:bg-white/75"
              >
                <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-700 text-xs font-semibold text-white light:bg-slate-200 light:text-slate-700"
                    >
                      GH
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-cyan-300 light:text-cyan-800">
                        {snippet.title}
                      </p>
                      <p className="text-[10px] text-[#607b96] light:text-[#64748b]">
                        Auto-updates from main
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedSnippets((current) => {
                          const next = new Set(current);
                          if (next.has(snippet.id)) next.delete(snippet.id);
                          else next.add(snippet.id);
                          return next;
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs text-[#b8c7d9] hover:text-white light:text-[#475569] light:hover:text-[#0f172a]"
                    >
                      <FiMessageCircle aria-hidden="true" />
                      Details
                    </button>
                    <Link
                      href={snippet.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#93a7bd] hover:text-cyan-300 light:text-[#64748b] light:hover:text-cyan-700"
                    >
                      View source <FiExternalLink aria-hidden="true" />
                    </Link>
                  </div>
                </header>

                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="truncate font-mono text-[11px] text-[#93a7bd] light:text-[#52657d]">
                    {snippet.path}
                  </p>
                  <span className="shrink-0 rounded-full bg-white/5 px-2 py-1 text-[10px] text-[#93a7bd] light:bg-slate-100 light:text-[#52657d]">
                    {snippet.language}
                  </span>
                </div>

                <HighlightedCode code={snippet.code} />

                {isExpanded && (
                  <div className="mt-3 rounded-lg border border-white/5 bg-black/10 p-3 text-xs leading-5 text-[#93a7bd] light:border-slate-200 light:bg-slate-50 light:text-[#52657d]">
                    <p>{snippet.description}</p>
                    <Link
                      href={snippet.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 light:text-cyan-700"
                    >
                      Open source file <FiExternalLink aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </aside>
  );
}
