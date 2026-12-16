// ---------------------------------------------------------------------------
// Detail page — the deep-dive behind the "Know More" button on the brief deck.
//
// Source of truth: the Jedlik Motors internal knowledge base
// (jedlik-motors-kb skill, v6, 27 Oct 2026). Every figure below was either
// operator-confirmed on 27 Oct 2026 or transcribed from the founder's own
// deck slides. Nothing here is invented.
//
// Two rules the KB enforces, carried into this file:
//   1. Currency — the projection and revenue charts are USD ($M) at ₹83/$1.
//      Everything else is ₹. Each block states its own unit.
//   2. Scope — three BOM figures and two CapEx figures exist. Each is
//      labelled with its scope or production volume so they are never read
//      as the same number.
// ---------------------------------------------------------------------------

// ---------- Section 01 — Snapshot ----------

export const snapshot = [
  { label: "Stage", value: "TRL 5 — prototype stage, field-trialed" },
  { label: "Prototypes built", value: "Two — Alpha and Beta" },
  { label: "Granted IP", value: "1 patent granted, 1 published" },
];

// ---------- Section 02 — The team ----------

// ---------- Section 03 — Prototypes ----------

export const prototypeBuilds = [
  {
    name: "Alpha",
    detail:
      "The frame and geometry precursor. Its suspension work is the basis the Beta prototype was developed from, and the Alpha lineage is still visible in the current CAD set.",
  },
  {
    name: "Beta",
    detail: "The full working prototype, built and tested on the road.",
  },
];

// ---------- Section 04 — Vehicle specifications ----------

export const vehicleSpecs = [
  { spec: "Top speed", value: "120 km/hr" },
  { spec: "Range", value: "200 km" },
  { spec: "Battery", value: "10 kWh" },
  { spec: "Pod weight", value: "200 kg" },
  { spec: "Charging time", value: "15 mins (0%–100% in 1.5 hrs)" },
  { spec: "Steer-by-wire", value: "Yes — granted patent" },
  { spec: "Autonomous vehicle", value: "Yes — drives itself, no rider required" },
  { spec: "Autonomous standing", value: "Yes — safety redundancy" },
  { spec: "Localisation", value: "90%" },
  { spec: "Subsidy scheme", value: "PM E-DRIVE" },
  { spec: "IP", value: "2 patents" },
];

export const valueProposition = [
  "Accessible premium commute",
  "Ultra-low cost of ownership",
  "Zero-straight ergonomics",
  "All-weather comfort and UV shielding",
  "Helmet-free commuting",
];

// ---------- Topic validation — unsolicited inbound proof ----------
//
// The validation screenshots now live in `jedlikData.ts`: the brief deck
// leads with the same proof, so the wall is shared between the two decks.

// ---------- Section 05 — Business model canvas ----------

export const canvasBlocks = [
  {
    title: "Key partners",
    items: [
      "Battery cell suppliers",
      "Hub motor manufacturers",
      "Delivery and fleet service partners",
      "Manufacturing and fabrication partners",
      "Component manufacturers",
      "ARAI",
      "GARC",
      "Design and FEA consultants",
    ],
  },
  {
    title: "Key activities",
    items: [
      "Vehicle R&D",
      "Supply chain and production",
      "Testing and homologation",
      "Business and finance",
      "Marketing and sales",
    ],
  },
  {
    title: "Key resources",
    items: [
      "Engineering and R&D team",
      "Manufacturing equipment and tools",
      "Technology and product design",
      "Investment capital and financial support",
    ],
  },
  {
    title: "Value proposition",
    items: valueProposition,
  },
  {
    title: "Customer relationships",
    items: [
      "Community building",
      "Brand ambassador",
      "3-month free beta trial",
      "Dedicated service centers",
      "Social media and user surveys",
    ],
  },
  {
    title: "Channels",
    items: [
      "Website",
      "Pre-launch teasers",
      "Offline showrooms and dealerships",
      "Flash sales",
      "Fleet and delivery partnerships",
      "Social and digital marketing",
      "TV and movie placements",
      "Public displays",
    ],
  },
  {
    title: "Customer segments",
    items: [
      "Two-wheeler users",
      "Car users",
      "Two-wheeler-to-car upgraders",
      "0–20 km short-trip riders",
      "Premium commuters",
      "Delivery and logistics fleets",
      "Tech-forward early adopters",
    ],
  },
  {
    title: "Cost structure",
    items: [
      "Product development",
      "Manufacturing and tooling",
      "Core talent payroll",
      "Homologation and testing",
      "Customer acquisition",
      "Legal and CA/CS expenses",
    ],
  },
  {
    title: "Revenue sources",
    items: [
      "Vehicle sales",
      "Delivery partnerships",
      "Service subscriptions",
      "Autonomous mobility subscription",
      "Accessories and upgrades",
      "Merchandise",
    ],
  },
];

// ---------- Section 06 — Revenue mix ----------

export interface RevenueStream {
  label: string;
  share: number;
}

export const revenueStreams: RevenueStream[] = [
  { label: "Vehicle purchase", share: 60 },
  { label: "Delivery-service partnerships", share: 13 },
  { label: "Service subscription", share: 10 },
  { label: "Autonomous mobility subscription", share: 8 },
  { label: "Accessories and upgrades", share: 6 },
  { label: "Toys and apparel for kids", share: 3 },
];

// ---------- Section 07 — Unit economics ----------

