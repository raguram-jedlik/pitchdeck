// ---------------------------------------------------------------------------
// Detail page: the deep-dive behind the "Know More" button on the brief deck.
//
// Source of truth: the Jedlik Motors internal knowledge base
// (jedlik-motors-kb skill, v6, 27 Oct 2026). Every figure below was either
// operator-confirmed on 27 Oct 2026 or transcribed from the founder's own
// deck slides. Nothing here is invented.
//
// Two rules the KB enforces, carried into this file:
//   1. Currency: every figure here is ₹, stated with its unit.
//   2. Scope: figures carry their scope so they are never read as the
//      same number (BOM vs. sale price, Years 1–2 vs. Years 3–4 capex).
//
// The timeline is counted in years from the start of the plan: Year 1 to
// Year 9: never as calendar or fiscal years.
// ---------------------------------------------------------------------------

// ---------- Section 01: Snapshot ----------

export const snapshot = [
  { label: "Stage", value: "TRL 7, Alpha & Beta prototypes built and tested" },
  { label: "Prototypes built", value: "Two, Alpha and Beta" },
  { label: "Granted IP", value: "1 patent granted (9 claims), 1 published" },
  { label: "Runway", value: "6 months current runway" },
  {
    label: "Roadmap",
    value: "Dual-track commercial and regulatory",
  },
];

// ---------- Section 02: Prototypes ----------

export const prototypeBuilds = [
  {
    name: "Alpha",
    detail:
      "The frame and geometry precursor. Its suspension work is the basis the Beta prototype was developed from, and the Alpha lineage is still visible in the current CAD set.",
  },
  {
    name: "Beta",
    detail:
      "The full working prototype, built and road-tested, with automatic landing gear, steer-by-wire, and the <25 km/hr campus autonomy stack running on it.",
  },
];

// ---------- Section 03: Technical specifications (phased) ----------

/**
 * The platform core: what every module of the e-POD shares.
 */
export const platformCore = [
  { spec: "Width", value: "800 mm" },
  { spec: "Pod weight", value: "200 kg" },
  { spec: "Battery", value: "10 kWh" },
  { spec: "Range", value: "200 km" },
  { spec: "Charging time", value: "1.5 hr DC fast charge" },
  { spec: "Landing gear", value: "Automatic deployable, zero rider input" },
  { spec: "Steering", value: "Dual-wheel steer-by-wire: granted patent, redundant dual motor" },
  { spec: "Cabin", value: "Dedicated air conditioning" },
];

/**
 * Software-governed speed tiers. The same chassis, the same hardware:
 * the governor sets what it is allowed to do.
 */
export const speedTiers = [
  {
    tier: "25 km/hr",
    label: "Years 1–2, Campus",
    body: "Closed campuses, universities, IT parks, airports and resorts. Non-road-legal premises.",
  },
  {
    tier: "60 km/hr",
    label: "Years 3–4, B2B Fleet",
    body: "Modular delivery, patrol and utility fleets, with the autonomy stack in shadow mode.",
  },
  {
    tier: "120 km/hr",
    label: "Years 5+, B2C",
    body: "Aerodynamic highway cruise for urban B2C commuters, ₹3.0L + BaaS.",
  },
];

/**
 * The autonomy ladder: what is running today, and what comes next.
 */
export const autonomyLadder = [
  {
    stage: "Today",
    title: "<25 km/hr closed-campus autonomy",
    body: "Working on the Beta prototype and on paid Years 1–2 campus pods.",
  },
  {
    stage: "Next",
    title: "60 km/hr shadow-mode data collection",
    body: "The stack runs silently behind human riders on B2B delivery pods, logging city-street kilometres at zero fleet cost.",
  },
  {
    stage: "Then",
    title: "Progressive public-road ADAS and autonomy",
    body: "Graduated ADAS and urban autonomy trained on real Indian two-wheeler-corridor data.",
  },
];

// ---------- Section 04: Business model canvas ----------

