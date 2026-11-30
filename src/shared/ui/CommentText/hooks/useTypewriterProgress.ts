"use client";

import { useEffect, useState } from "react";
import type { TypewriterTiming } from "../types";

export function useTypewriterProgress(
  lines: string[],
  { typingSpeed, lineDelay, startDelay }: TypewriterTiming,
): number[] {
  const [visibleChars, setVisibleChars] = useState<number[]>(() =>
    lines.map(() => 0),
  );
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (started || lines.length <= 2) return;
    const timer = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(timer);
  }, [started, startDelay, lines.length]);

  useEffect(() => {
    if (!started) return;

    const activeIndex = visibleChars.findIndex(
      (count, index) => count < (lines[index]?.length ?? 0),
    );
    if (activeIndex === -1) return;

    const targetLength = lines[activeIndex].length;
    const step = targetLength > 60 ? 2 : 1;
    const nextCount = Math.min(
      (visibleChars[activeIndex] ?? 0) + step,
      targetLength,
    );
    const delay = nextCount >= targetLength ? lineDelay : typingSpeed;

    const timer = setTimeout(() => {
      setVisibleChars((previous) => {
        const next = [...previous];
        next[activeIndex] = nextCount;
        return next;
      });
    }, delay);

    return () => clearTimeout(timer);
  }, [started, visibleChars, lines, typingSpeed, lineDelay]);

  return visibleChars;
}
