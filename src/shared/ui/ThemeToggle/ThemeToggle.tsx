"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { FiMoon, FiSun } from "react-icons/fi";
import { AnimatePresence, motion } from "framer-motion";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Safe mount detection — avoids React 19 sync setState warning
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(t);
  }, []);

  // Placeholder during SSR / first paint — no hydration mismatch
  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle theme"
        title="Toggle theme"
        className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border-0 bg-transparent transition-colors duration-180 ease-in-out hover:bg-white/8 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-cyan-300 data-[theme=light]:hover:bg-[rgba(14,116,144,0.08)]"
      >
        <span
          className="block h-4 w-4 text-[#67e8f9] transition-colors duration-180 ease-in-out data-[theme=light]:text-[#0e7490]"
          aria-hidden
        />
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border-0 bg-transparent transition-colors duration-180 ease-in-out hover:bg-white/8 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-cyan-300 data-[theme=light]:hover:bg-[rgba(14,116,144,0.08)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
            transition={{ duration: 0.2 }}
            className="text-[#67e8f9] transition-colors duration-180 ease-in-out data-[theme=light]:text-[#0e7490]"
          >
            <FiSun className="h-4 w-4" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ opacity: 0, rotate: 90, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -90, scale: 0.6 }}
            transition={{ duration: 0.2 }}
            className="text-[#67e8f9] transition-colors duration-180 ease-in-out data-[theme=light]:text-[#0e7490]"
          >
            <FiMoon className="h-4 w-4" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
