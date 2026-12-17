// ---------- Brand ----------
export const brand = {
  name: "Jedlik Motors",
  year: "2026",
  note: "Jedlik is named after Ányos Jedlik, who built the world's first electric motor in 1828. We are continuing that legacy on the world's roads.",
  sectionTitle:
    "We are redefining the way the world commutes in cities.",
  logo: "/assets/logo-uploaded.png",
  silhouette: "/assets/epod-silhouette.png",
};

// ---------- Section 2: Commuter Needs ----------
export interface CommuterNeed {
  id: number;
  title: string;
  icon: string;
}

export const commuterNeeds: CommuterNeed[] = [
  { id: 1, title: "Higher Speed & Status", icon: "/assets/needs/speed.svg" },
  { id: 2, title: "Comfort & Air Conditioning", icon: "/assets/needs/comfort.svg" },
  { id: 3, title: "Android Dashboard", icon: "/assets/needs/dashboard.svg" },
  { id: 4, title: "Boot Storage", icon: "/assets/needs/storage.svg" },
  { id: 5, title: "Weather Protection", icon: "/assets/needs/weather.svg" },
  { id: 6, title: "Fuel Efficiency", icon: "/assets/needs/efficiency.svg" },
  { id: 7, title: "Quick Pickup", icon: "/assets/needs/pickup.svg" },
  { id: 8, title: "Helmet-Free Driving", icon: "/assets/needs/helmet.svg" },
  { id: 9, title: "Highly Maneuverable", icon: "/assets/needs/maneuver.svg" },
  { id: 10, title: "Easy Parking", icon: "/assets/needs/parking.svg" },
];

// ---------- Section 3: Quadrant Chart ----------
export interface QuadrantPoint {
  name: string;
  comfort: number; // 0-100 (x axis)
  maneuverability: number; // 0-100 (y axis)
  isJedlik?: boolean;
  image?: string;
  color: string;
  /**
   * Where the name is written relative to the dot.
   *
   * The vehicle picture hangs above its own dot and the name hangs below
   * it by default, so a name can land straight on a neighbouring
   * vehicle's picture. Each point is given an explicit side so that
   * every name sits in clear space:
   *
   *   "below" — name under the dot, centred
   *   "above" — name over the dot, between the dot and its own picture
   *   "left"  — name to the left of the dot
   *   "right" — name to the right of the dot
   */
  labelSide?: "below" | "above" | "left" | "right";
}

export const quadrantPoints: QuadrantPoint[] = [
  // MG Comet and PMV Eas-E are the two closest rivals, and both sit in
  // the top-right quadrant — the one with high comfort AND high
  // maneuverability, the quadrant Jedlik is in. Neither reaches the
  // e-POD: MG Comet is the more comfortable of the two (its dot sits
  // further right, further from the maneuverability axis) and PMV Eas-E
  // the more maneuverable (higher up, closer to the vertical axis).
  // Jedlik tops both axes.
  //
  // MG Comet's name goes under its own dot now: the clear space that let
  // it sit to the left has gone with the old top-left position.
  { name: "MG Comet",         comfort: 74, maneuverability: 64, image: "/assets/rival-mg-comet.webp",        color: "#7C3AED" },
  { name: "PMV Eas-E",        comfort: 62, maneuverability: 80, image: "/assets/rival-pmv-ease.webp",        color: "#D946EF" },
  // Gensol's dot sits up and to the right of Wings Robin's picture and
  // just left of Sina's. Its name goes to the left of the dot, where
  // the clear space is, rather than under it (which landed on Wings
  // Robin's picture) or to the right (which clipped Sina's).
  { name: "Gensol EV/Ezio*",  comfort: 45, maneuverability: 50, image: "/assets/rival-gensol-ezio.webp",     color: "#93C5FD", labelSide: "left" },
  { name: "Wings Robin",      comfort: 35, maneuverability: 38, image: "/assets/rival-wings-robin.webp",     color: "#B45309" },
  { name: "Sina Version-E",   comfort: 58, maneuverability: 44, image: "/assets/rival-sina-version-e.webp",  color: "#60A5FA" },
  { name: "T-Shell Bad Boy",  comfort: 52, maneuverability: 14, image: "/assets/rival-tshell-badboy.webp",   color: "#7F1D1D", labelSide: "right" },
  { name: "Lit Motors C-1",   comfort: 80, maneuverability: 42, image: "/assets/rival-lit-motors-c1.webp",   color: "#1E3A8A" },
  // Jedlik tops both axes — the highest on comfort and the highest on
  // maneuverability, in the one quadrant where the two meet.
  { name: "Jedlik",           comfort: 92, maneuverability: 92, isJedlik: true, image: "/assets/epod-reveal.jpg",                              color: "#059669" },
];

