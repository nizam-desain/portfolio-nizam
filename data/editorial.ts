// ─────────────────────────────────────────────────────────────
// Design F editorial layer. Adds the reviewed standfirsts, "My part"
// statements, evidence trails, executive summaries and lessons to the
// project facts in data/content.ts. Nothing here replaces content.ts:
// every chapter, visual, outcome and limitation there is still shown.
//
// Same confidentiality rules as content.ts: no internal system names,
// people, approval roles, screens or data. Demo data is fictional.
// ─────────────────────────────────────────────────────────────

export type StatusKind = "val" | "dev" | "pend" | "prop" | "conf" | "out";

export const statusLabel: Record<StatusKind, string> = {
  val: "Validated or completed",
  dev: "Developer-tested",
  pend: "In review",
  prop: "Proposed, not built",
  conf: "Confirmed in evidence",
  out: "Outside my scope",
};

export type ChainStep = { k: "Signal" | "Evidence" | "Finding" | "Change" | "Validation"; t: string };
export type BriefRow = { k: string; t: string; s?: StatusKind };

export type Editorial = {
  /** Reviewed standfirst, used under the title. */
  head: string;
  /** One sentence: what Nizam personally did. */
  mine: string;
  st: StatusKind;
  /** Public status line. */
  stt: string;
  group: "Professional" | "Competitions & proposals" | "Coursework & technical";
  chain?: ChainStep[];
  brief?: BriefRow[];
  contribution?: { mine: string[]; team: string[] };
  context?: string;
  lesson?: { title: string; paragraphs: string[]; draft: true };
};

