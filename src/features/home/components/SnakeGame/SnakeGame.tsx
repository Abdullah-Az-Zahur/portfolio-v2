"use client";

import { FiX } from "react-icons/fi";
import FoodCounter from "./FoodCounter";
import SnakeBoard from "./SnakeBoard";
import SnakeControls from "./SnakeControls";
import { useSnakeGame } from "./useSnakeGame";

type SnakeGameProps = {
  onSkip: () => void;
};

export default function SnakeGame({ onSkip }: SnakeGameProps) {
  const { state, gameRef, start, setDirection } = useSnakeGame();
  const { snake, food, foodRemaining, status } = state;

  return (
    <div
      ref={gameRef}
      className="relative w-full max-w-[21rem] rounded-xl border border-[#102d3a] bg-[linear-gradient(135deg,rgba(43,100,91,0.97),rgba(34,66,100,0.96))] p-2.5 shadow-2xl shadow-cyan-950/30 sm:p-4 md:max-w-[29rem]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-lg border border-white/5"
      />
      <div className="relative mb-3 flex items-center justify-between gap-2 md:hidden">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-200">
            Portfolio / mini-game
          </p>
          <p className="mt-1 text-[11px] text-slate-200">
            A small interactive demo
          </p>
        </div>
        <button
          type="button"
          onClick={onSkip}
          className="shrink-0 rounded-md border border-slate-200/50 px-2.5 py-1.5 font-mono text-[10px] text-slate-100 transition hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300"
        >
          skip
        </button>
      </div>
      <div className="relative grid grid-cols-1 items-center gap-3 md:grid-cols-[minmax(0,1.1fr)_minmax(6rem,0.8fr)] sm:gap-4">
        <SnakeBoard
          snake={snake}
          food={food}
          foodRemaining={foodRemaining}
          status={status}
          onStart={start}
        />

        <div className="flex min-w-0 flex-col items-center py-1 text-center md:h-full md:items-stretch md:text-left">
          <p className="font-mono text-[10px] leading-4 text-slate-100 sm:text-xs sm:leading-5">
            {"// use keyboard"}
            <br />
            {"// arrows to play"}
          </p>

          <SnakeControls onDirection={setDirection} />

          <FoodCounter remaining={foodRemaining} />

          <button
            type="button"
            onClick={onSkip}
            className="mt-4 hidden items-center gap-1 self-end rounded-md border border-slate-200/70 px-2.5 py-1 font-mono text-[10px] text-slate-100 transition hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300 sm:px-3 sm:text-xs md:mt-auto md:inline-flex"
          >
            <FiX aria-hidden="true" className="h-3 w-3" />
            skip
          </button>
        </div>
      </div>
    </div>
  );
}
