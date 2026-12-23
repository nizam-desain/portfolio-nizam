/* Career journey: the original car follows the gold route with native scrolling (no pinning).
   16 pre-rendered headings x 2 wheel phases; the frame is picked from the road's tangent. */
import { $, $$, anim, clamp, EASE, reduced, pageData } from "./core";

const cleanups = [];
const HEADINGS = () => pageData().carHeadings || [];

export const CAR = {
  frame(el, angleDeg, phase) {
    const H = HEADINGS(); let best = 0, bd = 1e9;
    H.forEach((a, k) => { let d = Math.abs(((a - angleDeg + 540) % 360) - 180); if (d < bd) { bd = d; best = k; } });
    el.style.setProperty("--fx", best); el.style.setProperty("--fy", phase);
  },
};

const JOURNEY2 = {
  init(root) {
    const w = $("[data-demo=journey2]", root); if (!w) return;
    const svg = $(".jw-route", w), car = $(".jw-car", w), spr = $(".jw-sprite", car);
    let len = 0, path, lastDist = 0, odo = 0;
    const build = () => {
      const R = w.getBoundingClientRect();
      const stops = $$(".jw-stop", w);
      if (stops.length < 2) return;
      const compact = getComputedStyle(stops[0].querySelector(".jw-dio")).order === "0" &&
        getComputedStyle(stops[1].querySelector(".jw-dio")).order === "0";
      const cx = compact ? 22 : R.width / 2;
      let d = `M${cx},0`;
      stops.forEach((stop, i) => {
        const y = stop.offsetTop;
        const h = stop.offsetHeight;
        const dx = (i % 2 ? 1 : -1) * (compact ? 3 : 19);
        d += ` C${cx+dx},${y+h*.32} ${cx+dx},${y+h*.68} ${cx},${y+h}`;
      });
      svg.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`); svg.setAttribute("width", R.width); svg.setAttribute("height", R.height);
      $$("path", svg).forEach((p) => p.setAttribute("d", d));
      path = $(".jw-gold", svg); len = path.getTotalLength();
      const done = $(".jw-done", svg); done.style.strokeDasharray = `${len}`;
      tick();
    };
    const tick = () => {
      if (!len) return;
      const R = w.getBoundingClientRect(), vh = innerHeight, top0 = 0;
      // progress: car sits at ~55% of the viewport while the world scrolls past
      const p = clamp((top0 + vh * 0.55 - R.top) / R.height, 0, 1);
      const rmNow = reduced();
      const dist = (rmNow ? 1 : p) * len;
      const a = path.getPointAtLength(dist), b = path.getPointAtLength(Math.min(len, dist + 2)), b0 = path.getPointAtLength(Math.max(0, dist - 2));
      const ang = Math.atan2(b.y - b0.y, b.x - b0.x) * 180 / Math.PI;
      odo += Math.abs(dist - lastDist); lastDist = dist;
      CAR.frame(spr, ang, Math.floor(odo / 9) % 2);
      car.style.transform = `translate(${a.x}px, ${a.y}px) translateY(${(Math.sin(odo / 14) * 0.8).toFixed(2)}px)`;
      $(".jw-done", svg).style.strokeDashoffset = `${len - dist}`;
      $$(".jw-stop", w).forEach((s) => { const r = s.getBoundingClientRect(); s.classList.toggle("here", r.top < top0 + vh * 0.62 && r.bottom > top0 + vh * 0.3); });
    };
    const ro = new ResizeObserver(build); ro.observe(w); cleanups.push(() => ro.disconnect());
    addEventListener("scroll", tick, { passive: true }); cleanups.push(() => removeEventListener("scroll", tick));
    car.addEventListener("click", () => { car.classList.remove("flash"); void car.offsetWidth; car.classList.add("flash"); });
    // Mattel photo reveal: the miniature office opens onto the real photograph
    const rb = $(".reveal-b", w), fig = $("#mattel-ph", w);
    rb?.addEventListener("click", () => {
      const open = fig.hidden; fig.hidden = !open; rb.setAttribute("aria-expanded", open); rb.textContent = open ? "Hide the photo" : "See the photo from Mattel";
      if (open && !reduced()) anim($(".ph-frame", fig), [{ clipPath: "circle(0% at 10% 0%)" }, { clipPath: "circle(150% at 10% 0%)" }], { duration: 900, easing: EASE.inout });
      requestAnimationFrame(build);
    });
    $(".ph-next", w)?.addEventListener("click", () => fig.classList.toggle("alt"));
    // desk lamp in the miniature office
    const lamp = $(".lamp-b", w);
    lamp?.addEventListener("click", () => { const on = lamp.getAttribute("aria-pressed") !== "true"; lamp.setAttribute("aria-pressed", on); lamp.closest(".jw-dio").classList.toggle("lamp-on", on); });
    $(".jw-stop#j-mattel .jw-dio", w)?.addEventListener("dblclick", () => { const dio = $(".jw-stop#j-mattel .jw-dio", w); const n = $(".r3-n", dio); if (n?.dataset.src) { n.addEventListener("load", () => dio.querySelector(".r3")?.classList.add("nl"), { once: true }); if (n.dataset.srcset) n.srcset = n.dataset.srcset; n.src = n.dataset.src; n.removeAttribute("data-src"); } dio.classList.toggle("lit"); });
    build();
  },
};

const FOOTCAR = {
  init(root) {
    const c = $(".fin-car", root); if (!c) return;
    CAR.frame($(".jw-sprite", c), 180, 0);
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { c.classList.add("park"); let k = 0; const t = setInterval(() => { CAR.frame($(".jw-sprite", c), 180, k++ % 2); if (k > 14) clearInterval(t); }, 90); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(c); cleanups.push(() => io.disconnect());
  },
};

export function init(scope) {
  JOURNEY2.init(scope); FOOTCAR.init(scope);
  return () => cleanups.splice(0).forEach((f) => f());
}
