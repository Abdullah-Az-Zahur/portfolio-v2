import type { AboutEntry } from "../_types";

type AboutEntryResourceFieldProps = {
  entry: AboutEntry;
  onUpdate: (
    key: string,
    field: keyof AboutEntry,
    value: string | boolean,
  ) => void;
};

export default function AboutEntryResourceField({
  entry,
  onUpdate,
}: AboutEntryResourceFieldProps) {
  const resourceUrl = (entry.resourceUrl ?? "").trim();

  return (
    <div className="mt-3 space-y-3">
      <label
        htmlFor={`about-resource-${entry.key}`}
        className="block text-xs text-slate-500"
      >
        Certificate/resource URL
      </label>
      <input
        id={`about-resource-${entry.key}`}
        type="url"
        maxLength={2048}
        autoComplete="url"
        value={resourceUrl}
        onChange={(event) =>
          onUpdate(entry.key, "resourceUrl", event.target.value)
        }
        className="w-full rounded-xl border border-white/10 bg-[#0b1728] px-3 py-2 text-sm text-white"
      />
      {resourceUrl ? (
        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input
            type="checkbox"
            checked={entry.showResource ?? false}
            onChange={(event) =>
              onUpdate(entry.key, "showResource", event.target.checked)
            }
          />
          Show this resource on the public About page
        </label>
      ) : null}
    </div>
  );
}
