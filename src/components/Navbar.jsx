import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { HiOutlineArrowLongRight } from "react-icons/hi2";

import { navItems, sections, listing } from "../data/listing";
import { usePageProgress } from "../hooks/usePageProgress";
import Logo from "./Logo";
import Button from "./Button";

const SECTION_IDS = sections.map((s) => s.id);

/**
 * Top navbar. One row on desktop, three slots:
 *
 *   [Brand]    [Primary nav]    [Listing ref + View CTA]
 *
 * On scroll past the hero, the navbar condenses from a transparent
 * pill into a solid paper pill with a hairline border, and a
 * 1px scroll-progress bar grows across the top edge.
 *
 * No GSAP, no `window.scroll` listeners. A single rAF-batched
 * scroll handler reads scrollY directly and toggles two booleans.
 *
 * Eyebrow restraint: 0 eyebrows in this component. The active
 * link is communicated by an underline + accent color, not by
 * a "01 / Residence" label.
 */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { progress, activeId } = usePageProgress(SECTION_IDS);

  const rafRef = useRef(null);
  const lastStateRef = useRef({ scrolled: false, pastHero: false });

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        const y = window.scrollY;
        const nextScrolled = y > 24;
        const nextPastHero = y > window.innerHeight * 0.6;
        if (
          nextScrolled !== lastStateRef.current.scrolled ||
          nextPastHero !== lastStateRef.current.pastHero
        ) {
          lastStateRef.current = { scrolled: nextScrolled, pastHero: nextPastHero };
          setScrolled(nextScrolled);
          setPastHero(nextPastHero);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Mobile sheet: lock body scroll while open, close on Escape.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      {/* Site-wide scroll progress hairline */}
      <div
        className="fixed inset-x-0 top-0 z-50 h-px bg-ink-500/10"
        aria-hidden="true"
      >
        <div
          className="h-full bg-teal-500"
          style={{
            width: `${progress * 100}%`,
            transition: "width 0.1s linear",
          }}
        />
      </div>

      {/* Navbar shell. Always one row. Height 64px on desktop,
          56px on mobile. Padding is on the inner nav, not the
          shell, so the shell can have negative top margin to
          collapse onto the page edge. */}
      <div
        className={clsx(
          "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300",
          scrolled
            ? "border-b border-ink-500/10 bg-paper-50/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <nav className="mx-auto flex h-16 max-w-[1480px] items-center justify-between gap-6 px-5 sm:h-16 sm:px-8">
          {/* Brand slot */}
          <a
            href="#hero"
            className="flex shrink-0 items-center"
            aria-label="Valley House"
          >
            <Logo tone={pastHero ? "dark" : "light"} />
          </a>

          {/* Center nav — single line, hidden on mobile (we leave
              the CTA in the right slot for mobile users). */}
          <div className="hidden md:flex md:flex-1 md:justify-center">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = activeId === id;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={clsx(
                        "group relative inline-flex items-center rounded-full px-4 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.22em] transition-colors",
                        pastHero
                          ? "text-ink-500 hover:text-ink-900"
                          : "text-paper-50/80 hover:text-paper-50",
                        isActive && pastHero && "text-ink-900"
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                      <span
                        className={clsx(
                          "absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-teal-500 transition-transform duration-300",
                          isActive && "scale-x-100"
                        )}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right slot — listing code + view CTA */}
          <div className="flex shrink-0 items-center gap-3">
            {/* Hamburger — visible only on mobile */}
            <button
              className="flex size-10 items-center justify-center rounded-full border transition-colors md:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <line x1="2" y1="5" x2="16" y2="5" />
                <line x1="2" y1="9" x2="16" y2="9" />
                <line x1="2" y1="13" x2="16" y2="13" />
              </svg>
            </button>

            <span
              className={clsx(
                "hidden font-mono text-[10px] uppercase tracking-[0.28em] transition-colors lg:inline",
                pastHero ? "text-ink-500/70" : "text-paper-50/70"
              )}
            >
              {listing.ref}
            </span>
            <Button
              href="#contact"
              title="Book a viewing"
              variant={pastHero ? "nav" : "nav-ghost"}
              containerClass="px-4 py-2 text-[10.5px] sm:px-5 sm:py-2.5"
              rightIcon={
                <HiOutlineArrowLongRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              }
            />
          </div>
        </nav>
      </div>

      {/* Mobile nav sheet */}
      <div
        className={clsx(
          "fixed inset-0 z-50 transition-opacity duration-300 md:hidden",
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
        aria-hidden={!menuOpen}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-ink-900/60 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />

        {/* Sheet */}
        <div
          className={clsx(
            "absolute bottom-0 left-0 right-0 rounded-t-3xl bg-paper-50 px-8 pt-8 pb-12 transition-transform duration-300",
            menuOpen ? "translate-y-0" : "translate-y-full"
          )}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Drag handle */}
          <div className="mx-auto mb-8 h-1 w-10 rounded-full bg-ink-500/20" />

          {/* Logo + close */}
          <div className="mb-10 flex items-center justify-between">
            <Logo tone="dark" withWordmark />
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="flex size-10 items-center justify-center rounded-full border border-ink-500/20 text-ink-500"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <line x1="1" y1="1" x2="13" y2="13" />
                <line x1="13" y1="1" x2="1" y2="13" />
              </svg>
            </button>
          </div>

          {/* Nav items */}
          <nav aria-label="Mobile navigation">
            <ul className="space-y-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-5 py-4 font-display text-2xl font-light tracking-[-0.01em] text-ink-900 transition-colors hover:bg-ink-500/5"
                  >
                    {item.label}
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA at bottom */}
          <div className="mt-8 border-t border-ink-500/10 pt-8">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-3 rounded-full bg-ink-900 px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-paper-50"
            >
              Book a viewing
              <HiOutlineArrowLongRight className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
