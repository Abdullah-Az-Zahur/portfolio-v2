"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useBrowserTranslation } from "@/shared/hooks/useBrowserTranslation";

type TypingAnimationProps = {
  texts: { text: string; className?: string }[];
  typingSpeed?: number;
  deleteSpeed?: number;
  pauseTime?: number;
  showCursor?: boolean;
};

export default function TypingAnimation({
  texts,
  typingSpeed = 90,
  deleteSpeed = 45,
  pauseTime = 1200,
  showCursor = true,
}: TypingAnimationProps) {
  const [textIndex, setTextIndex] = useState(0);
  const [visibleCharacters, setVisibleCharacters] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const { isActive: isTranslationActive } = useBrowserTranslation();
  const shouldReduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    if (texts.length === 0 || shouldReduceMotion) return;
    const currentText = texts[textIndex]?.text ?? "";
    const schedule = (callback: () => void, delay: number) => {
      const timeout = setTimeout(callback, delay);
      return () => clearTimeout(timeout);
    };

    if (!isDeleting && visibleCharacters < currentText.length) {
      const nextChar = currentText[visibleCharacters];
      const isPunctuation = /[.,!?;:]/.test(nextChar);
      return schedule(
        () => setVisibleCharacters((count) => count + 1),
        typingSpeed + (isPunctuation ? 120 : 0),
      );
    }
    if (!isDeleting && visibleCharacters === currentText.length) {
      return schedule(() => setIsDeleting(true), pauseTime);
    }
    if (isDeleting && visibleCharacters > 0) {
      return schedule(
        () => setVisibleCharacters((count) => count - 1),
        deleteSpeed,
      );
    }

    return schedule(() => {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % texts.length);
    }, 250);
  }, [
    visibleCharacters,
    isDeleting,
    textIndex,
    texts,
    typingSpeed,
    deleteSpeed,
    pauseTime,
    shouldReduceMotion,
  ]);

  const currentRole = texts[textIndex];
  const currentText = currentRole?.text ?? "";
  const visibleRatio =
    shouldReduceMotion || currentText.length === 0
      ? 1
      : visibleCharacters / currentText.length;

  return (
    <span className="relative grid min-w-0 max-w-full flex-1 overflow-hidden align-bottom">
      <span className="sr-only">
        {texts.map((role) => role.text).join(", ")}
      </span>
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
        className={`col-start-1 row-start-1 inline-grid w-fit min-w-0 max-w-full justify-self-start truncate whitespace-nowrap font-raleway text-xl text-primary md:text-3xl ${currentRole?.className ?? ""}`}
      >
        {texts.map((role, index) => (
          <span
            key={`${index}-${role.text}`}
            className={`col-start-1 row-start-1 inline-block w-fit min-w-0 max-w-full justify-self-start truncate whitespace-nowrap ${role.className ?? ""}`}
            style={{
              clipPath: `inset(0 ${
                index === textIndex ? (1 - visibleRatio) * 100 : 100
              }% 0 0)`,
              opacity: index === textIndex ? 1 : 0,
            }}
          >
            {role.text}
          </span>
        ))}
      </motion.span>
      {showCursor && !isTranslationActive && !shouldReduceMotion && (
        <span
          aria-hidden="true"
          translate="no"
          className={`pointer-events-none absolute left-0 top-0 whitespace-pre font-raleway text-xl md:text-3xl ${currentRole?.className ?? ""}`}
        >
          <span className="invisible">
            {currentText.slice(0, visibleCharacters)}
          </span>
          <motion.span
            className="ml-0.5 inline-block text-primary"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
          >
            |
          </motion.span>
        </span>
      )}
    </span>
  );
}
