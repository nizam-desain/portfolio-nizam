import { clarityCards, decideCaps, paperStages } from "@/data/signature";
import { Render } from "@/components/signature/miniature/render";

/* Static markup for the four demonstrations. Behaviour is attached by the runtime
   (components/signature/runtime). Without JavaScript each demo still reads as a labelled illustration. */

export function LastItemDemo() {
  return (
    <div className="pj-vis lst" data-demo="last2">
      <p className="demo-tag">
        <span className="dt-k">Conceptual demonstration</span> · fictional outlet, items and order numbers · not the production interface
      </p>
      <div className="lst-scene" aria-hidden="true">
        <div className="lst-card ca" data-c="A">
          <p className="oc-h">Customer A</p>
          <p className="oc-n">Order A-1042</p>
          <ul><li>1 × bowl</li></ul>
          <span className="stamp">Sold out</span>
          <span className="okb">Accepted</span>
        </div>
        <div className="lst-counter">
          <span className="lst-sign">Outlet · demo</span>
          <Render name="obj-bowl" className="lst-bowl" small={280} sizes="(max-width: 45em) 36vw, 13rem" />
          <p className="lst-stock"><span>Bowls left</span><b className="sn">1</b></p>
          <span className="lst-fly"><Render name="obj-bowl" small={280} sizes="6rem" /></span>
        </div>
        <div className="lst-card cb" data-c="B">
          <p className="oc-h">Customer B</p>
          <p className="oc-n">Order B-2207</p>
          <ul><li>1 × bowl</li><li className="tea">1 × iced tea</li></ul>
          <span className="stamp">Bowl sold out</span>
          <span className="okb">Accepted</span>
        </div>
      </div>
      <ol className="pay">
        <li data-p="0"><b>“I have paid”</b><span>Customer acknowledgement</span></li>
        <li data-p="1"><b>Vendor verifies</b><span>Only this confirms payment</span></li>
        <li data-p="2"><b>Preparing</b><span>Fulfilment starts after the check</span></li>
      </ol>
      <div className="lc-ctl">
        <div className="seg" role="group" aria-label="Who checks out first?">
          <span>First to check out</span>
          <button type="button" data-first="A" aria-pressed="true">Customer A</button>
          <button type="button" data-first="B" aria-pressed="false">Customer B</button>
        </div>
        <div className="lc-btns">
          <button type="button" className="btn btn-p sm" data-l="run">Run scenario</button>
          <button type="button" className="btn btn-s sm" data-l="prev" aria-label="Previous step">←</button>
          <button type="button" className="btn btn-s sm" data-l="next" aria-label="Next step">→</button>
          <button type="button" className="btn btn-s sm" data-l="replay">Replay</button>
          <button type="button" className="btn btn-s sm" data-l="reset">Reset</button>
          <button type="button" className="btn btn-s sm" data-l="inspect">Inspect outcome</button>
        </div>
      </div>
      <div className="lc-narr" aria-live="polite">
        <b className="lc-h">Two customers, one bowl left</b>
        <p className="lc-d">“I have paid” records the customer’s acknowledgement; only the vendor’s manual check confirms receipt. Preparation starts after that check.</p>
      </div>
      <div className="lc-out" hidden />
    </div>
  );
}

export function DecisionStage() {
  return (
    <>
      <div className="d-cap" aria-hidden="true">
        <b className="d-cap-h">{decideCaps[0][0]}</b>
        <p className="d-cap-p">{decideCaps[0][1]}</p>
      </div>
      <ol className="d-dots" aria-hidden="true">
        {decideCaps.map(([t]) => <li key={t} />)}
      </ol>
      <div className="approval-controls" role="group" aria-label="Approval animation">
        <button type="button" className="btn btn-p sm" data-action="play">Play</button>
        <button type="button" className="btn btn-s sm" data-action="prev" aria-label="Previous approval step">←</button>
        <button type="button" className="btn btn-s sm" data-action="next" aria-label="Next approval step">→</button>
        <button type="button" className="tl" data-action="reset">Restart</button>
      </div>
    </>
  );
}

export function DecisionSrList() {
  return (
    <ol className="sr" aria-label="What the animation shows">
      {decideCaps.map(([t, d]) => <li key={t}>{t}: {d}</li>)}
    </ol>
  );
}

