"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IoMdArrowDropdown, IoMdArrowDropright } from "react-icons/io";
import { dropdownVariants } from "@/shared/animations/expandable";

type ContactSidebarSectionProps = {
  id: string;
  title: string;
  expanded: boolean;
  onToggle: () => void;
  children: ReactNode;
};

export default function ContactSidebarSection({
  id,
  title,
  expanded,
  onToggle,
  children,
}: ContactSidebarSectionProps) {
  return (
    <>
      <motion.button
        type="button"
        aria-expanded={expanded}
        aria-controls={expanded ? id : undefined}
        className="flex w-full cursor-pointer items-center gap-2 border-b border-(--app-border-color) py-2 pl-3 text-start text-white hover:text-[#3b82f6] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-cyan-300 light:border-[#7a8fa5] light:text-[#172337] light:hover:text-[#2563a8]"
        onClick={onToggle}
        whileHover={{ x: 3 }}
        whileTap={{ scale: 0.98 }}
      >
        {expanded ? (
          <IoMdArrowDropdown
            aria-hidden="true"
            className="text-white light:text-[#172337]"
          />
        ) : (
          <IoMdArrowDropright
            aria-hidden="true"
            className="text-white light:text-[#172337]"
          />
        )}
        <span>{title}</span>
      </motion.button>

      <AnimatePresence>
        {expanded && (
          <motion.ul
            id={id}
            className="space-y-1 overflow-hidden border-b border-(--app-border-color) py-2 pl-3 light:border-[#7a8fa5]"
            initial="closed"
            animate="open"
            exit="closed"
            variants={dropdownVariants}
          >
            {children}
          </motion.ul>
        )}
      </AnimatePresence>
    </>
  );
}
