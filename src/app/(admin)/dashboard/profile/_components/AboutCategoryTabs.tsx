import type { AboutCategory } from "../_types";

type AboutCategoryTabsProps = {
  categories: AboutCategory[];
  activeCategory: string;
  onSelect: (category: string) => void;
};

export default function AboutCategoryTabs({
  categories,
  activeCategory,
  onSelect,
}: AboutCategoryTabsProps) {
  return (
    <nav
      aria-label="About content categories"
      className="grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-white/5 p-2"
    >
      {categories.map((category) => {
        const isActive = activeCategory === category.id;

        return (
          <button
            key={category.id}
            type="button"
            aria-current={isActive ? "page" : undefined}
            onClick={() => onSelect(category.id)}
            className={`rounded-xl px-3 py-3 text-sm transition ${
              isActive
                ? "bg-cyan-400 text-slate-950"
                : "text-slate-300 hover:bg-white/10"
            }`}
          >
            {category.label}
          </button>
        );
      })}
    </nav>
  );
}
