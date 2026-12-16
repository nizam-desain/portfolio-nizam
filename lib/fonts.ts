import localFont from "next/font/local";

// Nizam Signature Atelier typography, self-hosted (SIL OFL 1.1, Fontsource 5.3.1 Latin builds).
// Only the weights the design uses are shipped. See app/fonts/LICENSES.md.
export const sans = localFont({
  src: [
    { path: "../app/fonts/plus-jakarta-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/plus-jakarta-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../app/fonts/plus-jakarta-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sans",
  // The body face is the usual LCP text. "optional" paints at once with a metric-matched
  // fallback instead of swapping fonts mid-render (measured in the Phase 5.2 performance proof).
  display: "optional",
  fallback: ["system-ui", "Segoe UI", "Arial"],
  adjustFontFallback: "Arial",
});

export const serif = localFont({
  src: [
    { path: "../app/fonts/newsreader-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/newsreader-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../app/fonts/newsreader-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
  fallback: ["Georgia", "Times New Roman"],
  adjustFontFallback: "Times New Roman",
});

export const accent = localFont({
  src: [
    { path: "../app/fonts/instrument-serif-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-accent",
  display: "swap",
  preload: false,
  fallback: ["Georgia", "Times New Roman"],
  adjustFontFallback: "Times New Roman",
});