// ---------- Section 4: Team & Advisors ----------
export interface TeamMember {
  name: string;
  role: string;
  image?: string;
  detail?: string;
  /** True when the source photo is a circular avatar crop with a solid
   * background fill outside the circle — the image needs to be zoomed
   * in so that fill never shows inside the rectangular crop frame. */
  imageZoom?: boolean;
}

export const founders: TeamMember[] = [
  { name: "Raguram SK", role: "Founder & CEO", image: "/assets/team-raguram.jpg" },
  { name: "Muthuram B", role: "Co-Founder & CTO", image: "/assets/team-muthuram.jpg" },
  { name: "Nishanthraj GV", role: "Co-Founder & COO", image: "/assets/team-nishanthraj.jpg" },
];

export const teamHighlight =
  "Combined 15+ years experience in automotive design across leading two-wheeler, commercial-vehicle and consumer-electronics programmes.";

/**
 * Traction signals — signed LOI and live discussions.
 *
 * These are placed as a data row, not prose: each item states the
 * counterparty, the status, and what it unlocks. Nothing here is a
 * customer order or a revenue commitment.
 */
export interface TractionSignal {
  /** Counterparty */
  party: string;
  /** What is signed or in flight */
  status: string;
  /** Short description of what it unlocks */
  unlocks: string;
}

export const tractionSignals: TractionSignal[] = [
  {
    party: "Anna University",
    status: "LOI signed",
    unlocks: "For shuttle services.",
  },
  {
    party: "Keeta Qatar (Meituan)",
    status: "PO received",
    unlocks:
      "Meituan's international food and consumer delivery brand. A purchase order for its Qatar operations, where an enclosed, climate-controlled vehicle suits high-ambient-temperature last-mile delivery.",
  },
];

// ---------- Validation: unsolicited inbound proof ----------
//
// Real reactions to the public launch, captured as screenshots. The two
// inbound-email screenshots are published with the sender's address blurred;
// the recipient line and message body are left intact so the message reads
// as a genuine enquiry. Nothing here is written copy — each tile is a
// screenshot of a real post or a real email.
//
// The wall lives on both decks now: the data room shows all of it, the
// brief deck leads with the handful of tiles that carry the argument.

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
  /**
   * When true the tile leads the brief deck's validation screen.
   *
   * The deck fits one section to one screen, so the wall it carries is
   * the set of tiles that are actually readable in a narrow column —
   * a screenshot with a ratio of 4.5 or more renders as a strip of text
   * a few dozen pixels high, which is not a proof point, it is a smear.
   */
  feature?: boolean;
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
    feature: true,
  },
  {
    src: "/assets/validation/linkedin-4.png",
    alt: "LinkedIn comment on the e-POD challenging the assumption that urban mobility must choose between two-wheeler agility and four-wheeler protection",
    group: "social",
    ratio: 2.1474,
    feature: true,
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
    feature: true,
  },
  {
    src: "/assets/validation/linkedin-10.png",
    alt: "LinkedIn comments with a mix of reactions, one calling the product much needed and a Gr8 news, one calling it a nice concept, and one calling it amazing for police patrol, delivery professionals and micro ambulance use cases",
    group: "social",
    ratio: 1.2443,
    feature: true,
  },
  {
    src: "/assets/validation/linkedin-12.png",
    alt: "LinkedIn comments reacting to the launch with hearts and the word amazing",
    group: "social",
    ratio: 1.5090,
    feature: true,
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
    feature: true,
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
    feature: true,
  },
  {
    src: "/assets/validation/mail-9.png",
    alt: "Inbound email from an industry reader who saw the vision and wants to be on the line for a collaboration, with the sender's address blurred",
    group: "email",
    ratio: 2.3325,
    feature: true,
  },
];

/**
 * The validation tiles that lead the brief deck's validation screen.
 */
export const validationHighlights = validationTiles.filter((t) => t.feature);

