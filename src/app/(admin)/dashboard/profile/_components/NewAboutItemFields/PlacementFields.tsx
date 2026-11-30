import type { AboutCategory, NewAboutItem } from "../../_types";

type PlacementFieldsProps = {
  categories: AboutCategory[];
  selectedCategory?: AboutCategory;
  item: NewAboutItem;
  onChange: <K extends keyof NewAboutItem>(
    field: K,
    value: NewAboutItem[K],
  ) => void;
};

export default function PlacementFields({
  categories,
  selectedCategory,
  item,
  onChange,
}: PlacementFieldsProps) {
  return (
    <>
      <label className="space-y-2 text-sm text-slate-300">
        Category
        <select
          required
          value={item.category}
          onChange={(event) => {
            const category = categories.find(
              (option) => option.id === event.target.value,
            );
            onChange("category", event.target.value);
            onChange("group", category?.groups[0]?.id ?? "");
          }}
          className="w-full rounded-xl border border-white/10 bg-[#0b1728] px-3 py-3 text-white"
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.label}
            </option>
          ))}
        </select>
      </label>

      <label className="space-y-2 text-sm text-slate-300">
        Group
        <select
          required
          value={item.group}
          onChange={(event) => onChange("group", event.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#0b1728] px-3 py-3 text-white"
        >
          {(selectedCategory?.groups ?? []).map((group) => (
            <option key={group.id} value={group.id}>
              {group.label}
            </option>
          ))}
        </select>
      </label>
    </>
  );
}
