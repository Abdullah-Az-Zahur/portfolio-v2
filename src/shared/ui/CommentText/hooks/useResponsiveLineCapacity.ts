"use client";

import { useEffect, useState } from "react";
import type { RefObject } from "react";
import { DEFAULT_CONFIG } from "../config";

export function useResponsiveLineCapacity(
  containerRef: RefObject<HTMLDivElement | null>,
): number {
  const [maxChars, setMaxChars] = useState<number>(
    DEFAULT_CONFIG.fallbackCharsPerLine,
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const calculateCapacity = () => {
      const style = window.getComputedStyle(container);
      const lineNumWidth = window.innerWidth >= 768 ? 52 : 40;
      const horizontalPadding =
        Number.parseFloat(style.paddingLeft) +
        Number.parseFloat(style.paddingRight);
      const availableWidth =
        container.clientWidth - horizontalPadding - lineNumWidth;

      if (availableWidth <= 0) return;

      const probe = document.createElement("span");
      probe.style.cssText = `
        font-family: ${style.fontFamily};
        font-size: ${style.fontSize};
        visibility: hidden;
        position: absolute;
        white-space: pre;
      `;
      probe.textContent = "M".repeat(10);
      document.body.appendChild(probe);

      const charWidth = probe.getBoundingClientRect().width / 10;
      document.body.removeChild(probe);
      if (charWidth <= 0) return;

      const capacity = Math.max(
        DEFAULT_CONFIG.minCharsPerLine,
        Math.floor(availableWidth / charWidth) -
          DEFAULT_CONFIG.commentPrefixReserve,
      );
      setMaxChars((previous) => (previous !== capacity ? capacity : previous));
    };

    calculateCapacity();
    const observer = new ResizeObserver(calculateCapacity);
    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef]);

  return maxChars;
}
