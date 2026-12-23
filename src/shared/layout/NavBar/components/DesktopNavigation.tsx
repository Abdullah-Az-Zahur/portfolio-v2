"use client";

import ThemeToggle from "@/shared/ui/ThemeToggle/ThemeToggle";
import { navItems } from "../navItems";
import NavItemLink from "./NavItemLink";

type DesktopNavigationProps = {
  pathname: string;
  pendingHref: string | null;
  onNavigate: (href: string) => void;
};

function getDesktopLinkClass(pathname: string, href: string) {
  const isActive = pathname === href;
  return `relative flex items-center h-full p-4 transition-colors duration-180 text-[#607b96] light:text-[#475569] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-cyan-300 focus-visible:outline-offset-[-2px] ${
    isActive
      ? "text-white font-semibold bg-white/5 light:text-[#0f172a] light:bg-[#0f172a]/10"
      : "hover:text-[#cbd5e1] hover:bg-[#011627]/10 light:hover:text-[#172337] light:hover:bg-[#172337]/5 hover:border-b-4 hover:border-orange-400 light:hover:border-orange-500"
  }`;
}

export default function DesktopNavigation({
  pathname,
  pendingHref,
  onNavigate,
}: DesktopNavigationProps) {
  return (
    <nav
      aria-label="Main Navigation"
      className="hidden h-full flex-1 items-center justify-between md:flex"
    >
      <div className="flex h-full">
        {navItems.slice(0, 3).map((item) => (
          <div key={item.href} className="relative flex h-full items-center">
            <NavItemLink
              href={item.href}
              label={item.label}
              isActive={pathname === item.href}
              showSpinner={pendingHref === item.href}
              className={getDesktopLinkClass(pathname, item.href)}
              onClick={() => onNavigate(item.href)}
            />
            <span className="absolute right-0 top-0 h-full w-px bg-(--app-border-color) light:bg-[#cbd6e3]" />
          </div>
        ))}
      </div>

      <div className="relative flex h-full items-center">
        <div className="mr-2 hidden md:block">
          <ThemeToggle />
        </div>
        <NavItemLink
          href={navItems[3].href}
          label={navItems[3].label}
          isActive={pathname === navItems[3].href}
          showSpinner={pendingHref === navItems[3].href}
          className={`${getDesktopLinkClass(
            pathname,
            navItems[3].href,
          )} md:border-l md:border-(--app-border-color) light:md:border-[#cbd6e3] pl-5 pr-4`}
          onClick={() => onNavigate(navItems[3].href)}
        />
      </div>
    </nav>
  );
}