export const mentors: TeamMember[] = [
  {
    name: "Srikanthan Sridharan",
    role: "Electrical Mentor",
    detail: "Assistant Professor, Dept. of Engineering Design, IIT-M",
    image: "/assets/team-srikanthan.jpg",
  },
  {
    name: "Swathi Thombarappu",
    role: "Mechanical Mentor",
    detail: "Technologist, EV Projects — EE System Integration for EV programmes",
    image: "/assets/team-swathi.jpg",
  },
  {
    name: "Shankar Subramanian",
    role: "Business Mentor",
    detail: "Strategic Advisor & Independent Director — Governance, Growth & Business Advisory",
    image: "/assets/team-shankar.jpg",
  },
];

// ---------- Section 5: Roadmap ----------
export interface Milestone {
  year: string;
  label: string;
  points: string[];
  isNow?: boolean;
}

export const roadmap: Milestone[] = [
  {
    year: "FY2026",
    label: "Pre-Seed",
    points: [
      "Investment Ask: ₹7 Cr",
      "Valuation: ₹75 Cr",
      "Goals: MVP Testing & Initial Type Approval",
    ],
    isNow: true,
  },
  {
    year: "FY2027",
    label: "Seed Launch",
    points: [
      "Goals: Own Dark Factory, Single City Launch, Pilot Production Ready, In-House Battery Assembly",
    ],
  },
  {
    year: "FY2028",
    label: "Series-A",
    points: [
      "Goals: 3x Plant Capacity, Full Automation, 3 Metro Expansion, OTA, Stack + Subsidy",
    ],
  },
  {
    year: "FY2029",
    label: "Series-A2",
    points: [
      "Goals: 8 City Expansion, BLDC Motor Line, Own Battery Cell Sourcing",
    ],
  },
  {
    year: "FY2030",
    label: "Series-B",
    points: [
      "Goals: 16 City Hub, Long Range Variant, Global / High-Speed Road-Legal Homologation",
    ],
  },
];

// ---------- Section 6: Product Reveal ----------
export const productSpecs = {
  name: "E-POD",
  fullName: "Jedlik E-POD",
  topSpeed: "120 km/hr",
  range: "200 km",
  tease: {
    line1: "Once in every generation,",
    line2: "a new class of vehicle is born.",
    line3: "Now, we unveil ours…",
  },
  callouts: [
    "Fully Enclosed Body",
    "Airbags",
    "Air Conditioning",
    "Top Speed 120 km/hr",
    "Range 200 km",
    "Pushback Seats",
  ],
  // The opening film: the e-POD on the bridge at sunset, then the
  // cockpit, then the doors. Cut together from the Tron site's own
  // footage (jedlik-vehicle, interior-1 and interior-3), which is where
  // the interior renders were made. No audio stream is muxed into the
  // file, and the <video> is muted too.
  video: "/assets/epod-hero-loop.mp4",
  // Poster frame — the first frame of the loop, shown before playback starts.
  poster: "/assets/epod-reveal-poster.jpg",
  // Feature callouts lifted off the original annotated still, with a short
  // plain-language note for each so the bullets read on their own.
  features: [
    {
      label: "Autonomous Vehicle",
      note: "An autonomous vehicle that drives itself, on steer-by-wire control with no rigid steering column.",
    },
    {
      label: "Fully Enclosed",
      note: "A closed cabin with a roof and glass — all-weather protection.",
    },
    {
      label: "Airbags",
      note: "A safety restraint built into the cabin.",
    },
    {
      label: "Air Conditioning",
      note: "A cooled cabin for hot city traffic.",
    },
    {
      label: "Top Speed 120 km/hr",
      note: "City-legal pace with headroom for highway overtakes.",
    },
    {
      label: "200 km Range",
      note: "A full working day of commuting on a single charge.",
    },
    {
      label: "Pushback Seats",
      note: "Seat travel that adjusts to the rider, not the other way round.",
    },
  ],
  // Uploaded PNG with transparent background, sized to fit on mobile + desktop
  image: "/assets/epod-reveal-uploaded.jpg",
  blurImage: "/assets/epod-blur.jpg",
};

// ---------- Section 08: B2B Fleet Solutions ----------
// Carried over from the "B2B Deck" — the fleet-operator facing cut of the
// pitch. This section is deliberately the product story only: the vehicle
// picture and the features a fleet operator buys. No cost-per-km tables,
// no savings figures, no pilot commercials — those live in the operator
// conversation, not in the investor brief.

