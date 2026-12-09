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
  { spec: "Battery", value: "8.5 kWh" },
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
// Real reactions to the public launch, captured as screenshots. The two
// inbound-email screenshots are published with the sender's address blurred;
// the recipient line and message body are left intact so the message reads
// as a genuine enquiry. Nothing here is written copy — each tile is a
// screenshot of a real post or a real email.

export interface ValidationTile {
  src: string;
  alt: string;
  /** Which of the two collage groups this tile belongs to. */
  group: "social" | "email";
  /**
   * Intrinsic width / height of the source screenshot. The collage uses this
   * to reserve the exact space each tile will occupy before the image
   * loads, so the layout never jumps and the masonry can be balanced
   * without measuring anything on screen.
   */
  ratio: number;
  /**
   * When true the tile is laid out on its own full-width row instead of
   * inside a masonry column.
   *
   * A very wide screenshot (a long LinkedIn comment) cannot be read inside
   * a narrow masonry column: the box height works out to a few dozen pixels
   * and the text shrinks to an illegible strip. Giving those tiles the full
   * width of the collage lets the image render at close to its natural size.
   */
  wide?: boolean;
}

export const validationTiles: ValidationTile[] = [
  {
    src: "/assets/validation/linkedin-1.png",
    alt: "LinkedIn comment describing the enclosed electric two-wheeler as a game-changer for city commuting",
    group: "social",
    ratio: 4.5245,
    wide: true,
  },
  {
    src: "/assets/validation/linkedin-2.png",
    alt: "LinkedIn comment congratulating the team",
    group: "social",
    ratio: 5.0000,
    wide: true,
  },
  {
    src: "/assets/validation/linkedin-3.png",
    alt: "LinkedIn comment encouraging the team to take the vehicle to the MVP and production, and asking for a roof for heat, sun and dust protection",
    group: "social",
    ratio: 2.4695,
  },
  {
    src: "/assets/validation/linkedin-4.png",
    alt: "LinkedIn comment on the e-POD challenging the assumption that urban mobility must choose between two-wheeler agility and four-wheeler protection",
    group: "social",
    ratio: 2.1474,
  },
  {
    src: "/assets/validation/linkedin-5.png",
    alt: "LinkedIn comment saying the product is great",
    group: "social",
    ratio: 5.5043,
    wide: true,
  },
  {
    src: "/assets/validation/linkedin-6.png",
    alt: "LinkedIn comment noting price is key and that Europe and cold-winter countries need the product",
    group: "social",
    ratio: 3.7049,
    wide: true,
  },
  {
    src: "/assets/validation/linkedin-7.png",
    alt: "LinkedIn comment saying the next generation will love this product",
    group: "social",
    ratio: 4.5855,
    wide: true,
  },
  {
    src: "/assets/validation/linkedin-8.png",
    alt: "LinkedIn comment saying the vehicle helps with traffic congestion and pollution, and calling it a great innovation",
    group: "social",
    ratio: 1.4591,
  },
  {
    src: "/assets/validation/linkedin-10.png",
    alt: "LinkedIn comments with a mix of reactions, one calling the product much needed and a Gr8 news, one calling it a nice concept, and one calling it amazing for police patrol, delivery professionals and micro ambulance use cases",
    group: "social",
    ratio: 1.2443,
  },
  {
    src: "/assets/validation/linkedin-12.png",
    alt: "LinkedIn comments reacting to the launch with hearts and the word amazing",
    group: "social",
    ratio: 1.5090,
  },
  {
    src: "/assets/validation/linkedin-13.png",
    alt: "LinkedIn comment saying offering the battery as a service instead of bundling it into the sticker price is what actually gets the on-road cost down to something a daily commuter will consider",
    group: "social",
    ratio: 4.7647,
    wide: true,
  },
  {
    src: "/assets/validation/linkedin-14.png",
    alt: "LinkedIn comment saying the team was expected to build something like this ten years back and is finally doing it, and that if it works well the markets of Bangalore, Mumbai, Delhi and Chennai are wide open",
    group: "social",
    ratio: 8.9189,
    wide: true,
  },
  {
    src: "/assets/validation/linkedin-15.png",
    alt: "LinkedIn comment saying they would really like to buy the vehicle",
    group: "social",
    ratio: 1.6667,
  },
  {
    src: "/assets/validation/linkedin-16.png",
    alt: "LinkedIn comment saying it is great to see someone attempting to solve this problem in India",
    group: "social",
    ratio: 5.4098,
    wide: true,
  },
  {
    src: "/assets/validation/mail-10.png",
    alt: "Inbound email congratulating the team on the product and looking forward to the launch, with the sender's address blurred",
    group: "email",
    ratio: 1.9767,
  },
  {
    src: "/assets/validation/mail-9.png",
    alt: "Inbound email from an industry reader who saw the vision and wants to be on the line for a collaboration, with the sender's address blurred",
    group: "email",
    ratio: 2.3325,
  },
];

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
  bomTotal: "₹5.79 L",
  sellPrice: "₹3.00 L",
  grossMargin: "15.3%",
  headline:
    "BOM ₹5.79 L, gross margin 15.3%, final cost ₹3.00 L per vehicle.",
  note: "The final cost is the price a customer pays for a built vehicle. Gross margin is what is left after BOM at current pricing, and it widens as tooling and sub-assembly costs come down. Today's 15.3% sits inside the 12–18% band Bernstein estimates for established Indian electric-two-wheeler programs, and the mature target of 20–25% matches Ather's FY26 adjusted gross margin of 24% and the roughly 30–33% derived margins of scaled Hero MotoCorp and Bajaj Auto.",
};

