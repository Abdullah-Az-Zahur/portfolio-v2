"use client";

import { useState } from "react";
import Link from "next/link";
import { FiExternalLink, FiMessageCircle } from "react-icons/fi";
import type { RepositorySnippet } from "../types";
import HighlightedCode from "./HighlightedCode";

export default function GithubSnippetCard({
  snippet,
}: {
  snippet: RepositorySnippet;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const detailsId = `snippet-details-${snippet.id}`;

  return (
    <article className="overflow-hidden rounded-xl border border-white/10 bg-[#081524]/65 p-4 light:border-[#d7e0e9] light:bg-white/75">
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
            aria-controls={detailsId}
            onClick={() => setIsExpanded((expanded) => !expanded)}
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
          {snippet.language ?? "Source"}
        </span>
      </div>

      <HighlightedCode code={snippet.code} />

      {isExpanded ? (
        <div
          id={detailsId}
          className="mt-3 rounded-lg border border-white/5 bg-black/10 p-3 text-xs leading-5 text-[#93a7bd] light:border-slate-200 light:bg-slate-50 light:text-[#52657d]"
        >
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
      ) : null}
    </article>
  );
}
