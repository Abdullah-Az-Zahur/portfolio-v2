"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";

type RoamingTarget = {
  x: string;
  y: string;
  scale: number;
  duration: number;
};

type RoamingBlobProps = {
  shouldReduceMotion: boolean;
  minDuration: number;
  maxDuration: number;
  idleOpacity: number;
  opacityKeyframes: number[];
  opacityDuration: number;
  sizeClassName: string;
  blurClassName: string;
  colorClassName: string;
};

function getRandomTarget(
  minDuration: number,
  maxDuration: number,
): RoamingTarget {
  return {
    x: `${Math.floor(Math.random() * 75) + 10}vw`,
    y: `${Math.floor(Math.random() * 75) + 10}vh`,
    scale: Number((0.95 + Math.random() * 0.15).toFixed(2)),
    duration: Number(
      (minDuration + Math.random() * (maxDuration - minDuration)).toFixed(1),
    ),
  };
}

export default function RoamingBlob({
  shouldReduceMotion,
  minDuration,
  maxDuration,
  idleOpacity,
  opacityKeyframes,
  opacityDuration,
  sizeClassName,
  blurClassName,
  colorClassName,
}: RoamingBlobProps) {
  const [target, setTarget] = useState<RoamingTarget | null>(null);

  const moveToNextTarget = useCallback(() => {
    setTarget(getRandomTarget(minDuration, maxDuration));
  }, [minDuration, maxDuration]);

  useEffect(() => {
    const timer = window.setTimeout(moveToNextTarget, 0);
    return () => window.clearTimeout(timer);
  }, [moveToNextTarget]);

  if (!target) return null;

  return (
    <motion.div
      className={`absolute left-0 top-0 aspect-square rounded-full will-change-transform ${sizeClassName} ${blurClassName} ${colorClassName}`}
      style={{ translateX: "-50%", translateY: "-50%" }}
      initial={{
        x: target.x,
        y: target.y,
        scale: target.scale,
        opacity: idleOpacity,
      }}
      animate={
        shouldReduceMotion
          ? { opacity: idleOpacity }
          : {
              x: target.x,
              y: target.y,
              scale: target.scale,
              opacity: opacityKeyframes,
            }
      }
      transition={{
        x: { duration: target.duration, ease: "linear" },
        y: { duration: target.duration, ease: "linear" },
        scale: { duration: target.duration, ease: "easeInOut" },
        opacity: {
          duration: opacityDuration,
          ease: "easeInOut",
          repeat: Infinity,
        },
      }}
      onAnimationComplete={(definition) => {
        if (
          !shouldReduceMotion &&
          typeof definition === "object" &&
          definition !== null &&
          "x" in definition
        ) {
          moveToNextTarget();
        }
      }}
    />
  );
}
