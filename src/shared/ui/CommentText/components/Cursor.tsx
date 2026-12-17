"use client";

import { motion } from "framer-motion";

export default function Cursor() {
  return (
    <motion.span
      aria-hidden
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 0, 1] }}
      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
      className="ml-px inline-block text-[#43d9ad] data-[theme=light]:text-[#087f67]"
    >
      ▍
    </motion.span>
  );
}
