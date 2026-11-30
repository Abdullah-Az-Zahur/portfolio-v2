import { FiSave, FiTrash2 } from "react-icons/fi";
import {
  aboutColorClass,
  aboutIconOptions,
} from "@/shared/data/aboutIconOptions";
import ColorPicker from "./ColorPicker";
import IconPicker from "./IconPicker";
import AboutEntryResourceField from "./AboutEntryResourceField";
import AboutEntryResourceLinks from "./AboutEntryResourceLinks";
import type { AboutEntry } from "../_types";

type AboutEntryCardProps = {
  entry: AboutEntry;
  isSaving: boolean;
  onUpdate: (
    key: string,
    field: keyof AboutEntry,
    value: string | boolean,
  ) => void;
  onSave: (entry: AboutEntry) => void;
  onDelete: (key: string) => void;
};

function isAboutIconKey(value: string): value is keyof typeof aboutIconOptions {
  return Object.prototype.hasOwnProperty.call(aboutIconOptions, value);
}

export default function AboutEntryCard({
  entry,
  isSaving,
  onUpdate,
  onSave,
  onDelete,
}: AboutEntryCardProps) {
  const iconOption = isAboutIconKey(entry.iconKey)
    ? aboutIconOptions[entry.iconKey]
    : aboutIconOptions.user;
  const resourceUrl = (entry.resourceUrl ?? "").trim();

  return (
    <article
      aria-labelledby={`about-entry-${entry.key}`}
      className="rounded-2xl border border-white/10 bg-white/5 p-4"
    >
      <header className="flex items-center justify-between gap-3">
        <h3
          id={`about-entry-${entry.key}`}
          className="flex items-center gap-2 text-sm font-medium text-white"
        >
          <iconOption.icon
            aria-hidden="true"
            className={aboutColorClass(entry.color)}
          />
          {entry.label}
        </h3>
        <button
          type="button"
          onClick={() => onDelete(entry.key)}
          className="rounded-lg p-2 text-rose-300 hover:bg-rose-400/10 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-rose-300"
          aria-label={`Delete ${entry.label}`}
        >
          <FiTrash2 aria-hidden="true" />
        </button>
      </header>

      <label htmlFor={`about-content-${entry.key}`} className="sr-only">
        Content for {entry.label}
      </label>
      <textarea
        id={`about-content-${entry.key}`}
        value={entry.content}
        onChange={(event) => onUpdate(entry.key, "content", event.target.value)}
        maxLength={10000}
        rows={5}
        className="mt-3 w-full resize-y rounded-xl border border-white/10 bg-[#0b1728] px-3 py-3 text-sm leading-6 text-slate-300 outline-none focus:border-cyan-400/50"
      />

      <div className="mt-3 grid gap-4 md:grid-cols-2">
        <IconPicker
          value={entry.iconKey}
          onChange={(value) => onUpdate(entry.key, "iconKey", value)}
        />
        <ColorPicker
          value={entry.color}
          onChange={(value) => onUpdate(entry.key, "color", value)}
        />
      </div>

      <AboutEntryResourceField entry={entry} onUpdate={onUpdate} />

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onSave(entry)}
          disabled={isSaving}
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 text-sm font-medium text-slate-950 disabled:opacity-50"
        >
          <FiSave aria-hidden="true" />
          {isSaving ? "Saving..." : "Save item"}
        </button>
        <AboutEntryResourceLinks
          label={entry.label}
          resourceUrl={resourceUrl}
          showResource={entry.showResource ?? false}
        />
      </div>
    </article>
  );
}