export const unitEconomics = {
  bomTotal: "₹1.2 L",
  sellPrice: "₹2.5 L",
  grossMargin: "52%",
  note: "The final cost is the price a customer pays for a built vehicle. Gross margin is what is left after BOM at current pricing, and it widens further as tooling and sub-assembly costs come down. At a ₹1.2 L BOM against a ₹2.5 L vehicle, that is ₹1.30 L a vehicle — a 52% gross margin, against the 12–18% band Bernstein estimates for established Indian electric-two-wheeler programs. The margin sits above that band because the e-POD is assembled in our own factory on integrated, in-house components rather than sourced as a finished unit.",
};

// ---------- Section 08 — Manufacturing ----------

export const darkFactory = {
  headline: "Dark factory — 1,000 units a year",
  capex: "₹25 Cr",
  staff: "7",
  labourSaving: "₹6–9 Cr/yr",
  payback: "4–6 years",
  takt: "202 min",
  output: "3 vehicles/day",
  days: "300 days/year",
  oee: "70% OEE",
  roi: "22 systems including 6 cobots run the line with 7 people on the floor.",
};

// ---------- Section 09 — Go to market ----------

export const goToMarket = [
  {
    stage: "Pilot",
    scale: "1,000 units / year",
    detail: "3-month free beta trial · first vehicles in market",
  },
  {
    stage: "Scaling up",
    scale: "10,000 units / year",
    detail: "Free-trial units in market · Year 5: 25,000 units, 3 cities",
  },
  {
    stage: "Partnership",
    scale: "Delivery-service partnerships",
    /* The Year-5 volume is stated once, in the stage above it. */
    detail: "Fleet channel · direct sales",
  },
  {
    stage: "Break-even",
    scale: "120,000–180,000 units / year",
    detail:
      "₹2.5 lakh a vehicle · Year 8–10 · 52% gross margin is ₹1.30 L a vehicle, so 120,000 units a year is ₹156 Cr of gross profit against a ₹25 Cr factory",
  },
];

// ---------- Section 10 — The round ----------

export interface FundUse {
  bucket: string;
  amount: string;
  percent: number;
}

export const fundUse: FundUse[] = [
  {
    bucket: "Product R&D",
    amount: "₹2.8 Cr",
    percent: 40,
  },
  {
    bucket: "Manufacturing",
    amount: "₹1.75 Cr",
    percent: 25,
  },
  {
    bucket: "Regulatory and IP",
    amount: "₹1.4 Cr",
    percent: 20,
  },
  {
    bucket: "Team and operations",
    amount: "₹1.05 Cr",
    percent: 15,
  },
];

// ---------- Section 11 — Cap table ----------

export interface Holder {
  name: string;
  percent: number;
  kind: string;
}

export const capTable: Holder[] = [
  { name: "Raguram S K", percent: 39, kind: "Founder and CEO" },
  { name: "Muthuram B", percent: 24, kind: "Co-founder and CTO" },
  { name: "Nishanthraj G V", percent: 24, kind: "Co-founder and COO" },
  { name: "AIC — Anna Incubator", percent: 3, kind: "Incubator" },
  { name: "Arihant", percent: 6, kind: "Angel investor" },
  { name: "Ambili Arun Kumar", percent: 1, kind: "Angel investor" },
  { name: "Poornima", percent: 3, kind: "Angel investor" },
];

// ---------- Section 12 — Operations and supply chain ----------

export const operations = [
  {
    title: "Regulatory pathway",
    body: "GARC testing · ARAI as vehicle manufacturer · Status: not certified — no ARAI or ICAT approval, no IP rating",
  },
  {
    title: "Tyres — BKT",
    body: "BKT manufactures in-house · Direct control of quality, specification and supply · High-wear consumable",
  },
  {
    title: "Service and charging",
    body: "Third-party partners · No owned service network on the balance sheet",
  },
  {
    title: "Redundancy prevention",
    body: "Steering-system second motor · Single motor failure does not lose steering control",
  },
];

// ---------- Section 13 — IP ----------

export const patents = [
  {
    title: "Crab-walk steering",
    status: "Granted",
    detail:
      "Centre-hub steering for an enclosed two-wheeler electric pod, with 9 granted claims.",
  },
  {
    title: "Modular electro-mechanical docking",
    status: "Published, under examination",
    detail:
      "Deterministic docking state machine with a fused distance-sensor and camera sensing stack.",
  },
];

// ---------- Section 14 — Projection ----------

export interface Milestone {
  year: string;
  label: string;
  units: string;
  revenue: string;
  valuation: string;
  /* Numeric forms (USD millions) for the projection chart. */
  revenueValue: number;
  valuationValue: number;
}

export const milestones: Milestone[] = [
  { year: "FY2028", label: "Seed Launch", units: "900 units", revenue: "$2.7M", valuation: "$12M", revenueValue: 2.7, valuationValue: 12 },
  { year: "FY2029", label: "Series A", units: "1K units", revenue: "$3M", valuation: "$30M", revenueValue: 3, valuationValue: 30 },
  { year: "FY2032", label: "25K Milestone", units: "25K units", revenue: "$75M", valuation: "$350M", revenueValue: 75, valuationValue: 350 },
  { year: "FY2037", label: "First Profit", units: "180K units", revenue: "$542M", valuation: "$3B", revenueValue: 542, valuationValue: 3000 },
  { year: "FY2041", label: "1M Units", units: "1M units", revenue: "$3B", valuation: "$30B", revenueValue: 3000, valuationValue: 30000 },
];

// ---------- Section 15 removed (Notes on the numbers) ----------
