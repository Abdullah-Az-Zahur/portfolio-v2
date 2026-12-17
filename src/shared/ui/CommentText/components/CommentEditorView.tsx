"use client";

import CommentLineRow from "./CommentLineRow";
import { useTypewriterProgress } from "../hooks/useTypewriterProgress";
import type { TypewriterTiming } from "../types";
import { useBrowserTranslation } from "@/shared/hooks/useBrowserTranslation";

type CommentEditorViewProps = TypewriterTiming & {
  lines: string[];
};

export default function CommentEditorView({
  lines,
  typingSpeed,
  lineDelay,
  startDelay,
}: CommentEditorViewProps) {
  const visibleChars = useTypewriterProgress(lines, {
    typingSpeed,
    lineDelay,
    startDelay,
  });
  const { isActive: isTranslationActive } = useBrowserTranslation();

  return (
    <div className="grid gap-y-1 text-sm md:text-base">
      {lines.map((line, index) => (
        <CommentLineRow
          key={`${index}-${line}`}
          lineNumber={index + 1}
          fullText={line}
          visibleCount={visibleChars[index] ?? 0}
          hideCursor={isTranslationActive}
        />
      ))}
    </div>
  );
}
