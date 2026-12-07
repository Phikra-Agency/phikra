"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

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
    const current = videoRef.current;
    if (!current) return;
    const video: HTMLVideoElement = current;

    function onCanPlay() {
      video.play?.().catch(() => {});
    }

    function onTimeUpdate() {
      // Crossfade to black in the last 1.5 seconds, then fade back in at loop
      const remaining = video.duration - video.currentTime;
      if (remaining < 1.5) {
        setLoopFade(1 - remaining / 1.5);
      } else if (video.currentTime < 1.0) {
        // Fade in from black at the start (after loop)
        setLoopFade(1 - video.currentTime / 1.0);
      } else {
        setLoopFade(0);
      }
    }

    video.addEventListener("canplay", onCanPlay);
    video.addEventListener("timeupdate", onTimeUpdate);
    return () => {
      video.removeEventListener("canplay", onCanPlay);
      video.removeEventListener("timeupdate", onTimeUpdate);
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

    </div>
  );
}
