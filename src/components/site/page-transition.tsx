"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * PageTransition — animates each real route in and replays the crimson wipe.
 * The wrapper is keyed by pathname so the route change remounts it.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  if (reduce) {
    return <div key={pathname}>{children}</div>;
  }

  return (
    <>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>

      <motion.div
        key={`wipe-${pathname}`}
        className="pointer-events-none fixed inset-0 z-[80]"
        style={{ background: "linear-gradient(135deg, var(--crimson) 0%, var(--crimson-deep) 100%)" }}
        initial={{ scaleX: 0, transformOrigin: "left" }}
        animate={{
          scaleX: [0, 1, 1, 0],
          transformOrigin: ["left", "left", "right", "right"],
        }}
        transition={{
          duration: 0.7,
          times: [0, 0.4, 0.5, 1],
          ease: [0.83, 0, 0.17, 1],
        }}
      />
    </>
  );
}
