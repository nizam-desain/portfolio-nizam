"use client";

import { useRef, useState } from "react";
import { Plate } from "@/components/work/kit";
import { cn } from "@/lib/utils";

// ── Item-level approval: developer-tested scenarios ─────────
// Roles are shown as generic tiers. The routes describe the historical
// proposed design, not a confirmed current production process.

type Status = "pending" | "approved" | "rejected" | "skipped";
const scenarios = [
  {
    id: "a",
    label: "Tier 2 items only",
    who: "Tier 2 approver rejects",
    route: ["First review", "Tier 2 approver"],
    items: [{ name: "Tier 2 item", status: "rejected" as Status }],
    result: "Whole request rejected · stock restored",
    kind: "Whole request",
  },
  {
    id: "b",
    label: "Mixed request",
    who: "Tier 1 approver rejects the tier 1 item",
    route: ["First review", "Tier 1 approver"],
    items: [
      { name: "Tier 1 item", status: "rejected" as Status },
      { name: "Tier 2 item", status: "skipped" as Status },
    ],
    result: "Whole request rejected · never reaches the tier 2 approver",
    kind: "Whole request",
  },
  {
    id: "c",
    label: "Mixed request",
    who: "Tier 2 approver rejects the tier 2 item",
    route: ["First review", "Tier 1 approver", "Tier 2 approver", "Fulfilment"],
    items: [
      { name: "Tier 1 item", status: "approved" as Status },
      { name: "Tier 2 item", status: "rejected" as Status },
    ],
    result: "Tier 1 item continues to fulfilment",
    kind: "Item level",
  },
];

const word: Record<Status, string> = { pending: "Pending", approved: "Approved", rejected: "Rejected", skipped: "Not reached" };
const STAGES = ["Requester", "First review", "Tier 1 approver", "Tier 2 approver", "Fulfilment"];

export function ScenarioPlayer() {
  const [k, setK] = useState(2);
  const s = scenarios[k];
  return (
    <Plate caption="Interactive · scenarios verified in developer testing (not UAT) · historical proposed design · tiers shown generically">
      <div role="group" aria-label="Approval scenarios" className="flex flex-wrap gap-2">
        {scenarios.map((sc, i) => (
          <button
            key={sc.id}
            type="button"
            aria-pressed={i === k}
            onClick={() => setK(i)}
            className={cn(
              "min-h-11 rounded-[2px] border px-4 py-2 text-left transition-colors",
              i === k ? "border-ink bg-ink text-paper" : "border-line/25 bg-card hover:border-line/60",
            )}
          >
            <span className="block text-meta opacity-80">
              Scenario {i + 1} · {sc.label}
            </span>
            <span className="block text-small font-semibold">{sc.who}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-small font-semibold text-stone">Who the request reaches</p>
          <ol className="mt-4 flex flex-wrap items-center gap-2">
            {STAGES.map((r, i) => {
              const reached = r === "Requester" || s.route.includes(r);
              return (
                <li key={r} className="flex items-center gap-2">
                  <span className={cn("rounded-[2px] px-3 py-2 text-small font-semibold", reached ? "bg-sage-ink text-paper" : "border border-dashed border-line/40 text-stone")}>
                    {r}
                    <span className="sr-only">{reached ? " (reached)" : " (not reached)"}</span>
                  </span>
                  {i < STAGES.length - 1 ? <span aria-hidden className={cn("h-px w-4", reached ? "bg-sage-ink" : "bg-line/30")} /> : null}
                </li>
              );
            })}
          </ol>
          <p className={cn("mt-6 border-l-2 py-1 pl-3 font-semibold", s.kind === "Item level" ? "border-sage-ink" : "border-oxide text-oxide")} aria-live="polite">
            {s.kind}: {s.result}
          </p>
        </div>
        <ul className="space-y-2">
          {s.items.map((it) => (
            <li key={`${s.id}-${it.name}`} className="flex items-center justify-between border border-line/15 bg-card px-4 py-3">
              <span className="font-medium">{it.name}</span>
              <span className={cn("text-small font-semibold", it.status === "rejected" ? "text-oxide" : it.status === "approved" ? "text-sage-ink" : "text-stone")}>{word[it.status]}</span>
            </li>
          ))}
        </ul>
      </div>
    </Plate>
  );
}

// ── Food ordering: step through an order ────────────────────

const states = [
  { k: "Order placed", d: "The customer places an order from one outlet's menu." },
  { k: "Awaiting payment", d: "The outlet's static payment QR is shown. The order expires if it isn't paid in time." },
  { k: "'I have paid'", d: "The customer acknowledges payment. It is a statement, not confirmation that funds arrived." },
  { k: "Vendor verifies", d: "The outlet manually checks that the payment was received before anything is prepared." },
  { k: "Preparing", d: "Only verified orders reach the kitchen." },
  { k: "Ready", d: "The order is marked ready and the customer can see it is waiting for collection." },
  { k: "Completed", d: "Handed over. The record is kept for reports." },
];

export function LifecycleStepper() {
  const [i, setI] = useState(0);
  const [exit, setExit] = useState<null | "Cancelled" | "Expired">(null);
  const primary = useRef<HTMLButtonElement>(null);
  const canCancel = i <= 1 && !exit;
  const done = i === states.length - 1 || exit;
  const refocus = () => requestAnimationFrame(() => primary.current?.focus());

  return (
    <div className="demo" data-demo="lifecycle">
      <p className="tag">Interactive · proposed order lifecycle · payment acknowledgement and vendor verification are separate steps</p>
      <ol className="lc" aria-label="Order lifecycle">
        {states.map((s, n) => {
          const st = exit ? (n <= i ? "past" : "off") : n < i ? "past" : n === i ? "now" : "next";
          return (
            <li key={s.k} className={`lc-${st}`} aria-current={st === "now" ? "step" : undefined}>
              {s.k}
            </li>
          );
        })}
      </ol>
      <p className={cn("lc-msg", exit && "exit")} aria-live="polite">
        {exit === "Cancelled"
          ? "Cancelled before payment: the order stops here and the record is kept."
          : exit === "Expired"
            ? "Expired: not paid in time. The order stops and the record is kept."
            : `Step ${i + 1} of ${states.length}: ${states[i].d}`}
      </p>
      <div className="row-acts">
        {!done ? (
          <button
            type="button"
            ref={primary}
            className="pr"
            onClick={() => {
              setI((x) => x + 1);
              refocus();
            }}
          >
            Next step
          </button>
        ) : (
          <button
            type="button"
            ref={primary}
            className="pr"
            onClick={() => {
              setI(0);
              setExit(null);
              refocus();
            }}
          >
            Start again
          </button>
        )}
        {canCancel ? (
          <>
            <button
              type="button"
              onClick={() => {
                setExit("Cancelled");
                refocus();
              }}
            >
              Cancel order
            </button>
            {i === 1 ? (
              <button
                type="button"
                onClick={() => {
                  setExit("Expired");
                  refocus();
                }}
              >
                Let it expire
              </button>
            ) : null}
          </>
        ) : null}
      </div>
    </div>
  );
}
