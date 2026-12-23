"use client";

import { motion } from "framer-motion";
import type { SidebarItem } from "../types";

type AboutSidebarItemProps = {
  item: SidebarItem;
  isActive: boolean;
  variants: {
    hover: { scale: number; x: number; transition: { duration: number } };
    tap: { scale: number };
  };
  onSelect: (id: string, title: string) => void;
};

export default function AboutSidebarItem({
  item,
  isActive,
  variants,
  onSelect,
}: AboutSidebarItemProps) {
  const ItemIcon = item.icon;

  return (
    <motion.li className="list-none">
      <motion.button
        type="button"
        aria-current={isActive ? "page" : undefined}
        className={`about-sidebar-item flex cursor-pointer items-center gap-2 pl-6 text-sm focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-cyan-300 ${
          isActive ? item.activeClass : `text-gray-500 ${item.hoverClass ?? ""}`
        }`}
        onClick={() => onSelect(item.id, item.title)}
        variants={variants}
        whileHover="hover"
        whileTap="tap"
      >
        <ItemIcon className={item.iconClass} />
        <span>{item.label}</span>
      </motion.button>
    </motion.li>
  );
}
