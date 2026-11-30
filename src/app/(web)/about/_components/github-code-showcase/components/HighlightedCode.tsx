"use client";

import { useMemo } from "react";
import hljs from "highlight.js/lib/common";

export default function HighlightedCode({ code }: { code: string }) {
  const highlightedCode = useMemo(() => hljs.highlightAuto(code).value, [code]);

  return (
    <pre className="snippet-code max-h-64 overflow-auto rounded-xl border border-white/10 bg-[#07111f] p-4 text-xs leading-5 text-slate-300 light:border-[#d7e0e9] light:bg-[#f8fafc] light:text-slate-700">
      <code dangerouslySetInnerHTML={{ __html: highlightedCode }} />
    </pre>
  );
}
