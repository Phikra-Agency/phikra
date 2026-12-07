"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * TheaterScene — video hero with premium quality + seamless smooth loop.
 *
 * Video: /images/hero-video-web.mp4 (art studio creative process, 720p H.264).
 *
 * Seamless loop technique:
 *  - JavaScript crossfade: near the end of the video (last 1.5s), a black
 *    overlay fades in. When the video loops back to start, the overlay
 *    fades out. This masks the visual jump between last and first frame.
 *  - Combined with the baked-in fade-to-black at the end of the video.
 *
 * The hero keeps the film itself and one legibility gradient. No grain,
 * vignette, letterbox or colour-wash layers.
 */
export function TheaterScene() {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loopFade, setLoopFade] = useState(0); // 0 = visible, 1 = black

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    function onCanPlay() {
      v.play?.().catch(() => {});
    }

    function onTimeUpdate() {
      // Crossfade to black in the last 1.5 seconds, then fade back in at loop
      const remaining = v.duration - v.currentTime;
      if (remaining < 1.5) {
        setLoopFade(1 - remaining / 1.5);
      } else if (v.currentTime < 1.0) {
        // Fade in from black at the start (after loop)
        setLoopFade(1 - v.currentTime / 1.0);
      } else {
        setLoopFade(0);
      }
    }

    v.addEventListener("canplay", onCanPlay);
    v.addEventListener("timeupdate", onTimeUpdate);
    return () => {
      v.removeEventListener("canplay", onCanPlay);
      v.removeEventListener("timeupdate", onTimeUpdate);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-ink">
      {/* Video / poster layer with subtle Ken Burns */}
      {reduce ? (
        <img
          src="/images/hero-video-poster.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero-video-poster.jpg"
          preload="auto"
        >
          <source src="/images/hero-video-web.mp4" type="video/mp4" />
        </video>
      )}

      {/* Loop crossfade overlay — black fade for seamless loop */}
      {!reduce && (
        <div
          className="pointer-events-none absolute inset-0 z-[5] bg-ink transition-opacity duration-100"
          style={{ opacity: loopFade }}
          aria-hidden
        />
      )}

      {/* Darkening gradient for text legibility (left side + bottom) */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(105deg, rgba(5,3,4,0.92) 0%, rgba(5,3,4,0.65) 35%, rgba(5,3,4,0.2) 62%, transparent 100%), linear-gradient(180deg, transparent 40%, rgba(5,3,4,0.7) 100%)",
        }}
        aria-hidden
      />

    </div>
  );
}
