import { useRef, useState } from "react";
import clsx from "clsx";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { HiOutlineArrowsPointingOut } from "react-icons/hi2";

import { gallery } from "../data/listing";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { REVEAL } from "../utils/motion";
import GalleryArt from "./gallery/GalleryArt";
import GalleryLightbox from "./gallery/GalleryLightbox";

const grainStyle = {
  backgroundImage:
    "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.45'/></svg>\")",
};

const GalleryCard = ({ item, index, onOpen, className, interactive = true }) => (
  <article
    className={clsx(
      "gallery-card group relative flex shrink-0 flex-col justify-end overflow-hidden rounded-3xl border border-ink-500/10 bg-paper-100 p-8 transition-colors hover:border-teal-500/40 sm:p-10",
      interactive && "cursor-pointer",
      className
    )}
    onClick={interactive ? () => onOpen(index) : undefined}
    onKeyDown={
      interactive
        ? (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpen(index);
            }
          }
        : undefined
    }
    role={interactive ? "button" : undefined}
    tabIndex={interactive ? 0 : undefined}
    aria-label={interactive ? `View ${item.title}` : undefined}
  >
    <GalleryArt
      item={item}
      index={index}
      className="gallery-art absolute inset-0 size-full"
    />
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/95 via-ink-900/30 to-transparent" />
    <div
      className="pointer-events-none absolute inset-0 opacity-50 mix-blend-overlay"
      style={grainStyle}
    />

    <div className="relative z-10 max-w-md">
      <div className="flex items-center justify-between gap-4">
        <span className="text-eyebrow text-teal-500">
          {String(index + 1).padStart(2, "0")} / {gallery.length}
        </span>
        {interactive && (
          <span className="flex size-9 items-center justify-center rounded-full border border-paper-50/25 text-paper-50/80 opacity-0 transition-opacity group-hover:opacity-100">
            <HiOutlineArrowsPointingOut className="size-4" />
          </span>
        )}
      </div>
      <h3 className="mt-2 font-display text-3xl leading-tight tracking-[-0.015em] text-ink-50 sm:text-4xl">
        {item.title}
      </h3>
      <p className="mt-3 text-sm font-normal text-ink-50/85">{item.caption}</p>
    </div>
  </article>
);

const Gallery = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const reduced = usePrefersReducedMotion();

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);

  useGSAP(
    () => {
      if (reduced) return undefined;
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return undefined;

      const computeTravel = () => track.scrollWidth - window.innerWidth + 80;

      const tween = gsap.to(track, {
        x: () => -computeTravel(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => setScrollProgress(self.progress),
        },
      });

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: REVEAL.y, opacity: 0, rotate: i % 2 === 0 ? -1 : 1 },
          {
            y: 0,
            opacity: 1,
            rotate: 0,
            ease: REVEAL.ease,
            duration: REVEAL.duration * 0.9,
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: "left 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      return () => tween.scrollTrigger?.kill();
    },
    { scope: sectionRef }
  );

  const handleMobileScroll = (e) => {
    const el = e.currentTarget;
    const cardWidth = el.firstElementChild?.offsetWidth ?? 1;
    const gap = 24;
    const idx = Math.round(el.scrollLeft / (cardWidth + gap));
    setMobileIndex(Math.min(Math.max(idx, 0), gallery.length - 1));
  };

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className={clsx(
        "relative w-screen overflow-hidden bg-paper-50",
        !reduced && "md:h-dvh"
      )}
    >
      <div className="pointer-events-none absolute inset-0 z-0 hidden items-center justify-center md:flex">
        <span className="font-display text-[clamp(14rem,38vw,40rem)] font-light italic leading-none text-ink-500/[0.05]">
          03
        </span>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 px-8 pt-24 sm:px-14">
        <div className="mx-auto flex max-w-[1480px] items-end justify-between">
          <div>
            <span className="text-eyebrow text-teal-500">03, The gallery</span>
            <h2 className="font-display mt-3 max-w-2xl text-3xl font-light leading-tight tracking-[-0.02em] text-ink-900 sm:text-5xl">
              Six rooms,
              <br />
              <span className="italic text-teal-500">one composition.</span>
            </h2>
          </div>
          <div className="hidden flex-col items-end gap-2 text-right md:flex">
            <span className="text-eyebrow-muted">Scroll to explore</span>
            <div className="flex items-center gap-2">
              <span className="h-px w-12 bg-ink-500/30" />
              <span className="font-mono text-[10px] tabular-nums text-ink-500/70">
                {Math.round(scrollProgress * 100).toString().padStart(2, "0")}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Reduced motion: static grid */}
      {reduced ? (
        <div className="relative z-10 mx-auto mt-32 grid max-w-[1480px] grid-cols-1 gap-6 px-8 pb-16 sm:grid-cols-2 sm:px-14 lg:grid-cols-3">
          {gallery.map((item, i) => (
            <GalleryCard
              key={item.title}
              item={item}
              index={i}
              onOpen={setLightboxIndex}
              className="h-[52vh] w-full"
            />
          ))}
        </div>
      ) : (
        <>
          {/* Mobile: horizontal snap carousel */}
          <div
            className="gallery-mobile-track relative z-10 mt-32 flex gap-6 overflow-x-auto px-8 pb-20 md:hidden"
            onScroll={handleMobileScroll}
          >
            {gallery.map((item, i) => (
              <GalleryCard
                key={item.title}
                item={item}
                index={i}
                onOpen={setLightboxIndex}
                className="h-[62vh] w-[85vw] snap-center"
              />
            ))}
          </div>
          <div className="relative z-20 mx-auto -mt-10 flex max-w-[85vw] items-center justify-between px-8 pb-8 md:hidden">
            <span className="text-eyebrow-muted">Swipe</span>
            <span className="font-mono text-[11px] tabular-nums text-ink-500">
              {String(mobileIndex + 1).padStart(2, "0")} / {gallery.length}
            </span>
          </div>

          {/* Desktop: scroll-driven horizontal track */}
          <div className="relative z-10 mt-32 hidden flex-col gap-8 px-8 pb-16 md:absolute md:left-0 md:top-40 md:mt-0 md:flex md:h-[calc(100dvh-10rem)] md:flex-row md:items-center md:gap-10 md:px-0 md:pb-0 md:pl-[8vw] md:pr-[12vw]">
            <div ref={trackRef} className="flex flex-row gap-10">
              {gallery.map((item, i) => (
                <div
                  key={item.title}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                >
                  <GalleryCard
                    item={item}
                    index={i}
                    onOpen={setLightboxIndex}
                    className="h-[68vh] w-[44vw]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Desktop scroll progress bar */}
          <div className="pointer-events-none absolute inset-x-8 bottom-8 z-30 hidden md:block">
            <div className="mx-auto h-px max-w-[1480px] bg-ink-500/15">
              <div
                className="h-full bg-teal-500 transition-[width] duration-100"
                style={{ width: `${scrollProgress * 100}%` }}
              />
            </div>
          </div>
        </>
      )}

      {lightboxIndex !== null && (
        <GalleryLightbox
          items={gallery}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  );
};

export default Gallery;