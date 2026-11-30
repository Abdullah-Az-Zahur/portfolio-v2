"use client";

import { useReducedMotion } from "framer-motion";
import RoamingBlob from "./HomeBackgroundBlobs/RoamingBlob";

export default function HomeBackgroundBlobs() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <RoamingBlob
        shouldReduceMotion={shouldReduceMotion}
        minDuration={7}
        maxDuration={11}
        idleOpacity={0.26}
        opacityKeyframes={[0.22, 0.3, 0.24, 0.29, 0.22]}
        opacityDuration={20}
        sizeClassName="w-[80vw] min-w-104 max-w-[90vh]"
        blurClassName="blur-[110px]"
        colorClassName="bg-[#0e7490] light:bg-[#43D9AD] light:opacity-75"
      />
      <RoamingBlob
        shouldReduceMotion={shouldReduceMotion}
        minDuration={8}
        maxDuration={13}
        idleOpacity={0.3}
        opacityKeyframes={[0.32, 0.25, 0.34, 0.27, 0.32]}
        opacityDuration={24}
        sizeClassName="w-[80vw] min-w-md max-w-[90vh]"
        blurClassName="blur-[120px]"
        colorClassName="bg-[#4338ca] light:bg-[#4D5BCE] light:opacity-75"
      />
    </div>
  );
}