export interface B2BFeature {
  label: string;
  detail: string;
  group: "Cabin" | "Cargo";
}

export const b2bFeatures: B2BFeature[] = [
  {
    label: "Integrated cabin air conditioning unit",
    detail: "A dedicated A/C unit for the driver's cabin.",
    group: "Cabin",
  },
  {
    label: "Drivers-view tablet display (NAV)",
    detail: "Tablet-mounted navigation for the driver's line of sight.",
    group: "Cabin",
  },
  {
    label: "Driving cabin A/C unit",
    detail: "Separate cooling for the driving cabin.",
    group: "Cabin",
  },
  {
    label: "Integrated climate control system (A/C, cold/hot)",
    detail: "Full climate control across the whole vehicle.",
    group: "Cabin",
  },
  {
    label: "Secure cargo hold (multi-zone)",
    detail: "Lockable, multi-zone cargo compartment.",
    group: "Cargo",
  },
  {
    label: "Heated parcels",
    detail: "Dedicated heated parcel storage.",
    group: "Cargo",
  },
  {
    label: "Thermally insulated rack (cold)",
    detail: "Insulated racking that holds cold-chain cargo.",
    group: "Cargo",
  },
  {
    label: "Refrigerated parcels",
    detail: "Refrigerated storage for temperature-sensitive goods.",
    group: "Cargo",
  },
];

export interface B2BSpec {
  spec: string;
  value: string;
}

export const b2bSpecs: B2BSpec[] = [
  { spec: "Range", value: "200 km per charge, real-world city cycle" },
  { spec: "Payload", value: "200 kg, excl. rider and battery pack" },
  { spec: "Charging", value: "Standard AC · 1.5 hr DC fast charge" },
  { spec: "Top speed", value: "80 km/h, mixed urban & arterial routes" },
  { spec: "Cargo volume", value: "600 L, lockable and weatherproof" },
  { spec: "Vehicle width", value: "~800 mm — two-wheeler corridor access" },
];

export const b2bFleet = {
  heading: "Fleet-grade last-mile delivery.",
  sub: "Built for fleet operators.",
  lede:
    "An enclosed electric fleet vehicle — configured for temperature-sensitive, multi-stop urban last-mile fleet operations.",
  configImage: "/assets/epod-fleet-config.jpg",
  configImageAlt:
    "e-POD fleet delivery configuration — cutaway view showing the climate-controlled cabin, tablet navigation, multi-zone secure cargo hold, heated parcels, thermally insulated rack and refrigerated storage.",
  renderImage: "/assets/epod-b2b-render.jpg",
  renderImageAlt:
    "The Jedlik e-POD — enclosed electric fleet vehicle in silver, three-quarter front view.",
  config: "e-POD: Fleet Delivery Configuration",
  configNote:
    "Configured for temperature-sensitive, multi-stop urban last-mile operations.",
  pillars: [
    {
      title: "Safety-first cabin",
      body: "Fully enclosed, climate-controlled cabin. Zero weather downtime for the rider.",
    },
    {
      title: "Crab-walk steering",
      body: "Navigates narrow lanes faster than a two-wheeler. More deliveries per shift.",
    },
  ],
};

// ---------- Section 8: Steer by Wire ----------
export const steerByWire = {
  heading: "Steer-by-wire",
  description:
    "No rigid steel column. A computer sends the turn command through a wire, like a game controller. Lighter, faster, more precise steering than any mechanical linkage.",
  image: "/assets/steer-by-wire.png",
  benefits: [
    "Lighter weight",
    "Zero rigid column",
    "Ultra-precise digital response",
  ],
};

export interface CrabMode {
  name: string;
  front: number; // degrees
  rear: number;  // degrees
}

export const crabWalk = {
  heading: "Crab-walk steering",
  description:
    "Front and rear wheels turn the same way at once, not just the front wheel. The e-POD glides sideways for effortless, wiggle-free tight parking.",
  modes: [
    { name: "Front Wheel Drive", front: 24, rear: 0 },
    { name: "Circle", front: 24, rear: -24 },
    { name: "Glide", front: 24, rear: 24 },
  ] satisfies CrabMode[],
  benefits: [
    "Front and rear wheels steer together",
    "Glides sideways into ultra-tight parking",
  ],
};

