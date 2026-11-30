"use client";

import {
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiChevronUp,
} from "react-icons/fi";
import type { Direction } from "./gameTypes";

type SnakeControlsProps = {
  onDirection: (direction: Direction) => void;
};

const controlButtons = [
  { direction: "up", label: "Move snake up", icon: FiChevronUp },
  { direction: "left", label: "Move snake left", icon: FiChevronLeft },
  { direction: "down", label: "Move snake down", icon: FiChevronDown },
  { direction: "right", label: "Move snake right", icon: FiChevronRight },
] as const;

export default function SnakeControls({ onDirection }: SnakeControlsProps) {
  return (
    <div
      aria-label="On-screen snake controls"
      className="mt-3 grid w-fit grid-cols-3 gap-1 self-center"
    >
      {controlButtons.map(({ direction, label, icon: Icon }) => (
        <button
          key={direction}
          type="button"
          aria-label={label}
          onClick={() => onDirection(direction)}
          className={`grid h-11 w-12 touch-manipulation place-items-center rounded-md border border-black/40 bg-[#061522] text-white shadow-sm transition hover:border-emerald-300/50 hover:bg-[#0a2234] focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300 md:h-8 md:w-9 ${
            direction === "up"
              ? "col-start-2"
              : direction === "left"
                ? "col-start-1 row-start-2"
                : direction === "down"
                  ? "col-start-2 row-start-2"
                  : "col-start-3 row-start-2"
          }`}
        >
          <Icon aria-hidden="true" className="h-4 w-4" />
        </button>
      ))}
    </div>
  );
}
