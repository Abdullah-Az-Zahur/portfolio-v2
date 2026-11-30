import type { Variants } from "framer-motion";

export const dropdownVariants: Variants = {
  open: {
    opacity: 1,
    height: "auto",
    transition: {
      opacity: { delay: 0.12 },
      duration: 0.28,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  closed: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.25,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};
