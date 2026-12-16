import { Shape } from "@/components/f/status";
import type { StatusKind } from "@/data/editorial";

/* Sanitised conceptual interfaces. Fictional outlet, items, requests and
   numbers; generic tiers. Not production screens. */

const orders: [string, string, string, StatusKind, string, string, boolean][] = [
  ["10:42", "DEMO-0417", "1 × Lemongrass Chicken Bowl", "pend", "Customer acknowledged payment", "Verify payment", true],
  ["10:36", "DEMO-0412", "2 × Iced Jasmine Tea", "val", "Payment verified by vendor", "Preparing", false],
  ["10:05", "DEMO-0409", "1 × Garden Rice Plate", "out", "Not verified in time · expired, record kept", "Expired", false],
];

export function VendorBoard() {
  return (
    <figure className="ui" aria-label="Conceptual vendor order board with fictional data">
      <div className="ui-bar">
        <b>Outlet A</b>
        <span>Vendor view</span>
        <em>Conceptual preview</em>
      </div>
      <div className="ui-tabs" aria-hidden="true">
        <span className="on">To verify 1</span>
        <span>Preparing 1</span>
        <span>Closed 1</span>
      </div>
      {orders.map((o, n) => (
        <div className={`ui-row${n === 2 ? " ui-r3" : ""}`} key={o[1]}>
          <span>{o[0]}</span>
          <div>
            <b>{o[1]}</b>
            <span>{o[2]}</span>
            <small>
              <Shape k={o[3]} />
              {o[4]}
            </small>
          </div>
          <span className={`ui-act${o[6] ? "" : " off"}`}>{o[5]}</span>
        </div>
      ))}
      <figcaption>Fictional outlet, items and order numbers · not the production interface</figcaption>
    </figure>
  );
}

/** F-01: visibility is not authority. The approver can see every item but act only on their own tier. */
export function ApproverView() {
  const items: [string, string, boolean][] = [
    ["Item A", "Tier 1", true],
    ["Item B", "Tier 1", true],
    ["Item C", "Tier 2", false],
  ];
  return (
    <figure className="ui" aria-label="Conceptual approver view with fictional items: the tier 1 approver can review all three items but can approve or reject only items A and B">
      <div className="ui-bar">
        <b>REQ-DEMO-21</b>
        <span>Tier 1 approver</span>
        <em>Conceptual preview</em>
      </div>
      {items.map((i) => (
        <div className="ui-row" key={i[0]}>
          <span>{i[1]}</span>
          <div>
            <b>{i[0]}</b>
            <small>{i[2] ? "Within this approver’s authority" : "Visible for context · decision by the Tier 2 approver"}</small>
          </div>
          <span className={`ui-act${i[2] ? "" : " off"}`}>{i[2] ? "Approve or reject" : "Review only"}</span>
        </div>
      ))}
      <figcaption>Fictional request and items · tiers shown generically · historical proposed design</figcaption>
    </figure>
  );
}
