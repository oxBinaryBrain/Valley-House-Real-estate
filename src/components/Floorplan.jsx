import { useRef, useState } from "react";
import clsx from "clsx";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { rooms, totals } from "../data/listing";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { REVEAL } from "../utils/motion";

import {
  HiOutlineArrowsRightLeft,
  HiOutlineArrowsUpDown,
} from "react-icons/hi2";

const Floorplan = () => {
  const sectionRef = useRef(null);
  const planRef = useRef(null);
  const numberRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectedRoom = rooms[selectedIndex];

  useGSAP(
    () => {
      if (reduced) return undefined;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      tl.fromTo(
        planRef.current,
        { scale: 0.92, opacity: 0.7 },
        { scale: 1.02, opacity: 1, ease: "none", duration: 1 },
        0
      );

      tl.fromTo(
        ".room-card",
        { opacity: 0.2, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          ease: "power2.out",
          duration: 0.08,
          stagger: 0.05,
        },
        0.04
      );

      tl.fromTo(
        numberRef.current,
        { yPercent: 60, opacity: 0 },
        { yPercent: 0, opacity: 1, ease: "none", duration: 0.3 },
        0
      ).to(
        numberRef.current,
        { yPercent: -180, opacity: 0, ease: "none", duration: 0.4 },
        0.3
      );

      tl.fromTo(
        ".floorplan-stat",
        { y: REVEAL.y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: REVEAL.ease,
          duration: REVEAL.duration * 0.4,
          stagger: REVEAL.stagger,
        },
        0.6
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="floorplan"
      className="relative w-screen bg-paper-50 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(37,35,31,0.6) 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1480px] px-8 sm:px-14">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-eyebrow text-teal-500">04, The floorplan</span>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-light leading-tight tracking-[-0.02em] text-ink-900 sm:text-5xl">
              One level,
              <br />
              <span className="italic text-teal-500">composed around the view.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 text-ink-500/70">
            <HiOutlineArrowsRightLeft className="size-3" />
            <span className="text-eyebrow-muted">118 ft</span>
            <HiOutlineArrowsUpDown className="size-3" />
            <span className="text-eyebrow-muted">76 ft</span>
          </div>
        </div>

        <div
          ref={planRef}
          className="relative mx-auto aspect-[1.55/1] w-full max-w-[1200px] origin-center"
        >
          <svg
            viewBox="0 0 1180 760"
            className="absolute inset-0 size-full"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="hatch"
                patternUnits="userSpaceOnUse"
                width="6"
                height="6"
                patternTransform="rotate(45)"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="6"
                  stroke="rgba(37,35,31,0.15)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            <g opacity="0.4">
              {Array.from({ length: 16 }).map((_, i) => (
                <line
                  key={`v-${i}`}
                  x1={i * 80}
                  y1="0"
                  x2={i * 80}
                  y2="760"
                  stroke="rgba(37,35,31,0.07)"
                />
              ))}
              {Array.from({ length: 10 }).map((_, i) => (
                <line
                  key={`h-${i}`}
                  x1="0"
                  y1={i * 80}
                  x2="1180"
                  y2={i * 80}
                  stroke="rgba(37,35,31,0.07)"
                />
              ))}
            </g>

            <rect
              x="40"
              y="40"
              width="1100"
              height="680"
              rx="12"
              fill="none"
              stroke="#23575C"
              strokeOpacity="0.55"
              strokeWidth="2"
            />
            <rect
              x="40"
              y="600"
              width="1100"
              height="120"
              fill="url(#hatch)"
              opacity="0.4"
            />
            <g stroke="#23575C" strokeOpacity="0.45" strokeWidth="1.5" fill="none">
              <line x1="40" y1="320" x2="520" y2="320" />
              <line x1="520" y1="40" x2="520" y2="600" />
              <line x1="320" y1="320" x2="320" y2="600" />
              <line x1="220" y1="440" x2="520" y2="440" />
              <line x1="720" y1="40" x2="720" y2="380" />
              <line x1="720" y1="380" x2="1140" y2="380" />
              <line x1="900" y1="380" x2="900" y2="600" />
              <line x1="720" y1="500" x2="900" y2="500" />
              <line x1="720" y1="220" x2="1140" y2="220" />
            </g>
            <g
              stroke="#6B8159"
              strokeOpacity="0.55"
              strokeWidth="2"
              strokeDasharray="4 3"
            >
              <line x1="40" y1="720" x2="1140" y2="720" />
              <line x1="320" y1="320" x2="320" y2="600" />
              <line x1="520" y1="440" x2="520" y2="600" />
            </g>
            <rect
              x="600"
              y="640"
              width="380"
              height="50"
              fill="#6B8159"
              fillOpacity="0.55"
              stroke="#23575C"
              strokeOpacity="0.5"
            />
            <text
              x="790"
              y="675"
              fill="#FAF7F2"
              fontFamily="JetBrains Mono, monospace"
              fontSize="11"
              textAnchor="middle"
              letterSpacing="2"
            >
              60 M LAP POOL
            </text>
          </svg>

          {rooms.map((room, i) => {
            const isSelected = selectedIndex === i;
            return (
              <button
                key={room.code}
                type="button"
                onClick={() => setSelectedIndex(i)}
                aria-pressed={isSelected}
                aria-label={`${room.code}, ${room.area}`}
                className={clsx(
                  "room-card absolute flex flex-col justify-between rounded-md border p-3 text-left shadow-sm backdrop-blur-sm transition-all duration-300",
                  isSelected
                    ? "z-20 border-teal-500 bg-paper-50 shadow-md ring-2 ring-teal-500/25"
                    : "z-10 border-teal-500/35 bg-paper-50/90 hover:border-teal-500/70 hover:bg-paper-50"
                )}
                style={{
                  left: room.layout.x,
                  top: room.layout.y,
                  width: room.layout.w,
                  height: room.layout.h,
                }}
              >
                <div className="flex items-center justify-between text-ink-500/70">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.22em]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-teal-500">
                    {room.area}
                  </span>
                </div>
                <div>
                  <p className="font-display text-sm leading-tight text-ink-900 sm:text-base">
                    {room.code}
                  </p>
                  <p className="text-eyebrow-muted text-[8.5px]">
                    Ceiling · {room.height}
                  </p>
                </div>
              </button>
            );
          })}

          <div className="absolute right-3 top-3 flex flex-col items-center gap-1 text-ink-500/60">
            <span className="text-[9px] uppercase tracking-[0.28em]">N</span>
            <span className="block h-6 w-px bg-teal-500/55" />
            <span className="text-[9px] uppercase tracking-[0.28em]">S</span>
            <span className="block h-6 w-px bg-ink-500/20" />
            <span className="text-[9px] uppercase tracking-[0.28em]">V</span>
          </div>
        </div>

        {/* Selected room detail panel */}
        <div
          className="mx-auto mt-8 max-w-[1200px] rounded-2xl border border-ink-500/10 bg-paper-100/80 px-6 py-5 backdrop-blur-sm transition-all duration-300 sm:px-8"
          aria-live="polite"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="text-eyebrow text-teal-500">
                {String(selectedIndex + 1).padStart(2, "0")} · Selected room
              </span>
              <h3 className="font-display mt-1 text-2xl font-light text-ink-900 sm:text-3xl">
                {selectedRoom.code}
              </h3>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-ink-500">
              <div>
                <span className="text-eyebrow-muted block">Area</span>
                <span className="font-display text-lg text-ink-900">{selectedRoom.area}</span>
              </div>
              <div>
                <span className="text-eyebrow-muted block">Ceiling</span>
                <span className="font-display text-lg text-ink-900">{selectedRoom.height}</span>
              </div>
            </div>
          </div>
        </div>

        <span
          ref={numberRef}
          className="pointer-events-none absolute right-[4vw] top-[14vh] z-10 hidden font-display text-[clamp(8rem,22vw,22rem)] font-light italic leading-none text-teal-500/10 lg:block"
        >
          04
        </span>

        <div className="mt-16 border-t border-ink-500/15 pt-8">
          <div className="rooms-grid grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
            {totals.map((t) => (
              <div key={t.label} className="floorplan-stat">
                <span className="text-eyebrow text-ink-500/65">{t.label}</span>
                <p className="mt-1 font-display text-2xl text-ink-900 sm:text-3xl">
                  {t.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Floorplan;