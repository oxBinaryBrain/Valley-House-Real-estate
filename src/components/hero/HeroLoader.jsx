import { forwardRef } from "react";

/**
 * First-paint loading veil with the three-body spinner.
 * Faded out by the Hero parent once the video has loaded data.
 */
const HeroLoader = forwardRef((props, ref) => (
  <div
    ref={ref}
    className="pointer-events-none absolute inset-0 z-[60] flex items-center justify-center bg-ink-900"
  >
    <div className="flex flex-col items-center gap-4">
      <div className="three-body">
        <div className="three-body__dot" />
        <div className="three-body__dot" />
        <div className="three-body__dot" />
      </div>
      <p className="text-eyebrow text-teal-400">Loading cinematic tour</p>
    </div>
  </div>
));

HeroLoader.displayName = "HeroLoader";
export default HeroLoader;
