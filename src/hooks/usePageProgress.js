import { useEffect, useState } from "react";
import { useWindowScroll } from "react-use";

/**
 * Whole-page scroll progress (0–1) + current in-view section id.
 * Drives the site-wide progress hairline + the navbar's active link.
 */
export const usePageProgress = (sectionIds) => {
  const { y: scrollY } = useWindowScroll();
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState(sectionIds[0] ?? null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    setProgress(p);

    // Probe slightly above center so shorter sections (floorplan, location)
    // register before the user scrolls past them.
    const probe = window.innerHeight * 0.28;
    let bestId = sectionIds[0] ?? null;
    let bestDist = Infinity;

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) continue;
      const dist = Math.abs(rect.top + rect.height * 0.15 - probe);
      if (dist < bestDist) {
        bestDist = dist;
        bestId = id;
      }
    }

    setActiveId((prev) => (bestId !== prev ? bestId : prev));
  }, [scrollY, sectionIds]);

  return { progress, activeId };
};