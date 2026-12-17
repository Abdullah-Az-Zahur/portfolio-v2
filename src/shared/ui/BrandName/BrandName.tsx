"use client";

type BrandNameProps = {
  text: string;
  language: "en" | "bn";
  className?: string;
};

export default function BrandName({
  text,
  language,
  className = "",
}: BrandNameProps) {
  return (
    <span
      lang={language}
      dir="auto"
      translate="no"
      title={text}
      className={`block min-w-0 max-w-full truncate whitespace-nowrap font-mono text-[0.95rem] font-semibold tracking-[0.02em] bg-[linear-gradient(90deg,#67e8f9_0%,#a5f3fc_20%,#c4b5fd_40%,#a5f3fc_55%,#c4b5fd_70%,#a5f3fc_85%,#67e8f9_100%)] bg-clip-text text-transparent light:bg-[linear-gradient(90deg,#0e7490_0%,#0891b2_20%,#6d28d9_40%,#0891b2_55%,#6d28d9_70%,#0891b2_85%,#0e7490_100%)] ${className}`.trim()}
    >
      {text}
    </span>
  );
}