export const productionPlan = [
  { label: "Output", value: "80 vehicles per month — 4 per day" },
  { label: "Team", value: "60 staff" },
  { label: "Cities", value: "Chennai, Bengaluru, Mumbai" },
  { label: "Capacity", value: "Factory garage holds 900 vehicles" },
  { label: "Fabrication", value: "Outsourced to Sriperumbudur, Hosur and Oragadam" },
];

// ---------- Section 08 — Manufacturing ----------

export const darkFactory = {
  headline: "Dark factory — 1,000 units a year",
  sub: "Right-sized cobot automation, a 202-minute takt and CKD assembly.",
  capex: "₹25 Cr",
  staff: "7",
  labourSaving: "₹6–9 Cr/yr",
  payback: "4–6 years",
  takt: "202 min",
  output: "3.3 vehicles/day",
  days: "300 days/year",
  oee: "70% OEE",
  roi: "22 systems including 6 cobots run the line with 7 people on the floor.",
};

// ---------- Section 09 — Go to market ----------

export const goToMarket = [
  {
    stage: "Pilot",
    scale: "1,000 units / year",
    detail: "3-month free beta trial on early vehicles.",
  },
  {
    stage: "Scaling up",
    scale: "10,000 units / year",
    detail: "More free-trial units in market.",
  },
  {
    stage: "Partnership",
    scale: "Delivery-service partnerships",
    detail: "Fleet and delivery channel opens up alongside direct sales.",
  },
  {
    stage: "Break-even",
    scale: "120,000–180,000 units / year",
    detail:
      "Affordable version at ₹2.5 to 3.5 lakh. EBITDA break-even lands in the 120,000–180,000 unit band. Ultraviolette has put EBITDA break-even at 120,000 units, River targets 180,000–240,000 and full operational break-even at 300,000, and Ather first turned EBITDA-positive at a 373,000-unit run-rate. Our band sits below all three because our ₹2.5–3.5 lakh price earns more gross profit per unit than River's ₹1.5 lakh Indie. This is above our Year-5 target of 25,000 units and is reached in Year 8–10, after this round and the Series B it unlocks.",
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
    body: "CMVR homologation testing runs through GARC, with ARAI engaged as the vehicle manufacturer for formal consultation. Status: not yet certified — no ARAI or ICAT approval and no IP rating to date.",
  },
  {
    title: "Tyres — BKT",
    body: "Tyre supply is through BKT, which now manufactures tyres itself rather than reselling them, giving direct control over quality, specification and supply continuity for a high-wear consumable.",
  },
  {
    title: "Service and charging",
    body: "Service centres and charging infrastructure are delivered through third-party partners rather than built in-house. The company does not carry a service network on its own balance sheet.",
  },
  {
    title: "Redundancy prevention",
    body: "An additional motor is fitted in the steering system, so a single motor failure does not lose steering control.",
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
