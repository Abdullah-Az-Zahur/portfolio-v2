"use client";

import Link from "next/link";

type NavItemLinkProps = {
  href: string;
  label: string;
  isActive: boolean;
  showSpinner: boolean;
  className: string;
  onClick: () => void;
};

export default function NavItemLink({
  href,
  label,
  isActive,
  showSpinner,
  className,
  onClick,
}: NavItemLinkProps) {
  return (
    <Link
      href={href}
      className={className}
      aria-current={isActive ? "page" : undefined}
      onClick={onClick}
    >
      <span>{label}</span>
      {showSpinner ? (
        <span
          aria-hidden="true"
          className="ml-2 inline-block h-3 w-3 shrink-0 animate-spin rounded-full border-2 border-[rgba(103,232,249,0.25)] border-t-[#67e8f9] light:border-[rgba(14,116,144,0.25)] light:border-t-[#0e7490] motion-reduce:animate-none"
        />
      ) : null}
      {isActive ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-1 w-full border-b-4 border-orange-400 light:border-orange-500"
        />
      ) : null}
    </Link>
  );
}