export const canvasBlocks = [
  {
    title: "Key partners",
    items: [
      "Tier-1 contract manufacturers",
      "Battery cell and pack suppliers",
      "Hub motor and electronics suppliers",
      "Certified 3P city service partners",
      "BaaS / NBFC financing partners",
      "Delivery and campus fleet partners",
      "ARAI and GARC",
      "IIT Madras mentors",
    ],
  },
  {
    title: "Key activities",
    items: [
      "Vehicle and autonomy R&D",
      "Contract-manufacturing QA",
      "Final assembly, the Assembly Dark Factory",
      "ARAI L2 + Amendment homologation",
      "Modular B2B and B2C commercialisation",
    ],
  },
  {
    title: "Key resources",
    items: [
      "Automotive OEM founding team: TVS, Daimler, ZF, EV retail",
      "Granted steer-by-wire and docking IP",
      "IIT-M lab access via mentors",
      "Proprietary narrow-corridor autonomy dataset",
    ],
  },
  {
    title: "Value proposition",
    items: [
      "Car-grade climate protection and safety in an 800 mm two-wheeler footprint",
      "Working campus autonomy",
      "3 bolt-on B2B rear modules",
      "₹4.0L campus CapEx (Years 1–2) and ₹3.0L + BaaS B2C (Years 5+)",
    ],
  },
  {
    title: "Customer relationships",
    items: [
      "Direct institutional and fleet onboarding (Years 1–4)",
      "20-minute LRU swap service SLA via certified 3P partners",
      "Organic digital community and pre-trial programme (Years 5+)",
    ],
  },
  {
    title: "Channels",
    items: [
      "Direct institutional sales: campuses, IT parks, airports",
      "B2B fleet and delivery partnerships",
      "Organic social and earned media, ₹0 CAC",
      "Digital direct-to-consumer booking (Years 5+)",
    ],
  },
  {
    title: "Customer segments",
    items: [
      "Closed campuses and resorts (Years 1–2)",
      "High-heat B2B delivery and utility fleets (Years 3–4)",
      "Weather-exposed commuters, urban households and tech aspirants (Years 5+)",
    ],
  },
  {
    title: "Cost structure",
    items: [
      "R&D and autonomy engineering",
      "Contract-manufactured BOM, ₹2.46L",
      "ARAI / GARC testing, ₹50L",
      "Tooling and moulds (Seed)",
      "Assembly-only dark factory CapEx (Seed)",
      "3P service and LRU inventory",
    ],
  },
  {
    title: "Revenue sources",
    items: [
      "Outright campus and B2B fleet sales",
      "B2C vehicle sales, ₹3.0L + BaaS",
      "BaaS and energy partnerships",
      "Delivery-fleet partnerships",
      "Service and LRU maintenance subscriptions",
      "Autonomy / ADAS software subscriptions",
      "Modular rear units and accessories",
    ],
  },
];

// ---------- Section 05: Revenue mix ----------

export interface RevenueStream {
  label: string;
  share: number;
}

export const revenueStreams: RevenueStream[] = [
  { label: "Vehicle & fleet sales", share: 63 },
  { label: "Delivery & fleet partnerships", share: 13 },
  { label: "Service & LRU subscriptions", share: 10 },
  { label: "Autonomous / ADAS mobility subscription", share: 8 },
  { label: "Modular rear units & accessories", share: 6 },
];

// ---------- Section 06: Unit economics & pricing ----------

export const unitEconomics = {
  bom: "₹2.46L",
  bomNote: "The number every price in this deck is built on.",
  phases: [
    {
      phase: "Phase 1, Years 1–2: Closed Campus",
      price: "₹4.0L",
      model: "Outright CapEx sale, battery included",
      margin: "38.5% gross margin",
    },
    {
      phase: "Phase 2, Years 3–4: Modular B2B Fleet",
      price: "Client-configured modular pricing",
      model: "Rear module priced to the deployment",
      margin: "35–45% target gross margin",
    },
    {
      phase: "Phase 3, Years 5+: B2C",
      price: "₹3.0L + BaaS",
      model: "Ex-battery vehicle, battery sold as a service",
      margin: "43–46% hardware gross margin, plus recurring BaaS revenue",
    },
  ],
  note: "The Years 1–2 sale is a CapEx sale to institutions on closed premises: a ₹2.46L battery-included BOM sold at ₹4.0L leaves ₹1.54L of gross profit per unit. The Years 5+ B2C vehicle is quoted ex-battery, because the battery is the recurring line, it is sold as a service and it is what keeps the customer in the fleet.",
};

// ---------- Section 07: Manufacturing & service ----------

export const manufacturing = {
  parts: {
    title: "Parts",
    body: "100% contract-manufactured via Tier-1 suppliers in Chennai, Hosur and Pune. Every component is bought, not made in house.",
  },
  factory: {
    title: "Assembly Dark Factory (funded in the Years 3–4 ₹25 Cr Seed)",
    body: "An assembly-only facility with 1,000+ units/yr capacity, built alongside continued hard tooling and moulds. No stamping, no paint shop, no fixed plant on our balance sheet before the Seed.",
  },
  service: {
    title: "Service",
    body: "Pre-launch partnerships with certified third-party service providers in every target city for 80% of standard wear-and-tear repairs, plus 20-minute swap-out Line-Replaceable Units (LRUs) for the proprietary steering, landing-gear and ECU modules.",
  },
  tyres: {
    title: "Tyres: BKT",
    body: "Sourced from BKT, which manufactures in house. A supply agreement gives direct control of quality, specification and supply on a high-wear consumable, without a plant of our own.",
  },
  redundancy: {
    title: "Redundancy",
    body: "Steering-system second motor: a single motor failure does not lose steering control.",
  },
};

