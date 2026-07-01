import { useEffect, useCallback } from "react";
import clsx from "clsx";
import { HiOutlineChevronLeft, HiOutlineChevronRight, HiOutlineXMark } from "react-icons/hi2";
import GalleryArt from "./GalleryArt";

const GalleryLightbox = ({ items, index, onClose, onNavigate }) => {
  const item = items[index];

  const goPrev = useCallback(() => {
    onNavigate((index - 1 + items.length) % items.length);
  }, [index, items.length, onNavigate]);

  const goNext = useCallback(() => {
    onNavigate((index + 1) % items.length);
  }, [index, items.length, onNavigate]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, goPrev, goNext]);

  if (!item) return null;

  return (
    <div
      className="gallery-lightbox fixed inset-0 z-[70] flex items-center justify-center bg-ink-900/90 p-4 backdrop-blur-md sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — gallery view`}
      onClick={onClose}
    >
      <div
        className="relative flex h-full max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-paper-50/15 bg-ink-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <GalleryArt
            item={item}
            index={index}
            className="gallery-art absolute inset-0 size-full"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/20 to-ink-900/30" />
        </div>

        <div className="relative z-10 flex shrink-0 items-end justify-between gap-4 border-t border-paper-50/10 px-6 py-5 sm:px-8">
          <div>
            <span className="text-eyebrow text-teal-400">
              {String(index + 1).padStart(2, "0")} / {items.length}
            </span>
            <h3 className="font-display mt-1 text-2xl font-light text-paper-50 sm:text-3xl">
              {item.title}
            </h3>
            <p className="mt-1 text-sm text-paper-200/80">{item.caption}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="grid size-10 place-items-center rounded-full border border-paper-50/25 text-paper-50 transition-colors hover:border-teal-400 hover:text-teal-300"
            >
              <HiOutlineChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="grid size-10 place-items-center rounded-full border border-paper-50/25 text-paper-50 transition-colors hover:border-teal-400 hover:text-teal-300"
            >
              <HiOutlineChevronRight className="size-5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="grid size-10 place-items-center rounded-full border border-paper-50/25 text-paper-50 transition-colors hover:border-teal-400 hover:text-teal-300"
            >
              <HiOutlineXMark className="size-5" />
            </button>
          </div>
        </div>

        <div className="flex shrink-0 justify-center gap-2 border-t border-paper-50/10 px-6 py-4">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to image ${i + 1}`}
              onClick={() => onNavigate(i)}
              className={clsx(
                "h-1.5 rounded-full transition-all duration-300",
                i === index ? "w-8 bg-teal-400" : "w-1.5 bg-paper-50/30 hover:bg-paper-50/50"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GalleryLightbox;