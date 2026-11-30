import type { FormEvent } from "react";
import ColorPicker from "./ColorPicker";
import IconPicker from "./IconPicker";
import IdentityFields from "./NewAboutItemFields/IdentityFields";
import PlacementFields from "./NewAboutItemFields/PlacementFields";
import ResourceFields from "./NewAboutItemFields/ResourceFields";
import type { AboutCategory, NewAboutItem } from "../_types";

type AboutItemFormProps = {
  categories: AboutCategory[];
  selectedCategory?: AboutCategory;
  item: NewAboutItem;
  isSaving: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onChange: <K extends keyof NewAboutItem>(
    field: K,
    value: NewAboutItem[K],
  ) => void;
};

export default function AboutItemForm({
  categories,
  selectedCategory,
  item,
  isSaving,
  onSubmit,
  onChange,
}: AboutItemFormProps) {
  return (
    <form
      id="create-about-item-form"
      onSubmit={onSubmit}
      className="space-y-4 rounded-3xl border border-cyan-400/30 bg-cyan-400/5 p-6"
    >
      <h2 className="text-lg font-medium text-white">Create About item</h2>

      <div className="grid gap-4 md:grid-cols-2">
        <PlacementFields
          categories={categories}
          selectedCategory={selectedCategory}
          item={item}
          onChange={onChange}
        />
        <IdentityFields item={item} onChange={onChange} />
      </div>

      <label className="block space-y-2 text-sm text-slate-300">
        Content
        <textarea
          required
          maxLength={10000}
          rows={5}
          value={item.content}
          onChange={(event) => onChange("content", event.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#0b1728] px-3 py-3 text-white"
        />
      </label>

      <div className="grid gap-4 md:grid-cols-3">
        <IconPicker
          value={item.iconKey}
          onChange={(value) => onChange("iconKey", value)}
        />
        <ColorPicker
          value={item.color}
          onChange={(value) => onChange("color", value)}
        />
        <ResourceFields item={item} onChange={onChange} />
      </div>

      <button
        type="submit"
        disabled={isSaving || categories.length === 0}
        className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-medium text-slate-950 disabled:opacity-50"
      >
        {isSaving ? "Adding..." : "Add item"}
      </button>
    </form>
  );
}
