import { FiCode, FiPlus, FiSave } from "react-icons/fi";

type SnippetManagerHeaderProps = {
  count: number;
  isLoading: boolean;
  isSaving: boolean;
  onAdd: () => void;
  onSave: () => void;
};

export default function SnippetManagerHeader({
  count,
  isLoading,
  isSaving,
  onAdd,
  onSave,
}: SnippetManagerHeaderProps) {
  return (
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
            onClick={onAdd}
            disabled={isLoading || count >= 12}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FiPlus className="h-4 w-4" />
            Add snippet
          </button>
          <button
            type="button"
            onClick={onSave}
            disabled={isLoading || isSaving}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FiSave className="h-4 w-4" />
            {isSaving ? "Saving..." : "Save changes"}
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
        Use a path under <code>src/</code> ending in .ts, .tsx, .js, .jsx, .py,
        .php, .go, .rs, .java, or .css. Maximum 12 snippets.
      </p>
    </section>
  );
}
