/* ═══════════════════════════════════════════════════════════════
   NIZAM SIGNATURE ATELIER · typed content for the homepage
   Every statement here is verified or approved by Nizam (Phase 6 brief).
   Demo data is fictional and labelled where it is shown.
   ═══════════════════════════════════════════════════════════════ */
import { mattel, programmeSponsorship } from "@/data/content";

/* ── Photography registry ──────────────────────────────────────
   The repository is public, so personal photos are NOT committed until each one is approved
   for publication. A photo shows only when `approved` is true AND its file exists in
   /public/approved-assets/photos. Until then the section shows an original illustration.
   Activation: copy the optimised WebP into public/approved-assets/photos, set approved: true. */
export type PhotoId = "mattel-a" | "mattel-b" | "concord" | "jm-a" | "jm-b" | "a4s-cover";
export type Photo = { id: PhotoId; file: string; width: number; height: number; alt: string; caption: string; approved: boolean; consent: string };
export const photos: Record<PhotoId, Photo> = {
  "mattel-a": { id: "mattel-a", file: "mattel-group-a.webp", width: 720, height: 612, approved: false, alt: "Group photo at Mattel Indonesia in front of a wall map of Indonesia lined with small display cases", caption: "A group photo at Mattel Indonesia during my internship.", consent: "Everyone pictured + Mattel corporate communications (office area and product display). ID badges blurred." },
  "mattel-b": { id: "mattel-b", file: "mattel-group-b.webp", width: 720, height: 612, approved: false, alt: "A second group photo at the same wall map, with different poses", caption: "A group photo at Mattel Indonesia during my internship.", consent: "As above." },
  concord: { id: "concord", file: "concord-cup-team.webp", width: 1736, height: 984, approved: false, alt: "Three members of Team Doa Bapak in blazers at a negotiation table, behind a sign reading Team Doa Bapak, President University", caption: "Team Doa Bapak during the competition. The nameplates show roles assigned by the simulation.", consent: "Two teammates." },
  "jm-a": { id: "jm-a", file: "jakarta-mengabdi-a.webp", width: 1080, height: 722, approved: false, alt: "Members of Jakarta Mengabdi sitting together at a team gathering, smiling and sharing pizza", caption: "A team gathering with Jakarta Mengabdi.", consent: "Everyone pictured (private setting)." },
  "jm-b": { id: "jm-b", file: "jakarta-mengabdi-b.webp", width: 1080, height: 724, approved: false, alt: "A wider view of the same Jakarta Mengabdi gathering", caption: "A team gathering with Jakarta Mengabdi.", consent: "Everyone pictured (private setting)." },
  "a4s-cover": { id: "a4s-cover", file: "a4s-terra-revive-cover.webp", width: 1440, height: 803, approved: false, alt: "Cover of the TERRA-REVIVE proposal by President Consulting for the CFO A4s Competition, with SDG 8, 12, 13 and 15 icons and the five team members", caption: "Original competition cover.", consent: "Four teammates; competition publication rules; UN SDG icon guidelines." },
};

/* ── Hero miniatures: every object is a link ── */
export type HeroObject = { key: string; label: string; href: string; x: number; y: number; w: number; depth: number };
export const heroObjects: HeroObject[] = [
  { key: "car", label: "Career journey", href: "#experience", x: 4, y: 59, w: 21, depth: 14 },
  { key: "laptop", label: "Selected work", href: "#work", x: 2, y: 69, w: 19, depth: 10 },
  { key: "trophy", label: "Recognition", href: "#recognition", x: 76, y: 27, w: 14, depth: 22 },
  { key: "docs", label: "Credentials", href: "#credentials", x: 72, y: 74, w: 20, depth: 18 },
  { key: "building", label: "Mattel Indonesia", href: "#j-mattel", x: 86, y: 50, w: 12, depth: 6 },
  { key: "bowl", label: "Food ordering demo", href: "#p-food", x: 22, y: 80, w: 18, depth: 16 },
  { key: "cap", label: "Education", href: "#j-campus", x: 2, y: 40, w: 15, depth: 20 },
  { key: "proposal", label: "A4S proposal", href: "#a4s", x: 50, y: 82, w: 19, depth: 26 },
];

/* ── Career journey: four miniature worlds on one gold route ── */
export type Stop = { id: string; render: string; kicker: string; title: string; when: string; text: string; alt: string };
export const journeyStops: Stop[] = [
  { id: "j-surabaya", render: "dio-surabaya", kicker: "Origins", title: "Surabaya", when: "Where it starts", text: "Originally from Surabaya. My first internship was administrative work at a public community health centre (Puskesmas Manukan Kulon, May – Jun 2024).", alt: "Conceptual miniature of Surabaya: a cable-stayed bridge over water, a tapered monument and a small skyline on a marble plinth. An interpretation, not a replica." },
  { id: "j-campus", render: "dio-campus", kicker: "Education", title: "President University, Cikarang", when: "Sep 2024 – present", text: "Information Systems for Business and Management · ERP concentration · Jababeka Scholarship, 75% tuition grant.", alt: "Original miniature of a campus: a long low-rise building with a colonnade, a lawn, stacked books and a graduation cap" },
  { id: "j-mattel", render: "dio-office", kicker: "Professional experience", title: "Mattel Indonesia", when: "Sep 2026 – present", text: `HR Information Systems Intern · People & Culture Service Hub. ${mattel.summary}`, alt: "Original miniature office: two glass buildings, a parking bay with a small navy car and a desk with a lamp. Not a depiction of the actual office" },
  { id: "j-future", render: "dio-future", kicker: "What I am working toward", title: "Next", when: "An aspiration, not a role", text: "Over time, I hope to apply that experience to broader strategic and consulting challenges in multinational organisations.", alt: "Conceptual miniature: marble steps rising toward a gold Z-shaped sculpture and glass towers" },
];

