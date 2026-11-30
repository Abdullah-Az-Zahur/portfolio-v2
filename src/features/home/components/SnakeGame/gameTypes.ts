export type Direction = "up" | "down" | "left" | "right";

export type Position = {
  x: number;
  y: number;
};

export type GameStatus = "ready" | "playing" | "game-over" | "won";

export type SnakeGameState = {
  snake: Position[];
  direction: Direction;
  food: Position | null;
  foodRemaining: number;
  status: GameStatus;
};
