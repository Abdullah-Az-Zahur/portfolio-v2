import type { DashboardProject, ProjectField } from "../../_types";

type ProjectLinksFieldsProps = {
  project: DashboardProject;
  onChange: (field: ProjectField, value: string) => void;
};

const linkFields = [
  ["liveLink", "Live URL"],
  ["repoLink", "GitHub URL"],
] as const;

export default function ProjectLinksFields({
  project,
  onChange,
}: ProjectLinksFieldsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {linkFields.map(([field, label]) => (
        <label key={field} className="block space-y-2 text-sm text-slate-300">
          {label}
          <input
            type="url"
            value={project[field]}
            onChange={(event) => onChange(field, event.target.value)}
            maxLength={2048}
            className="w-full rounded-xl border border-white/10 bg-[#0b1728] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/50"
          />
        </label>
      ))}
      <label className="block space-y-2 text-sm text-slate-300">
        Display order
        <input
          type="number"
          min="0"
          step="1"
          value={project.order ?? 0}
          onChange={(event) => onChange("order", event.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#0b1728] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/50"
        />
      </label>
    </div>
  );
}
