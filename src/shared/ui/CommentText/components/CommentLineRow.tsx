import Cursor from "./Cursor";

type CommentLineRowProps = {
  lineNumber: number;
  fullText: string;
  visibleCount: number;
  hideCursor: boolean;
};

export default function CommentLineRow({
  lineNumber,
  fullText,
  visibleCount,
  hideCursor,
}: CommentLineRowProps) {
  const isStarted = visibleCount > 0;
  const isTyping = isStarted && visibleCount < fullText.length;

  return (
    <div className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-2 md:grid-cols-[2.5rem_minmax(0,1fr)] md:gap-x-3">
      <span
        aria-hidden="true"
        className={`select-none text-right tabular-nums text-[#607089] transition-opacity duration-100 data-[theme=light]:text-[#52657d] ${
          isStarted ? "opacity-100" : "opacity-0"
        }`}
      >
        {lineNumber}
      </span>
      <span className="relative min-w-0 whitespace-pre">
        <span
          className="inline-block"
          style={{
            clipPath: `inset(0 ${
              fullText.length === 0
                ? 0
                : (1 - visibleCount / fullText.length) * 100
            }% 0 0)`,
          }}
        >
          {fullText}
        </span>
        <span
          aria-hidden="true"
          translate="no"
          className="pointer-events-none absolute left-0 top-0 whitespace-pre"
        >
          <span className="invisible">{fullText.slice(0, visibleCount)}</span>
          {isTyping && !hideCursor && <Cursor />}
          <span className="invisible">{fullText.slice(visibleCount)}</span>
        </span>
      </span>
    </div>
  );
}