export const editorial: Record<string, Editorial> = {
  "corporate-food-ordering": {
    head: "Distinguishing payment acknowledgement, verification and order fulfilment.",
    mine: "Separated the three events, wrote the business rules for verification and order handling, and ran the functional scenarios.",
    st: "val",
    stt: "Functionally validated · 43 of 43 agreed scenarios passed",
    group: "Professional",
    chain: [
      { k: "Signal", t: "Payment-related feedback from customers and vendors." },
      { k: "Evidence", t: "Interviews and observation of ordering, payment and fulfilment; three historical gaps analysed." },
      { k: "Finding", t: "Payment acknowledgement, vendor verification and fulfilment had been handled as one event." },
      { k: "Change", t: "Only the vendor’s verification confirms payment; preparation starts after it." },
      { k: "Validation", t: "43 of 43 agreed functional scenarios passed in the testing environment." },
    ],
    brief: [
      { k: "Problem", t: "Payment-related feedback combined three separate events.", s: "conf" },
      { k: "My role", t: "Business and functional analysis, working with the technical colleagues who built the solution." },
      { k: "Investigated", t: "Ordering, payment and fulfilment, through interviews and observation.", s: "conf" },
      { k: "Contributed", t: "Business rules, a functional specification for three role-based interfaces, and test scenarios." },
      { k: "Recommended", t: "Separate the customer’s acknowledgement from vendor verification; make outlets configurable.", s: "prop" },
      { k: "Validated", t: "43 of 43 agreed functional scenarios passed in the testing environment.", s: "val" },
      { k: "Outcome", t: "Completed functional scope; the vendor was guided through the updated process.", s: "val" },
      { k: "Outside my scope", t: "Production deployment and kitchen display hardware.", s: "out" },
    ],
    contribution: {
      mine: [
        "Separated the three events and traced each historical gap",
        "Wrote the business rules for verification, cancellation and expiry",
        "Specified customer, vendor and administrator interfaces",
        "Designed and ran the functional scenarios, including simultaneous-checkout checks with a teammate",
        "Guided the vendor through the updated process",
      ],
      team: ["Technical colleagues built the solution", "Production deployment is owned by the implementation team"],
    },
    context:
      "Employees order from several outlets through one internal ordering workflow, with a daily benefit shared across vendors. The workflow had been designed around a single outlet.",
    lesson: {
      title: "Testing the experience of both customers",
      paragraphs: [
        "Testing concurrent transactions taught me to consider the outcome for every customer involved. When two customers attempted to purchase the last available item, confirming that one order succeeded was only part of the assessment. I also needed to verify whether the second customer received clear feedback and could continue purchasing other available items.",
        "This experience improved how I define acceptance criteria, particularly for exceptional scenarios where inventory availability changes during checkout.",
      ],
      draft: true,
    },
  },
  "request-approval-workflow": {
    head: "Routing each approval to the person responsible for the decision.",
    mine: "Confirmed ten pain points with the document owner, modelled routing by item tier and tested five approval scenarios with the developer.",
    st: "dev",
    stt: "Functional design completed · Developer-tested",
    group: "Professional",
    chain: [
      { k: "Signal", t: "A single rejection ended a whole request." },
      { k: "Evidence", t: "Ten pain points, listed before any solution and confirmed with the document owner." },
      { k: "Finding", t: "Every reviewer decided on every item, regardless of who was responsible for the decision." },
      { k: "Change", t: "Proposed: after a first review, each item is routed to the approver responsible for its tier." },
      { k: "Validation", t: "Five approval scenarios verified in developer testing." },
    ],
    brief: [
      { k: "Problem", t: "Each reviewer approved or rejected a whole request, so a single decision affected every item in it.", s: "conf" },
      { k: "My role", t: "Functional analysis, working with the developer who built the changes." },
      { k: "Investigated", t: "The existing approval sequence; ten pain points listed before any solution.", s: "conf" },
      { k: "Contributed", t: "Process and system documentation; AS-IS and TO-BE swimlanes, 15 use cases, DFD and ERD; scenario testing." },
      { k: "Proposed", t: "Route each item to the approver responsible for its tier; support two rejection mechanisms.", s: "prop" },
      { k: "Validated", t: "Five approval scenarios verified in developer testing.", s: "dev" },
      { k: "Status", t: "Functional design completed and presented as AS-IS versus TO-BE to senior stakeholders.", s: "val" },
      { k: "Outside my scope", t: "User acceptance testing and production deployment.", s: "out" },
    ],
    contribution: {
      mine: [
        "Business process and system documentation",
        "AS-IS and TO-BE swimlanes, 15 use cases, a data-flow diagram and an entity-relationship diagram",
        "Five approval scenarios, verified with the developer",
        "An AS-IS versus TO-BE presentation to senior stakeholders",
      ],
      team: ["The developer built and tested the changes", "User acceptance testing sits with the business"],
    },
    context:
      "A request can contain several items with different value tiers, and each item needs an approval decision from the right person. This case study covers the documented functional design from September to November 2026. Tiers and roles are described generically.",
    lesson: {
      title: "Separating visibility from decision-making authority",
      paragraphs: [
        "Reviewing an approval workflow taught me to distinguish between the information a reviewer needs to understand a request and the decisions they are authorised to make. Treating these responsibilities separately helped me evaluate how different approval rules could affect individual items within the same request.",
        "I also learned the importance of revisiting functional requirements when organisational responsibilities change. A workflow that reflects one approval structure may need to be reassessed when decision-making authority is reassigned.",
      ],
      draft: true,
    },
  },
  "requisition-workflow-documentation": {
    head: "Guiding requesters through clarification and resubmission.",
    mine: "Revised the user guide around the return-and-resubmit path: 11 guidance sections and 8 troubleshooting topics.",
    st: "pend",
    stt: "In stakeholder review",
    group: "Professional",
    chain: [
      { k: "Signal", t: "The first guide covered the standard path." },
      { k: "Evidence", t: "Stakeholder feedback on the first version." },
      { k: "Finding", t: "Requesters also needed guidance when a request was returned." },
      { k: "Change", t: "Guide revised: 11 sections, 8 troubleshooting topics." },
      { k: "Validation", t: "Shared for stakeholder review." },
    ],
  },
  "leave-management-assessment": {
    head: "Documenting existing workflows to support a consistent functional assessment.",
    mine: "Mapped current-state workflows, labelled each observation as shown, interpreted or to confirm, and logged open questions for technical review.",
    st: "pend",
    stt: "Prepared for technical review",
    group: "Professional",
    chain: [
      { k: "Signal", t: "A consolidated functional baseline was needed before technical review." },
      { k: "Evidence", t: "Application and test-environment evidence, read-only." },
      { k: "Finding", t: "Observations needed to be kept separate from interpretation." },
      { k: "Change", t: "Every statement labelled shown, interpreted or to confirm." },
      { k: "Validation", t: "Technical review requested; business-owner validation follows." },
    ],
    lesson: {
      title: "Working with incomplete evidence",
      paragraphs: [
        "Assessing existing systems taught me to distinguish confirmed behaviour from assumptions and unresolved questions. When the available evidence was insufficient, I learned to document what had been observed, explain the limitations and identify the additional information required.",
        "This approach helped me communicate findings more clearly and provided a structured starting point for subsequent technical and business reviews.",
      ],
      draft: true,
    },
  },
  "blibli-ai-logistics": {
    head: "Linking prediction, monitoring and routing to the operational goals they should serve.",
    mine: "Led the team and designed the business architecture linking SLA-breach prediction, hub monitoring and carbon-aware routing.",
    st: "prop",
    stt: "Competition proposal, not built",
    group: "Competitions & proposals",
  },
  "amartha-proxyscore": {
    head: "A business case for widening credit access to unbanked micro-businesses.",
    mine: "Co-developed the business proposal and pitch deck, and analysed scalability and target users.",
    st: "prop",
    stt: "Pitch & proposal, not built",
    group: "Competitions & proposals",
  },
  "erp-business-process-analysis": {
    head: "Procurement to manufacturing, traced across three ERP environments.",
    mine: "Mapped cross-module workflows in Epicor Kinetic, Odoo and Accurate, and proposed improvements.",
    st: "conf",
    stt: "Coursework completed",
    group: "Coursework & technical",
  },
  "mobile-inventory": {
    head: "A supporting technical project: data model first, screens second.",
    mine: "Designed the relational data structure and reporting dashboard, then built the app and its backend.",
    st: "conf",
    stt: "Academic build",
    group: "Coursework & technical",
  },
  "coffeeco-sprint-planning": {
    head: "Turning two app pilots into a sprint the team can build and test.",
    mine: "Compared the pilot results and planned the next sprint on a Trello board.",
    st: "prop",
    stt: "Practice simulation, not built",
    group: "Coursework & technical",
  },
};

