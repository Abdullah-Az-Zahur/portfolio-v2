import { FiArrowDown, FiArrowUp, FiTrash2 } from "react-icons/fi";
import type { GithubSnippetConfig } from "@/shared/data/githubSnippets";

type SnippetField = "title" | "description" | "path" | "isActive";

type SnippetCardProps = {
  snippet: GithubSnippetConfig;
  index: number;
  count: number;
  onMove: (index: number, offset: -1 | 1) => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, field: SnippetField, value: string | boolean) => void;
};

export default function SnippetCard({
  snippet,
  index,
  count,
  onMove,
  onRemove,
  onUpdate,
}: SnippetCardProps) {
  return (
    <article className="rounded-2xl border border-white/10 bg-[#081524] p-5">
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-slate-200">
          Snippet {index + 1}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={`Move snippet ${index + 1} up`}
            onClick={() => onMove(index, -1)}
            disabled={index === 0}
            className="rounded-lg border border-white/10 p-2 text-slate-300 hover:border-cyan-400/40 disabled:opacity-40"
          >
            <FiArrowUp aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={`Move snippet ${index + 1} down`}
            onClick={() => onMove(index, 1)}
            disabled={index === count - 1}
            className="rounded-lg border border-white/10 p-2 text-slate-300 hover:border-cyan-400/40 disabled:opacity-40"
          >
            <FiArrowDown aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={`Remove snippet ${index + 1}`}
            onClick={() => onRemove(snippet.id)}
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
              onUpdate(snippet.id, "title", event.target.value)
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
              onUpdate(snippet.id, "path", event.target.value)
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
              onUpdate(snippet.id, "description", event.target.value)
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
            onUpdate(snippet.id, "isActive", event.target.checked)
          }
          className="h-4 w-4 accent-cyan-400"
        />
        Show this snippet on About
      </label>
    </article>
  );
}
