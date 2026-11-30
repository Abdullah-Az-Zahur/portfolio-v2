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
      className="relative w-full max-w-84 rounded-xl border border-[#102d3a] bg-[linear-gradient(135deg,rgba(43,100,91,0.97),rgba(34,66,100,0.96))] p-2 shadow-2xl shadow-cyan-950/30 transition-colors sm:p-4 md:max-w-116 [@media(max-height:500px)]:p-1 light:border-slate-300 light:bg-[linear-gradient(135deg,#e7f5f2,#eaf0fb)] light:shadow-slate-300/50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-lg border border-white/5 light:border-slate-900/10"
      />
      <div className="relative mb-2 md:hidden [@media(max-height:780px)]:hidden">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-200 light:text-teal-800">
            Portfolio / mini-game
          </p>
          <p className="mt-1 text-[11px] text-slate-200 light:text-slate-600">
            A small interactive demo
          </p>
        </div>
      </div>
      <div className="relative mb-2 hidden items-center justify-between gap-2 md:hidden [@media(max-height:780px)]:flex [@media(max-height:500px)]:mb-1">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-200 light:text-teal-800">
          Portfolio / mini-game
        </p>
        <FoodCounter remaining={foodRemaining} />
      </div>
      <div className="relative mb-2 md:hidden [@media(max-height:780px)]:hidden">
        <FoodCounter remaining={foodRemaining} />
      </div>
      <div className="relative grid grid-cols-1 items-center gap-2 md:grid-cols-[minmax(0,1.1fr)_minmax(6rem,0.8fr)] sm:gap-4 [@media(max-height:780px)]:gap-1">
        <SnakeBoard
          snake={snake}
          food={food}
          foodRemaining={foodRemaining}
          status={status}
          onStart={start}
        />

        <div className="flex min-w-0 flex-col items-center py-1 text-center md:h-full md:items-stretch md:text-left">
          <p className="font-mono text-[10px] leading-4 text-slate-100 sm:text-xs sm:leading-5 [@media(max-height:780px)]:hidden light:text-slate-700">
            {"// use keyboard"}
            <br />
            {"// arrows to play"}
          </p>

          <div className="order-2 md:order-1">
            <SnakeControls onDirection={setDirection} />
          </div>

          <div className="order-1 hidden md:order-2 md:block">
            <FoodCounter remaining={foodRemaining} />
          </div>

          <button
            type="button"
            onClick={onSkip}
            className="order-3 mt-4 inline-flex items-center gap-1 self-end rounded-md border border-slate-200/70 px-2.5 py-1 font-mono text-[10px] text-slate-100 transition hover:border-white hover:bg-white/10 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-emerald-300 sm:px-3 sm:text-xs md:hidden [@media(max-height:780px)]:mt-1 light:border-slate-400 light:text-slate-700 light:hover:border-slate-600 light:hover:bg-slate-900/5"
          >
            <FiX aria-hidden="true" className="h-3 w-3" />
            skip
          </button>

          <button
            type="button"
            onClick={onSkip}
            className="order-3 mt-4 hidden items-center gap-1 self-end rounded-md border border-slate-200/70 px-2.5 py-1 font-mono text-[10px] text-slate-100 transition hover:border-white hover:bg-white/10 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-emerald-300 sm:px-3 sm:text-xs md:mt-auto md:inline-flex light:border-slate-400 light:text-slate-700 light:hover:border-slate-600 light:hover:bg-slate-900/5"
          >
            <FiX aria-hidden="true" className="h-3 w-3" />
            skip
          </button>
        </div>
      </div>
    </div>
  );
}
