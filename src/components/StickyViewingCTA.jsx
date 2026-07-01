import { useEffect, useState } from "react";
import clsx from "clsx";
import { HiOutlinePhone } from "react-icons/hi2";
import { listing } from "../data/listing";

/**
 * Floating "Book a viewing" CTA. Slides in once the hero leaves
 * the viewport, dismissable, with a pulsing dot on the phone pill.
 */
const StickyViewingCTA = () => {
  const [pastHero, setPastHero] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const visible = pastHero && !dismissed;

  return (
    <div
      className={clsx(
        "sticky-cta fixed bottom-6 right-6 z-40 flex items-end gap-2 transition-all duration-500 ease-out",
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      )}
      role="region"
      aria-label="Quick contact"
      aria-hidden={!visible}
    >
      <a
        href={listing.agent.phoneHref}
        className="group hidden items-center gap-3 rounded-full border border-ink-500/15 bg-paper-50/85 px-5 py-3 text-sm text-ink-900 shadow-sm backdrop-blur-xl transition-all hover:border-teal-500/60 md:inline-flex"
      >
        <span className="pulse-dot grid size-2 place-items-center rounded-full bg-teal-500" />
        <span className="font-display">{listing.agent.phone}</span>
      </a>
      <a
        href="#contact"
        className="group inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-[10.5px] font-medium uppercase tracking-[0.22em] text-paper-50 shadow-[0_8px_32px_-8px_rgba(37,35,31,0.35)] transition-all hover:bg-teal-600"
      >
        <HiOutlinePhone className="size-4" />
        Book a viewing
      </a>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss"
        className="grid size-9 place-items-center rounded-full border border-ink-500/15 bg-paper-50/85 text-ink-500/80 backdrop-blur-xl transition-colors hover:text-ink-900"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path
            d="M2 2 L10 10 M10 2 L2 10"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
};

export default StickyViewingCTA;