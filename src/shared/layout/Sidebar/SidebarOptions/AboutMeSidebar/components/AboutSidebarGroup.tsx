"use client";

import { AnimatePresence, motion } from "framer-motion";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";
import { RiFolder3Fill } from "react-icons/ri";
import { dropdownVariants } from "@/shared/animations/expandable";
import type { SidebarGroup } from "../types";
import AboutSidebarItem from "./AboutSidebarItem";

const itemVariants = {
  hover: {
    scale: 1.02,
    x: 5,
    transition: { duration: 0.2 },
  },
  tap: { scale: 0.98 },
};

const iconVariants = {
  rotate: { rotate: 0, transition: { duration: 0.2 } },
  rotateReverse: { rotate: -0, transition: { duration: 0.2 } },
};

type AboutSidebarGroupProps = {
  group: SidebarGroup;
  groupKey: string;
  groupRowVariants: {
    hidden: { opacity: number; x: number };
    visible: {
      opacity: number;
      x: number;
      transition: {
        duration: number;
        ease: readonly [number, number, number, number];
      };
    };
    exit: {
      opacity: number;
      x: number;
      transition: {
        duration: number;
        ease: readonly [number, number, number, number];
      };
    };
  };
  expandedDropdowns: Set<string>;
  isItemActive: (id: string) => boolean;
  onToggleDropdown: (title: string) => void;
  onSelectItem: (id: string, title: string) => void;
};

export default function AboutSidebarGroup({
  group,
  groupKey,
  groupRowVariants,
  expandedDropdowns,
  isItemActive,
  onToggleDropdown,
  onSelectItem,
}: AboutSidebarGroupProps) {
  const isExpanded = expandedDropdowns.has(groupKey);
  const itemsId = `about-sidebar-items-${groupKey}`;

  return (
    <motion.li className="list-none" variants={groupRowVariants}>
      <motion.button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={isExpanded ? itemsId : undefined}
        className={`about-sidebar-group-row flex w-full cursor-pointer items-center gap-2 pl-3 text-left text-gray-500 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-cyan-300 ${
          group.hoverClass ?? ""
        }`}
        onClick={() => onToggleDropdown(groupKey)}
        variants={itemVariants}
        whileHover="hover"
        whileTap="tap"
      >
        <motion.span
          className="flex"
          animate={isExpanded ? "rotate" : "rotateReverse"}
          variants={iconVariants}
        >
          {isExpanded ? (
            <IoIosArrowDown className={group.arrowClass} />
          ) : (
            <IoIosArrowForward className={group.arrowClass} />
          )}
        </motion.span>
        <RiFolder3Fill className={group.folderClass} />
        <span>{group.label}</span>
      </motion.button>

      <AnimatePresence initial={false}>
        {isExpanded ? (
          <motion.ul
            id={itemsId}
            className="mt-1 space-y-1 overflow-hidden"
            initial="closed"
            animate="open"
            exit="closed"
            variants={dropdownVariants}
          >
            {group.items.map((item) => (
              <AboutSidebarItem
                key={item.id}
                item={item}
                isActive={isItemActive(item.id)}
                variants={itemVariants}
                onSelect={onSelectItem}
              />
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </motion.li>
  );
}
