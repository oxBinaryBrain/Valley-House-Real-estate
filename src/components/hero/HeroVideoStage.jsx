import { forwardRef } from "react";

/**
 * Hero video at full bleed. No clip-path, no frame, no overlay.
 * The <video> ships `controlsList` and `disablePictureInPicture`
 * to prevent native overlay UI from competing with our scrub
 * controls.
 *
 * Tuning for smooth playback regardless of source FPS:
 *   - `playsInline` so iOS does not fullscreen
 *   - `muted` is required by `autoplay` on every browser
 *   - `preload="auto"` lets the browser start fetching immediately
 *   - `x5-video-player-type` removed (deprecated)
 *   - `disableRemotePlayback` keeps AirPlay / casting from interrupting the
 *     scrubbed timeline
 */
const HeroVideoStage = forwardRef(({ onLoadedData }, ref) => (
  <video
    ref={ref}
    src="/videos/hero-video.mp4"
    poster="/videos/hero-video-poster.svg"
    autoPlay
    muted
    loop
    playsInline
    preload="auto"
    controls={false}
    controlsList="nodownload nofullscreen noremoteplayback"
    disablePictureInPicture
    disableRemotePlayback
    aria-label="Cinematic tour of Valley House"
    aria-hidden="false"
    className="absolute inset-0 size-full object-cover"
    onLoadedData={onLoadedData}
  />
));

HeroVideoStage.displayName = "HeroVideoStage";
export default HeroVideoStage;