// ---------- Section 08: Regulatory & homologation ----------

export const regulatory = {
  category: "ARAI L2 + Amendment",
  body: "Active engagement with ARAI and GARC, with a ₹50L testing budget allocated in the Pre-Seed round.",
  items: [
    {
      title: "Non-road-legal revenue, Years 1–2",
      body: "Immediate closed-campus deployments generate revenue prior to public-road ARAI certification.",
    },
    {
      title: "Road-legal track",
      body: "Initial technical submission in 30–60 days; the full L2 amendment targeted over 9–15 months, ahead of the Years 3–4 public-road rollout.",
    },
    {
      title: "Subsidies",
      body: "PM E-DRIVE is treated as optional upside after the L2 amendment, not as a base-case dependency.",
    },
  ],
};

// ---------- Section 09: Intellectual property ----------

export const patents = [
  {
    title: "Crab-walk steering",
    status: "Granted",
    detail:
      "Centre-hub steer-by-wire / crab-walk steering for an enclosed two-wheeler electric pod, with 9 granted claims.",
  },
  {
    title: "Modular electro-mechanical docking",
    status: "Published, under examination",
    detail:
      "A modular electro-mechanical docking state machine with a fused distance-sensor and camera sensing stack.",
  },
];

// ---------- Section 10: Risk & mitigation ----------

export interface RiskRow {
  risk: string;
  mitigation: string;
}

export const riskRegister: RiskRow[] = [
  {
    risk: "ARAI L2 Amendment timeline",
    mitigation:
      "Non-road-legal closed-campus deployments generate Years 1–2 revenue before road certification; ₹50L of ARAI/GARC testing is budgeted in the Pre-Seed round.",
  },
  {
    risk: "Steer-by-wire & stability safety",
    mitigation:
      "Automatic deployable landing gear with zero rider input, dual-motor steering redundancy, an isolated 12V backup power rail, and a mechanical fail-safe drop on power loss.",
  },
  {
    risk: "Hardware CapEx & tooling burn",
    mitigation:
      "100% contract-manufactured parts; the Years 1–2 Pre-Seed funds the MVP and initial tooling only, and full hard moulds and the assembly-only Dark Factory are deferred to the Years 3–4 ₹25 Cr Seed.",
  },
  {
    risk: "City-level service readiness",
    mitigation:
      "Certified third-party service partners are onboarded per city before launch for 80% of standard wear-and-tear, with 20-minute LRU swap modules for the proprietary technology.",
  },
];

// ---------- Section 11: Use of funds & cap table ----------

export interface FundUse {
  bucket: string;
  amount: string;
  percent: number;
}

export const fundUse: FundUse[] = [
  {
    bucket: "MVP (DVT) & initial tooling",
    amount: "₹2.80 Cr",
    percent: 40,
  },
  {
    bucket: "Core engineering & autonomy team",
    amount: "₹2.10 Cr",
    percent: 30,
  },
  {
    bucket: "ARAI/GARC testing (₹50L) & IP",
    amount: "₹1.05 Cr",
    percent: 15,
  },
  {
    bucket: "Campus pilot ops & buffer",
    amount: "₹1.05 Cr",
    percent: 15,
  },
];

export const roundSummary = {
  ask: "₹7 Cr",
  valuation: "Valuation: TBD, open to a priced round or iSAFE",
  window: "Pre-Seed, Years 1–2 execution",
};

export interface Holder {
  name: string;
  percent: number;
  kind: string;
}

export const capTable: Holder[] = [
  { name: "Raguram SK", percent: 39, kind: "Founder and CEO" },
  { name: "Muthuram B", percent: 24, kind: "Co-founder and CTO" },
  { name: "Nishanthraj GV", percent: 24, kind: "Co-founder and COO" },
  { name: "AIC: Anna Incubator", percent: 3, kind: "Incubator" },
  { name: "Arihant", percent: 6, kind: "Angel investor" },
  { name: "Ambili Arun Kumar", percent: 1, kind: "Angel investor" },
  { name: "Poornima", percent: 3, kind: "Angel investor" },
];
