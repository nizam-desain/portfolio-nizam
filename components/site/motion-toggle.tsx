"use client";

import { useEffect } from "react";

/** The device's accessibility preference is the only motion setting. */
export function MotionPreference() {
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const root = document.documentElement;
      if (root.classList.contains("rm") === preference.matches) return;
      root.classList.toggle("rm", preference.matches);
      window.dispatchEvent(new CustomEvent("nz-motion", {
        detail: preference.matches ? "reduced" : "full",
      }));
    };
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  return null;
}