// ---------- Section 8: Market Size ----------
export interface MarketMetric {
  label: string;
  value: string;
  numericValue: number;
  prefix?: string;
  suffix: string;
  description: string;
}

export const marketMetrics: MarketMetric[] = [
  {
    label: "TAM",
    value: "$21B/yr",
    numericValue: 21,
    prefix: "$",
    suffix: "B/yr",
    description:
      "21.7M new two-wheelers a year in our first market, valued at the market's own ~$965 average selling price (Kearney, FY2025)",
  },
  {
    label: "SAM",
    value: "$1.8B/yr",
    numericValue: 1.8,
    prefix: "$",
    suffix: "B/yr",
    description:
      "The electric slice of it — 1.47M units a year at 6.6% of sales, valued at a blended $1,200–1,450 per unit (Vahan, FY2025-26)",
  },
  {
    label: "SOM",
    value: "$75M/yr",
    numericValue: 75,
    prefix: "$",
    suffix: "M/yr",
    description:
      "25,000 units a year by Year 5 across three cities — 1.7% of the electric two-wheeler segment",
  },
];

export interface GeoExpansion {
  region: string;
  /** Annual electric two- and three-wheeler sales in the region (units). */
  value: number;
  /** Display string for the market size. */
  display: string;
  /** Short note on what this region means for us. */
  note: string;
}

export const geoExpansion: GeoExpansion[] = [
  {
    region: "Vietnam",
    value: 740000,
    display: "740K e-2W/3W a year",
    note: "",
  },
  {
    region: "Indonesia",
    value: 87000,
    display: "87K e-2W/3W a year",
    note: "",
  },
  {
    region: "EU-5",
    value: 65300,
    display: "65K e-2W/3W a year",
    note: "",
  },
  {
    region: "Thailand",
    value: 24000,
    display: "24K e-2W/3W a year",
    note: "",
  },
  {
    region: "USA",
    value: 8300,
    display: "8.3K e-2W/3W a year",
    note: "",
  },
  {
    region: "Brazil",
    value: 8900,
    display: "8.9K e-2W/3W a year",
    note: "",
  },
];

/** Source note for the geo expansion block — rendered under the list. */
export const geoExpansionSource =
  "Electric two- and three-wheeler sales, 2025 — IEA Global EV Data Explorer (Global EV Outlook 2026).";

// ---------- Section 9: Personas ----------
export interface Persona {
  number: string;
  title: string;
  profile: string;
  share: number; // % of TAM
  accent: string; // hex for donut stroke
  tam: string;
  age: string;
  income: string;
  location: string;
  trigger: string;
  /** The daily problem this persona lives with. */
  pain: string;
  /** Why the e-POD is the answer to that problem. */
  fit: string;
  ltv: string;
}

export const personas: Persona[] = [
  {
    number: "01",
    title: "Weather-Exposed Commuters",
    profile: "Age 28–45 · Salaried",
    share: 60,
    accent: "#000000",
    tam: "60% of TAM",
    age: "28–45",
    income: "Salaried ($600–$2K/mo)",
    location: "Tier-1 Metros",
    trigger: "Monsoon commute",
    pain: "Saturated with rain, dust and exhaust. Every ride is a wet, noisy, unprotected commute.",
    fit: "A closed, air-conditioned cabin with wipers, so the commute is dry and quiet in any weather.",
    ltv: "$3.5K–$4.5K",
  },
  {
    number: "02",
    title: "Family Buyer",
    profile: "Age 30–45 · Family decision",
    share: 25,
    accent: "#6B6B6B",
    tam: "25% of TAM",
    age: "30–45",
    income: "$800–$2.5K/mo household",
    location: "South and Southeast Asia",
    trigger: "Growing kids",
    pain: "Ferrying a child and a helmet in the same two-wheeler is unsafe, unhygienic and unprotected.",
    fit: "A helmet-free cabin with a proper seat and a screen — the child rides as a passenger, not a pillion.",
    ltv: "$3.5K–$4.5K",
  },
  {
    number: "03",
    title: "Premium Aspirant",
    profile: "Age 30–50 · Tech-savvy",
    share: 15,
    accent: "#C8023B",
    tam: "15% of TAM",
    age: "30–50",
    income: "Tech-savvy ($2K–$5K/mo)",
    location: "Premium Metros",
    trigger: "Wow launch",
    pain: "Wants the most advanced vehicle on the road and will pay for design and software.",
    fit: "An autonomous, steer-by-wire vehicle with an air-conditioned, app-connected cabin.",
    ltv: "$5K–$7K",
  },
];

