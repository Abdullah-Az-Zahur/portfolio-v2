"use client";

import type { GameStatus, Position } from "./gameTypes";
import { GRID_COLUMNS, GRID_ROWS } from "./gameLogic";

type SnakeBoardProps = {
  snake: Position[];
  food: Position | null;
  foodRemaining: number;
  status: GameStatus;
  onStart: () => void;
};

function statusLabel(status: GameStatus) {
  switch (status) {
    case "ready":
      return "READY?";
    case "playing":
      return "IN PROGRESS";
    case "game-over":
      return "GAME OVER!";
    case "won":
      return "WELL DONE!";
  }
}

function actionLabel(status: GameStatus) {
  switch (status) {
    case "ready":
      return "start";
    case "game-over":
      return "start-again";
    case "won":
      return "play-again";
    case "playing":
      return null;
  }
}

export default function SnakeBoard({
  snake,
  food,
  foodRemaining,
  status,
  onStart,
}: SnakeBoardProps) {
  const head = snake[0];
  const buttonLabel = actionLabel(status);
  const snakeCells = new Set(snake.map(({ x, y }) => `${x}:${y}`));
  const foodCell = food ? `${food.x}:${food.y}` : null;

  return (
    <div
      role="region"
      aria-label="Snake game board. Focus to control with arrow keys."
      tabIndex={0}
      className="relative mx-auto aspect-[0.62] w-full max-w-[clamp(3.5rem,calc(60dvh-14.5rem),12rem)] overflow-hidden rounded-lg border border-black/25 bg-[#071b2b] p-2 shadow-inner shadow-black/30 md:max-w-44 light:border-slate-400 light:bg-[#f8fafc] light:shadow-slate-400/30"
    >
      <div
        aria-hidden="true"
        className="grid h-full w-full grid-cols-10 grid-rows-16 gap-0.5"
      >
        {Array.from({ length: GRID_COLUMNS * GRID_ROWS }, (_, index) => {
          const position = {
            x: index % GRID_COLUMNS,
            y: Math.floor(index / GRID_COLUMNS),
          };
          const positionKey = `${position.x}:${position.y}`;
          const isHead = head?.x === position.x && head?.y === position.y;
          const isSnake = snakeCells.has(positionKey);
          const isFood = positionKey === foodCell && foodRemaining > 0;

          return (
            <span
              key={index}
              className={
                isFood
                  ? "rounded-full bg-emerald-300 shadow-[0_0_9px_rgba(110,231,183,0.85)]"
                  : isHead
                    ? "rounded-xs bg-emerald-300 shadow-[0_0_7px_rgba(110,231,183,0.75)]"
                    : isSnake
                      ? "rounded-xs bg-emerald-400/90"
                      : ""
              }
            />
          );
        })}
      </div>

      {head && (
        <span className="sr-only">
          Snake head at row {head.y + 1}, column {head.x + 1}.
        </span>
      )}

      {status !== "playing" && (
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#061422] via-[#061422]/95 to-transparent pt-8 text-center light:from-white light:via-white/95">
          <p
            aria-live="polite"
            className="border-y border-black/20 bg-[#061422]/90 px-2 py-1.5 font-mono text-sm tracking-wide text-emerald-300 sm:text-base light:border-slate-300 light:bg-white/90 light:text-teal-700"
          >
            {statusLabel(status)}
          </p>
          {buttonLabel && (
            <button
              type="button"
              onClick={onStart}
              className="my-2 rounded px-3 py-1 font-mono text-xs text-slate-200 underline decoration-slate-500 underline-offset-4 transition hover:text-emerald-200 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-emerald-300 light:text-slate-700 light:decoration-slate-400 light:hover:text-teal-700"
            >
              {buttonLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