/* ── Achievement gallery: approved copy (Phase 6) ── */
export const concordCup = {
  officialName: "“CONCORD CUP” World University AI + International Business Negotiation Competition",
  heading: "International Business Negotiation Competition",
  focus: "Negotiation Strategy & Business Research",
  simulationRole: "Vice Minister of Trade",
  summary:
    "Represented the role of Vice Minister of Trade in an international business negotiation simulation. Conducted research and contributed to developing the team's negotiation strategy, supporting the preparation of its strategic position for the competition.",
  contributions: [
    "Conducted research to support negotiation preparation.",
    "Contributed to the development of the team's negotiation strategy.",
    "Helped prepare the team's strategic position for the simulation.",
  ],
  recognition: "Second Prize — Team Award",
  team: "Team Doa Bapak · President University",
  date: "Dec 2025",
  organiser: "China Association of International Business Negotiation",
  roleNote: "Vice Minister of Trade was a role assigned within the simulation, not a government position.",
};

export const terraRevive = {
  name: "TERRA-REVIVE",
  title: "Decoupling Cost from Volatility through Mill-Integrated Soil Regeneration",
  focus: "Business Strategy, Sustainability & Circular Economy",
  team: "President Consulting",
  competition: "A4S International Case Competition 2026",
  recognition: "Semi-Finalist — Team Award",
  recognitionNote: "The certificate was issued as a certificate of participation.",
  challenge:
    "Palm oil producers face exposure to fertilizer price volatility, rising operational costs, and underutilized agricultural waste. Our team explored how a circular economy approach could address these interconnected challenges.",
  contribution:
    "Contributed to identifying the business problem, conducting industry research, and developing a sustainability strategy centred on mill-integrated biochar production. Worked with the team to evaluate alternative approaches, formulate strategic recommendations, and develop a proposed solution for improving operational resilience.",
  solution:
    "TERRA-REVIVE proposed converting empty fruit bunches into biochar through mill-integrated processing, supporting resource recovery and reducing reliance on chemical fertilizers.",
  strategicFocus: ["Business problem identification", "Industry research", "Sustainability strategy", "Circular economy", "Strategic recommendations", "Solution development"],
  sdgs: [8, 12, 13, 15],
  /* Intentionally absent: every financial figure from the proposal and the internal reconciliation.
     The proposal is a historical competition document; its projections were not validated. */
};

export const jakartaMengabdi = {
  role: "Sponsorship PIC",
  organisation: "Jakarta Mengabdi — Sapa Kampung 2026",
  period: "Feb – Dec 2026",
  location: "Pulau Pramuka, Thousand Islands",
  contribution:
    "Led sponsorship outreach, proposal development, and negotiations for a community development programme in collaboration with the organising team.",
  sponsorship: programmeSponsorship,
  responsibilities: ["Sponsorship outreach to prospective partners.", "Proposal development for sponsors.", "Negotiations with sponsors.", "Worked with IKA Universitas Airlangga."],
};

/* Credentials picked for business analysis, management and strategy (the rest live at /credentials) */
export const credentialsTop = ["saylor-bus301", "open-university-recruitment", "google-ai-professional", "google-ai-data-analysis", "dicoding-financial-literacy", "efset"];

/* Scenario copy for the homepage demonstrations (fictional data) */
export const decideCaps: [string, string][] = [
  ["The request arrives", "One request, three items with different value tiers."],
  ["It opens", "In the proposed workflow the request is not decided as one block."],
  ["Items separate", "After a first review, each item is considered on its own."],
  ["Routed by tier", "Items A and B go to the tier 1 approver, item C to the tier 2 approver."],
  ["Decisions per item", "A and B are approved; C is rejected by the approver responsible for it."],
  ["Different paths", "A and B continue to the next stage; only C is removed."],
  ["One summary", "The request closes as a single, readable summary."],
];
export const paperStages = ["Paper request", "Unfolded", "Scanned", "Becomes a form", "Submitted for review", "Clarification requested", "Resubmitted", "Approved"];
export const clarityCards: [string, 0 | 1 | 2][] = [
  ["Observed in the test environment", 0], ["Read-only screen evidence", 0], ["Workflow step shown", 0],
  ["My reading of a rule", 1], ["Likely exception path", 1], ["Inferred hand-off", 1],
  ["Open question for owner", 2], ["Needs technical check", 2], ["To confirm in review", 2],
];