// ---------- Footer ----------
export const supporters: { name: string; src: string; alt: string }[] = [
  {
    name: "Anna Incubator",
    src: "/assets/supporters/anna-incubator.jpg",
    alt: "Anna Incubator",
  },
  {
    name: "Startup India (DPIIT)",
    src: "/assets/supporters/startup-india-dpiit.jpg",
    alt: "Startup India — DPIIT",
  },
  {
    name: "Startup TN",
    src: "/assets/supporters/startup-tn.png",
    alt: "Startup Tamil Nadu",
  },
  {
    name: "MAARG",
    src: "/assets/supporters/maarg.webp",
    alt: "MAARG — Mentorship, Advisory, Assistance, Resilience, Growth",
  },
  {
    name: "NIDHI PRAYAS",
    src: "/assets/supporters/nidhi-prayas.png",
    alt: "NIDHI PRAYAS — DST India",
  },
];

export const buildPhotos = [
  // The three newest shots lead: the cockpit, the side profile and the
  // headlight are the clearest pictures of the vehicle as it stands.
  "/assets/build-14.jpg",
  "/assets/build-16.jpg",
  "/assets/build-15.jpg",
  "/assets/build-1.jpg",
  "/assets/build-2.jpg",
  "/assets/build-3.jpg",
  "/assets/build-4.jpg",
  "/assets/build-5.jpg",
  "/assets/build-6.jpg",
  "/assets/build-7.jpg",
  "/assets/build-8.jpg",
  "/assets/build-9.jpg",
  "/assets/build-10.jpg",
  "/assets/build-11.jpg",
  "/assets/build-12.jpg",
  "/assets/build-13.jpg",
];



export const contactInfo = {
  website: "www.jedlik.in",
  websiteUrl: "https://www.jedlik.in",
  email: "info@jedlik.in",
  domain: "jedlik.in",
  phone: "+91 90940 36915",
  instagram: "instagram.com/jedlik.in",
  linkedin: "linkedin.com/company/jedlik",
  linkedinUrl: "https://www.linkedin.com/company/jedlik/about/?viewAsMember=true",
};

export const close = {
  thanks: "Thank you.",
  lead: "The city will",
  accent: "move differently",
  tail: "from here.",
};

// ---------- Section 10: Media Coverage ----------
export interface MediaCoverageItem {
  outlet: string
  title: string
  url: string
  image?: string
  fit?: "cover" | "contain"
  kind: "article" | "podcast" | "social"
  /** Tamil-script headlines need Noto Sans Tamil in the fallback stack. */
  script?: "tamil"
}

