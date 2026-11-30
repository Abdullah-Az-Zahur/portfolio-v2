import { FiChevronDown } from "react-icons/fi";
import AboutEntryCard from "./AboutEntryCard";
import type { AboutCategory, AboutEntry } from "../_types";

type AboutCategoryEditorProps = {
  category: AboutCategory;
  savingKey: string | null;
  onUpdateEntry: (
    key: string,
    field: keyof AboutEntry,
    value: string | boolean,
  ) => void;
  onSaveEntry: (entry: AboutEntry) => void;
  onDeleteEntry: (key: string) => void;
};

export default function AboutCategoryEditor({
  category,
  savingKey,
  onUpdateEntry,
  onSaveEntry,
  onDeleteEntry,
}: AboutCategoryEditorProps) {
  return (
    <section
      aria-labelledby={`about-category-${category.id}`}
      className="rounded-3xl border border-white/10 bg-white/5 p-6"
    >
      <details open>
        <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium text-white focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-cyan-300">
          <h2 id={`about-category-${category.id}`}>{category.label}</h2>
          <FiChevronDown aria-hidden="true" className="text-cyan-300" />
        </summary>

        <div className="mt-5 space-y-4 border-l border-white/10 pl-4">
          {category.groups.map((group) => (
            <details
              key={group.id}
              open
              className="rounded-2xl border border-white/10 bg-[#0b1728] p-4"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-cyan-200 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-cyan-300">
                <h3>{group.label}</h3>
                <FiChevronDown aria-hidden="true" />
              </summary>
              <div className="mt-4 space-y-4">
                {group.items.map((entry) => (
                  <AboutEntryCard
                    key={entry.key}
                    entry={entry}
                    isSaving={savingKey === entry.key}
                    onUpdate={onUpdateEntry}
                    onSave={onSaveEntry}
                    onDelete={onDeleteEntry}
                  />
                ))}
              </div>
            </details>
          ))}
        </div>
      </details>
    </section>
  );
}
