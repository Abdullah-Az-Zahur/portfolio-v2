import SnippetCard from "./SnippetCard";
import type { GithubSnippetConfig } from "@/shared/data/githubSnippets";

type SnippetField = "title" | "description" | "path" | "isActive";

type SnippetListProps = {
  items: GithubSnippetConfig[];
  isLoading: boolean;
  onMove: (index: number, offset: -1 | 1) => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, field: SnippetField, value: string | boolean) => void;
};

export default function SnippetList({
  items,
  isLoading,
  onMove,
  onRemove,
  onUpdate,
}: SnippetListProps) {
  if (isLoading) {
    return (
      <p role="status" className="text-sm text-slate-400">
        Loading snippet settings...
      </p>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/15 p-8 text-center text-sm text-slate-400">
        No snippets configured. Add one to start the showcase.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((snippet, index) => (
        <SnippetCard
          key={snippet.id}
          snippet={snippet}
          index={index}
          count={items.length}
          onMove={onMove}
          onRemove={onRemove}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}
