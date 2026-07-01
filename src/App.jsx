import { lazy, Suspense, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StickyViewingCTA from "./components/StickyViewingCTA";
import { useLenis } from "./hooks/useLenis";

// Lazy-load everything below the fold — shaves ~30 KB of initial JS.
const Residence = lazy(() => import("./components/Residence"));
const Estate = lazy(() => import("./components/Estate"));
const Gallery = lazy(() => import("./components/Gallery"));
const Floorplan = lazy(() => import("./components/Floorplan"));
const Location = lazy(() => import("./components/Location"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

// Section fallback: paper-toned so the page reads as continuous
// cream during lazy-load rather than flashing black.
const SectionFallback = () => (
  <div className="h-dvh w-screen bg-paper-50" aria-hidden="true" />
);

const App = () => {
  useLenis();

  // On every mount/reload, scroll to the top so the hero is visible.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden bg-paper-50 text-ink-900">
      <Navbar />
      <Hero />
      <Suspense fallback={<SectionFallback />}>
        <Residence />
        <Estate />
        <Gallery />
        <Floorplan />
        <Location />
        <Contact />
        <Footer />
      </Suspense>
      <StickyViewingCTA />
    </main>
  );
};

export default App;
