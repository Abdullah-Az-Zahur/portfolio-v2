import Cursor from "./Cursor";

type CommentLineRowProps = {
  lineNumber: number;
  fullText: string;
  visibleCount: number;
};

export default function CommentLineRow({
  lineNumber,
  fullText,
  visibleCount,
}: CommentLineRowProps) {
  const isStarted = visibleCount > 0;
  const isTyping = isStarted && visibleCount < fullText.length;

  return (
    <div className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-2 md:grid-cols-[2.5rem_minmax(0,1fr)] md:gap-x-3">
      <span
        className={`select-none text-right tabular-nums text-[#607089] transition-opacity duration-100 data-[theme=light]:text-[#52657d] ${
          isStarted ? "opacity-100" : "opacity-0"
        }`}
      >
        {lineNumber}
      </span>
      <span className="min-w-0 whitespace-pre">
        {fullText.slice(0, visibleCount)}
        {isTyping && <Cursor />}
      </span>
    </div>
  );
}
