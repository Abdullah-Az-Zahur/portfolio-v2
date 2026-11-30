"use client";

import SnippetManagerHeader from "./_components/SnippetManagerHeader";
import SnippetList from "./_components/SnippetList";
import { useSnippetManager } from "./_hooks/useSnippetManager";

export default function DashboardSnippetsPage() {
  const snippets = useSnippetManager();

  return (
    <div className="space-y-6">
      <SnippetManagerHeader
        count={snippets.items.length}
        isLoading={snippets.isLoading}
        isSaving={snippets.isSaving}
        onAdd={snippets.addSnippet}
        onSave={() => void snippets.saveSnippets()}
      />

      {snippets.message ? (
        <p
          role="status"
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300"
        >
          {snippets.message}
        </p>
      ) : null}

      <SnippetList
        items={snippets.items}
        isLoading={snippets.isLoading}
        onMove={snippets.moveSnippet}
        onRemove={snippets.removeSnippet}
        onUpdate={snippets.updateSnippet}
      />
    </div>
  );
}
