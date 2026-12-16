/* ═══════════════════════════════════════════════════════════════
   SIGNATURE MOTION CORE · no dependencies
   CSS + Web Animations API + IntersectionObserver + one rAF loop for scroll-linked scenes.
   Native scrolling only. Every scene has a final, readable state that reduced motion uses.
   Ported from the approved F4.1 prototype.
   ═══════════════════════════════════════════════════════════════ */
export const EASE = { out: "cubic-bezier(.16,1,.3,1)", inout: "cubic-bezier(.65,0,.35,1)", soft: "cubic-bezier(.33,1,.68,1)", back: "cubic-bezier(.34,1.56,.64,1)" };
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const seg = (p, a, b) => clamp((p - a) / (b - a));
export const ease = (t) => 1 - Math.pow(1 - t, 3);

/** Reduced motion: the site toggle (html.rm) or the operating-system setting. */
export const reduced = () => document.documentElement.classList.contains("rm") || matchMedia("(prefers-reduced-motion: reduce)").matches;
export const root = () => document.querySelector(".sig");

export function anim(el, kf, o) {
  if (!el) return null;
  if (reduced()) {
    const last = kf[kf.length - 1];
    Object.assign(el.style, Object.fromEntries(Object.entries(last).filter(([k]) => k !== "offset" && k !== "easing")));
    return null;
  }
  return el.animate(kf, { fill: "both", easing: EASE.out, ...o });
}

/* Split text into masked words, once per element */
export function splitWords(el) {
  if (el.dataset.split) return;
  el.dataset.split = 1;
  const walk = (n) => {
    [...n.childNodes].forEach((c) => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach((w) => {
          if (!w) return;
          if (/^\s+$/.test(w)) frag.appendChild(document.createTextNode(w));
          else {
            const o = document.createElement("span"); o.className = "sw";
            const i = document.createElement("span"); i.className = "sx"; i.textContent = w;
            o.appendChild(i); frag.appendChild(o);
          }
        });
        c.replaceWith(frag);
      } else if (c.nodeType === 1 && !c.classList.contains("sw")) walk(c);
    });
  };
  walk(el);
}

