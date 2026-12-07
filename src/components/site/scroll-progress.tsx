"use client";

import { motion, useScroll } from "framer-motion";

/**
 * ScrollProgress — quiet hairline reflecting scroll position.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden
      className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-bone"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
