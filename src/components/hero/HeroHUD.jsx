import { HiOutlinePlay, HiOutlinePause } from "react-icons/hi2";

/**
 * Bottom-left HUD: play/pause + scrub percentage readout.
 */
const HeroHUD = ({ isPlaying, progress, onTogglePlay }) => (
  <div className="pointer-events-auto flex items-center gap-3">
    <button
      onClick={onTogglePlay}
      className="group flex size-11 items-center justify-center rounded-full border border-paper-50/40 text-paper-50 transition-colors hover:border-teal-400 hover:text-teal-300"
      aria-label={isPlaying ? "Pause hero video" : "Play hero video"}
    >
      {isPlaying ? (
        <HiOutlinePause className="size-4" />
      ) : (
        <HiOutlinePlay className="size-4 translate-x-px" />
      )}
    </button>
    <div className="flex flex-col leading-none">
      <span className="text-eyebrow-muted text-[9.5px] text-paper-50/70">
        Cinematic tour
      </span>
      <span className="font-mono text-sm tabular-nums text-paper-50/90">
        {Math.round(progress * 100).toString().padStart(2, "0")} %
      </span>
    </div>
  </div>
);

export default HeroHUD;
