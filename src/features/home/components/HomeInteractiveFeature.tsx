"use client";

import { useState, useSyncExternalStore } from "react";
import HomePortrait from "./HomePortrait";
import SnakeGame from "./SnakeGame/SnakeGame";

const DESKTOP_QUERY = "(min-width: 768px)";

function subscribeToDesktopQuery(onChange: () => void) {
  const mediaQuery = window.matchMedia(DESKTOP_QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function isDesktop() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

export default function HomeInteractiveFeature() {
  const desktopDefault = useSyncExternalStore(
    subscribeToDesktopQuery,
    isDesktop,
    () => false,
  );
  const [gamePreference, setGamePreference] = useState<boolean | null>(null);
  const showGame = gamePreference ?? desktopDefault;

  return (
    <section
      aria-label={showGame ? "Snake game" : "Portrait of Md. Abdullah Az-Zahur"}
      className="relative order-1 flex w-full items-center justify-center md:order-2"
    >
      <h2 className="sr-only">
        {showGame ? "Play the Snake game" : "Portrait of Md. Abdullah Az-Zahur"}
      </h2>
      {showGame ? (
        <SnakeGame onSkip={() => setGamePreference(false)} />
      ) : (
        <HomePortrait onPlay={() => setGamePreference(true)} />
      )}
    </section>
  );
}
