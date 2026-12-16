"use client";

import { useEffect } from "react";

/** Loads the Signature Atelier interactions. Everything they enhance is already
 *  rendered on the server and readable without JavaScript; each group of demos
 *  is imported only when its section approaches the viewport. */
export function SignatureRuntime() {
  useEffect(() => {
    let alive = true;
    const offs: (() => void)[] = [];
    const root = document.querySelector<HTMLElement>(".sig");
    if (!root) return;

    (async () => {
      const core = await import("./core");
      if (!alive) return;
      core.observe(root);
      core.collectScrubs(root);
      core.depth(root.querySelector<HTMLElement>("[data-depth-scope]") ?? undefined);
      core.micro(root);
      core.syncNight(root);
      offs.push(core.clocks(root));
      const onScroll = core.onScroll;
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      offs.push(() => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      });
      requestAnimationFrame(core.scrubTick);

      // Night renders load the first time night mode is shown
      const mo = new MutationObserver(() => core.syncNight(root));
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      offs.push(() => mo.disconnect());
      const onMotion = () => core.scrubTick();
      window.addEventListener("nz-motion", onMotion);
      offs.push(() => window.removeEventListener("nz-motion", onMotion));

      // Section groups, loaded on approach (or when the browser is idle)
      const groups: [string, () => Promise<{ init: (r: HTMLElement) => () => void }>][] = [
        ["#work", () => import("./projects")],
        ["#experience", () => import("./journey")],
        ["#recognition", () => import("./gallery")],
      ];
      groups.forEach(([sel, load]) => {
        const el = root.querySelector(sel);
        if (!el) return;
        let done = false;
        const go = async () => {
          if (done) return;
          done = true;
          io.disconnect();
          const m = await load();
          if (alive) offs.push(m.init(root));
          core.collectScrubs(root);
          core.scrubTick();
        };
        const io = new IntersectionObserver(([e]) => e.isIntersecting && go(), { rootMargin: "800px 0px" });
        io.observe(el);
        offs.push(() => io.disconnect());
        const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
        if (idle) idle(() => go(), { timeout: 6000 });
        else setTimeout(go, 3000);
      });
    })();

    return () => {
      alive = false;
      offs.splice(0).forEach((f) => f());
    };
  }, []);
  return null;
}
