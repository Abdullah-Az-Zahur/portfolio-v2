import { aboutColorOptions } from "@/shared/data/aboutIconOptions";

type ColorPickerProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <fieldset className="space-y-2 text-sm text-slate-300">
      <legend>Color</legend>
      <div className="flex flex-wrap gap-2">
        {aboutColorOptions.map((option) => {
          const isSelected = value === option.value;

          return (
            <button
              key={option.value}
              type="button"
              title={option.label}
              aria-label={option.label}
              aria-pressed={isSelected}
              onClick={() => onChange(option.value)}
              className={`h-8 w-8 rounded-full border-2 ${option.borderClassName} ${option.backgroundClassName} ${
                isSelected
                  ? "ring-2 ring-white ring-offset-2 ring-offset-[#0b1728]"
                  : "border-transparent"
              }`}
            />
          );
        })}
      </div>
    </fieldset>
  );
}
