import { aboutIconOptions } from "@/shared/data/aboutIconOptions";

type IconPickerProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function IconPicker({ value, onChange }: IconPickerProps) {
  return (
    <fieldset className="space-y-2 text-sm text-slate-300">
      <legend>Icon</legend>
      <div className="grid grid-cols-5 gap-2">
        {Object.entries(aboutIconOptions).map(([key, option]) => {
          const Icon = option.icon;
          const isSelected = value === key;

          return (
            <button
              key={key}
              type="button"
              title={option.label}
              aria-label={option.label}
              aria-pressed={isSelected}
              onClick={() => onChange(key)}
              className={`grid place-items-center rounded-xl border p-3 text-lg transition ${
                isSelected
                  ? "border-cyan-400 bg-cyan-400/15 text-cyan-200"
                  : "border-white/10 bg-[#0b1728] text-slate-400 hover:border-cyan-400/40"
              }`}
            >
              <Icon aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
