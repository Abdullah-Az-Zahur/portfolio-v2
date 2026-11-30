import type { ChangeEvent } from "react";
import type { DashboardProject, ProjectField } from "../../_types";

type ProjectImageFieldProps = {
  project: DashboardProject;
  uploading: boolean;
  onChange: (field: ProjectField, value: string) => void;
  onUpload: (file: File) => void;
};

export default function ProjectImageField({
  project,
  uploading,
  onChange,
  onUpload,
}: ProjectImageFieldProps) {
  function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) onUpload(file);
    event.target.value = "";
  }

  return (
    <div className="space-y-3">
      <label className="block space-y-2 text-sm text-slate-300">
        Image path or URL
        <input
          type="text"
          value={project.image}
          onChange={(event) => onChange("image", event.target.value)}
          maxLength={2048}
          className="w-full rounded-xl border border-white/10 bg-[#0b1728] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/50"
        />
      </label>
      <label className="block space-y-2 text-sm text-slate-300">
        Upload project image
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          disabled={uploading}
          onChange={handleUpload}
          className="w-full rounded-xl border border-white/10 bg-[#0b1728] px-4 py-3 text-sm text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-cyan-400 file:px-3 file:py-2 file:text-sm file:text-slate-950"
        />
        <span className="text-xs text-slate-500">
          {uploading
            ? "Uploading to Cloudinary..."
            : "PNG, JPG, WEBP up to 5 MB"}
        </span>
      </label>
      {project.image ? (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1728]">
          <div
            className="aspect-video bg-cover bg-center"
            style={{ backgroundImage: `url("${project.image}")` }}
            role="img"
            aria-label={`${project.name || "Project"} preview`}
          />
        </div>
      ) : null}
    </div>
  );
}
