"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useBrowserTranslation } from "@/shared/hooks/useBrowserTranslation";

type TypingAnimationProps = {
  texts: { text: string; className?: string }[];
  typingSpeed?: number;
  deleteSpeed?: number;
  pauseTime?: number;
  showCursor?: boolean;
};

const cursorAnimation = { opacity: [1, 0, 1] };
const hiddenCursorAnimation = { opacity: 0 };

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
  const { isTranslationActive, translationActiveRef } = useBrowserTranslation();

  useEffect(() => {
    if (isTranslationActive) return;

    const currentText = texts[textIndex]?.text ?? "";
    const schedule = (callback: () => void, delay: number) => {
      const timeout = setTimeout(() => {
        if (!translationActiveRef.current) callback();
      }, delay);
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
    isTranslationActive,
    translationActiveRef,
  ]);

  const currentRole = texts[textIndex];
  const currentText = currentRole?.text ?? "";
  const visibleRatio =
    isTranslationActive || currentText.length === 0
      ? 1
      : visibleCharacters / currentText.length;

  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className={`relative inline-block text-xl font-raleway text-primary md:text-3xl ${currentRole?.className ?? ""}`}
    >
      <span
        className="inline-block"
        style={{ clipPath: `inset(0 ${(1 - visibleRatio) * 100}% 0 0)` }}
      >
        {currentText}
      </span>
      <span
        aria-hidden="true"
        translate="no"
        className="pointer-events-none absolute left-0 top-0 whitespace-pre"
      >
        <span className="invisible">
          {currentText.slice(0, visibleCharacters)}
        </span>
        {showCursor && (
          <motion.span
            animate={
              isTranslationActive ? hiddenCursorAnimation : cursorAnimation
            }
            transition={
              isTranslationActive
                ? { duration: 0.1 }
                : { duration: 0.8, repeat: Infinity, ease: "linear" }
            }
            className="ml-0.5 inline-block text-primary"
          >
            |
          </motion.span>
        )}
        <span className="invisible">
          {currentText.slice(visibleCharacters)}
        </span>
      </span>
    </motion.span>
  );
}
