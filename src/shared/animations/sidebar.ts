import type { Variants } from "framer-motion";

export const arrowVariants: Variants = {
  rotate: {
    rotate: 0,
    transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] },
  },
  rotateReverse: {
    rotate: 0,
    transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] },
  },
};

export const resourcesVariants: Variants = {
  hidden: { opacity: 0, y: -6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.26,
      delay: 0.14,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: {
      duration: 0.16,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

export const categoryRowVariants: Variants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.28, ease: [0.4, 0, 0.2, 1] },
  },
  exit: {
    opacity: 0,
    x: -8,
    transition: { duration: 0.16, ease: [0.4, 0, 0.2, 1] },
  },
};

export const categoryListVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};
