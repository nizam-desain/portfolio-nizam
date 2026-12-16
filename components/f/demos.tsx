"use client";

import { useRef, useState } from "react";

/* ── Rejection demonstration (Item-Level Approval, F-02) ───────────────
   Three states. Each state has its own item statuses AND its own
   explanation; Reset returns to the default with no explanation. */

export type RejectMode = "none" | "stop" | "item";

export const rejectStates: Record<RejectMode, [string, string, string]> = {
  none: ["Pending", "Pending", "Pending"],
  stop: ["Closed", "Closed", "Rejected"],
  item: ["Continues", "Continues", "Removed"],
};

export const rejectExplanation: Record<Exclude<RejectMode, "none">, string> = {
  stop: "Rejecting the entire request closes all associated items. No remaining item proceeds to the next approval stage.",
  item: "Only Item C is removed from the request. Items A and B remain eligible to continue through the approval workflow.",
};

export function RejectionDemo() {
  const [m, setM] = useState<RejectMode>("none");
  const [said, setSaid] = useState("");
  const st = rejectStates[m];

  const choose = (next: RejectMode) => {
    setM(next);
    setSaid(
      next === "none"
        ? "Reset. Items A, B and C are pending."
        : `${next === "stop" ? "Stop the whole request" : "Remove Item C only"} selected. Item A ${rejectStates[next][0]}, Item B ${rejectStates[next][1]}, Item C ${rejectStates[next][2]}. ${rejectExplanation[next]}`,
    );
  };

  return (
    <div className="demo" data-demo="rejection" data-mode={m}>
      <p className="tag">Conceptual demonstration · fictional request · historical proposed design</p>
      <div className="who" role="group" aria-labelledby="rj-q">
        <span id="rj-q">The Tier 2 approver rejects Item C. Choose how the rejection is applied:</span>
        <button type="button" aria-pressed={m === "stop"} data-rj="stop" onClick={() => choose("stop")}>
          Stop the whole request
        </button>
        <button type="button" aria-pressed={m === "item"} data-rj="item" onClick={() => choose("item")}>
          Remove Item C only
        </button>
        <button type="button" data-rj="reset" onClick={() => choose("none")}>
          Reset
        </button>
      </div>
      <table className="rjt">
        <caption className="sr-only">Item states for request REQ-DEMO-21</caption>
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Tier</th>
            <th scope="col">State</th>
          </tr>
        </thead>
        <tbody>
          {["A", "B", "C"].map((x, i) => (
            <tr key={x}>
              <td>Item {x}</td>
              <td>{i < 2 ? "Tier 1" : "Tier 2"}</td>
              <td data-item={x}>{st[i]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {m === "none" ? (
        <p className="rj-msg mut" data-rj-msg="none">
          Request REQ-DEMO-21 has three items. Choose a rejection type to see the result.
        </p>
      ) : (
        <p key={m} className="rj-msg rule" data-rj-msg={m}>
          {rejectExplanation[m]}
        </p>
      )}
      <p className="sr-only" role="status" aria-live="polite" data-live>
        {said}
      </p>
      <p className="note">Both mechanisms were part of the proposed workflow, subject to the applicable business rules.</p>
    </div>
  );
}

/* ── Concurrent checkout demonstration (Food Ordering) ─────────────── */

const STEPS = ["Starting point", "Simultaneous checkout", "Result", "Why it matters", "What the analyst checks"];
const ID = { A: "DEMO-0417", B: "DEMO-0418" } as const;

export function ConcurrentScenario() {
  const [i, setI] = useState(0);
  const [f, setF] = useState<"A" | "B">("A");
  const nextRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const restartRef = useRef<HTMLButtonElement>(null);

  const go = (n: number, focus?: "next" | "back") => {
    setI(n);
    requestAnimationFrame(() => {
      const want = focus === "back" ? (n > 0 ? backRef : nextRef) : n < 4 ? nextRef : restartRef;
      want.current?.focus();
    });
  };

  const other = f === "A" ? "B" : "A";
  const body = [
    <>
      <p className="m-0">
        Outlet A has <b>1 Lemongrass Chicken Bowl</b> left. Iced Jasmine Tea is in stock.
      </p>
      <div className="cust">
        <div>
          <b>Customer A · {ID.A}</b>1 × Lemongrass Chicken Bowl
        </div>
        <div>
          <b>Customer B · {ID.B}</b>1 × Lemongrass Chicken Bowl
          <br />1 × Iced Jasmine Tea
        </div>
      </div>
    </>,
    <p className="m-0" key="1">
      Both customers press checkout at the same moment. Expected behaviour: only one order can claim the last bowl, and items that are still available stay orderable.
    </p>,
    f === "A" ? (
      <div className="cust" key="2">
        <div>
          <b>Customer A · {ID.A} · finished first</b>Order accepted: 1 × Lemongrass Chicken Bowl.
        </div>
        <div>
          <b>Customer B · {ID.B}</b>The bowl is shown as sold out. Customer B can still order 1 × Iced Jasmine Tea.
        </div>
      </div>
    ) : (
      <div className="cust" key="2">
        <div>
          <b>Customer B · {ID.B} · finished first</b>Order accepted: 1 × Lemongrass Chicken Bowl and 1 × Iced Jasmine Tea.
        </div>
        <div>
          <b>Customer A · {ID.A}</b>The bowl is shown as sold out. No order is created, because the bowl was Customer A’s only item.
        </div>
      </div>
    ),
    <>
      <p className="m-0">
        {f === "A"
          ? "The outlet receives one order for the last bowl, not two. Customer B keeps a valid order for the tea instead of losing the whole cart."
          : "Customer A is told straight away and never receives an order the outlet cannot fulfil. Customer B’s complete order goes through."}
      </p>
      <p className="rule">In both outcomes only one order claims the last unit, and stock ends at zero, never below.</p>
    </>,
    <ul className="m-0 pl-5" key="4">
      <li>Only one order can claim the last unit.</li>
      <li>The other customer sees a clear sold-out message.</li>
      <li>Items that are still available stay orderable.</li>
      <li>Stock never goes below zero.</li>
    </ul>,
  ][i];

  return (
    <div className="demo" id="concurrent-scenario" data-demo="scenario" data-step={i} data-first={f}>
      <p className="tag">Conceptual demonstration · not a real ordering interface</p>
      <div className="who" role="group" aria-labelledby="sc-q">
        <span id="sc-q">Who completes checkout first?</span>
        {(["A", "B"] as const).map((c) => (
          <button key={c} type="button" aria-pressed={f === c} data-scf={c} onClick={() => setF(c)}>
            Customer {c}
          </button>
        ))}
      </div>
      <ol className="steps" aria-label="Scenario steps">
        {STEPS.map((s, j) => (
          <li key={s} aria-current={j === i ? "step" : undefined}>
            {j + 1}. {s}
          </li>
        ))}
      </ol>
      <div aria-live="polite" data-sc-body>
        <h3 key={i} className="demo-h">
          Step {i + 1} of 5: {STEPS[i]}
        </h3>
        {body}
        <p className="inv">
          Bowls left: <b>{i >= 2 ? 0 : 1}</b> · First to finish: Customer {f}
          <span className="sr-only">; Customer {other} second</span>
        </p>
      </div>
      <div className="row-acts">
        {i > 0 ? (
          <button type="button" ref={backRef} data-sc="back" onClick={() => go(i - 1, "back")}>
            Back
          </button>
        ) : null}
        {i < 4 ? (
          <button type="button" ref={nextRef} className="pr" data-sc="next" onClick={() => go(i + 1, "next")}>
            Next step
          </button>
        ) : null}
        {i > 0 ? (
          <button type="button" ref={restartRef} data-sc="restart" onClick={() => go(0, "next")}>
            Restart
          </button>
        ) : null}
      </div>
      <p className="note">Fictional outlet, items and order numbers.</p>
    </div>
  );
}
