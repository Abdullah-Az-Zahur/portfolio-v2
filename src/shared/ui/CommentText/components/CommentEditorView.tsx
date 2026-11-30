"use client";

import CommentLineRow from "./CommentLineRow";
import { useTypewriterProgress } from "../hooks/useTypewriterProgress";
import type { TypewriterTiming } from "../types";

type CommentEditorViewProps = TypewriterTiming & {
  rawText: string;
  lines: string[];
};

export default function CommentEditorView({
  rawText,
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

  return (
    <>
      <p className="sr-only">{rawText}</p>
      <div className="grid gap-y-1 text-sm md:text-base">
        {lines.map((line, index) => (
          <CommentLineRow
            key={`${index}-${line}`}
            lineNumber={index + 1}
            fullText={line}
            visibleCount={visibleChars[index] ?? 0}
          />
        ))}
      </div>
    </>
  );
}
