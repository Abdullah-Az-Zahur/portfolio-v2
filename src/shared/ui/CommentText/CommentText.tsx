"use client";

import { useMemo, useRef } from "react";
import CommentEditorView from "./components/CommentEditorView";
import { DEFAULT_CONFIG } from "./config";
import { useResponsiveLineCapacity } from "./hooks/useResponsiveLineCapacity";
import { buildCommentLines } from "./utils/buildCommentLines";
import type { CommentTextProps } from "./types";

export type { CommentTextProps } from "./types";

export default function CommentText({
  text,
  typingSpeed = DEFAULT_CONFIG.typingSpeed,
  lineDelay = DEFAULT_CONFIG.lineDelay,
  startDelay = DEFAULT_CONFIG.startDelay,
  className = "",
}: CommentTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const maxChars = useResponsiveLineCapacity(containerRef);
  const lines = useMemo(
    () => buildCommentLines(text, maxChars),
    [text, maxChars],
  );

  return (
    <div
      ref={containerRef}
      className={`font-mono leading-6 p-3 md:p-10 text-[#607b96] data-[theme=light]:text-[#314158] ${className}`}
    >
      <CommentEditorView
        key={lines.join("\n")}
        rawText={text}
        lines={lines}
        typingSpeed={typingSpeed}
        lineDelay={lineDelay}
        startDelay={startDelay}
      />
    </div>
  );
}
