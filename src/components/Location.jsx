import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { HiOutlineGlobeAlt, HiOutlineClock } from "react-icons/hi2";

import { distances, climate, listing } from "../data/listing";

const Location = () => {
  const sectionRef = useRef(null);
  const mapRef = useRef(null);
  const beaconRef = useRef(null);
  const rowRefs = useRef([]);

  useGSAP(
    () => {
      gsap.fromTo(
        mapRef.current,
        { scale: 0.92, opacity: 0.6 },
        {
          scale: 1,
          opacity: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "top 25%",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        beaconRef.current,
        { scale: 0.5, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          ease: "back.out(1.6)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.to(beaconRef.current?.querySelector("[data-beacon-ring]") ?? {}, {
        scale: 2.6,
        opacity: 0,
        duration: 2.4,
        ease: "power1.out",
        repeat: -1,
      });

      rowRefs.current.forEach((row, i) => {
        if (!row) return;
        gsap.fromTo(
          row,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            delay: i * 0.04,
            scrollTrigger: {
              trigger: row,
              start: "top 90%",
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
      id="location"
      className="relative w-screen bg-paper-50 py-24 sm:py-32"
    >
      <div className="relative mx-auto grid max-w-[1480px] grid-cols-1 gap-16 px-8 pt-12 sm:px-14 lg:grid-cols-12">
        <header className="lg:col-span-5">
          <span className="text-eyebrow text-teal-500">05, The location</span>
          <h2 className="font-display mt-3 text-4xl font-light leading-tight tracking-[-0.02em] text-ink-900 sm:text-6xl">
            Forty minutes from anything.
            <br />
            <span className="italic text-teal-500">
              An hour from everything else.
            </span>
          </h2>
          <p className="mt-6 max-w-md text-sm font-normal leading-relaxed text-ink-500/85">
            Valley House sits on the lower flank of the Santa Lucia range,
            four minutes above Carmel-by-the-Sea. The nearest neighbour is a
            half-mile away. The nearest traffic light is forty-five minutes
            south.
          </p>

          <div className="mt-12 space-y-4">
            <span className="text-eyebrow text-ink-500/65">Climate</span>
            <div className="grid grid-cols-2 gap-5">
              {climate.map((c) => (
                <div key={c.label} className="border-t border-ink-500/15 pt-3">
                  <p className="font-display text-2xl text-ink-900">
                    {c.value}
                  </p>
                  <span className="text-eyebrow-muted mt-1 block">
                    {c.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex items-center gap-3 rounded-xl border border-ink-500/10 bg-paper-50/80 p-5 backdrop-blur-sm">
            <span className="flex size-10 items-center justify-center rounded-full bg-teal-500/10 text-teal-500">
              <HiOutlineGlobeAlt className="size-5" />
            </span>
            <div>
              <p className="text-eyebrow text-ink-500/65">Coordinates</p>
              <p className="font-display text-base text-ink-900">
                {listing.coords}
              </p>
            </div>
          </div>
        </header>

        <div className="lg:col-span-7">
          <div
            ref={mapRef}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-ink-500/10 bg-paper-50"
          >
            <svg
              viewBox="0 0 800 600"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 size-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="sea" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#23575C" />
                  <stop offset="100%" stopColor="#194449" />
                </linearGradient>
                <linearGradient id="land" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#E8E0D2" />
                  <stop offset="100%" stopColor="#A89E8C" />
                </linearGradient>
                <pattern
                  id="dots"
                  patternUnits="userSpaceOnUse"
                  width="14"
                  height="14"
                >
                  <circle cx="2" cy="2" r="1" fill="rgba(37,35,31,0.10)" />
                </pattern>
              </defs>

              <rect width="800" height="600" fill="url(#sea)" />
              <rect width="800" height="600" fill="url(#dots)" />

              <path
                d="M0 0 L460 0 L420 60 L390 110 L370 160 L360 210 L340 260 L330 310 L300 360 L270 400 L240 450 L200 500 L150 540 L100 580 L0 600 Z"
                fill="url(#land)"
              />

              <path
                d="M380 80 Q420 140 410 220 Q400 300 360 360 Q330 420 290 470 Q240 520 180 570"
                fill="none"
                stroke="#A85A3F"
                strokeOpacity="0.55"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />

              <path
                d="M0 40 Q160 80 280 120 Q360 160 380 200 Q360 240 280 280 Q160 320 0 360"
                fill="none"
                stroke="rgba(37,35,31,0.20)"
                strokeWidth="1"
              />

              <g
                fill="rgba(37,35,31,0.65)"
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
                letterSpacing="2"
              >
                <circle cx="430" cy="200" r="3" fill="#23575C" />
                <text x="440" y="204">PFEIFFER</text>

                <circle cx="540" cy="350" r="2.5" />
                <text x="550" y="354">LUCIA</text>

                <circle cx="610" cy="440" r="2.5" />
                <text x="620" y="444">GARRAPATA</text>

                <circle cx="700" cy="520" r="3" fill="#23575C" />
                <text x="710" y="524">CARMEL</text>
              </g>

              <g transform="translate(700,60)" stroke="#23575C" strokeOpacity="0.5">
                <circle cx="0" cy="0" r="22" fill="none" />
                <line x1="0" y1="-22" x2="0" y2="22" />
                <line x1="-22" y1="0" x2="22" y2="0" />
                <text
                  x="-3"
                  y="-26"
                  fill="#23575C"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9"
                >
                  N
                </text>
              </g>

              <g
                transform="translate(50,540)"
                stroke="#25231F"
                strokeOpacity="0.4"
                fontFamily="JetBrains Mono, monospace"
              >
                <line x1="0" y1="0" x2="120" y2="0" />
                <line x1="0" y1="-3" x2="0" y2="3" />
                <line x1="60" y1="-3" x2="60" y2="3" />
                <line x1="120" y1="-3" x2="120" y2="3" />
                <text x="0" y="20" fontSize="9" fill="#25231F" opacity="0.6">
                  0    5 mi    10 mi
                </text>
              </g>
            </svg>

            <div
              ref={beaconRef}
              className="absolute"
              style={{ left: "47%", top: "33%" }}
            >
              <div
                data-beacon-ring
                className="beacon-ring absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal-500/70"
                style={{ width: 24, height: 24 }}
              />
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-500 shadow-[0_0_24px_4px_rgba(35,87,92,0.6)]"
                style={{ width: 12, height: 12 }}
              />
              <div className="absolute left-6 top-3 whitespace-nowrap rounded-md border border-ink-500/15 bg-paper-50/90 px-3 py-1.5 backdrop-blur-md">
                <span className="text-eyebrow text-teal-500">Valley House</span>
              </div>
            </div>

            <div className="absolute bottom-4 left-4 rounded-lg border border-ink-500/15 bg-paper-50/90 px-4 py-3 backdrop-blur-md">
              <span className="text-eyebrow text-ink-500/65">Listed by</span>
              <p className="font-display text-base text-ink-900">
                {listing.brand.name}
              </p>
            </div>
            <div className="absolute bottom-4 right-4 rounded-lg border border-ink-500/15 bg-paper-50/90 px-4 py-3 text-right backdrop-blur-md">
              <span className="text-eyebrow text-ink-500/65">Time zone</span>
              <p className="font-display text-base text-ink-900">
                Pacific · GMT −8
              </p>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between border-b border-ink-500/15 pb-3">
              <span className="text-eyebrow text-ink-500/65">Distances</span>
              <span className="text-eyebrow-muted flex items-center gap-2">
                <HiOutlineClock className="size-3" />
                Door to door
              </span>
            </div>
            <ul className="divide-y divide-ink-500/10">
              {distances.map((d, i) => (
                <li
                  key={d.place}
                  ref={(el) => (rowRefs.current[i] = el)}
                  className="flex items-center justify-between py-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-eyebrow text-teal-500">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-lg text-ink-900">
                      {d.place}
                    </span>
                  </div>
                  <span className="text-sm font-normal text-ink-500/75">
                    {d.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
