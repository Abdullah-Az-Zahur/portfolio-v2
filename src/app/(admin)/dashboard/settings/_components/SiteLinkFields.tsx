import {
  urlSiteLinkKeys,
  type EditableSiteLinkKey,
  type EditableSiteLinks,
} from "@/shared/data/siteLinks";

type SiteLinkFieldsProps = {
  values: EditableSiteLinks | null;
  disabled: boolean;
  onChange: (key: EditableSiteLinkKey, value: string) => void;
};

const fields = [
  ["github", "GitHub URL"],
  ["linkedin", "LinkedIn URL"],
  ["facebook", "Facebook URL"],
  ["youtube", "YouTube URL"],
  ["twitter", "X/Twitter URL"],
  ["instagram", "Instagram URL"],
  ["resume", "Resume URL"],
  ["cv", "CV URL"],
  ["email", "Contact email"],
  ["phone", "Contact phone"],
] as const satisfies readonly (readonly [EditableSiteLinkKey, string])[];

const urlFields = new Set<EditableSiteLinkKey>(urlSiteLinkKeys);

export default function SiteLinkFields({
  values,
  disabled,
  onChange,
}: SiteLinkFieldsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {fields.map(([key, label]) => (
        <label key={key} className="space-y-2 text-sm text-slate-300">
          <span>{label}</span>
          <input
            type={
              key === "email"
                ? "email"
                : key === "phone"
                  ? "tel"
                  : urlFields.has(key)
                    ? "url"
                    : "text"
            }
            value={values?.[key] ?? ""}
            disabled={disabled}
            maxLength={key === "email" ? 254 : key === "phone" ? 32 : 2048}
            onChange={(event) => onChange(key, event.target.value)}
            required
            className="w-full rounded-xl border border-white/10 bg-[#0b1728] px-4 py-3 text-white transition focus:border-cyan-400/60 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-cyan-300"
          />
        </label>
      ))}
    </div>
  );
}
