import localFont from "next/font/local";

// Design F typography, self-hosted (SIL OFL 1.1, Fontsource 5.3.1 builds).
// Only the weights the design uses are shipped. See app/fonts/LICENSES.md.
export const sans = localFont({
  src: [
    { path: "../app/fonts/hanken-grotesk-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/hanken-grotesk-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../app/fonts/hanken-grotesk-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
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
