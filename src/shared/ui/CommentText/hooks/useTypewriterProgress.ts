"use client";

import { useEffect, useState } from "react";
import type { TypewriterTiming } from "../types";
import { useBrowserTranslation } from "@/shared/hooks/useBrowserTranslation";

export function useTypewriterProgress(
  lines: string[],
  { typingSpeed, lineDelay, startDelay }: TypewriterTiming,
): number[] {
  const [visibleChars, setVisibleChars] = useState<number[]>(() =>
    lines.map(() => 0),
  );
  const [started, setStarted] = useState(false);
  const { isTranslationActive, translationActiveRef } = useBrowserTranslation();

  useEffect(() => {
    if (isTranslationActive || started || lines.length <= 2) return;
    const timer = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(timer);
  }, [isTranslationActive, started, startDelay, lines.length]);

  useEffect(() => {
    if (isTranslationActive || !started) return;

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
      if (translationActiveRef.current) return;
      setVisibleChars((previous) => {
        const next = [...previous];
        next[activeIndex] = nextCount;
        return next;
      });
    }, delay);

    return () => clearTimeout(timer);
  }, [
    isTranslationActive,
    started,
    visibleChars,
    lines,
    typingSpeed,
    lineDelay,
    translationActiveRef,
  ]);

  return isTranslationActive ? lines.map((line) => line.length) : visibleChars;
}
