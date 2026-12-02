"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * CurtainPreloader — a theatre curtain that waits for the page to arrive.
 *
 * Two pleated graphite/wine halves cover the viewport for a short beat, then
 * each pleat gathers toward its side with a staggered 3D swing, revealing the
 * already-rendered hero underneath.
 *
 * First visit only (sessionStorage), and skipped entirely for reduced motion.
 */
const STORAGE_KEY = "phikra-intro-seen";
const COUNT_MS = 1300;
const HOLD_MS = 180;
const OPEN_MS = 1500;
const UNMOUNT_MS = OPEN_MS + 260;

type Phase = "counting" | "opening" | "done";

// Each half is a set of pleats, not one flat plane. The inner pleats lead and
// travel furthest, the outer pleats lag and bunch against the edge.
const PLEATS = 7;

function CurtainHalf({
  side,
  opening,
}: {
  side: "left" | "right";
  opening: boolean;
}) {
  const direction = side === "left" ? -1 : 1;

  return (
    <div
      className={`curtain-half curtain-half-${side} absolute inset-y-0 w-1/2 ${
        side === "left" ? "left-0" : "right-0"
      }`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {Array.from({ length: PLEATS }, (_, i) => {
        const t = i / (PLEATS - 1);
        const offset = `${(i * 100) / PLEATS}%`;

        return (
          <motion.div
            key={i}
            className={`curtain-strip absolute inset-y-0 ${
              i === PLEATS - 1 ? "curtain-leading" : ""
            }`}
            style={{
              width: `calc(${100 / PLEATS}% + 1px)`,
              zIndex: i + 1,
              transformOrigin:
                side === "left" ? "left top" : "right top",
              transformStyle: "preserve-3d",
              ...(side === "left" ? { left: offset } : { right: offset }),
            }}
            initial={false}
            animate={
              opening
                ? {
                    x: `${direction * t * 41}vw`,
                    scaleX: 1 - 0.2 * t,
                    scaleY: 1 - 0.035 * t,
                    rotateY: direction * 30 * t,
                    skewY: direction * 5 * t,
                  }
                : { x: "0vw", scaleX: 1, scaleY: 1, rotateY: 0, skewY: 0 }
            }
            transition={{
              duration: OPEN_MS / 1000,
              ease: [0.76, 0, 0.24, 1],
              delay: (1 - t) * 0.12,
            }}
          />
        );
      })}
    </div>
  );
}

export function LoadingScreen() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("counting");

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

  // Hold the closed curtain, then gather it open.
  useEffect(() => {
    if (phase !== "counting") return;

    const hold = window.setTimeout(() => {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* private mode */
      }
      setPhase("opening");
    }, COUNT_MS + HOLD_MS);

    return () => clearTimeout(hold);
  }, [phase]);

  useEffect(() => {
    if (phase !== "opening") return;
    const t = window.setTimeout(() => setPhase("done"), UNMOUNT_MS);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "done") return null;

  const opening = phase === "opening";

  return (
    <div
      data-intro
      className="fixed inset-0 z-[100] overflow-hidden"
      style={{ perspective: 1200 }}
      aria-hidden
    >
      {/* The two velvet halves, each built from independent pleats */}
      <CurtainHalf side="left" opening={opening} />
      <CurtainHalf side="right" opening={opening} />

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
