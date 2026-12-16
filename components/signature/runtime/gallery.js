/* Achievements, credentials, How I work, finale and easter eggs. */
import { $, $$, anim, ease, EASE, reduced, LB, pageData } from "./core";

const cleanups = [];

/* ── Count-up for the programme sponsorship ──────────────────────
   Runs at most once per page visit and always ends on the exact final value.
   The server renders the final value; reduced motion never animates it; screen
   readers get only the final value (the animated digits are aria-hidden);
   any interruption (tab hidden, page hidden, timer fallback) writes the final value. */
export function countUp(scope) {
  $$("[data-count]", scope).forEach((el) => {
    const final = Number(el.dataset.count);
    const finish = () => { el.textContent = String(final); el.dataset.done = "1"; };
    if (reduced()) return finish();
    let raf = 0, started = false;
    const stop = () => { cancelAnimationFrame(raf); finish(); };
    const run = () => {
      if (started || el.dataset.done) return;
      started = true;
      const dur = 1400, t0 = performance.now();
      const fallback = setTimeout(stop, dur + 400);
      const step = (now) => {
        const t = Math.min(1, (now - t0) / dur);
        if (t >= 1) { clearTimeout(fallback); return finish(); }
        el.textContent = String(Math.min(final, Math.floor(ease(t) * final)));
        raf = requestAnimationFrame(step);
      };
      el.textContent = "0";
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run(); } }, { threshold: 0.6 });
    io.observe(el);
    const vis = () => { if (document.hidden && started) stop(); };
    document.addEventListener("visibilitychange", vis);
    addEventListener("pagehide", stop);
    cleanups.push(() => { io.disconnect(); document.removeEventListener("visibilitychange", vis); removeEventListener("pagehide", stop); stop(); });
  });
}

/* ── Trophy: 24 rendered angles, turned by drag, tap or arrow keys ── */
function spin(scope) {
  $$("[data-spin]", scope).forEach((b) => {
    const s = $(".spin-sprite", b); let f = 0, drag = null, raf = 0, dragged = false;
    const set = (k) => { f = ((k % 24) + 24) % 24; s.style.setProperty("--f", f); };
    const whirl = () => { if (reduced()) return set(f + 6); let n = 0; cancelAnimationFrame(raf); const go = () => { set(f + 1); if (++n < 24) raf = requestAnimationFrame(() => setTimeout(go, 28 + n * 2)); }; go(); };
    b.addEventListener("click", () => { if (!dragged) whirl(); dragged = false; });
    b.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { set(f + 1); e.preventDefault(); } if (e.key === "ArrowLeft") { set(f - 1); e.preventDefault(); } });
    b.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, f }; b.setPointerCapture(e.pointerId); });
    b.addEventListener("pointermove", (e) => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 4) dragged = true; set(drag.f + Math.round(dx / 10)); });
    b.addEventListener("pointerup", () => (drag = null));
    b.addEventListener("pointercancel", () => (drag = null));
    set(0);
  });
}

/* ── How I work: tabs with a miniature per stage ── */
function desk(scope) {
  const d = $("[data-demo=desk]", scope); if (!d) return;
  let how = [];
  try { how = JSON.parse($("#how-data", d)?.textContent || "[]"); } catch {}
  const tabs = $$("[role=tab]", d);
  const sel = (i, focus) => {
    tabs.forEach((t, k) => { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; });
    if (focus) tabs[i].focus();
    const s = how[i]; if (!s) return;
    $("#dk-p", d).setAttribute("aria-labelledby", "dk-t" + i);
    $(".dk-h", d).textContent = s.t; $(".dk-p", d).textContent = s.d;
    const a = $(".dk-a", d); a.textContent = "Evidence: " + s.p; a.href = "/work/" + s.slug;
    $$(".dk-o", d).forEach((o) => o.classList.toggle("on", +o.dataset.i === i));
    anim($(".desk-txt", d), [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 380 });
  };
  const n = tabs.length;
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => sel(i));
    t.addEventListener("keydown", (e) => { const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (k) { e.preventDefault(); sel((i + k + n) % n, true); } if (e.key === "Home") { e.preventDefault(); sel(0, true); } if (e.key === "End") { e.preventDefault(); sel(n - 1, true); } });
  });
}

/* ── Certificates, A4S proposal reveal, signature replay ── */
function clicks(scope) {
  const data = pageData();
  const certItem = (c) => ({ src: c.image.src, title: c.name, alt: `Certificate: ${c.name}, issued by ${c.issuer}`, sub: `${c.issuer} · ${c.issued}`, meta: c.credentialId ? `Credential ID ${c.credentialId}` : "", verify: c.verifyUrl });
  const onClick = (e) => {
    const aw = e.target.closest("[data-cert]");
    if (aw) {
      const a = (data.awards || []).find((x) => x.id === aw.dataset.cert);
      if (a) LB.open(a.images.map((im, i) => ({ src: im.src, title: a.images.length > 1 ? `${a.event} · ${i + 1} of ${a.images.length}` : a.event, alt: im.alt, sub: `${a.title} · ${a.date}`, meta: a.organizer || "", verify: a.verifyUrl })), 0, aw);
    }
    const c = e.target.closest("[data-c41]");
    if (c) { const list = (data.credentialsTop || []).map((id) => (data.certificates || []).find((x) => x.id === id)).filter(Boolean); LB.open(list.map(certItem), +c.dataset.c41, c); }
    const op = e.target.closest("[data-a4-open]");
    if (op) { const box = op.closest(".a4-doc"); const open = !box.classList.contains("open"); box.classList.toggle("open", open); op.setAttribute("aria-expanded", open); }
    const sg = e.target.closest(".fin-sig");
    if (sg && !reduced()) { sg.classList.remove("redraw"); void sg.offsetWidth; sg.classList.add("redraw"); }
  };
  scope.addEventListener("click", onClick);
  cleanups.push(() => scope.removeEventListener("click", onClick));
}

/* ── Easter eggs: hero note, "zz" lap of the progress car ── */
function eggs(scope) {
  $$("[data-note]", scope).forEach((b) => b.addEventListener("click", () => {
    const n = $(b.dataset.note); if (!n) return;
    n.hidden = !n.hidden; b.setAttribute("aria-expanded", String(!n.hidden));
    if (!n.hidden) anim(n, [{ transform: "translateY(-12px) rotate(-3deg)", opacity: 0 }, { transform: "rotate(-1.5deg)", opacity: 1 }], { duration: 600, easing: EASE.back });
  }));
  let last = 0;
  const key = (e) => {
    if (e.key !== "z" || e.target.closest?.("input,textarea,select,[contenteditable]")) return;
    const now = performance.now();
    if (now - last < 600 && !reduced()) { const c = $(".prog-car"); if (c) { c.classList.remove("lap"); void c.offsetWidth; c.classList.add("lap"); } }
    last = now;
  };
  document.addEventListener("keydown", key);
  cleanups.push(() => document.removeEventListener("keydown", key));
}

export function init(scope) {
  countUp(scope); spin(scope); desk(scope); clicks(scope); eggs(scope);
  return () => cleanups.splice(0).forEach((f) => f());
}
