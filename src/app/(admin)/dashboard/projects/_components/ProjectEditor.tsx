"use client";

import type { FormEvent } from "react";
import { FiEdit3, FiTrash2 } from "react-icons/fi";
import type {
  DashboardProject,
  ProjectField,
  ProjectSkillOption,
} from "../_types";
import ProjectDetailsFields from "./ProjectEditor/ProjectDetailsFields";
import ProjectImageField from "./ProjectEditor/ProjectImageField";
import ProjectLinksFields from "./ProjectEditor/ProjectLinksFields";
import ProjectSkillSelector from "./ProjectEditor/ProjectSkillSelector";

type ProjectEditorProps = {
  selected: DashboardProject;
  projectSkills: ProjectSkillOption[];
  message: string;
  saving: boolean;
  uploading: boolean;
  onFieldChange: (field: ProjectField, value: string) => void;
  onSkillToggle: (skill: string) => void;
  onSave: (event: FormEvent<HTMLFormElement>) => void;
  onDelete: () => void;
  onUpload: (file: File) => void;
};

export default function ProjectEditor({
  selected,
  projectSkills,
  message,
  saving,
  uploading,
  onFieldChange,
  onSkillToggle,
  onSave,
  onDelete,
  onUpload,
}: ProjectEditorProps) {
  return (
    <section
      aria-labelledby="project-editor-heading"
      className="rounded-3xl border border-white/10 bg-white/5 p-6"
    >
      <div className="flex items-center gap-3">
        <FiEdit3 className="h-5 w-5 text-cyan-300" aria-hidden="true" />
        <h2
          id="project-editor-heading"
          className="text-lg font-medium text-white"
        >
          Project editor
        </h2>
      </div>
      <form className="mt-5 space-y-4" onSubmit={onSave}>
        <ProjectDetailsFields project={selected} onChange={onFieldChange} />
        <ProjectLinksFields project={selected} onChange={onFieldChange} />
        <ProjectImageField
          project={selected}
          uploading={uploading}
          onChange={onFieldChange}
          onUpload={onUpload}
        />
        <ProjectSkillSelector
          selectedSkills={selected.skills}
          skills={projectSkills}
          onToggle={onSkillToggle}
        />
        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            disabled={saving || uploading}
            className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save project"}
          </button>
          {selected._id ? (
            <button
              type="button"
              onClick={onDelete}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-400/30 px-5 py-3 text-sm text-rose-200 transition hover:bg-rose-400/10"
            >
              <FiTrash2 className="h-4 w-4" aria-hidden="true" /> Delete
            </button>
          ) : null}
        </div>
        {message ? (
          <p role="status" aria-live="polite" className="text-sm text-cyan-200">
            {message}
          </p>
        ) : null}
      </form>
    </section>
  );
}
