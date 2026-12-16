"use client";

import { useEffect } from "react";

// Pages render in their final state. Motion never gates links, focus, or deep links.
export function PageMotion({ view }: { view: string }) {
  useEffect(() => {
    const root = document.getElementById("main");
    if (!root || !window.IntersectionObserver || !Element.prototype.animate) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduced = () => media.matches || document.documentElement.classList.contains("rm");
    const running = new Set<Animation>();
    const play = (el: Element, frames: Keyframe[], duration: number, delay = 0) => {
      if (reduced() || el.matches(":focus-within")) return;
      const animation = el.animate(frames, {
        duration, delay, easing: "cubic-bezier(.18,.82,.22,1)", fill: "backwards",
      });
      running.add(animation);
      animation.oncancel = animation.onfinish = () => { running.delete(animation); };
    };
    const rise = (el: Element, delay = 0) => play(el, [
      { transform: "translateY(18px)", opacity: 0.35 }, { transform: "none", opacity: 1 }
    ], 560, delay);

    const observer = new IntersectionObserver(entries => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        observer.unobserve(el);
        if (reduced()) continue;
        if (el.matches(".cover > span, .media .frame, .media .phone")) {
          play(el, [{ clipPath: "inset(0 0 28% 0)" }, { clipPath: "inset(0)" }], 760);
          const image = el.querySelector("img");
          if (image) play(image, [{ transform: "scale(1.075)" }, { transform: "none" }], 950);
        } else if (el.matches(".fgx")) {
          // Flow measures node bounds to route its connectors. Keep the geometry fixed.
          el.querySelectorAll(".fn").forEach((node, i) => play(node, [
            { clipPath: "inset(0 32% 0 0)", opacity: 0.35 },
            { clipPath: "inset(0)", opacity: 1 },
          ], 450, Math.min(i, 5) * 95));
          el.querySelectorAll<SVGPathElement>(".fgl path[marker-end]:not([stroke-dasharray])").forEach((path, i) => {
            const length = path.getTotalLength();
            if (length) play(path, [
              { strokeDasharray: String(length), strokeDashoffset: String(length) },
              { strokeDasharray: String(length), strokeDashoffset: "0" },
            ], 620, 120 + Math.min(i, 4) * 90);
          });
        } else if (el.matches(".brief, .facts, .chain")) {
          Array.from(el.children).forEach((item, i) => rise(item, Math.min(i, 4) * 75));
        } else if (el.matches(".cr-grid > li")) {
          play(el, [
            { transform: "perspective(800px) translateY(24px) rotateX(-7deg)", opacity: 0.25 },
            { transform: "none", opacity: 1 },
          ], 650, Math.min(order++, 4) * 75);
        } else {
          rise(el, Math.min(order++, 4) * 55);
        }
      }
    }, { rootMargin: "0px 0px -3% 0px" });

    root.querySelectorAll(
      ".cr-grid > li, .arcl > li, .brief, .facts, .cover > span, .ch > h2, .chain, .fgx, .media .frame, .media .phone, .demo, .lesson, .next"
    ).forEach(el => observer.observe(el));

    const cancel = () => {
      running.forEach(animation => animation.cancel());
      running.clear();
    };
    const onPreference = () => { if (reduced()) cancel(); };
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      for (const a of running) {
        const target = (a.effect as KeyframeEffect | null)?.target;
        if (target?.contains(event.target)) a.cancel();
      }
    };
    root.addEventListener("focusin", onFocus);
    media.addEventListener?.("change", onPreference);
    window.addEventListener("nz-motion", onPreference);
    return () => {
      observer.disconnect();
      cancel();
      root.removeEventListener("focusin", onFocus);
      media.removeEventListener?.("change", onPreference);
      window.removeEventListener("nz-motion", onPreference);
    };
  }, [view]);
  return null;
}
