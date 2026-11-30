"use client";

import { useEffect, useReducer, useRef } from "react";
import type { Direction } from "./gameTypes";
import { directionForKey, gameReducer, initialState } from "./gameLogic";

const TICK_INTERVAL = 180;

export function useSnakeGame() {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const gameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status !== "playing") return;
    const timer = window.setInterval(
      () => dispatch({ type: "tick" }),
      TICK_INTERVAL,
    );
    return () => window.clearInterval(timer);
  }, [state.status]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const direction = directionForKey(event.key);
      if (!direction) return;

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }

      const activeElement = document.activeElement;
      if (
        activeElement !== document.body &&
        !gameRef.current?.contains(activeElement)
      ) {
        return;
      }

      event.preventDefault();
      dispatch({ type: "direction", direction });
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return {
    state,
    gameRef,
    start: () => dispatch({ type: "start" }),
    setDirection: (direction: Direction) =>
      dispatch({ type: "direction", direction }),
  };
}
