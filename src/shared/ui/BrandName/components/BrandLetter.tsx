"use client";

import { motion } from "framer-motion";
import { activeKeyframes, mountKeyframes, mountTimes } from "../animations";

type BrandLetterProps = {
  char: string;
  initialDelay: number;
  isActive: boolean;
  shouldReduceMotion: boolean;
};

export default function BrandLetter({
  char,
  initialDelay,
  isActive,
  shouldReduceMotion,
}: BrandLetterProps) {
  const animation = shouldReduceMotion
    ? { opacity: 1, filter: "none", textShadow: "none" }
    : isActive
      ? activeKeyframes
      : mountKeyframes;

  return (
    <motion.span
      aria-hidden
      className="relative inline-block will-change-[opacity,filter] motion-reduce:opacity-100! motion-reduce:filter-none! motion-reduce:text-shadow-none!"
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={animation}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : isActive
            ? { duration: 0.3, ease: "easeOut" }
            : {
                duration: 2,
                ease: "easeOut",
                delay: initialDelay,
                times: mountTimes,
              }
      }
    >
      {char}
    </motion.span>
  );
}
