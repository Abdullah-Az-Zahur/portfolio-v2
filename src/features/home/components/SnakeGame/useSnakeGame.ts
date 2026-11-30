"use client";

import { useEffect, useReducer, useRef } from "react";
import type { Direction, Position, SnakeGameState } from "./gameTypes";

export const GRID_COLUMNS = 10;
export const GRID_ROWS = 16;
export const TOTAL_FOOD = 10;
const TICK_INTERVAL = 180;

const initialState: SnakeGameState = {
  snake: [
    { x: 3, y: 8 },
    { x: 2, y: 8 },
    { x: 1, y: 8 },
  ],
  direction: "right",
  food: { x: 7, y: 8 },
  foodRemaining: TOTAL_FOOD,
  status: "ready",
};

type GameAction =
  | { type: "start" }
  | { type: "direction"; direction: Direction }
  | { type: "tick" };

const oppositeDirections: Record<Direction, Direction> = {
  up: "down",
  down: "up",
  left: "right",
  right: "left",
};

function samePosition(first: Position, second: Position) {
  return first.x === second.x && first.y === second.y;
}

function nextFoodPosition(snake: Position[], seed: number): Position | null {
  const cellCount = GRID_COLUMNS * GRID_ROWS;
  const start = (seed * 37) % cellCount;

  for (let offset = 0; offset < cellCount; offset += 1) {
    const index = (start + offset * 37) % cellCount;
    const position = {
      x: index % GRID_COLUMNS,
      y: Math.floor(index / GRID_COLUMNS),
    };

    if (!snake.some((segment) => samePosition(segment, position))) {
      return position;
    }
  }

  return null;
}

function gameReducer(
  state: SnakeGameState,
  action: GameAction,
): SnakeGameState {
  if (action.type === "start") {
    if (state.status === "game-over" || state.status === "won") {
      return { ...initialState, status: "playing" };
    }
    return state.status === "ready" ? { ...state, status: "playing" } : state;
  }

  if (action.type === "direction") {
    if (state.status === "game-over" || state.status === "won") return state;
    if (
      state.status === "playing" &&
      oppositeDirections[state.direction] === action.direction
    ) {
      return state;
    }
    return {
      ...state,
      direction: action.direction,
      status: "playing",
    };
  }

  if (state.status !== "playing" || !state.food) return state;

  const head = state.snake[0];
  const nextHead = {
    x:
      head.x +
      (state.direction === "right" ? 1 : state.direction === "left" ? -1 : 0),
    y:
      head.y +
      (state.direction === "down" ? 1 : state.direction === "up" ? -1 : 0),
  };
  const isEating = samePosition(nextHead, state.food);
  const bodyToCheck = isEating ? state.snake : state.snake.slice(0, -1);
  const hitWall =
    nextHead.x < 0 ||
    nextHead.x >= GRID_COLUMNS ||
    nextHead.y < 0 ||
    nextHead.y >= GRID_ROWS;
  const hitSnake = bodyToCheck.some((segment) =>
    samePosition(segment, nextHead),
  );

  if (hitWall || hitSnake) {
    return { ...state, status: "game-over" };
  }

  const snake = isEating
    ? [nextHead, ...state.snake]
    : [nextHead, ...state.snake.slice(0, -1)];

  if (!isEating) return { ...state, snake };

  const foodRemaining = state.foodRemaining - 1;
  if (foodRemaining === 0) {
    return { ...state, snake, food: null, foodRemaining, status: "won" };
  }

  const food = nextFoodPosition(snake, TOTAL_FOOD - foodRemaining);
  if (!food) {
    return { ...state, snake, food: null, foodRemaining: 0, status: "won" };
  }

  return { ...state, snake, food, foodRemaining };
}

function directionForKey(key: string): Direction | null {
  switch (key.toLowerCase()) {
    case "arrowup":
    case "w":
      return "up";
    case "arrowdown":
    case "s":
      return "down";
    case "arrowleft":
    case "a":
      return "left";
    case "arrowright":
    case "d":
      return "right";
    default:
      return null;
  }
}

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