/* One-shot reveals: each a different gesture, not a generic fade-up */
export const REVEAL = {
  mask(el) { splitWords(el); $$(".sx", el).forEach((w, i) => anim(w, [{ transform: "translateY(105%)" }, { transform: "none" }], { duration: 900, delay: i * 45 })); },
  letters(el) { const ls = getComputedStyle(el).letterSpacing; anim(el, [{ letterSpacing: ".35em", opacity: 0 }, { letterSpacing: ls === "normal" ? "0em" : ls, opacity: 1 }], { duration: 1200, easing: EASE.soft }); },
  clip(el) { anim(el, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], { duration: 1000, easing: EASE.inout }); },
  iris(el) { anim(el, [{ clipPath: "inset(18% 18% 18% 18% round 4px)", transform: "scale(1.08)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", transform: "scale(1)" }], { duration: 1200, easing: EASE.inout }); },
  draw(el) { $$("path,line,polyline", el).forEach((p, i) => { const L = p.getTotalLength ? p.getTotalLength() : 200; p.style.strokeDasharray = L; anim(p, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: 1400, delay: i * 120, easing: EASE.inout }); }); },
  rise(el) { [...el.children].forEach((c, i) => anim(c, [{ transform: "translateY(28px) rotate(-1.5deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 800, delay: i * 80 })); },
  scale(el) { anim(el, [{ transform: "scale(.9)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 900, easing: EASE.back }); },
};

let io = null, ioAmb = null, scrubs = [], raf = 0;
export function observe(scope = root()) {
  io?.disconnect(); ioAmb?.disconnect();
  io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target; io.unobserve(el);
    el.classList.add("in");
    (el.dataset.in || "").split(" ").forEach((k) => REVEAL[k]?.(el));
    el.__onIn?.();
  }), { rootMargin: "0px 0px -12% 0px", threshold: 0.01 });
  $$("[data-in]", scope).forEach((el) => io.observe(el));
  // Offscreen suspension: ambient loops pause when not visible
  ioAmb = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("off", !e.isIntersecting)), { threshold: 0 });
  $$("[data-amb]", scope).forEach((el) => ioAmb.observe(el));
}

/* Scroll-linked progress (--p from 0 to 1); it never changes scroll speed */
export function collectScrubs(scope = root()) { scrubs = $$("[data-scrub]", scope); }
export function scrubTick() {
  raf = 0;
  const vh = innerHeight;
  scrubs.forEach((el) => {
    const r = el.getBoundingClientRect();
    let p;
    if (reduced()) p = 1;
    else if (el.dataset.scrub === "pin") p = clamp(-r.top / Math.max(1, r.height - vh));
    else p = clamp((vh - r.top) / (r.height + vh));
    if (el.__p !== p) { el.__p = p; el.style.setProperty("--p", p.toFixed(4)); el.__onp?.(p); }
  });
}
export const onScroll = () => { if (!raf) raf = requestAnimationFrame(scrubTick); };

/* Pointer depth on desktop; touch devices keep the composition still */
export function depth(scope) {
  if (!scope) return;
  $$("[data-depth]", scope).forEach((l) => l.style.setProperty("--d", l.dataset.depth));
  if (!matchMedia("(pointer:fine)").matches) { scope.classList.add("touch-depth"); return; }
  let fr = 0, tx = 0, ty = 0;
  scope.addEventListener("pointermove", (e) => {
    if (reduced()) return;
    const r = scope.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    if (!fr) fr = requestAnimationFrame(() => { fr = 0; scope.style.setProperty("--mx", tx.toFixed(3)); scope.style.setProperty("--my", ty.toFixed(3)); });
  });
  scope.addEventListener("pointerleave", () => { scope.style.setProperty("--mx", 0); scope.style.setProperty("--my", 0); });
}

/* Micro-interactions: magnetic buttons, tilt, direction-aware hover */
export function micro(scope) {
  $$(".mag", scope).forEach((b) => {
    b.addEventListener("pointermove", (e) => { if (reduced() || e.pointerType !== "mouse") return; const r = b.getBoundingClientRect(); b.style.transform = `translate(${((e.clientX - r.left) / r.width - 0.5) * 8}px, ${((e.clientY - r.top) / r.height - 0.5) * 6}px)`; });
    b.addEventListener("pointerleave", () => (b.style.transform = ""));
  });
  $$("[data-tilt]", scope).forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      if (reduced() || e.pointerType !== "mouse") return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--rx", ((0.5 - y) * 7).toFixed(2) + "deg"); c.style.setProperty("--ry", ((x - 0.5) * 9).toFixed(2) + "deg");
    });
    c.addEventListener("pointerleave", () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
  });
  $$("[data-dir]", scope).forEach((c) => {
    const side = (e) => { const r = c.getBoundingClientRect(); const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; return Math.abs(x / r.width) > Math.abs(y / r.height) ? (x > 0 ? "r" : "l") : y > 0 ? "b" : "t"; };
    c.addEventListener("pointerenter", (e) => { c.dataset.from = side(e); c.classList.remove("leave"); void c.offsetWidth; c.classList.add("enter"); });
    c.addEventListener("pointerleave", (e) => { c.dataset.from = side(e); c.classList.remove("enter"); void c.offsetWidth; c.classList.add("leave"); });
  });
}

/* Night renders load only when night mode is first shown */
export function syncNight(scope = root()) {
  if (!document.documentElement.classList.contains("dark")) return;
  $$(".r3-n[data-src]", scope).forEach((i) => {
    i.addEventListener("load", () => i.closest(".r3")?.classList.add("nl"), { once: true });
    if (i.dataset.srcset) i.srcset = i.dataset.srcset;
    i.src = i.dataset.src;
    i.removeAttribute("data-src");
  });
}

