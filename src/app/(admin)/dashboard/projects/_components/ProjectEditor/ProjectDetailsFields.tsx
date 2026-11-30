import type { DashboardProject, ProjectField } from "../../_types";

type ProjectDetailsFieldsProps = {
  project: DashboardProject;
  onChange: (field: ProjectField, value: string) => void;
};

export default function ProjectDetailsFields({
  project,
  onChange,
}: ProjectDetailsFieldsProps) {
  return (
    <>
      <label className="block space-y-2 text-sm text-slate-300">
        Project title
        <input
          value={project.name}
          onChange={(event) => onChange("name", event.target.value)}
          maxLength={100}
          required
          className="w-full rounded-xl border border-white/10 bg-[#0b1728] px-4 py-3 text-white outline-none focus:border-cyan-400/50"
        />
      </label>
      <label className="block space-y-2 text-sm text-slate-300">
        Description
        <textarea
          value={project.description}
          onChange={(event) => onChange("description", event.target.value)}
          rows={4}
          maxLength={2000}
          required
          className="w-full rounded-xl border border-white/10 bg-[#0b1728] px-4 py-3 text-white outline-none focus:border-cyan-400/50"
        />
      </label>
    </>
  );
}
