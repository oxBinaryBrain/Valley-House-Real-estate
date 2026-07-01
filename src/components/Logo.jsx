import clsx from "clsx";

/**
 * Valley House logo.
 *
 * Two pieces that always travel together:
 *
 *   [Monogram]  Valley House
 *               CARMEL-BY-THE-SEA
 *
 * The monogram is a stylised oak / roofline — a triangle sitting
 * on a filled circle. The wordmark uses Fraunces for the display
 * line and JetBrains Mono for the eyebrow. Everything inherits
 * `currentColor`, so the parent decides whether the logo sits
 * over paper (text-ink-900) or over the dark hero (text-paper-50)
 * just by toggling a single text-color class.
 *
 * Props
 *   - tone    "dark" (default, on paper) | "light" (over dark)
 *   - size    monogram badge size in px (default 36)
 *   - withWordmark  when true, render the wordmark next to it
 *   - stacked when true, stack the wordmark under the monogram
 *                   instead of placing it to the right
 *   - className pass-through to the root element
 */
const Logo = ({
  tone = "dark",
  size = 36,
  withWordmark = true,
  stacked = false,
  className,
}) => {
  const dark = tone === "dark";
  const badgeClasses = dark
    ? "border-teal-500/40 bg-paper-50 text-teal-600"
    : "border-paper-50/40 bg-paper-50/10 text-paper-50";

  const wordmarkClasses = dark ? "text-ink-900" : "text-paper-50";
  const eyebrowClasses = dark ? "text-ink-500/70" : "text-paper-50/70";

  const Monogram = (
    <span
      className={clsx(
        "grid shrink-0 place-items-center rounded-full border transition-colors",
        badgeClasses
      )}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        width={Math.round(size * 0.42)}
        height={Math.round(size * 0.42)}
        viewBox="0 0 14 14"
        fill="none"
      >
        <path
          d="M7 1L12.5 11.5H1.5L7 1Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="7" cy="9" r="1.5" fill="currentColor" />
      </svg>
    </span>
  );

  if (!withWordmark) return Monogram;

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-3 leading-none",
        stacked && "flex-col items-start gap-2",
        className
      )}
    >
      {Monogram}
      <span
        className={clsx(
          "flex flex-col leading-none",
          stacked && "items-start"
        )}
      >
        <span
          className={clsx(
            "font-display text-[16px] font-medium tracking-tight transition-colors",
            wordmarkClasses
          )}
        >
          Valley House
        </span>
        <span
          className={clsx(
            "font-mono text-[9px] uppercase tracking-[0.3em] transition-colors",
            eyebrowClasses
          )}
        >
          Carmel-by-the-Sea
        </span>
      </span>
    </span>
  );
};

export default Logo;