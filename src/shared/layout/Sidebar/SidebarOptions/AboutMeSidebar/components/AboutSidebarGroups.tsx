"use client";

import { AnimatePresence, motion } from "framer-motion";
import { dropdownVariants } from "@/shared/animations/expandable";
import type { SidebarCategory } from "../types";
import AboutSidebarGroup from "./AboutSidebarGroup";

type AboutSidebarGroupsProps = {
  category: SidebarCategory;
  isExpanded: boolean;
  expandedDropdowns: Set<string>;
  isItemActive: (id: string) => boolean;
  onToggleDropdown: (title: string) => void;
  onSelectItem: (id: string, title: string) => void;
};

const groupRowVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.26, ease: [0.4, 0, 0.2, 1] as const },
  },
  exit: {
    opacity: 0,
    x: -8,
    transition: { duration: 0.14, ease: [0.4, 0, 0.2, 1] as const },
  },
};

const groupListVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
  exit: {
    opacity: 0,
    transition: { staggerChildren: 0.03, staggerDirection: -1 as const },
  },
};

export default function AboutSidebarGroups({
  category,
  isExpanded,
  expandedDropdowns,
  isItemActive,
  onToggleDropdown,
  onSelectItem,
}: AboutSidebarGroupsProps) {
  return (
    <AnimatePresence initial={false}>
      {isExpanded ? (
        <motion.div
          className="overflow-hidden"
          initial="closed"
          animate="open"
          exit="closed"
          variants={dropdownVariants}
        >
          <motion.ul
            className="mt-2 space-y-1"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={groupListVariants}
          >
            {category.groups.map((group) => (
              <AboutSidebarGroup
                key={`${category.id}-${group.id}`}
                group={group}
                groupKey={`${category.id}-${group.id}`}
                groupRowVariants={groupRowVariants}
                expandedDropdowns={expandedDropdowns}
                isItemActive={isItemActive}
                onToggleDropdown={onToggleDropdown}
                onSelectItem={onSelectItem}
              />
            ))}
          </motion.ul>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
