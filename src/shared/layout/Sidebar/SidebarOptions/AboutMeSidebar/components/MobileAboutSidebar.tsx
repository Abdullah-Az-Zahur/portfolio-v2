"use client";

import { AnimatePresence, motion } from "framer-motion";
import { IoMdArrowDropdown, IoMdArrowDropright } from "react-icons/io";
import AboutSidebarGroups from "./AboutSidebarGroups";
import {
  arrowVariants,
  categoryListVariants,
  categoryRowVariants,
} from "@/shared/animations/sidebar";
import { dropdownVariants } from "@/shared/animations/expandable";
import type { SidebarCategory } from "../types";

type MobileAboutSidebarProps = {
  categories: SidebarCategory[];
  expandedCategoryId: string | null;
  expandedDropdowns: Set<string>;
  isItemActive: (id: string) => boolean;
  onToggleCategory: (categoryId: string) => void;
  onToggleDropdown: (title: string) => void;
  onSelectItem: (id: string, title: string) => void;
};

export default function MobileAboutSidebar({
  categories,
  expandedCategoryId,
  expandedDropdowns,
  isItemActive,
  onToggleCategory,
  onToggleDropdown,
  onSelectItem,
}: MobileAboutSidebarProps) {
  return (
    <motion.div
      className="flex flex-col text-[#94a3b8] light:text-[#52657d] md:hidden"
      initial="hidden"
      animate="visible"
      variants={categoryListVariants}
    >
      {categories.map((category) => {
        const isActive = expandedCategoryId === category.id;

        return (
          <motion.div
            key={category.id}
            variants={categoryRowVariants}
            className="border-b border-(--app-border-color-soft) py-2 last:border-b-0 light:border-[#cbd6e3]"
          >
            <motion.button
              type="button"
              aria-expanded={isActive}
              aria-controls={
                isActive ? `mobile-about-category-${category.id}` : undefined
              }
              onClick={() => onToggleCategory(category.id)}
              className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left transition-colors ${
                isActive
                  ? "bg-[#1f2937] light:bg-[#dce7f0]"
                  : "hover:bg-[#1a2234] light:hover:bg-[#e3ebf3]"
              } focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-cyan-300`}
              whileTap={{ scale: 0.98 }}
            >
              <span className="flex items-center gap-2 text-white light:text-[#172337]">
                <motion.span
                  className="flex items-center"
                  animate={isActive ? "rotate" : "rotateReverse"}
                  variants={arrowVariants}
                >
                  {isActive ? (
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
                </motion.span>
                <span>{category.label}</span>
              </span>
            </motion.button>

            <AnimatePresence initial={false}>
              {isActive ? (
                <motion.div
                  key={`mobile-${category.id}-dropdown`}
                  id={`mobile-about-category-${category.id}`}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  variants={dropdownVariants}
                  style={{ overflow: "hidden" }}
                >
                  <AboutSidebarGroups
                    category={category}
                    isExpanded={isActive}
                    expandedDropdowns={expandedDropdowns}
                    isItemActive={isItemActive}
                    onToggleDropdown={onToggleDropdown}
                    onSelectItem={onSelectItem}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
