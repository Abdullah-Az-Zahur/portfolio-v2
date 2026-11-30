"use client";

import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import BrandLetter from "./components/BrandLetter";
import { getInitialDelays } from "./animations";

type BrandNameProps = {
  text?: string;
  className?: string;
};

const DEFAULT_TEXT = "md. abdullah az-zahur";

export default function BrandName({
  text = DEFAULT_TEXT,
  className = "",
}: BrandNameProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [phase2Active, setPhase2Active] = useState(false);
  const [activeLetters, setActiveLetters] = useState<Set<number>>(
    () => new Set(),
  );
  const initialDelays = useMemo(() => getInitialDelays(text), [text]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setTimeout(() => setPhase2Active(true), 2600);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!phase2Active || shouldReduceMotion) return;

    const nonSpaceIndexes = text
      .split("")
      .map((char, index) => (char === " " ? -1 : index))
      .filter((index) => index !== -1);
    if (nonSpaceIndexes.length === 0) return;
    let timer: ReturnType<typeof setTimeout>;
    let clearTimer: ReturnType<typeof setTimeout>;

    const scheduleNextFlicker = () => {
      timer = setTimeout(
        () => {
          const count = 1 + Math.floor(Math.random() * 2);
          const picked = new Set<number>();
          for (let index = 0; index < count; index += 1) {
            const letterIndex =
              nonSpaceIndexes[
                Math.floor(Math.random() * nonSpaceIndexes.length)
              ];
            picked.add(letterIndex);
          }
          setActiveLetters(picked);
          clearTimer = setTimeout(() => setActiveLetters(new Set()), 300);
          scheduleNextFlicker();
        },
        2000 + Math.random() * 3000,
      );
    };

    scheduleNextFlicker();
    return () => {
      clearTimeout(timer);
      clearTimeout(clearTimer);
    };
  }, [phase2Active, shouldReduceMotion, text]);

  return (
    <span
      aria-label={text}
      className={`inline-flex items-center font-mono text-[0.95rem] font-semibold tracking-[0.06em] bg-[linear-gradient(90deg,#67e8f9_0%,#a5f3fc_20%,#c4b5fd_40%,#a5f3fc_55%,#c4b5fd_70%,#a5f3fc_85%,#67e8f9_100%)] bg-size-[300%_auto] bg-clip-text text-transparent light:bg-[linear-gradient(90deg,#0e7490_0%,#0891b2_20%,#6d28d9_40%,#0891b2_55%,#6d28d9_70%,#0891b2_85%,#0e7490_100%)] motion-reduce:bg-none motion-reduce:text-[#a5f3fc] light:motion-reduce:text-[#0891b2] ${className}`.trim()}
    >
      {text.split("").map((char, index) =>
        char === " " ? (
          <span key={index} aria-hidden>
            &nbsp;
          </span>
        ) : (
          <BrandLetter
            key={index}
            char={char}
            initialDelay={initialDelays[index] ?? 0}
            isActive={activeLetters.has(index)}
            shouldReduceMotion={shouldReduceMotion}
          />
        ),
      )}
    </span>
  );
}
