"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

/** Icon button. Choice persists in localStorage ("nz-theme") via next-themes. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      type="button"
      className="icon-btn"
      data-theme-toggle
      onClick={(event) => {
        const root = document.documentElement;
        const change = () => setTheme(dark ? "light" : "dark");
        if (!document.startViewTransition || root.classList.contains("rm") ||
            matchMedia("(prefers-reduced-motion: reduce)").matches) return change();
        const box = event.currentTarget.getBoundingClientRect();
        const x = box.left + box.width / 2, y = box.top + box.height / 2;
        const radius = Math.hypot(Math.max(x, innerWidth-x), Math.max(y, innerHeight-y));
        const transition = document.startViewTransition(async () => {
          change();
          await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
        });
        transition.ready.then(() => {
          root.animate({
            clipPath: [0, radius].map(r => `circle(${r}px at ${x}px ${y}px)`),
          }, { duration: 740, easing: "cubic-bezier(.2,.65,.23,1)", pseudoElement: "::view-transition-new(root)" });
        }).catch(() => {});
      }}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {dark ? (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M20 14.2A8 8 0 0 1 9.8 4a8 8 0 1 0 10.2 10.2Z" />
        </svg>
      )}
    </button>
  );
}
