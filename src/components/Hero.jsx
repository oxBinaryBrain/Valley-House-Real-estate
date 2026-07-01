import { useEffect, useRef, useState } from "react";

import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

import HeroLoader from "./hero/HeroLoader";
import HeroVideoStage from "./hero/HeroVideoStage";
import HeroContent from "./hero/HeroContent";
import HeroHUD from "./hero/HeroHUD";

/**
 * Hero — full-bleed cinematic video, scrubbed by scroll.
 *
 *   - The wrapper is 200vh tall. The video plays pinned inside a
 *     sticky 100vh stage. As the user scrolls, the video scrubs.
 *   - The video frame is full-bleed, no clip-path overlay. The
 *     hero is the video and the content; nothing sits on top of
 *     the video as a windowed frame.
 *   - When the user scrolls past the wrapper, the sticky stage
 *     releases and the next section begins in normal flow.
 *
 * The video is the hero.
 */
const Hero = () => {
  const wrapperRef = useRef(null);
  const videoRef = useRef(null);
  const loadingRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  // Pause / resume based on native events.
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
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
  };

  // Fade out the loader veil once the video has data.
  useEffect(() => {
    if (!isReady || !loadingRef.current) return undefined;
    loadingRef.current.style.opacity = "0";
    const t = setTimeout(() => {
      if (loadingRef.current) loadingRef.current.style.display = "none";
    }, 700);
    return () => clearTimeout(t);
  }, [isReady]);

  // Single scroll listener drives the video scrub. Pure CSS does
  // the pinning (position: sticky), so no GSAP pin-spacer is needed.
  useEffect(() => {
    if (reduced) return undefined;

    let rafId = null;
    let pendingTarget = null;
    let lastP = -1;

    const wrapper = wrapperRef.current;
    const video = videoRef.current;
    if (!wrapper || !video) return undefined;

    const easeProgress = (p) =>
      p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

    const sync = () => {
      rafId = null;
      if (pendingTarget === null || !video.duration) return;
      const target = pendingTarget;
      pendingTarget = null;
      // Drift > 1 frame (~33ms) before seeking — smaller drift = leave
      // the decoded frame alone to avoid hard seeks. Using the
      // actual frame duration of the loaded video (rounded up) gives
      // a tighter threshold on high-FPS sources and a looser one on
      // low-FPS sources.
      const frameMs = video.duration > 0 ? 1 / Math.max(24, 30) : 0.033;
      if (Math.abs(video.currentTime - target) > frameMs) {
        try {
          if (typeof video.fastSeek === "function") video.fastSeek(target);
          else video.currentTime = target;
        } catch {
          // metadata not ready
        }
      }
    };

    const onScroll = () => {
      const rect = wrapper.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      // Scrubbing window: only update currentTime while the wrapper
      // is moving past the viewport (top is below 0 and bottom is
      // above the bottom edge). After that we stop seeking — the
      // video finishes naturally so there's no awkward stuck-frame
      // at the seam.
      const inRange = rect.top < 0 && rect.bottom > window.innerHeight;
      const scrolled = inRange ? Math.min(Math.max(-rect.top, 0), total) : 0;
      const p = total > 0 ? scrolled / total : 0;
      const eased = easeProgress(p);

      if (Math.abs(p - lastP) > 0.001) {
        lastP = p;
        setProgress(p);
      }
      if (video.duration && inRange) {
        const safeEnd = Math.max(0, video.duration - Math.max(0.1, frameMs * 3));
        pendingTarget = Math.min(safeEnd, eased * safeEnd);
      } else if (!inRange && video.duration) {
        // Released: snap the video to its end so it never appears
        // frozen on the last scrubbed frame when the user has
        // already moved on.
        pendingTarget = video.duration - 0.05;
      }
      if (rafId === null) rafId = requestAnimationFrame(sync);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [reduced, isReady]);

  return (
    <section
      ref={wrapperRef}
      id="hero"
      className="relative w-full bg-ink-900"
      style={{ height: "200vh" }}
    >
      <HeroLoader ref={loadingRef} />

      {/* Sticky stage: full-viewport, fixed while the wrapper scrolls. */}
      <div className="cursor-scrub sticky top-0 flex h-dvh w-full flex-col overflow-hidden bg-ink-900">
        {/* Video at full bleed. No clip-path overlay, no frame. */}
        <HeroVideoStage
          ref={videoRef}
          onLoadedData={() => setIsReady(true)}
        />

        {/* Content panel — title, lede, stats, CTAs. */}
        <HeroContent />

        {/* HUD + scroll hint sit above the video. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-8 pb-8 sm:px-14">
          <HeroHUD
            isPlaying={isPlaying}
            progress={progress}
            onTogglePlay={togglePlay}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
