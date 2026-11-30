import type { NewAboutItem } from "../../_types";

type IdentityFieldsProps = {
  item: NewAboutItem;
  onChange: <K extends keyof NewAboutItem>(
    field: K,
    value: NewAboutItem[K],
  ) => void;
};

export default function IdentityFields({
  item,
  onChange,
}: IdentityFieldsProps) {
  return (
    <>
      <label className="space-y-2 text-sm text-slate-300">
        Item key
        <input
          required
          maxLength={100}
          pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
          title="Use lowercase letters, numbers, and single hyphens."
          value={item.key}
          onChange={(event) =>
            onChange(
              "key",
              event.target.value
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, ""),
            )
          }
          aria-describedby="about-item-key-help"
          className="w-full rounded-xl border border-white/10 bg-[#0b1728] px-3 py-3 text-white"
        />
        <span id="about-item-key-help" className="block text-xs text-slate-500">
          Permanent unique ID. Use lowercase words with hyphens, for example
          ai-data-science.
        </span>
      </label>

      <label className="space-y-2 text-sm text-slate-300">
        Label
        <input
          required
          maxLength={120}
          value={item.label}
          onChange={(event) => onChange("label", event.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#0b1728] px-3 py-3 text-white"
        />
        <span className="block text-xs text-slate-500">
          The readable name visitors will see in the About sidebar.
        </span>
      </label>
    </>
  );
}