export const archiveGroups = ["Professional", "Competitions & proposals", "Coursework & technical"] as const;

/** How I work: six steps, each tied to the project that shows it. */
export const howIWork = [
  { t: "Discover", d: "Business context and objectives", slug: "request-approval-workflow", p: "Approval workflow" },
  { t: "Analyse", d: "Existing workflows and gaps", slug: "leave-management-assessment", p: "Workflow assessment" },
  { t: "Define", d: "Requirements and expected behaviour", slug: "corporate-food-ordering", p: "Food ordering" },
  { t: "Design", d: "Proposed processes and routing", slug: "request-approval-workflow", p: "Approval workflow" },
  { t: "Validate", d: "Scenarios and stakeholder feedback", slug: "corporate-food-ordering", p: "Food ordering" },
  { t: "Support", d: "User guidance and handover", slug: "requisition-workflow-documentation", p: "Training requisition" },
];

/** Experience responsibilities, each linked to evidence. */
export const responsibilities = [
  { t: "Document current workflows and confirm pain points with process owners", slug: "leave-management-assessment", p: "Workflow assessment" },
  { t: "Define requirements and business rules a team can build and test", slug: "corporate-food-ordering", p: "Food ordering" },
  { t: "Model approval routing and verify it with the developer", slug: "request-approval-workflow", p: "Approval workflow" },
  { t: "Test operational scenarios, including simultaneous checkouts", slug: "corporate-food-ordering", p: "Food ordering" },
  { t: "Write user guidance and brief users on process changes", slug: "requisition-workflow-documentation", p: "Training requisition" },
  { t: "Explore new tools, such as an HR AI assistant", slug: null, p: null },
];
