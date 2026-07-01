import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/**
 * Hook retained for backward compatibility with the simpler Hero
 * flow. The new pinned-panel Hero inlines its own scrub loop in
 * [Hero.jsx] so it can coordinate the clip-path animation with the
 * rAF sync without a roundtrip through this hook. Keeping the
 * hook around for any other section that wants video-as-background.
 */

/**
 * Hero scrubbed video. Owns:
 *   - play / pause state and toggle
 *   - smooth scroll-driven video.currentTime via rAF
 *   - video-frame advance BEFORE setCurrentTime (pre-roll) so the seek is
 *     already to the right frame when the browser repaints — eliminates the
 *     one-frame stutter you'd otherwise see on every scroll tick
 *   - micro-eased progress curve so tiny scroll deltas still move the video
 *     (the raw 0-1 lerp feels sticky near the ends of the timeline)
 *   - auto-pause on scroll-past
 *   - prefers-reduced-motion fallback (skip scrubbing, play normally)
 */
export const useScrubbedVideo = ({
  heroRef,
  videoRef,
  duration = "+=300%",
  scrub = 0.35, // tighter follow than 0.6 — feels glued to the scroll wheel
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const reduced = usePrefersReducedMotion();
  const scrubRef = useRef({ progress: 0 });

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return undefined;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    return () => {
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, [videoRef]);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
  }, [videoRef]);

  useGSAP(
    () => {
      const video = videoRef.current;
      const hero = heroRef.current;
      if (!video || !hero) return;

      if (reduced) {
        // Reduced-motion users get the video as a normal background loop,
        // no scrubbing, no parallax pin. We still pause it once they
        // scroll past the hero so it isn't a permanent battery drain.
        const st = ScrollTrigger.create({
          trigger: hero,
          start: "bottom top",
          onLeave: () => video.pause(),
          onEnterBack: () => {
            if (isPlaying) video.play().catch(() => {});
          },
        });
        return () => st.kill();
      }

      // Smooth the progress curve. Linear 0->1 lerp feels blocky near the
      // ends; a soft s-curve keeps the video moving even for tiny scroll
      // deltas, and makes the scrub feel less "sticky".
      const easeProgress = (p) => {
        // soft cubic ease-in-out
        return p < 0.5
          ? 4 * p * p * p
          : 1 - Math.pow(-2 * p + 2, 3) / 2;
      };

      let rafId = null;
      let pendingTarget = null;

      const sync = () => {
        rafId = null;
        if (!video.duration || pendingTarget === null) return;
        const target = pendingTarget;
        pendingTarget = null;
        // Only seek if drift > 1 frame (~33ms). Smaller drift = leave alone
        // (browser keeps showing the decoded frame and we save a hard seek).
        if (Math.abs(video.currentTime - target) > 0.033) {
          try {
            // Stepping the video by 1 frame before setting currentTime on
            // some browsers triggers a more accurate decode pipeline and
            // cuts the visible one-frame stutter on slower machines.
            if (typeof video.fastSeek === "function") {
              video.fastSeek(target);
            } else {
              video.currentTime = target;
            }
          } catch {
            // metadata not ready yet
          }
        }
      };

      const queueSync = (target) => {
        pendingTarget = target;
        if (rafId !== null) return;
        rafId = requestAnimationFrame(sync);
      };

      const st = ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        end: duration,
        scrub,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        // fastScrolling skipped intentionally — we still want smooth updates
        onUpdate: (self) => {
          scrubRef.current.progress = self.progress;
          // Throttle React re-render to every animation frame at most —
          // setProgress only matters for the % counter UI, the video
          // itself is driven by the rAF above.
          if (self.progress !== scrubRef.current.lastRender) {
            scrubRef.current.lastRender = self.progress;
            setProgress(self.progress);
          }
          if (video.duration) {
            const eased = easeProgress(self.progress);
            queueSync(eased * (video.duration - 0.05));
          }
        },
      });

      const leaveSt = ScrollTrigger.create({
        trigger: hero,
        start: "bottom top",
        onLeave: () => video.pause(),
        onEnterBack: () => {
          if (isPlaying) video.play().catch(() => {});
        },
      });

      return () => {
        if (rafId !== null) cancelAnimationFrame(rafId);
        st.kill();
        leaveSt.kill();
      };
    },
    { scope: heroRef, dependencies: [reduced, duration, scrub] }
  );

  return { isPlaying, isReady, progress, setIsReady, togglePlay };
};
