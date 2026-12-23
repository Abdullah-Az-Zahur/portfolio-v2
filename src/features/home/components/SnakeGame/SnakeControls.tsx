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
      role="group"
      aria-label="On-screen snake controls"
      className="mt-2 grid w-fit grid-cols-3 grid-rows-3 gap-2 self-center md:mt-3 md:grid-rows-2 md:gap-1 [@media(max-height:780px)]:mt-4 [@media(max-height:640px)]:gap-1"
    >
      {controlButtons.map(({ direction, label, icon: Icon }) => (
        <button
          key={direction}
          type="button"
          aria-label={label}
          onClick={() => onDirection(direction)}
          className={`grid h-11 w-12 touch-manipulation place-items-center rounded-md border border-black/40 bg-[#061522] text-white shadow-sm transition hover:border-emerald-300/50 hover:bg-[#0a2234] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-emerald-300 md:h-8 md:w-9 [@media(max-height:640px)]:h-10 [@media(max-height:640px)]:w-11 light:border-slate-400 light:bg-slate-100 light:text-slate-700 light:hover:border-teal-600 light:hover:bg-teal-50 ${
            direction === "up"
              ? "col-start-2"
              : direction === "left"
                ? "col-start-1 row-start-2"
                : direction === "down"
                  ? "col-start-2 row-start-3 md:row-start-2"
                  : "col-start-3 row-start-2"
          }`}
        >
          <Icon aria-hidden="true" className="h-4 w-4" />
        </button>
      ))}
    </div>
  );
}
