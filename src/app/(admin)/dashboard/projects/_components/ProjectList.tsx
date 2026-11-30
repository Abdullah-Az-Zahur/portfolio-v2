"use client";

import { FiChevronDown, FiChevronUp, FiEdit3, FiSave } from "react-icons/fi";
import { DashboardProject } from "../_types";

type ProjectListProps = {
  projects: DashboardProject[];
  selectedId?: string;
  savingOrder: boolean;
  onSelect: (project: DashboardProject) => void;
  onMove: (index: number, direction: -1 | 1) => void;
  onDragStart: (id: string | null) => void;
  onDrop: (id: string) => void;
  onSaveOrder: () => void;
};

export default function ProjectList({
  projects,
  selectedId,
  savingOrder,
  onSelect,
  onMove,
  onDragStart,
  onDrop,
  onSaveOrder,
}: ProjectListProps) {
  return (
    <section
      aria-labelledby="current-projects-heading"
      className="rounded-3xl border border-white/10 bg-white/5 p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id="current-projects-heading"
          className="text-lg font-medium text-white"
        >
          Current projects ({projects.length})
        </h2>
        <button
          type="button"
          onClick={onSaveOrder}
          disabled={savingOrder || projects.length === 0}
          className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 px-3 py-2 text-xs text-cyan-200 transition hover:bg-cyan-400/10 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FiSave className="h-4 w-4" aria-hidden="true" />
          {savingOrder ? "Saving..." : "Save order"}
        </button>
      </div>
      {projects.length === 0 ? (
        <p className="mt-5 rounded-xl border border-dashed border-white/10 p-4 text-sm text-slate-400">
          No projects have been added yet.
        </p>
      ) : (
        <ol className="mt-5 max-h-155 space-y-3 overflow-y-auto pr-1">
          {projects.map((project, index) => (
            <li
              key={project._id ?? `${project.name}-${index}`}
              draggable={Boolean(project._id)}
              onDragStart={() => onDragStart(project._id ?? null)}
              onDragEnd={() => onDragStart(null)}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => onDrop(project._id ?? "")}
              className={`flex items-center gap-2 rounded-2xl border px-3 py-2 transition ${selectedId === project._id ? "border-cyan-400/40 bg-cyan-400/10" : "border-white/10 bg-[#0b1728]"}`}
            >
              <button
                type="button"
                onClick={() =>
                  onSelect({ ...project, skills: [...project.skills] })
                }
                aria-current={selectedId === project._id ? "true" : undefined}
                className="flex min-w-0 flex-1 items-center gap-3 py-1 text-left"
              >
                <span className="text-xs text-cyan-300">{index + 1}</span>
                <span className="min-w-0 flex-1 truncate text-sm text-slate-200">
                  {project.name}
                </span>
                <FiEdit3
                  className="h-4 w-4 text-slate-500"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={() => onMove(index, -1)}
                disabled={index === 0}
                aria-label={`Move ${project.name} up`}
                className="p-1 text-slate-400 hover:text-cyan-300 disabled:opacity-30"
              >
                <FiChevronUp aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onMove(index, 1)}
                disabled={index === projects.length - 1}
                aria-label={`Move ${project.name} down`}
                className="p-1 text-slate-400 hover:text-cyan-300 disabled:opacity-30"
              >
                <FiChevronDown aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