// Carried over from the jedlik-tron-drive website's Media Coverage page.
export const mediaCoverage: MediaCoverageItem[] = [
  {
    outlet: "FounderVox",
    title:
      "Jedlik Motors Develops e-POD Electric Two-Wheeler With Car-Like Comfort",
    url: "https://foundervox.org/startups/jedlik-motors-develops-e-pod-electric-two-wheeler-with-car-like-comfort",
    image: "/assets/media/foundervox-article.webp",
    fit: "cover",
    kind: "article",
  },
  {
    outlet: "Electronics For You",
    title: "E-Pod: Engineering an Enclosed Electric Two-Wheeler",
    url: "https://www.electronicsforu.com/news/e-pod-engineering-an-enclosed-electric-two-wheeler",
    image: "/assets/media/efu-article.jpg",
    fit: "cover",
    kind: "article",
  },
  {
    outlet: "CMR India Podcast",
    title: "From Vision to Wheels: The Jedlik Motors Journey",
    url: "https://cmrindia.com/cmr_media/from-vision-to-wheels-the-jedlik-motors-journey/",
    kind: "podcast",
  },
  {
    outlet: "Entrackr",
    title:
      "Jedlik Motors Founder Raguram SK on Building an Electric POD for Urban Commuters",
    url: "https://entrackr.com/interview/jedlik-motors-founder-raguram-sk-on-building-electric-pod-for-urban-commuters-12590845",
    image: "/assets/media/entrackr-article.jpg",
    fit: "cover",
    kind: "article",
  },
  {
    outlet: "Startuppedia",
    title:
      "Jedlik Motors Develops Prototype of its e-POD, a Fully Enclosed Electric Two-Wheeler",
    url: "https://startuppedia.in/trending/startup-news/jedlik-motors-develops-prototype-of-its-e-pod-a-fully-enclosed-electric-two-wheeler-12629665",
    image: "/assets/media/startuppedia-article.jpg",
    fit: "cover",
    kind: "article",
  },
  {
    outlet: "Startup News Tamil",
    title:
      "இருசக்கர வாகனத்தின் வேகம் + காரின் பாதுகாப்பு: 'ஜெட்லிக் மோட்டார்ஸ்'-ன் புரட்சிகரமான e-POD!",
    url: "https://startupnewstamil.com/news/jedlik-motors-electric-vehicle/",
    image: "/assets/media/startup-news-tamil.jpg",
    fit: "contain",
    kind: "article",
    script: "tamil",
  },
  {
    outlet: "EV Update",
    title: "Jedlik Motors Featured in EV Update Media E-Magazine",
    url: "https://lnkd.in/gtw7zF2W",
    image: "/assets/media/ev-update.jpg",
    fit: "contain",
    kind: "social",
  },
  {
    outlet: "Tamil Nadu EV Summit",
    title: "EV, Electric Mobility & Tamil Nadu",
    url: "https://www.linkedin.com/posts/varun-rk_ev-electricmobility-tamilnadu-activity-7432388470595084288-gXrV",
    image: "/assets/media/varun-tn-summit.jpg",
    fit: "cover",
    kind: "social",
  },
  {
    outlet: "AIC Anna Incubator",
    title: "10 Years of Startup India — Anna Incubator",
    url: "https://www.linkedin.com/posts/aic-anna-incubator_10yearsofstartupindia-startupindia-annaincubator-ugcPost-7418539328378769408-hun7",
    image: "/assets/media/anna-incubator.jpg",
    fit: "contain",
    kind: "social",
  },
  {
    outlet: "Skyful",
    title: "World EV Day — Jedlik Motors Startup Story",
    url: "https://www.linkedin.com/posts/sky-ful_worldevday-jedlik-startupstories-ugcPost-7238793805900955649-z9Y2",
    image: "/assets/media/skyful.jpg",
    fit: "contain",
    kind: "social",
  },
]

// ---------- Section 11: Feedback ----------
export const feedbackCopy = {
  eyebrow: "Section 11 — Your Verdict · continued",
  heading: "Did this land for you?",
  sub: "One click. We read every response.",
  voteUp: "Yes, I'm interested",
  voteDown: "Not for me",
  // Shown only after a positive vote — the ask is earned, not upfront.
  emailPrompt: "Shall we keep you posted?",
  emailSub: "Leave an address and we'll send progress on the e-POD. Optional.",
  emailPlaceholder: "you@firm.com",
  emailSubmit: "Send",
  emailSkip: "No thanks",
  thanksUp: "Thank you — we'll be in touch.",
  thanksDown: "Thank you for the honest answer.",
  thanksEmail: "Noted. You'll hear from us.",
  // Shown under the thank-you heading so the closing state says what
  // happens next instead of leaving the section looking half-empty.
  doneSub: "We've logged your response and will follow up.",
  invalidEmail: "That address doesn't look right.",
  privacy:
    "We record your response and, if you give it, your email. Nothing else.",
};

// ---------- Header: Invest CTA ----------
export const investCopy = {
  button: "Invest in Us",
  heading: "Invest in Jedlik.",
  sub: "Leave your email and we'll send the full investor pack and set up a call.",
  placeholder: "you@firm.com",
  submit: "Submit",
  cancel: "Cancel",
  thanks: "Thank you — we'll be in touch shortly.",
  invalidEmail: "That address doesn't look right.",
  privacy: "We record your email so we can reply. Nothing else.",
  close: "Close",
};