/* Live Jakarta time */
export function clocks(scope = root()) {
  const els = $$("[data-jkt]", scope);
  if (!els.length) return () => {};
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  const tick = () => {
    const [h, m, s] = fmt.format(new Date()).split(":").map(Number);
    els.forEach((el) => {
      const t = $(".jt", el); if (t) t.textContent = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")} WIB`;
      const hh = $(".hh", el), mm = $(".mm", el), ss = $(".ss", el);
      if (hh) hh.style.transform = `rotate(${(h % 12) * 30 + m * 0.5}deg)`;
      if (mm) mm.style.transform = `rotate(${m * 6}deg)`;
      if (ss) ss.style.transform = `rotate(${s * 6}deg)`;
      const dn = $(".dn", el); if (dn) dn.textContent = h >= 6 && h < 18 ? "Daytime in Cikarang" : "Evening in Cikarang";
    });
  };
  tick();
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}

/* Lightbox for certificates: focus trap, Escape, arrow keys, focus returns to the opener */
export const LB = {
  open(items, i, opener) {
    LB.items = items; LB.i = i; LB.opener = opener;
    const d = document.createElement("div");
    d.className = "lb"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", items[i].title);
    d.innerHTML = `<div class="lb-bg" data-x></div><figure class="lb-f"><img alt=""><figcaption><b></b><span></span><span class="lb-m"></span><a class="lb-v tl" target="_blank" rel="noopener noreferrer"></a></figcaption></figure>
      <button class="lb-c ib" type="button" data-x aria-label="Close">×</button><button class="lb-p ib" type="button" aria-label="Previous">←</button><button class="lb-n ib" type="button" aria-label="Next">→</button><p class="lb-k"></p>`;
    root().appendChild(d); LB.el = d; LB.show();
    if (items.length < 2) { $(".lb-p", d).hidden = true; $(".lb-n", d).hidden = true; }
    d.addEventListener("click", (e) => { if (e.target.closest("[data-x]")) LB.close(); if (e.target.closest(".lb-p")) LB.go(-1); if (e.target.closest(".lb-n")) LB.go(1); });
    d.addEventListener("keydown", (e) => {
      if (e.key === "Escape") LB.close();
      if (e.key === "ArrowRight") LB.go(1);
      if (e.key === "ArrowLeft") LB.go(-1);
      if (e.key === "Tab") { const f = $$("button,a[href]", d).filter((x) => x.offsetParent && !x.hidden); const k = f.indexOf(document.activeElement); if (e.shiftKey && k <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && k === f.length - 1) { e.preventDefault(); f[0].focus(); } }
    });
    document.documentElement.style.overflow = "hidden";
    $(".lb-c", d).focus();
    anim($(".lb-f", d), [{ transform: "perspective(900px) rotateX(14deg) translateY(40px) scale(.92)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 600 });
  },
  show() {
    const it = LB.items[LB.i], d = LB.el;
    $("img", d).src = it.src; $("img", d).alt = it.alt || it.title;
    $("b", d).textContent = it.title; $("figcaption span", d).textContent = it.sub || "";
    $(".lb-m", d).textContent = it.meta || "";
    const v = $(".lb-v", d); if (it.verify) { v.href = it.verify; v.textContent = "Verify credential ↗"; v.hidden = false; } else v.hidden = true;
    $(".lb-k", d).textContent = LB.items.length > 1 ? `${LB.i + 1} / ${LB.items.length} · Esc to close · ← → to browse` : "Esc to close";
    d.setAttribute("aria-label", it.title);
  },
  go(k) { if (LB.items.length < 2) return; LB.i = (LB.i + k + LB.items.length) % LB.items.length; LB.show(); anim($(".lb-f img", LB.el), [{ opacity: 0, transform: `translateX(${k * 30}px)` }, { opacity: 1, transform: "none" }], { duration: 400 }); },
  close() { LB.el?.remove(); LB.el = null; document.documentElement.style.overflow = ""; LB.opener?.focus(); },
};

/** Data the server renders for the runtime (certificates, award images). */
export const pageData = () => { try { return JSON.parse(document.getElementById("sig-data")?.textContent || "{}"); } catch { return {}; } };
