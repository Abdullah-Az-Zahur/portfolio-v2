import type { NewAboutItem } from "../../_types";

type ResourceFieldsProps = {
  item: NewAboutItem;
  onChange: <K extends keyof NewAboutItem>(
    field: K,
    value: NewAboutItem[K],
  ) => void;
};

export default function ResourceFields({
  item,
  onChange,
}: ResourceFieldsProps) {
  return (
    <div className="space-y-3">
      <label
        htmlFor="new-about-resource-url"
        className="block text-sm text-slate-300"
      >
        Certificate/resource URL
      </label>
      <input
        id="new-about-resource-url"
        type="url"
        maxLength={2048}
        autoComplete="url"
        value={item.resourceUrl ?? ""}
        onChange={(event) => onChange("resourceUrl", event.target.value)}
        className="w-full rounded-xl border border-white/10 bg-[#0b1728] px-3 py-3 text-white"
      />
      <label className="flex items-center gap-2 text-sm text-slate-300">
        <input
          type="checkbox"
          checked={item.showResource ?? false}
          onChange={(event) => onChange("showResource", event.target.checked)}
        />
        Show on public About page
      </label>
    </div>
  );
}