/** F-02 on the homepage: the two outcomes as a still preview. The full, runnable demonstration
 *  lives on the Approval Workflow case study (chapter “rejections”). */
export function RejectPreview() {
  const rows: [string, [string, string, string]][] = [
    ["Stop the whole request", ["Closed", "Closed", "Rejected"]],
    ["Remove Item C only", ["Continues", "Continues", "Removed"]],
  ];
  return (
    <div className="rjp">
      <p className="demo-tag"><span className="dt-k">Preview</span> · the tier 2 approver rejects Item C of a fictional request</p>
      <div className="rjp-g">
        {rows.map(([t, st]) => (
          <div className="rjp-c" key={t}>
            <p className="rjp-t">{t}</p>
            <div className="rj-viz" aria-hidden="true">
              {["A", "B", "C"].map((k, i) => <i key={k} data-s={st[i].toLowerCase()}>{k}</i>)}
            </div>
            <p className="rjp-s">Item A {st[0]} · Item B {st[1]} · Item C {st[2]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ClarityDemo() {
  const shp = ["shp-conf", "shp-pend", "shp-out"];
  return (
    <div className="pj-vis" data-demo="clarity" data-scrub>
      <p className="demo-tag"><span className="dt-k">Conceptual illustration</span> · generic labels, no real findings</p>
      <Render name="obj-docs" className="cl-docs" small={280} sizes="9rem" />
      <div className="cl-stage" role="img" aria-label="Scattered pieces of evidence gradually sort into three columns: confirmed evidence, interpretation and pending validation">
        <span className="cl-col k0">Confirmed evidence</span>
        <span className="cl-col k1">Interpretation</span>
        <span className="cl-col k2">Pending validation</span>
        {clarityCards.map(([t, col]) => (
          <span key={t} className={`cl-card k${col}`} data-col={col} aria-hidden="true">
            <i className={`shp ${shp[col]}`} />
            {t}
          </span>
        ))}
      </div>
      <p className="cl-hint">Scroll: the evidence sorts itself as the analysis matures.</p>
    </div>
  );
}

export function PaperDemo() {
  return (
    <div className="pj-vis" data-demo="paper" data-in="" data-stage="7">
      <p className="demo-tag"><span className="dt-k">Conceptual illustration</span> · not a company form or screen</p>
      <div className="pp-stage" aria-hidden="true">
        <div className="pp-sheet">
          <i className="fold f1" /><i className="fold f2" />
          <span className="pp-l l1" /><span className="pp-l l2" /><span className="pp-l l3" /><span className="pp-l l4" />
          <i className="scan" />
          <div className="pp-form">
            <span className="ff"><b /><i /></span><span className="ff"><b /><i /></span><span className="ff sel"><b /><i /></span>
            <span className="pp-btn">Submit</span>
          </div>
        </div>
        <svg className="pp-flow" viewBox="0 0 420 120">
          <path className="pf-a" d="M30,60H200" /><path className="pf-b" d="M220,60H390" /><path className="pf-ret" d="M210,80 C210,112 40,112 40,82" />
          <g className="pfn n1"><circle cx="30" cy="60" r="14" /><text x="30" y="34" textAnchor="middle">Submit</text></g>
          <g className="pfn n2"><circle cx="210" cy="60" r="14" /><text x="210" y="34" textAnchor="middle">Review</text></g>
          <g className="pfn n3"><circle cx="390" cy="60" r="14" /><path className="tick" d="M383,60l5,5l9,-10" /><text x="390" y="34" textAnchor="middle">Approved</text></g>
          <text className="ret-l" x="125" y="114" textAnchor="middle">Clarification · resubmit</text>
        </svg>
      </div>
      <p className="pp-now" aria-live="polite">8 / 8 · Approved</p>
      <div className="pp-ctl">
        <button type="button" className="btn btn-s sm" data-pp="prev" aria-label="Previous stage">←</button>
        <button type="button" className="btn btn-p sm" data-pp="play">Play</button>
        <button type="button" className="btn btn-s sm" data-pp="next" aria-label="Next stage">→</button>
      </div>
      <ol className="pp-steps" aria-label="Stages">
        {paperStages.map((s) => <li key={s}>{s}</li>)}
      </ol>
    </div>
  );
}
