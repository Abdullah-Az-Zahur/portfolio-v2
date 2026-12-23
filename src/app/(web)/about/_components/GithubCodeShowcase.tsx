"use client";

import GithubSnippetCard from "./github-code-showcase/components/GithubSnippetCard";
import { useGithubSnippets } from "./github-code-showcase/useGithubSnippets";

export default function GithubCodeShowcase() {
  const { snippets, status, error, retryLoading } = useGithubSnippets();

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
              className="animate-pulse rounded-xl border border-(--app-border-color) p-4 light:border-[#cbd6e3] motion-reduce:animate-none"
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
        <div className="rounded-xl border border-dashed border-(--app-border-color) bg-white/2 p-5 light:border-[#cbd6e3] light:bg-white/50">
          <p className="text-sm leading-6 text-[#93a7bd] light:text-[#52657d]">
            No repository snippets are available right now.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {snippets.map((snippet) => (
            <GithubSnippetCard key={snippet.id} snippet={snippet} />
          ))}
        </div>
      )}
    </aside>
  );
}
