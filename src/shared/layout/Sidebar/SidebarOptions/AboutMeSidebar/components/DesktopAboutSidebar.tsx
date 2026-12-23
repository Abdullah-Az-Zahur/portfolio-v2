"use client";

import { AnimatePresence, motion } from "framer-motion";
import { IoMdArrowDropdown, IoMdArrowDropright } from "react-icons/io";
import AboutSidebarGroups from "./AboutSidebarGroups";
import AboutSidebarResources from "./AboutSidebarResources";
import {
  arrowVariants,
  categoryListVariants,
  categoryRowVariants,
  resourcesVariants,
} from "@/shared/animations/sidebar";
import { dropdownVariants } from "@/shared/animations/expandable";
import { aboutSidebarResources } from "@/shared/data/siteLinks";
import type { SidebarCategory } from "../types";

type DesktopAboutSidebarProps = {
  categories: SidebarCategory[];
  activeCategory: SidebarCategory;
  expandedDropdowns: Set<string>;
  isItemActive: (id: string) => boolean;
  onSwitchCategory: (categoryId: string) => void;
  onToggleDropdown: (title: string) => void;
  onSelectItem: (id: string, title: string) => void;
};

export default function DesktopAboutSidebar({
  categories,
  activeCategory,
  expandedDropdowns,
  isItemActive,
  onSwitchCategory,
  onToggleDropdown,
  onSelectItem,
}: DesktopAboutSidebarProps) {
  const mainDropdownKey = `main-${activeCategory.id}`;
  const isMainDropdownExpanded = expandedDropdowns.has(mainDropdownKey);
  const mainDropdownId = `desktop-about-dropdown-${activeCategory.id}`;

  return (
    <div className="hidden items-stretch gap-0 text-[#94a3b8] light:text-[#52657d] md:flex md:h-full">
      <motion.div
        className="flex flex-col items-center gap-2 self-stretch border-r border-(--app-border-color) px-3 pb-2 pt-2 light:border-[#7a8fa5]"
        initial="hidden"
        animate="visible"
        variants={categoryListVariants}
      >
        {categories.map((category) => {
          const CategoryIcon = category.icon;
          const isActive = activeCategory.id === category.id;

          return (
            <motion.button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSwitchCategory(category.id)}
              className={`rounded-md p-2 transition-colors ${
                isActive
                  ? "bg-[#1f2937] light:bg-[#dce7f0] light:shadow-[0_0_0_1px_#5b8fc4]"
                  : "hover:bg-[#1a2234] light:hover:bg-[#e3ebf3]"
              } focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-cyan-300`}
              title={category.label}
              aria-label={category.label}
              variants={categoryRowVariants}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
            >
              <CategoryIcon
                aria-hidden="true"
                className={`text-lg ${category.iconClass}`}
              />
            </motion.button>
          );
        })}
      </motion.div>

      <div className="min-w-0 flex-1">
        <motion.button
          type="button"
          aria-expanded={isMainDropdownExpanded}
          aria-controls={isMainDropdownExpanded ? mainDropdownId : undefined}
          className={`flex w-full cursor-pointer items-center gap-2 py-2 pl-3 pr-3 text-left text-white hover:text-[#3b82f6] light:text-[#172337] light:hover:text-[#2563a8] ${
            isMainDropdownExpanded
              ? "border-b border-(--app-border-color) light:border-[#7a8fa5]"
              : ""
          }`}
          onClick={() => onToggleDropdown(mainDropdownKey)}
          whileHover={{ x: 3 }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.div
            animate={isMainDropdownExpanded ? "rotate" : "rotateReverse"}
            variants={arrowVariants}
          >
            {isMainDropdownExpanded ? (
              <IoMdArrowDropdown className="text-white light:text-[#172337]" />
            ) : (
              <IoMdArrowDropright className="text-white light:text-[#172337]" />
            )}
          </motion.div>
          <span>{activeCategory.label}</span>
        </motion.button>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.4, 0, 0.2, 1] }}
          >
            <AnimatePresence initial={false}>
              {isMainDropdownExpanded ? (
                <motion.div
                  key={`desktop-${activeCategory.id}-dropdown`}
                  id={mainDropdownId}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  variants={dropdownVariants}
                  style={{ overflow: "hidden" }}
                >
                  <AboutSidebarGroups
                    category={activeCategory}
                    isExpanded
                    expandedDropdowns={expandedDropdowns}
                    isItemActive={isItemActive}
                    onToggleDropdown={onToggleDropdown}
                    onSelectItem={onSelectItem}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>

        <motion.div
          variants={resourcesVariants}
          initial="hidden"
          animate="visible"
          className={`border-t border-(--app-border-color) light:border-[#7a8fa5] ${
            isMainDropdownExpanded ? "mt-2" : ""
          }`}
        >
          <AboutSidebarResources
            resources={aboutSidebarResources}
            wrapperClassName=""
            linkClassName="flex items-center gap-2 text-[#93c5fd] hover:text-[#3b82f6] light:text-[#2563a8] light:hover:text-[#0e7490] transition duration-200 pl-3"
            itemClassName="flex items-center justify-between border-b border-(--app-border-color) light:border-[#7a8fa5] py-2 pl-3"
          />
        </motion.div>
      </div>
    </div>
  );
}
