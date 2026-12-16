"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

/* Conceptual diagrams: HTML nodes (readable, ≥ 13px, reflow on phones)
   with SVG connectors measured from the rendered node positions. Links:
   "a>b" forward arrow, "a~b" dashed return path. */

type Box = { l: number; r: number; t: number; b: number; cx: number; cy: number };

function Flow({ links, className, label, children }: { links: string; className: string; label: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");
  const [svg, setSvg] = useState<{ w: number; h: number; fw: string[]; bk: string[] } | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const draw = () => {
      const B = el.getBoundingClientRect();
      if (!B.width) return;
      const P = (n: string): Box | null => {
        const e = el.querySelector<HTMLElement>(`[data-n="${n}"]`);
        if (!e) return null;
        const r = e.getBoundingClientRect();
        return { l: r.left - B.left, r: r.right - B.left, t: r.top - B.top, b: r.bottom - B.top, cx: r.left + r.width / 2 - B.left, cy: r.top + r.height / 2 - B.top };
      };
      const fw: string[] = [];
      const bk: string[] = [];
      links.split(",").filter(Boolean).forEach((l) => {
        const back = l.includes("~");
        const [a, b] = l.split(back ? "~" : ">");
        const A = P(a);
        const C = P(b);
        if (!A || !C) return;
        if (back) {
          if (C.b <= A.t + 2) bk.push(`M${A.r} ${A.cy}H${A.r + 20}V${C.cy}H${C.r + 7}`);
          else {
            const y = Math.max(A.b, C.b) + 14;
            bk.push(`M${A.cx - 10} ${A.b}V${y}H${C.cx + 10}V${C.b + 7}`);
          }
          return;
        }
        if (C.l >= A.r - 2) {
          const mx = Math.round((A.r + C.l) / 2);
          fw.push(`M${A.r} ${A.cy}H${mx}V${C.cy}H${C.l - 7}`);
        } else if (Math.abs(A.cx - C.cx) < 4) {
          fw.push(`M${A.cx} ${A.b}V${C.t - 7}`);
        } else {
          const my = Math.round((A.b + C.t) / 2);
          fw.push(`M${A.cx} ${A.b}V${my}H${C.cx}V${C.t - 7}`);
        }
      });
      setSvg({ w: B.width, h: B.height + 22, fw, bk });
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    document.fonts?.ready.then(draw).catch(() => {});
    return () => ro.disconnect();
  }, [links]);

  const mk = (id: string, fill: string) => (
    <marker id={id} viewBox="0 0 8 8" refX="0" refY="4" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse">
      <path d="M0 0L8 4L0 8Z" fill={fill} />
    </marker>
  );

  return (
    <div ref={box} className={`fgx ${className}`} role="img" aria-label={label}>
      {children}
      <svg className="fgl" aria-hidden="true" focusable="false" viewBox={svg ? `0 0 ${svg.w} ${svg.h}` : undefined} style={{ height: svg ? svg.h : 0 }}>
        {svg ? (
          <>
            <defs>
              {mk(`${uid}a`, "currentColor")}
              {mk(`${uid}b`, "var(--c-sig)")}
            </defs>
            {svg.fw.map((d) => (
              <path key={d} d={d} fill="none" stroke="currentColor" strokeWidth="1.25" markerEnd={`url(#${uid}a)`} />
            ))}
            {svg.bk.map((d) => (
              <path key={d} d={d} fill="none" stroke="var(--c-sig)" strokeWidth="1.25" strokeDasharray="4 3" markerEnd={`url(#${uid}b)`} />
            ))}
          </>
        ) : null}
      </svg>
    </div>
  );
}

const N = ({ id, t, s, v }: { id: string; t: string; s?: string; v?: "key" | "dash" }) => (
  <div className={`fn${v ? ` ${v}` : ""}`} data-n={id}>
    <b>{t}</b>
    {s ? <span>{s}</span> : null}
  </div>
);

export type DiagramKey = "lanes" | "asis" | "tobe" | "evid" | "ret";

export function Diagram({ k }: { k: DiagramKey }) {
  if (k === "lanes")
    return (
      <figure className="fg">
        <Flow links="c>v,v>k" className="fg-lanes" label="Conceptual swimlane: the customer acknowledges payment, the vendor verifies it, then the kitchen prepares the order">
          <div className="lane">
            <span className="ll">Customer</span>
            <N id="c" t="Acknowledges payment" s="“I have paid”" />
          </div>
          <div className="lane">
            <span className="ll">Vendor</span>
            <N id="v" t="Verifies payment" s="Confirms receipt" v="key" />
          </div>
          <div className="lane">
            <span className="ll">Kitchen</span>
            <N id="k" t="Prepares order" s="Only after verification" />
          </div>
        </Flow>
        <figcaption>Conceptual swimlane · three separate events · generic roles</figcaption>
      </figure>
    );
  if (k === "asis")
    return (
      <figure className="fg">
        <Flow links="r1>r2,r2>r3" className="fg-row" label="Conceptual AS-IS flow: three reviewers in sequence, each deciding the whole request">
          <N id="r1" t="Reviewer 1" s="Whole request" />
          <N id="r2" t="Reviewer 2" s="Whole request" />
          <N id="r3" t="Reviewer 3" s="Whole request" />
        </Flow>
        <figcaption>AS-IS · one rejection at any step ends the request · generic roles</figcaption>
      </figure>
    );
  if (k === "tobe")
    return (
      <figure className="fg">
        <Flow links="f>a,f>b" className="fg-split" label="Conceptual proposed flow: after a first review, tier 1 items go to the tier 1 approver and tier 2 items to the tier 2 approver">
          <N id="f" t="First review" s="Whole request" />
          <div className="col">
            <N id="a" t="Tier 1 items" s="Decided by the tier 1 approver" v="key" />
            <N id="b" t="Tier 2 items" s="Decided by the tier 2 approver" />
          </div>
        </Flow>
        <figcaption>Proposed workflow · each item is routed to the approver responsible for its tier · generic tiers</figcaption>
      </figure>
    );
  if (k === "evid")
    return (
      <figure className="fg">
        <Flow links="e>s,e>i,e>c" className="fg-split" label="Conceptual diagram: evidence leads to statements labelled shown, interpreted or to confirm">
          <N id="e" t="Evidence" s="Read-only" />
          <div className="col">
            <N id="s" t="Shown" s="Visible in evidence" v="key" />
            <N id="i" t="Interpreted" s="My reading" />
            <N id="c" t="To confirm" s="Open question" v="dash" />
          </div>
        </Flow>
        <figcaption>Conceptual labelling scheme · no real findings shown</figcaption>
      </figure>
    );
  return (
    <figure className="fg">
      <Flow links="s>r,r>a,r~s" className="fg-row ret" label="Conceptual flow: submit, review, approved, with a return path from review back to submit">
        <N id="s" t="Submit" s="Requester" />
        <N id="r" t="Review" s="Reviewer" />
        <N id="a" t="Approved" s="Process continues" />
      </Flow>
      <figcaption>Dashed path · returned for clarification, corrected, resubmitted</figcaption>
    </figure>
  );
}
