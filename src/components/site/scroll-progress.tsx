"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * ScrollProgress — fixed top crimson bar reflecting scroll position.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, color-mix(in srgb, var(--crimson) 40%, transparent) 0%, var(--crimson) 50%, var(--crimson-bright) 100%)",
        boxShadow: "0 0 12px color-mix(in srgb, var(--crimson) 55%, transparent)",
      }}
    />
  );
}
