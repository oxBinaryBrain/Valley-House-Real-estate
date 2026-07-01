import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { pullQuotes, listing } from "../data/listing";
import { REVEAL } from "../utils/motion";

/**
 * Residence — the first section after the hero. Intentionally soft.
 *
 * No framed cutout, no architectural-elevation SVG. Two columns
 * on desktop: a quiet text block on the left (who lives there,
 * what it feels like, how the light works) and a tall sage-toned
 * panel on the right that reads as a calm, abstract painting of
 * the property. Below it, three guest quotes stack full-width
 * with generous spacing.
 */
const Residence = () => {
  const sectionRef = useRef(null);
  const quoteRefs = useRef([]);

  useGSAP(
    () => {
      // Subtle rise on quotes — no pinned scrolltelling here. Each
      // quote fades up when it enters the viewport and stays put.
      quoteRefs.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: REVEAL.y, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: REVEAL.ease,
            duration: REVEAL.duration,
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="residence"
      className="relative w-screen bg-paper-50 py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1480px] grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
        {/* Left: a single, generous text block. */}
        <div className="lg:col-span-6">
          <span className="text-eyebrow text-teal-500">01, The house</span>
          <h2 className="font-display mt-4 text-4xl font-light leading-[1.05] tracking-[-0.02em] text-ink-900 sm:text-5xl lg:text-6xl">
            A place to slow down,
            <br />
            <span className="italic text-teal-500">
              four minutes above the sea.
            </span>
          </h2>
          <p className="mt-8 max-w-xl text-base font-normal leading-relaxed text-ink-500 sm:text-lg">
            {listing.subtitle} {listing.lede}
          </p>

          <div className="mt-10 grid max-w-md grid-cols-2 gap-6 border-t border-ink-500/15 pt-8">
            <div>
              <span className="text-eyebrow text-ink-500/65">Sleeps</span>
              <p className="font-display mt-2 text-3xl text-ink-900">
                8<span className="text-base text-ink-500/65"> guests</span>
              </p>
            </div>
            <div>
              <span className="text-eyebrow text-ink-500/65">To the cove</span>
              <p className="font-display mt-2 text-3xl text-ink-900">
                10<span className="text-base text-ink-500/65"> min walk</span>
              </p>
            </div>
            <div>
              <span className="text-eyebrow text-ink-500/65">Bedrooms</span>
              <p className="font-display mt-2 text-3xl text-ink-900">
                4<span className="text-base text-ink-500/65"> + casita</span>
              </p>
            </div>
            <div>
              <span className="text-eyebrow text-ink-500/65">Acres</span>
              <p className="font-display mt-2 text-3xl text-ink-900">
                4<span className="text-base text-ink-500/65"> private</span>
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="mt-10 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-900 underline-offset-8 hover:text-teal-600 hover:underline"
          >
            Stay a week
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Right: an abstract sage-toned panel. No framed image, no
            architectural cutout. Reads as a calm wash of colour
            rather than a property photograph. */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-sage-100">
            <svg
              viewBox="0 0 800 1000"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 size-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="r-bg" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#D9E1D0" />
                  <stop offset="55%" stopColor="#B6C3A2" />
                  <stop offset="100%" stopColor="#7C8A6B" />
                </linearGradient>
                <radialGradient id="r-light" cx="0.7" cy="0.25" r="0.55">
                  <stop offset="0%" stopColor="#FAF7F2" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#FAF7F2" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="r-shadow" x1="0" x2="0" y1="1" y2="0">
                  <stop offset="0%" stopColor="#25231F" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#25231F" stopOpacity="0" />
                </linearGradient>
              </defs>
              <rect width="800" height="1000" fill="url(#r-bg)" />
              <rect width="800" height="1000" fill="url(#r-light)" />
              <rect width="800" height="1000" fill="url(#r-shadow)" />
              {/* A handful of oak silhouettes along the lower edge. */}
              <g fill="#3A4734" opacity="0.55">
                <ellipse cx="120" cy="940" rx="140" ry="60" />
                <ellipse cx="260" cy="980" rx="100" ry="40" />
                <ellipse cx="520" cy="950" rx="180" ry="70" />
                <ellipse cx="720" cy="985" rx="120" ry="45" />
              </g>
              {/* Three oak trunks. */}
              <g fill="#25231F" opacity="0.45">
                <rect x="115" y="700" width="6" height="280" />
                <rect x="375" y="640" width="7" height="320" />
                <rect x="640" y="690" width="6" height="290" />
              </g>
              {/* Soft sun. */}
              <circle cx="600" cy="280" r="80" fill="#FAF7F2" opacity="0.35" />
            </svg>

            {/* A single quiet line over the panel — no eyebrow, no title. */}
            <p className="absolute bottom-6 left-6 right-6 max-w-xs font-display text-lg italic leading-snug text-paper-50 sm:text-xl">
              O oaks at sundown, and the long quiet afterwards.
            </p>
          </div>
        </div>
      </div>

      {/* Three guest quotes — single column, generous spacing. */}
      <div className="mx-auto mt-24 max-w-[1480px] px-6 sm:px-10 lg:px-14">
        <div className="mb-10 flex flex-col gap-2">
          <span className="text-eyebrow text-teal-500">From guests</span>
          <h3 className="font-display max-w-xl text-3xl font-light leading-tight tracking-[-0.02em] text-ink-900 sm:text-4xl">
            A few notes from people who stayed.
          </h3>
        </div>

        <div className="space-y-14">
          {pullQuotes.map((q, i) => (
            <article
              key={i}
              ref={(el) => (quoteRefs.current[i] = el)}
              className="grid grid-cols-1 gap-x-8 gap-y-3 border-t border-ink-500/15 pt-8 md:grid-cols-12"
            >
              <span className="text-eyebrow text-teal-500 md:col-span-3">
                {q.eyebrow}
              </span>
              <blockquote className="font-display text-2xl font-light leading-snug tracking-[-0.015em] text-ink-900 sm:text-3xl md:col-span-7">
                {q.line}
              </blockquote>
              <span className="text-eyebrow-muted md:col-span-2 md:text-right">
                {q.attribution}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Residence;
