/* Project demonstrations: The Last Item, the Decision Engine, Complexity to Clarity, Paper to Digital.
   Ported from the approved F4.1 prototype. All data is fictional. */
import { $, $$, anim, clamp, ease, lerp, seg, reduced, pageData } from "./core";

const cleanups = [];
const CAPS = () => pageData().decideCaps || [];
const PSTAGES = () => pageData().paperStages || [];

const LAST2 = {
  steps: [
    ["Two orders arrive", "Customer A orders 1 bowl. Customer B orders 1 bowl and 1 iced tea."],
    ["One bowl left", "The outlet has exactly one bowl in stock. Iced tea is still available."],
    ["Both check out at once", "Both customers press checkout at the same moment."],
    ["One order gets the bowl", (f) => `Customer ${f}’s order reaches the bowl first and is accepted.`],
    ["Stock reaches zero", "The bowl is reserved. Stock becomes 0, never below zero."],
    ["The other customer is told", (f) => `Customer ${f === "A" ? "B" : "A"} sees a clear “Sold out” message for the bowl.`],
    ["The order continues", (f) => (f === "A" ? "Customer B keeps the iced tea and completes a valid order." : "Customer A ordered only the bowl, so no order is created; A can choose another available item.")],
    ["“I have paid”", "The customer’s tap records an acknowledgement. It does not confirm the payment."],
    ["The vendor verifies", "Only the vendor’s manual check confirms receipt. Preparation starts after that check."],
  ],
  init(root) {
    const box = $("[data-demo=last2]", root); if (!box) return;
    const st = { i: -1, f: "A", timer: 0 }, N = LAST2.steps.length - 1;
    const draw = () => {
      const i = st.i, f = st.f, lose = f === "A" ? "B" : "A";
      box.dataset.step = i; box.dataset.first = f;
      $(".sn", box).textContent = i >= 4 ? "0" : "1";
      $$(".lst-card", box).forEach((c) => {
        const me = c.dataset.c;
        c.classList.toggle("in", i >= 0); c.classList.toggle("rush", i === 2);
        c.classList.toggle("win", i >= 3 && me === f); c.classList.toggle("lose", i >= 5 && me === lose);
        c.classList.toggle("cont", i >= 6 && me === "B" && f === "A");
        c.classList.toggle("ok", i >= 6 && (me === f || (me === "B" && f === "A")));
      });
      box.classList.toggle("zero", i >= 4);
      $(".lst-fly", box).dataset.to = i >= 3 ? f : "";
      $$(".pay li", box).forEach((li) => { const p = +li.dataset.p; li.classList.toggle("on", i >= 7 + p || (p === 2 && i >= 8)); });
      const s = LAST2.steps[Math.max(0, i)], text = typeof s[1] === "function" ? s[1](f) : s[1];
      $(".lc-h", box).textContent = i < 0 ? "Ready" : `${i + 1} of ${N + 1} · ${s[0]}`;
      $(".lc-d", box).textContent = i < 0 ? "Choose who checks out first, then run the scenario or step through it." : text;
      $("[data-l=prev]", box).disabled = i <= 0; $("[data-l=next]", box).disabled = i >= N;
      $$("[data-first]", box).forEach((b) => b.setAttribute("aria-pressed", b.dataset.first === f));
    };
    const stop = () => { clearInterval(st.timer); st.timer = 0; $("[data-l=run]", box).textContent = "Run scenario"; };
    const run = () => {
      if (st.timer) return stop();
      if (st.i >= N) st.i = -1;
      if (reduced()) { st.i = N; draw(); return; }
      $("[data-l=run]", box).textContent = "Pause";
      const step = () => { st.i++; draw(); if (st.i >= N) stop(); };
      step(); st.timer = setInterval(step, 1500);
    };
    const outcome = () => {
      const o = $(".lc-out", box), f = st.f;
      o.hidden = false;
      o.innerHTML = `<table><caption class="sr">Outcome for the selected order</caption><tr><th scope="col">Customer</th><th scope="col">Ordered</th><th scope="col">Stock result</th><th scope="col">Payment</th></tr>
        <tr><td>A${f === "A" ? " · first" : ""}</td><td>1 bowl</td><td>${f === "A" ? "Accepted" : "Bowl sold out · no order created"}</td><td>${f === "A" ? "Acknowledged, then verified by the vendor" : "—"}</td></tr>
        <tr><td>B${f === "B" ? " · first" : ""}</td><td>1 bowl, 1 iced tea</td><td>${f === "B" ? "Accepted (bowl and tea)" : "Bowl sold out · tea accepted"}</td><td>Acknowledged, then verified by the vendor</td></tr>
        <tr><td>Outlet</td><td>Bowl stock</td><td>1 → 0, never negative</td><td>Preparation starts only after verification</td></tr></table>`;
      st.i = N; draw();
    };
    box.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b || !box.contains(b)) return;
      if (b.dataset.first) { st.f = b.dataset.first; draw(); }
      const k = b.dataset.l;
      if (k === "run") run();
      if (k === "reset") { stop(); st.i = -1; $(".lc-out", box).hidden = true; draw(); }
      if (k === "replay") { stop(); st.i = -1; draw(); setTimeout(run, 250); }
      if (k === "prev") { stop(); st.i = Math.max(0, st.i - 1); draw(); }
      if (k === "next") { stop(); st.i = Math.min(N, st.i + 1); draw(); }
      if (k === "inspect") { stop(); outcome(); }
    });
    box.__replay = () => { stop(); st.i = -1; draw(); setTimeout(run, 250); };
    const enter = new IntersectionObserver(([entry])=>{
      if (!entry.isIntersecting || reduced() || st.i >= 0) return;
      enter.disconnect();
      run();
    },{rootMargin:"0px 0px -18% 0px"});
    enter.observe(box);
    cleanups.push(()=>{enter.disconnect();stop()});
    draw();
  },
};