// ---------- Section headlines: the 01-09 scroll story ----------
// One source of truth for every eyebrow, headline and 1-line bridge.
// Section components render these and hold no headlines of their own.
export const sectionCopy = {
  hero: {
    /*
     * No eyebrow on the cover. The founder took the section label off
     * it: the cover should read as a cover, not as a numbered slide.
     */
    headline: "MEET THE E-POD.",
    /*
     * No lede on the cover. The promise line above the headline says it
     * once, and the map section two screens later makes the same claim
     * with the chart that backs it.
     */
  },
  traction: {
    eyebrow: "Section 04 — Traction",
    headline: "SIGNED. AND IN THE ROOM.",
    /*
     * The sub interprets the two cards below it rather than repeating
     * them — the cards carry the counterparty and the status, so the
     * sentence here only says what they add up to.
     *
     * "SIGNED" in the headline is carried by the registrations below and
     * by the anchor institution; the Anna University card states its own
     * status precisely, so the two never contradict each other.
     */
    sub: "Institutions want an enclosed, climate-controlled commuter they can put on the road today — and they are putting their own commitments behind that want.",
    stat: "60+",
    statLabel: "pre-trials and pre-bookings registered",
  },
  validation: {
    eyebrow: "Section 05 — Validation",
    headline: "THE MARKET ANSWERED BEFORE WE DID.",
    sub: "Unsolicited comments and inbound emails — the market, unprompted.",
  },
  map: {
    eyebrow: "Section 02 — The Map",
    headline: "SEVEN TRIED. ONE TOPS BOTH.",
    sub: "Every enclosed commuter forced a compromise—either cramped like a toy or too wide for city traffic. The e-POD leads on comfort and maneuverability at once.",
  },
  trick: {
    eyebrow: "Section 03 — The Trick",
    headline: "HOW TWO WHEELS MOVE LIKE NOTHING ELSE.",
    sub: "Zero steering column. Dual-wheel steer-by-wire lets the e-POD glide sideways into spaces a scooter can't touch.",
  },
  features: {
    eyebrow: "Section 06 — What the E-POD Comes With",
    headline: "EVERYTHING A CAR GIVES YOU. NONE OF THE TRAFFIC.",
    /* The callouts below carry the feature list, so this line does not
       enumerate them a second time. */
    sub: "Each of these is measured on the prototypes or targeted on the production spec — nothing here is a promise for later.",
  },
  build: {
    eyebrow: "Section 07 — Building the E-POD",
    headline: "NOT A RENDER. ALREADY IN STEEL.",
    sub: "From 3D-printed scale models to a welded tubular chassis and body shell—built in our own workshop.",
  },
  fleet: {
    eyebrow: "Section 08 — B2B Fleet Solutions",
    headline: "ONE 800 MM PLATFORM. TWO REVENUE ENGINES.",
    sub: "Swap the rear cabin for a 600 L climate-controlled cargo bay, and the same crab-walking chassis unlocks the last-mile fleet market.",
  },
  market: {
    eyebrow: "Section 09 — The Market",
    headline: "230–250 MILLION RIDERS IN OUR FIRST MARKET.",
    /*
     * No lede here: the market's own numbers (21.7M, 1.47M, the ₹14,700 Cr
     * segment) live in the TAM/SAM/SOM cards below, and the volume targets
     * live in the go-to-market section of the data room. Repeating them in
     * a sentence said the same thing twice on two screens.
     */
  },
  customers: {
    eyebrow: "Section 09 — The Customers · continued",
    headline: "Target customers.",
  },
  press: {
    eyebrow: "Section 10 — In The News",
    headline: "THE PRESS NOTICED. THE BUILDERS DELIVER.",
    /* The founders' 15+ years of experience is stated once, on the team
       screen that introduces them — not repeated here. */
    sub: "10 national and regional features — on a vehicle that has not shipped a single unit yet.",
  },
  team: {
    /*
     * The press wall above is Section 10; the team is the second half of
     * it. This is the same "one section, two screens" pattern the market
     * (09 / 09 continued) and the closing verdict (11 / 11 continued)
     * use, and it keeps the deck's numbering gapless.
     */
    eyebrow: "Section 10 — The Forces · continued",
    headline: "THE TEAM BRINGING THE E-POD ALIVE.",
  },
  fuel: {
    eyebrow: "Section 11 — The Fuel",
    headline: "BACK THE NEW CLASS.",
    sub: "Raising ₹7 Cr Pre-Seed at ₹75 Cr valuation to take our prototype through testing and approval—and bring the e-POD to the road.",
  },
} as const;
