/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Display: a contemporary editorial serif. Warm, slightly chunky,
        // reads like a Sotheby's / Compass modern listing rather than a
        // five-star hotel logo.
        display: ["Fraunces", "ui-serif", "Georgia", "serif"],
        // Body: Inter Display, more humanist than Inter Tight at display sizes.
        sans: [
          "'Inter Display'",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        // Mono for eyebrow / metadata.
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
        // Original template fonts (kept for backward compatibility).
        zentry: ["zentry", "sans-serif"],
        general: ["general", "sans-serif"],
        "circular-web": ["circular-web", "sans-serif"],
        "robert-medium": ["robert-medium", "sans-serif"],
        "robert-regular": ["robert-regular", "sans-serif"],
      },
      colors: {
        // Soft modern palette: cream + warm grey + sage + deep teal +
        // muted terracotta. Used by every section identically (color
        // consistency lock).
        paper: {
          50: "#FAF7F2",  // page bg (light)
          100: "#F2EDE4",
          200: "#E8E0D2",
        },
        ink: {
          50: "#FFFFFF",
          100: "#F4EFE6",
          200: "#E6DFD0",
          300: "#A89E8C",
          400: "#7A7363",
          500: "#3D3A33",
          700: "#25231F",
          900: "#15140F",  // deep text
        },
        sage: {
          50: "#EEF1EA",
          100: "#D9E1D0",
          200: "#B6C3A2",
          400: "#8DA378",
          500: "#6B8159",
          600: "#536846",
        },
        teal: {
          400: "#2F6E73",
          500: "#23575C",
          600: "#194449",
          700: "#0F2F33",
        },
        clay: {
          400: "#C87456",
          500: "#A85A3F",
          600: "#874530",
        },
      },
      letterSpacing: {
        tightest: "-0.04em",
        ultra: "-0.06em",
      },
    },
  },
  plugins: [],
};