const DECIDE = {
  layout(tall) {
    return tall
      ? { vb: "0 0 360 680", doc: [70, 24, 220, 220], rows: [96, 146, 196], chip: [150, 38], stop: [[105, 268], [105, 268], [105, 268]], n1: [24, 300, 130, 52], n2: [206, 300, 130, 52], fu: [24, 474, 130, 52], rm: [206, 474, 130, 52], sum: [40, 564, 280, 114] }
      : { vb: "0 0 820 470", doc: [40, 70, 230, 300], rows: [150, 210, 270], chip: [160, 40], n1: [320, 70, 150, 56], n2: [320, 300, 150, 56], fu: [690, 70, 120, 56], rm: [690, 300, 120, 56], sum: [400, 168, 250, 116] };
  },
  svg(tall) {
    const L = DECIDE.layout(tall), [dx, dy, dw, dh] = L.doc, [cw, ch] = L.chip;
    const node = (k, [x, y, w, h], t, s, cls) => `<g class="dn ${cls}" data-n="${k}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><text x="${x + 12}" y="${y + 22}" class="dn-t">${t}</text><text x="${x + 12}" y="${y + 40}" class="dn-s">${s}</text></g>`;
    const items = [["A", "Tier 1"], ["B", "Tier 1"], ["C", "Tier 2"]];
    return `<svg class="decide" viewBox="${L.vb}" role="img" aria-label="Conceptual animation of an item-level approval: a request opens, its three items separate, items A and B go to the tier 1 approver and item C to the tier 2 approver; A and B continue, C is rejected and removed, and the request ends as one summary">
      <g class="d-paths"><path class="dp p1" d=""/><path class="dp p2" d=""/><path class="dp p3" d=""/><path class="dp p4" d=""/><path class="dp p5" d=""/><path class="dp rej" d=""/></g>
      <g class="d-doc"><rect class="paper" x="${dx}" y="${dy}" width="${dw}" height="${dh}" rx="3"/><text class="d-h" x="${dx + 16}" y="${dy + 34}">REQ-DEMO-21</text><text class="d-s" x="${dx + 16}" y="${dy + 54}">Fictional request · 3 items</text>
        <rect class="cover" x="${dx}" y="${dy}" width="${dw}" height="${dh}" rx="3"/><text class="cover-t" x="${dx + dw / 2}" y="${dy + dh / 2}" text-anchor="middle">Request</text></g>
      ${node("n1", L.n1, "Tier 1 approver", "Decides items A, B", "n-t1")}${node("n2", L.n2, "Tier 2 approver", "Decides item C", "n-t2")}${node("fu", L.fu, "Continues", "Next approval stage", "n-fu")}${node("rm", L.rm, "Removed", "Item C only", "n-rm")}
      ${items.map(([k, t], i) => `<g class="chip" data-k="${k}"><rect width="${cw}" height="${ch}" rx="3"/><text x="12" y="${ch / 2 + 5}" class="ch-t">Item ${k}</text><text x="${cw - 12}" y="${ch / 2 + 5}" class="ch-s" text-anchor="end">${t}</text><g class="ch-st" transform="translate(${cw - 6} -6)"><circle r="9"/><path class="ok" d="M-4,0l3,3l5,-6"/><path class="no" d="M-3.5,-3.5l7,7M3.5,-3.5l-7,7"/></g></g>`).join("")}
      <g class="d-sum"><rect x="${L.sum[0]}" y="${L.sum[1]}" width="${L.sum[2]}" height="${L.sum[3]}" rx="4"/><text x="${L.sum[0] + 16}" y="${L.sum[1] + 28}" class="sum-h">REQ-DEMO-21 · summary</text>
        <text x="${L.sum[0] + 16}" y="${L.sum[1] + 52}" class="sum-r">Item A — Continues</text><text x="${L.sum[0] + 16}" y="${L.sum[1] + 72}" class="sum-r">Item B — Continues</text><text x="${L.sum[0] + 16}" y="${L.sum[1] + 92}" class="sum-r rj">Item C — Removed</text></g>
    </svg>`;
  },
  caps: [
    ["The request arrives", "One request, three items with different value tiers."],
    ["It opens", "In the proposed workflow the request is not decided as one block."],
    ["Items separate", "After a first review, each item is considered on its own."],
    ["Routed by tier", "Items A and B go to the tier 1 approver, item C to the tier 2 approver."],
    ["Decisions per item", "A and B are approved; C is rejected by the approver responsible for it."],
    ["Different paths", "A and B continue to the next stage; only C is removed."],
    ["One summary", "The request closes as a single, readable summary."],
  ],
  init(root) {
    $$("[data-demo=decide]", root).forEach((sc) => {
      const holder = $(".d-stage", sc);
      let tall = null, L;
      const build = () => {
        const t = holder.clientWidth < 560;
        if (t === tall) return;
        tall = t; L = DECIDE.layout(t); holder.innerHTML = DECIDE.svg(t); upd(sc.__p ?? (reduced() ? 1 : 0));
      };
      const cen = (r) => [r[0] + r[2] / 2, r[1] + r[3] / 2];
      const upd = (p) => {
        const svg = $("svg", holder); if (!svg) return;
        const [dx, dy, dw] = L.doc, [cw, ch] = L.chip;
        const a = seg(p, 0.04, 0.16), b = seg(p, 0.16, 0.34), c = seg(p, 0.34, 0.52), d = seg(p, 0.52, 0.66), e = seg(p, 0.66, 0.82), f = seg(p, 0.84, 0.98);
        $(".cover", svg).style.transform = `scaleY(${1 - ease(a)})`; $(".cover-t", svg).style.opacity = 1 - a;
        const start = (i) => [dx + 30, L.rows[i] - ch / 2 + (tall ? 0 : 0)];
        const mid = (i) => (tall ? [dx + 30 + (i - 1) * 6, L.rows[i] - ch / 2] : [dx + dw + 30, L.rows[i] - ch / 2 - 10 + (i - 1) * 16]);
        const nodeOf = (i) => (i < 2 ? L.n1 : L.n2);
        const atNode = (i) => { const n = nodeOf(i); return tall ? [n[0] - 10, n[1] + n[3] + 6 + (i === 1 ? 44 : 0) - (i === 2 ? 0 : 0)] : [n[0] + n[2] + 10 - (i === 1 ? 0 : 0), n[1] + (i === 1 ? 52 : i === 0 ? -8 : 8)]; };
        const final = (i) => { const n = i < 2 ? L.fu : L.rm; return tall ? [n[0] - 10, n[1] + n[3] + 4 + (i === 1 ? 44 : 0)] : [n[0] - 42, n[1] + n[3] + 8 + (i === 1 ? 46 : 0)]; };
        const sumP = (i) => [L.sum[0] + 12, L.sum[1] + 36 + i * 20];
        $$(".chip", svg).forEach((g, i) => {
          let [x, y] = start(i);
          const m = mid(i), n = atNode(i), fz = final(i), s = sumP(i);
          const bi = ease(seg(b, i * 0.15, 0.7 + i * 0.15));
          x = lerp(x, m[0], bi); y = lerp(y, m[1], bi);
          const ci = ease(seg(c, i * 0.12, 0.76 + i * 0.12)); x = lerp(x, n[0], ci); y = lerp(y, n[1], ci);
          const ei = ease(e); x = lerp(x, fz[0], ei); y = lerp(y, fz[1], ei);
          const fi = ease(f); x = lerp(x, s[0], fi); y = lerp(y, s[1], fi);
          g.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${lerp(1, 0.001, fi)})`;
          g.classList.toggle("decided", d > 0.5); g.classList.toggle("rej", i === 2 && d > 0.5);
          g.style.opacity = b > 0 || p > 0.16 ? 1 : 0;
        });
        // decision paths
        const path = (cls, A, B, k, dash) => { const el = $(`.${cls}`, svg); el.setAttribute("d", `M${A[0]},${A[1]} C${(A[0] + B[0]) / 2},${A[1]} ${(A[0] + B[0]) / 2},${B[1]} ${B[0]},${B[1]}`); const len = el.getTotalLength(); el.style.strokeDasharray = dash ? "5 5" : `${len}`; el.style.strokeDashoffset = dash ? 0 : `${len * (1 - k)}`; el.style.opacity = k > 0 ? 1 : 0; };
        const dR = [dx + dw, dy + 120];
        if (!tall) {
          path("p1", dR, cen(L.n1), c); path("p2", dR, cen(L.n2), c);
          path("p3", [L.n1[0] + L.n1[2], cen(L.n1)[1]], [L.fu[0], cen(L.fu)[1]], e); path("rej", [L.n2[0] + L.n2[2], cen(L.n2)[1]], [L.rm[0], cen(L.rm)[1]], e, true);
        } else {
          path("p1", [dx + 60, dy + L.doc[3]], cen(L.n1), c); path("p2", [dx + 160, dy + L.doc[3]], cen(L.n2), c);
          path("p3", [cen(L.n1)[0], L.n1[1] + L.n1[3]], [cen(L.fu)[0], L.fu[1]], e); path("rej", [cen(L.n2)[0], L.n2[1] + L.n2[3]], [cen(L.rm)[0], L.rm[1]], e, true);
        }
        $$(".dn", svg).forEach((n) => n.classList.toggle("lit", (n.dataset.n === "n1" || n.dataset.n === "n2") ? c > 0.6 : e > 0.4));
        $(".d-sum", svg).style.opacity = f; $(".d-sum", svg).style.transform = `translateY(${(1 - f) * 20}px)`;
        $(".d-doc", svg).style.opacity = 1 - f * 0.85;
        const k = p < 0.04 ? 0 : p < 0.16 ? 1 : p < 0.34 ? 2 : p < 0.52 ? 3 : p < 0.66 ? 4 : p < 0.84 ? 5 : 6;
        if (sc.__k !== k) { sc.__k = k; const cap = $(".d-cap", sc); $(".d-cap-h", cap).textContent = CAPS()[k][0]; $(".d-cap-p", cap).textContent = CAPS()[k][1]; $$(".d-dots li", sc).forEach((li, j) => li.classList.toggle("on", j <= k)); if (!reduced()) anim(cap, [{ opacity: 0.2, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 450 }); }
      };
      // Drive this demo by elapsed visible time, independent of document scroll restoration.
      const controls = $(".approval-controls", sc);
      const play = $("[data-action=play]", controls);
      const stops = [0,.15,.33,.51,.65,.82,1];
      const duration = 14000;
      let visible = false, running = !reduced(), frame = 0, previous = 0;
      sc.__p = reduced() ? 1 : 0;
      build();
      function show(p) {
        sc.__p = clamp(p);
        upd(sc.__p);
        if (p >= 1) running = false;
        const text = running ? "Pause" : p >= 1 ? "Replay" : p > 0 ? "Resume" : "Play";
        if (play.textContent !== text) play.textContent = text;
      }
      function tick(now) {
        frame = 0;
        if (!running || !visible || document.hidden) return;
        const elapsed = previous ? clamp(now-previous,0,500) : 0;
        previous = now;
        show(sc.__p + elapsed/duration);
        if (running) frame = requestAnimationFrame(tick);
      }
      function sync() {
        cancelAnimationFrame(frame);
        previous = 0;
        show(sc.__p);
        if (running && visible && !document.hidden) frame = requestAnimationFrame(tick);
      }
      function act(event) {
        const action = event.target.closest("button")?.dataset.action;
        if (!action) return;
        if (action === "play") {
          if (sc.__p >= 1) sc.__p = 0;
          running = !running;
        } else if (action === "reset") {
          sc.__p = 0;
          running = !reduced();
        } else {
          running = false;
          sc.__p = stops[clamp(sc.__k + (action === "next" ? 1 : -1),0,6)];
        }
        sync();
      }
      function motion() {
        running = !reduced();
        sc.__p = running ? 0 : 1;
        sync();
      }
      const watch = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= .25;
        sync();
      }, { threshold: [0,.25] });
      watch.observe(holder);
      // A restored viewport can settle after the observer's initial notification.
      // If frames stop arriving, advance only while the diagram is actually on screen.
      const recovery = setInterval(() => {
        if (!running || document.hidden) return;
        const now = performance.now();
        if (visible && previous && now-previous < 450) return;
        const r = holder.getBoundingClientRect();
        const seen = Math.min(innerHeight,r.bottom)-Math.max(0,r.top);
        if (!r.height || seen < .25*r.height) return;
        visible = true;
        cancelAnimationFrame(frame);
        tick(now);
      }, 500);
      document.addEventListener("visibilitychange",sync);
      window.addEventListener("nz-motion",motion);
      controls.addEventListener("click",act);
      sync();
      cleanups.push(() => {
        clearInterval(recovery);
        watch.disconnect();
        cancelAnimationFrame(frame);
        controls.removeEventListener("click",act);
        document.removeEventListener("visibilitychange",sync);
        window.removeEventListener("nz-motion",motion);
      });
      const ro = new ResizeObserver(build); ro.observe(holder); cleanups.push(() => ro.disconnect());
    });
  },
};

const CLARITY = {
  init(root) {
    $$("[data-demo=clarity]", root).forEach((sc) => {
      const cards = $$(".cl-card", sc);
      const cols = ["c0", "c1", "c2"];
      const scatter = cards.map((_, i) => [((i * 37) % 70) + 5, ((i * 53) % 60) + 8, ((i * 29) % 40) - 20]);
      const upd = (p) => {
        const k = ease(seg(p, 0.12, 0.72));
        const W = sc.querySelector(".cl-stage").clientWidth, narrow = W < 560;
        cards.forEach((c, i) => {
          const col = +c.dataset.col, row = $$(`.cl-card[data-col="${col}"]`, sc).indexOf(c);
          const tx = narrow ? 4 + col * 32 : 4 + col * 32.5, ty = narrow ? 18 + row * 22 : 16 + row * 24;
          const [sx, sy, sr] = scatter[i];
          c.style.left = lerp(sx, tx, k) + "%"; c.style.top = lerp(sy, ty, k) + "%";
          c.style.transform = `rotate(${lerp(sr, 0, k)}deg)`;
          c.classList.toggle("sorted", k > 0.95);
        });
        sc.style.setProperty("--k", k.toFixed(3));
        $$(".cl-col", sc).forEach((h) => (h.style.opacity = seg(p, 0.55, 0.8)));
      };
      sc.__onp = upd; upd(reduced() ? 1 : 0);
    });
  },
};

const PAPER = {
  init(root) {
    $$("[data-demo=paper]", root).forEach((box) => {
      let i = 0, t = 0;
      const set = (k) => { i = k; box.dataset.stage = k; $(".pp-now", box).textContent = `${k + 1} / ${PSTAGES().length} · ${PSTAGES()[k]}`; $$(".pp-steps li", box).forEach((li, j) => { li.classList.toggle("done", j < k); li.toggleAttribute("aria-current", j === k); }); };
      const play = () => { clearInterval(t); if (reduced()) return set(7); set(0); $("[data-pp=play]", box).textContent = "Pause"; t = setInterval(() => { if (i >= 7) { clearInterval(t); t = 0; $("[data-pp=play]", box).textContent = "Replay"; return; } set(i + 1); }, 1150); };
      box.addEventListener("click", (e) => { const b = e.target.closest("[data-pp]"); if (!b) return; const k = b.dataset.pp; if (k === "play") { if (t) { clearInterval(t); t = 0; b.textContent = "Resume"; } else if (i >= 7) play(); else { b.textContent = "Pause"; t = setInterval(() => { if (i >= 7) { clearInterval(t); t = 0; b.textContent = "Replay"; return; } set(i + 1); }, 1150); } } if (k === "prev") { clearInterval(t); t = 0; set(Math.max(0, i - 1)); $("[data-pp=play]", box).textContent = "Resume"; } if (k === "next") { clearInterval(t); t = 0; set(Math.min(7, i + 1)); $("[data-pp=play]", box).textContent = "Resume"; } });
      set(reduced() ? 7 : 0);
      box.__onIn = () => { if (!box.dataset.played && !reduced()) { box.dataset.played = 1; play(); } };
      if(box.classList.contains("in"))box.__onIn();
      cleanups.push(()=>clearInterval(t));
      box.__replay = play;
    });
  },
};

export function init(scope) {
  LAST2.init(scope); DECIDE.init(scope); CLARITY.init(scope); PAPER.init(scope);
  return () => cleanups.splice(0).forEach((f) => f());
}
