"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * CurtainPreloader — a theatre curtain that waits for the page to arrive.
 *
 * Two pleated graphite/wine panels cover the viewport while a mono counter
 * runs from 000 to 100. At 100 the curtain parts with a shallow 3D swing,
 * revealing the already-rendered hero underneath.
 *
 * First visit only (sessionStorage), and skipped entirely for reduced motion.
 */
const STORAGE_KEY = "phikra-intro-seen";
const COUNT_MS = 1300;
const HOLD_MS = 180;
const OPEN_MS = 1200;
const UNMOUNT_MS = OPEN_MS + 260;

type Phase = "counting" | "opening" | "done";

// Petal path from the official PHIKRA mark.
const PETAL_PATH =
  "M77.02 35.61C53.29 22.15 36.29 10.31 26.02 0C8.71 38.98 0 60.78 0 65.35C0 71.36 12.38 81.45 37.18 95.63C59.83 109.09 72.79 115.81 75.98 115.81C82.35 115.81 88.36 108.36 94.01 93.52C98.27 81.1 100.38 70.69 100.38 62.17C100.38 53.65 92.62 44.45 77.01 35.62L77.02 35.61Z";

export function LoadingScreen() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("counting");
  const [progress, setProgress] = useState(0);

  // Repeat visitors and reduced-motion users skip before the first paint via
  // the class set in layout.tsx; this only syncs the React phase.
  useEffect(() => {
    if (reduce) {
      const id = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(id);
    }

    const forceIntro =
      window.location.hash.includes("intro") ||
      window.location.search.includes("intro");

    if (forceIntro) {
      try {
        sessionStorage.removeItem(STORAGE_KEY);
      } catch {
        /* private mode */
      }
      document.documentElement.classList.remove("phikra-intro-seen");
      return;
    }

    let seen = false;
    try {
      seen = Boolean(sessionStorage.getItem(STORAGE_KEY));
    } catch {
      /* private mode */
    }

    if (!seen) return;
    const id = requestAnimationFrame(() => setPhase("done"));
    return () => cancelAnimationFrame(id);
  }, [reduce]);

  // Lock the page while the curtain is up, then restore the previous value.
  // The component stays mounted after `done` (it renders null), so the unlock
  // has to be phase-aware rather than relying on unmount cleanup.
  useEffect(() => {
    if (phase === "done") {
      document.body.style.overflow = "";
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [phase]);

  // 000 → 100, with the last digits easing into place.
  useEffect(() => {
    if (phase !== "counting") return;

    let raf = 0;
    let hold = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }

      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* private mode */
      }
      hold = window.setTimeout(() => setPhase("opening"), HOLD_MS);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(hold);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "opening") return;
    const t = window.setTimeout(() => setPhase("done"), UNMOUNT_MS);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "done") return null;

  const opening = phase === "opening";
  const count = String(progress).padStart(3, "0");

  return (
    <div
      data-intro
      className="fixed inset-0 z-[100] overflow-hidden"
      style={{ perspective: 1600 }}
      aria-hidden
    >
      {/* The two velvet halves */}
      <motion.div
        className="curtain-panel curtain-left absolute inset-y-0 left-0 w-1/2 origin-left"
        initial={false}
        animate={opening ? { x: "-101%", rotateY: 18 } : { x: "0%", rotateY: 0 }}
        transition={{ duration: OPEN_MS / 1000, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformStyle: "preserve-3d" }}
      />
      <motion.div
        className="curtain-panel curtain-right absolute inset-y-0 right-0 w-1/2 origin-right"
        initial={false}
        animate={opening ? { x: "101%", rotateY: -18 } : { x: "0%", rotateY: 0 }}
        transition={{ duration: OPEN_MS / 1000, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformStyle: "preserve-3d" }}
      />

      {/* Stage mark */}
      <motion.div
        className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
        initial={{ opacity: 0, y: 14 }}
        animate={opening ? { opacity: 0, y: -18 } : { opacity: 1, y: 0 }}
        transition={{ duration: opening ? 0.4 : 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="flex items-end justify-center gap-1.5 text-crimson-text"
          style={{
            filter:
              "drop-shadow(0 0 18px color-mix(in srgb, var(--crimson) 35%, transparent))",
          }}
        >
          {[0, 1, 2].map((i) => (
            <svg
              key={i}
              viewBox="0 0 101 116"
              style={{
                width: "2.35rem",
                height: "auto",
                aspectRatio: "101 / 116",
                flex: "0 0 auto",
                display: "block",
              }}
              focusable="false"
              aria-hidden
            >
              <path fill="currentColor" d={PETAL_PATH} />
            </svg>
          ))}
        </div>

        <p className="mt-6 font-display text-xl font-extrabold uppercase tracking-[0.16em] text-bone md:text-2xl">
          PHIKRA
        </p>
        <p className="label-mono mt-3 text-bone-dim">Creative Intelligence Studio</p>
      </motion.div>

      {/* Counter, bottom left like a stage cue */}
      <motion.div
        className="absolute bottom-7 left-6 z-40 flex items-end gap-2 md:bottom-10 md:left-10"
        initial={false}
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: opening ? 0.3 : 0 }}
      >
        <span className="font-mono text-[clamp(2.75rem,8vw,6rem)] font-medium leading-none tabular-nums text-bone">
          {count}
        </span>
        <span className="label-mono mb-1.5 text-bone-dim">/ 100</span>
      </motion.div>

      {/* Progress hairline */}
      <motion.div
        className="absolute inset-x-0 bottom-0 z-40 h-px bg-white/10"
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      >
        <div
          className="h-full bg-crimson transition-[width] duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </motion.div>

      {/* Grain and vignette sit above the curtain and fade as it opens */}
      <div
        className="pointer-events-none absolute inset-0 z-30 mix-blend-overlay transition-opacity duration-500"
        style={{
          opacity: opening ? 0 : 0.06,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-500"
        style={{
          opacity: opening ? 0 : 1,
          background:
            "radial-gradient(ellipse at center, transparent 38%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </div>
  );
}
