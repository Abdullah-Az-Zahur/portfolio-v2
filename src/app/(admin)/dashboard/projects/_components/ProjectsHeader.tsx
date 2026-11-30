"use client";

import { FiFolderPlus, FiPlus } from "react-icons/fi";

type ProjectsHeaderProps = {
  projectCount: number;
  onCreate: () => void;
};

export default function ProjectsHeader({
  projectCount,
  onCreate,
}: ProjectsHeaderProps) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <FiFolderPlus className="h-5 w-5 text-cyan-300" aria-hidden="true" />
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">
              Projects CMS
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-white">
              Create, edit, and sort projects
            </h1>
          </div>
        </div>
        <button
          type="button"
          onClick={onCreate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
        >
          <FiPlus className="h-4 w-4" aria-hidden="true" /> New project
        </button>
      </div>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">
        {projectCount
          ? "Existing project values are loaded first. Saved changes use MongoDB without changing the public card design."
          : "Add a project to begin building your public portfolio catalog."}
      </p>
    </section>
  );
}
