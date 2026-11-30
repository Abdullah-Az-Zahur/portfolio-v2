import { TOTAL_FOOD } from "./gameLogic";

type FoodCounterProps = {
  remaining: number;
};

export default function FoodCounter({ remaining }: FoodCounterProps) {
  return (
    <div className="mt-0 md:mt-5">
      <p className="font-mono text-[11px] leading-5 text-slate-100 sm:text-xs light:text-slate-700">
        {"// food left"}
      </p>
      <div
        role="img"
        aria-label={`${remaining} of ${TOTAL_FOOD} food items remaining`}
        className="mx-auto mt-2 grid w-fit grid-cols-5 gap-x-2 gap-y-2 md:mx-0"
      >
        {Array.from({ length: TOTAL_FOOD }, (_, index) => (
          <span
            key={index}
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              index < remaining
                ? "bg-emerald-300 shadow-[0_0_7px_rgba(110,231,183,0.8)] light:bg-teal-600 light:shadow-[0_0_7px_rgba(13,148,136,0.4)]"
                : "bg-emerald-300/15 light:bg-slate-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
