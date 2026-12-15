import type { Config } from "tailwindcss";

// Every colour is a CSS variable holding RGB channels (see app/globals.css),
// so utilities work in both themes and accept alpha modifiers (bg-ink/5).
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    screens: {
      // em, so layouts follow the browser's font-size setting (1em = 16px by default)
      sm: "30em",
      md: "48em",
      lg: "64em",
      xl: "80em",
      "2xl": "100em",
      "3xl": "137.5em",
    },
    extend: {
      colors: {
        paper: token("paper"),
        sheet: token("sheet"),
        ink: token("ink"),
        graphite: token("graphite"),
        stone: token("stone"),
        line: token("line"),
        card: token("card"),
        sage: token("sage"),
        "sage-ink": token("sage-ink"),
        oxide: token("oxide"),
        lav: token("lav"),
        teal: token("teal"),
        night: token("night"),
        ivory: token("ivory"),
      },
      fontFamily: {
        display: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "meta": ["0.8125rem", { lineHeight: "1.4", letterSpacing: "0.02em" }],
        "small": ["0.875rem", { lineHeight: "1.55" }],
        "body": ["clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)", { lineHeight: "1.7" }],
        "lead": ["clamp(1.125rem, 1.04rem + 0.4vw, 1.35rem)", { lineHeight: "1.55" }],
        "h3": ["clamp(1.5rem, 1.25rem + 0.9vw, 2.1rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        "h2": ["clamp(2.1rem, 1.5rem + 2.6vw, 4rem)", { lineHeight: "1.06", letterSpacing: "-0.015em" }],
        "h1": ["clamp(2.75rem, 1.7rem + 4.4vw, 6.25rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "mega": ["clamp(3.4rem, 1.6rem + 7.4vw, 9.5rem)", { lineHeight: "0.98", letterSpacing: "-0.025em" }],
      },
      spacing: {
        gutter: "var(--gutter)",
        margin: "var(--margin)",
        section: "var(--section)",
      },
      maxWidth: {
        frame: "var(--frame)",
        measure: "36rem",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
        inout: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      transitionDuration: {
        quick: "180ms",
        base: "320ms",
        slow: "640ms",
        cine: "1100ms",
      },
      borderRadius: {
        hair: "2px",
        frame: "2px",
        "frame-lg": "2px",
        // Design F: square, editorial corners. Pills stay pills.
        lg: "3px",
        xl: "3px",
        "2xl": "4px",
      },
    },
  },
  plugins: [],
};

export default config;
