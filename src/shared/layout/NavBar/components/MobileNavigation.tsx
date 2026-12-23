"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { IoMdClose } from "react-icons/io";
import { IoMenu } from "react-icons/io5";
import ThemeToggle from "@/shared/ui/ThemeToggle/ThemeToggle";
import { usePublicSiteSettings } from "@/shared/hooks/usePublicSiteSettings";
import {
  mobileMenuVariants,
  mobileMenuItemVariants,
} from "@/shared/animations/navigation";
import { navItems } from "../navItems";

type MobileNavigationProps = {
  pathname: string;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
};

export default function MobileNavigation({
  pathname,
  isOpen,
  onToggle,
  onClose,
}: MobileNavigationProps) {
  const settings = usePublicSiteSettings();

  return (
    <>
      <div className="mr-3 flex items-center gap-2 md:hidden">
        <ThemeToggle />
        <button
          type="button"
          className="flex items-center justify-center rounded-md p-1.5 text-[#607b96] hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#43d9ad] light:text-[#314158] light:hover:bg-[#0f172a]/5"
          onClick={onToggle}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls={isOpen ? "mobile-menu-navigation" : undefined}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                transition={{ duration: 0.15 }}
              >
                <IoMdClose className="h-6 w-6" />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ opacity: 0, rotate: 90, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: -90, scale: 0.8 }}
                transition={{ duration: 0.15 }}
              >
                <IoMenu className="h-6 w-6" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-menu-navigation"
            key="mobile-menu"
            className="absolute left-0 top-14 z-50 w-full border-b border-(--app-border-color) bg-[#011627] shadow-2xl light:border-[#cbd6e3] light:bg-[#eef3f8] md:hidden"
            variants={mobileMenuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            style={{ overflow: "hidden" }}
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col items-center"
            >
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    className="w-full"
                    variants={mobileMenuItemVariants}
                  >
                    <Link
                      href={item.href}
                      className={`block w-full text-start text-[#e5e9f0] transition-colors duration-180 hover:bg-white/5 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-cyan-300 light:text-[#172337] light:hover:bg-[#0f172a]/5 ${
                        isActive
                          ? "bg-white/10 font-semibold text-white light:bg-[#0f172a]/10 light:text-[#0f172a]"
                          : ""
                      }`}
                      onClick={onClose}
                    >
                      <hr className="border-(--app-border-color) light:border-[#cbd6e3]" />
                      <div className="p-4">{item.label}</div>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              className="mt-2 flex w-full items-center justify-center gap-2 border-t border-(--app-border-color) px-4 pb-3 pt-3 light:border-[#cbd6e3]"
              variants={mobileMenuItemVariants}
            >
              <span className="mr-2 text-[10px] uppercase tracking-[0.18em] text-[#607b96] light:text-[#64748b]">
                Downloads
              </span>
              <Link
                href={settings.resume}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="rounded-md px-3 py-1.5 text-xs text-[#93c5fd] transition-colors hover:bg-white/5 hover:text-white light:text-[#2563a8] light:hover:bg-[#0f172a]/5 light:hover:text-[#172337]"
                onClick={onClose}
              >
                Resume
              </Link>
              <Link
                href={settings.cv}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="rounded-md px-3 py-1.5 text-xs text-[#93c5fd] transition-colors hover:bg-white/5 hover:text-white light:text-[#2563a8] light:hover:bg-[#0f172a]/5 light:hover:text-[#172337]"
                onClick={onClose}
              >
                CV
              </Link>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
