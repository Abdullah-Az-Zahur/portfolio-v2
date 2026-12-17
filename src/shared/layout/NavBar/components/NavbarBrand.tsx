"use client";

import Image from "next/image";
import Link from "next/link";
import BrandButton from "@/shared/ui/BrandName/BrandButton";

type NavbarBrandProps = {
  pathname: string;
};

export default function NavbarBrand({ pathname }: NavbarBrandProps) {
  return (
    <div className="flex h-full min-w-0 items-center gap-2 border-r-0 border-(--app-border-color) px-3 py-2 light:border-[#cbd6e3] md:w-auto md:max-w-[420px] md:shrink-0 md:border-r">
      <Link
        href="/dashboard"
        aria-label="Open dashboard"
        title="Dashboard"
        className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-cyan-400/30 bg-cyan-400/10 transition hover:border-cyan-300/70 hover:bg-cyan-400/20 light:border-cyan-700/30 light:bg-cyan-600/10"
      >
        <Image
          src="/az-icon.webp"
          alt=""
          fill
          sizes="32px"
          className="object-cover"
        />
      </Link>
      <BrandButton href="/" key={pathname} />
    </div>
  );
}
