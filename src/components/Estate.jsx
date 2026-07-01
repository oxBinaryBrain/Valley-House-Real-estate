import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  HiOutlineArrowsPointingOut,
  HiOutlineSun,
  HiOutlineSparkles,
  HiOutlineSquare3Stack3D,
  HiOutlineHomeModern,
  HiOutlineCubeTransparent,
} from "react-icons/hi2";

import { features } from "../data/listing";
import { REVEAL } from "../utils/motion";

const ICONS = {
  HomeModern: HiOutlineHomeModern,
  Sun: HiOutlineSun,
  ArrowsPointingOut: HiOutlineArrowsPointingOut,
  CubeTransparent: HiOutlineCubeTransparent,
  Square3Stack3D: HiOutlineSquare3Stack3D,
  Sparkles: HiOutlineSparkles,
};

const Estate = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardRefs = useRef([]);

  useGSAP(
    () => {
      gsap.fromTo(
        headerRef.current?.querySelectorAll("[data-rise]") ?? [],
        { y: REVEAL.y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: REVEAL.ease,
          duration: REVEAL.duration,
          stagger: REVEAL.stagger,
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 80%",
            end: "top 35%",
            toggleActions: "play none none reverse",
          },
        }
      );

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: REVEAL.y * 2, opacity: 0, rotate: i % 2 === 0 ? -0.3 : 0.3 },
          {
            y: 0,
            opacity: 1,
            rotate: 0,
            ease: REVEAL.ease,
            duration: REVEAL.duration,
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              end: "top 55%",
              toggleActions: "play none none reverse",
            },
          }
        );

        const art = card.querySelector("[data-bento-art]");
        if (art) {
          gsap.fromTo(
            art,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="estate"
      className="relative w-screen bg-paper-50 py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(37,35,31,0.6) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto max-w-[1480px] px-8 sm:px-14">
        <header ref={headerRef} className="mb-20 grid grid-cols-12 gap-6">
          <span data-rise className="text-eyebrow text-teal-500 md:col-span-2">
            02, The estate
          </span>
          <div className="md:col-span-7">
            <h2
              data-rise
              className="font-display text-4xl font-light leading-[1.04] tracking-[-0.02em] text-ink-900 sm:text-6xl md:text-7xl"
            >
              Seven details
              <br />
              that make{" "}
              <span className="italic text-teal-500">the difference.</span>
            </h2>
          </div>
          <p
            data-rise
            className="text-sm font-normal leading-relaxed text-ink-500/80 md:col-span-3 md:mt-2"
          >
            A short, opinionated list of the things the architect, the seller,
            and our team agreed mattered most, the way you&apos;d describe a
            house you loved, to a friend who&apos;d actually listen.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {features.map((f, i) => {
            const Icon = ICONS[f.icon] ?? HiOutlineSparkles;
            return (
              <article
                key={f.title}
                ref={(el) => (cardRefs.current[i] = el)}
                className={`group relative overflow-hidden rounded-2xl border border-ink-500/10 bg-paper-100/80 backdrop-blur-sm transition-all duration-500 hover:border-teal-500/40 ${f.span}`}
              >
                <div
                  data-bento-art
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${f.accent} opacity-50 transition-opacity duration-700 group-hover:opacity-90`}
                />
                <div className="pointer-events-none absolute inset-3 z-10">
                  <span className="absolute left-0 top-0 h-3 w-px bg-teal-500/45" />
                  <span className="absolute left-0 top-0 h-px w-3 bg-teal-500/45" />
                  <span className="absolute bottom-0 right-0 h-3 w-px bg-teal-500/45" />
                  <span className="absolute bottom-0 right-0 h-px w-3 bg-teal-500/45" />
                </div>
                <div className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-9">
                  <div className="flex items-center justify-between">
                    <span className="text-eyebrow text-ink-500/65">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex size-10 items-center justify-center rounded-full border border-ink-500/20 text-teal-500 transition-colors group-hover:border-teal-500 group-hover:bg-teal-500 group-hover:text-paper-50">
                      <Icon className="size-4" />
                    </span>
                  </div>
                  <div className="mt-12">
                    <h3 className="font-display text-2xl font-normal leading-snug text-ink-900 sm:text-3xl">
                      {f.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm font-normal leading-relaxed text-ink-500/85">
                      {f.body}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-20 flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
          <p className="font-display text-2xl italic text-ink-500 sm:text-3xl">
            &ldquo;Nothing is added that doesn&apos;t need to be there.&rdquo;
          </p>
          <span className="text-eyebrow-muted">Design brief, page 4</span>
        </div>
      </div>
    </section>
  );
};

export default Estate;
