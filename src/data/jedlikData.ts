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

/**
 * The founders.
 *
 * NOTE FOR FOUNDER REVIEW BEFORE DEPLOY: check that the exact personal OEM
 * company names listed per founder match their LinkedIn profiles.
 */
export const founders: TeamMember[] = [
  {
    name: "Raguram SK",
    role: "Founder & CEO",
    image: "/assets/team-raguram.jpg",
    detail:
      "Hands-on hybrid and electric vehicle builder; previously founded and operated an EV two-wheeler dealership, with deep ground-level Indian EV sales and service insight.",
  },
  {
    name: "Muthuram B",
    role: "Co-Founder & CTO",
    image: "/assets/team-muthuram.jpg",
    detail:
      "Mechanical, techno-commercial engineering and automotive programme execution.",
  },
  {
    name: "Nishanthraj GV",
    role: "Co-Founder & COO",
    image: "/assets/team-nishanthraj.jpg",
    detail:
      "Automotive OEM and Tier-1 industry experience across TVS, Daimler and ZF.",
  },
];

export const teamHighlight =
  "Combined 15+ years experience in automotive design across leading two-wheeler, commercial-vehicle and consumer-electronics programmes.";

/**
 * Traction signals — institutions actively evaluating the e-POD.
 *
 * These are placed as a data row, not prose: each item states the
 * counterparty, the status, and what it unlocks. Nothing here is a
 * customer order or a revenue commitment — both counterparties are at
 * the commercial-pilot intent and evaluation stage.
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
    status: "Commercial pilot intent & evaluation",
    unlocks:
      "Campus shuttle evaluation for closed-premise, non-road-legal Year 1 deployment.",
  },
  {
    party: "Keeta Qatar (Meituan)",
    status: "Commercial pilot intent & evaluation",
    unlocks:
      "Evaluation for high-ambient-temperature last-mile delivery across Qatar operations.",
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
    detail:
      "Assistant Professor, Dept. of Engineering Design, IIT Madras — providing IIT-M lab access and technical mentorship",
    image: "/assets/team-srikanthan.jpg",
  },
  {
    name: "Swathi Thombarappu",
    role: "Mechanical Mentor",
    detail: "EV EE System Integration",
    image: "/assets/team-swathi.jpg",
  },
  {
    name: "Shankar Subramanian",
    role: "Business Mentor",
    detail: "Governance, Growth & Strategic Advisory",
    image: "/assets/team-shankar.jpg",
  },
];

// ---------- Section 5: Roadmap ----------
// Years are counted from the start of the plan, never as calendar or fiscal
// years: Year 1 is now, Year 5 is the 25,000-unit / 16-city horizon.
export interface Milestone {
  year: string;
  label: string;
  points: string[];
  isNow?: boolean;
}

export const roadmap: Milestone[] = [
  {
    year: "Year 1",
    label: "Pre-Seed",
    points: [
      "Ask: ₹7 Cr · Valuation: TBD (open to a priced round or iSAFE)",
      "Production-intent MVP (DVT) and initial tooling kickoff",
      "ARAI L2 + Amendment testing (₹50L)",
      "Paid Phase 1 closed-campus pilots — 25 km/hr, ₹4.0L",
    ],
    isNow: true,
  },
  {
    year: "Year 2",
    label: "Seed",
    points: [
      "Ask: ₹25 Cr",
      "Continued hard tooling and body/canopy moulds",
      "Assembly-Only Dark Factory — 1,000+ units/yr, 100% contract-manufactured parts",
      "Phase 2 modular B2B fleet launch (60 km/hr) with shadow-mode autonomy",
    ],
  },
  {
    year: "Year 3",
    label: "Series A",
    points: [
      "3× assembly capacity",
      "Multi-city Phase 3 B2C launch — ₹3.0L + BaaS, 120 km/hr",
      "OTA and progressive ADAS rollout",
      "Pre-launch 3P service expansion",
    ],
  },
  {
    year: "Year 4",
    label: "Series A2",
    points: [
      "8-city expansion",
      "Localized powertrain and battery sourcing optimisation",
      "Expanded urban autonomy stack",
    ],
  },
  {
    year: "Year 5",
    label: "Series B",
    points: [
      "16-city hub — 25,000 units/yr SOM",
      "Long-range variant",
      "Global GCC / SEA / EU high-speed road-legal homologation",
    ],
  },
];

/**
 * The ask, stated once on the funding screen.
 */
export const fundingAsk = {
  callout: "Raising ₹7 Cr Pre-Seed · Valuation: TBD (Open to Priced Round or iSAFE)",
  buckets: [
    {
      percent: 40,
      amount: "₹2.80 Cr",
      label: "Production-intent MVP (DVT) completion + initial pilot & hard tooling kickoff",
    },
    {
      percent: 30,
      amount: "₹2.10 Cr",
      label: "Core engineering, autonomy stack & pilot team",
    },
    {
      percent: 15,
      amount: "₹1.05 Cr",
      label: "ARAI / GARC L2 + Amendment testing (₹50L), IP & compliance",
    },
    {
      percent: 15,
      amount: "₹1.05 Cr",
      label: "Phase 1 campus pilot operations & working capital buffer",
    },
  ],
};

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

// ---------- Section 02: The Problem ----------
//
// The trade-off the deck opens on: two-wheelers fit the traffic, cars fit
// the climate, and nothing fits both.

export interface ProofCard {
  /** The number that carries the card. */
  stat: string;
  /** The claim the card makes. */
  title: string;
  /** The evidence behind the claim. */
  body: string;
}

export const problemCards: ProofCard[] = [
  {
    stat: "230M+",
    title: "Riders Exposed to Extreme Climate",
    body:
      "Two-wheelers are the only footprint narrow enough to survive congested city streets — yet commuters and gig riders endure 45°C+ heatwaves, monsoons, dust, toxic exhaust, and zero crash protection.",
  },
  {
    stat: "₹7–15L+",
    title: "Cars & Buggies Are Too Wide and Too Expensive",
    body:
      "Four-wheelers and electric campus buggies deliver shelter and A/C — but cost ₹7–15L+, move 1.2 people in a 1,200 kg steel box, and sit gridlocked in traffic they cannot filter through.",
  },
  {
    stat: "₹10L+",
    title: "The Unsolved 800 mm Gap",
    body:
      "Campuses overpay for slow ₹10L+ buggies, delivery fleets lose peak-hour uptime to extreme heat and rain, and millions of daily commuters have no safe, weatherproof bridge between a scooter and a car.",
  },
];

// ---------- Section 03: Why Now ----------

export interface ShiftCard {
  title: string;
  body: string;
}

export const whyNowCards: ShiftCard[] = [
  {
    title: "Battery Cost Collapse (>60% since 2018)",
    body:
      "An enclosed, air-conditioned two-wheeler with a 10 kWh pack now fits inside a ₹2.46L BOM (battery included).",
  },
  {
    title: "Sub-₹20K Edge AI Compute",
    body:
      "Camera-first <25 km/hr geofenced campus autonomy runs on low-cost automotive silicon — no expensive LiDAR rig required.",
  },
  {
    title: "45°C+ Heatwaves & Quick-Commerce Scale",
    body:
      "Campuses and delivery fleets across India and the GCC face measurable heat-driven rider downtime, creating urgent B2B demand for enclosed narrow vehicles.",
  },
];

// ---------- Section 04: The Wedge ----------

export interface WedgePhase {
  phase: string;
  market: string;
  speed: string;
  pricing: string;
  regulatory: string;
}

export const wedgePhases: WedgePhase[] = [
  {
    phase: "Phase 1 (Year 1)",
    market: "Closed Campuses (Universities, IT Parks, Airports, Resorts)",
    speed: "25 km/hr",
    pricing: "₹4.0L outright CapEx sale (battery included)",
    regulatory: "Non-road-legal premises — zero CMVR wait",
  },
  {
    phase: "Phase 2 (Year 2)",
    market: "Modular B2B Fleets (High-Heat Delivery, Patrol, Utility)",
    speed: "60 km/hr",
    pricing: "Modular client pricing (35–45% target GM)",
    regulatory: "Post ARAI L2 + Amendment",
  },
  {
    phase: "Phase 3 (Year 3+)",
    market: "Urban B2C Commuters",
    speed: "120 km/hr",
    pricing: "₹3.0L + BaaS (ex-battery vehicle)",
    regulatory: "Full road-legal scale",
  },
];

// ---------- Section 05: Engineering pillars ----------

export interface EngineeringPillar {
  title: string;
  body: string;
}

export const engineeringPillars: EngineeringPillar[] = [
  {
    title: "Automatic Deployable Landing Gear",
    body:
      "Deploys and retracts automatically at low speed and stops with zero rider input — eliminating the weight, power draw, and cost of gyroscopes.",
  },
  {
    title: "Patented Dual-Wheel Steer-by-Wire (Granted — 9 Claims)",
    body:
      "Front and rear wheels steer together for sideways crab-walk parking, tight circle turns, and direct drive-by-wire autonomy control.",
  },
  {
    title: "Fail-Operational Redundancy",
    body:
      "Dual-motor steering redundancy, isolated 12V backup power rail for steering and landing gear, and mechanical fail-safe landing-gear deployment on power fault.",
  },
  {
    title: "Aerodynamic Efficiency",
    body:
      "A narrow 800 mm enclosed profile minimizes frontal drag (Cd·A), enabling 120 km/hr B2C highway cruise without an oversized, high-cost motor.",
  },
];

// ---------- Section 06: Physical AI flywheel ----------

export interface FlywheelStep {
  title: string;
  body: string;
}

export const flywheelSteps: FlywheelStep[] = [
  {
    title: "Year 1 — Live Campus Autonomy (<25 km/hr)",
    body:
      "Working autonomy stack deployed on paid ₹4.0L campus pods, capturing real Indian pedestrian, rain, glare, and speed-breaker edge cases.",
  },
  {
    title: "Year 2 — Fleet Shadow Mode (60 km/hr)",
    body:
      "Human riders operate B2B delivery pods while the autonomy stack runs silently in the background, logging city-street kilometres at zero fleet cost.",
  },
  {
    title: "Year 3+ — Progressive Urban Autonomy (B2C)",
    body:
      "Graduated ADAS and urban autonomy trained on real Indian two-wheeler-corridor data.",
  },
];

// ---------- Section 07: Competitor post-mortem ----------

export interface PostMortemRow {
  precedent: string;
  stalled: string;
  wins: string;
}

export const postMortemRows: PostMortemRow[] = [
  {
    precedent: "Gyro Enclosed 2W — Lit Motors C-1",
    stalled:
      "Heavy, high-cost CMG gyros stalled mass production for a decade.",
    wins:
      "Automatic deployable landing gear — light, low-cost, zero rider input.",
  },
  {
    precedent: "B2C-First Micro-EVs — PMV Eas-E, Strom R3",
    stalled:
      "High consumer CAC, weak service networks, and premature B2C launch.",
    wins:
      "Campus & B2B-first revenue + pre-launch certified 3P service & 20-min LRU swaps.",
  },
  {
    precedent: "Narrow 3W & Micro-Cars — MG Comet, Quadricycles",
    stalled:
      "Too wide for 2W traffic corridors, higher BOM, and ₹7L+ consumer pricing.",
    wins:
      "800 mm true 2W corridor width, fewer suspension/hub parts, ₹3.0L + BaaS B2C target.",
  },
];

// ---------- Section 10: Modular B2B architecture ----------

export interface RearModule {
  name: string;
  body: string;
}

export const rearModules: RearModule[] = [
  {
    name: "Module A — 2-Seat Campus Shuttle",
    body: "25 km/hr governed, A/C cabin, working campus autonomy stack.",
  },
  {
    name: "Module B — 600 L Dry Urban Cargo",
    body: "60 km/hr governed, lockable, weatherproof parcel hold.",
  },
  {
    name: "Module C — Multi-Zone Cold-Chain / Heated Delivery",
    body:
      "60 km/hr governed, insulated hot/cold bays for food and temperature-sensitive delivery.",
  },
];

export const platformSpecs: { label: string; value: string }[] = [
  { label: "Width", value: "800 mm" },
  { label: "Battery (200 km range)", value: "10 kWh" },
  { label: "Payload", value: "200 kg" },
  { label: "Cargo", value: "600 L" },
  { label: "Charging", value: "1.5 hr DC fast charge" },
  { label: "Cabin", value: "Dedicated A/C" },
];

// ---------- Section 12: Regulatory, economics & asset-light operations ----------

export interface OpsColumn {
  title: string;
  items: string[];
}

export const economicsColumns: OpsColumn[] = [
  {
    title: "Dual-Track Homologation",
    items: [
      "Immediate revenue (Year 1): closed campuses, IT parks, airports and industrial premises require no CMVR road approval.",
      "Road-legal (ARAI L2 + Amendment): active ARAI/GARC engagement with a ₹50L testing budget allocated in Pre-Seed.",
      "Initial technical submission in 30–60 days; full L2 amendment targeted over 9–15 months, ahead of the Year 2/3 public-road rollout.",
    ],
  },
  {
    title: "Unit Economics (Battery-Included BOM)",
    items: [
      "Full-spec BOM (incl. 10 kWh battery): ₹2.46L.",
      "Phase 1 campus pod (Year 1): ₹4.0L outright sale → ~38.5% gross margin (₹1.54L gross profit per unit).",
      "Phase 2 B2B fleet (Year 2): modular client pricing → 35–45% target gross margin.",
      "Phase 3 B2C (Year 3+): ₹3.0L + BaaS (ex-battery vehicle) → ~43–46% hardware gross margin, plus recurring BaaS revenue.",
    ],
  },
  {
    title: "Contract Manufacturing & 3P Service",
    items: [
      "100% contract-manufactured components via Chennai / Hosur / Pune Tier-1 suppliers.",
      "Assembly-Only Dark Factory (1,000+ units/yr capacity); hard moulds funded in the Year 2 ₹25 Cr Seed round.",
      "Pre-launch 3P service: certified third-party partners onboarded in every launch city beforehand (80% standard wear-and-tear).",
      "20-minute swap-out Line-Replaceable Units (LRUs) for proprietary steering, landing-gear and ECU modules.",
    ],
  },
];

// ---------- Section 08: Market Size ----------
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
      "The electric slice of it — 1.47M units a year at 6.6% of sales, valued at a blended $1,200–$1,450 per unit (Vahan, FY2025-26)",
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
    display: "740K/yr",
    note: "",
  },
  {
    region: "Indonesia",
    value: 87000,
    display: "87K/yr",
    note: "",
  },
  {
    region: "EU-5",
    value: 65300,
    display: "65K/yr",
    note: "",
  },
  {
    region: "Thailand",
    value: 24000,
    display: "24K/yr",
    note: "",
  },
  {
    region: "Brazil",
    value: 8900,
    display: "8.9K/yr",
    note: "",
  },
  {
    region: "USA",
    value: 8300,
    display: "8.3K/yr",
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
    tam: "60% of B2C TAM",
    age: "28–45",
    income: "Salaried ($600–$2K/mo)",
    location: "Tier-1 Metros",
    trigger: "Monsoon & 45°C heat commute",
    pain: "Rain, heat, dust and exhaust — every ride is a wet, noisy, unprotected commute.",
    fit: "A closed, air-conditioned cabin with wipers, so the commute is dry and quiet in any weather.",
    ltv: "$3.5K–$4.5K",
  },
  {
    number: "02",
    title: "Urban Household Buyer",
    profile: "Age 30–45 · Household",
    share: 25,
    accent: "#6B6B6B",
    tam: "25% of B2C TAM",
    age: "30–45",
    income: "Household ($800–$2.5K/mo)",
    location: "South & Southeast Asia",
    trigger: "Safer daily 2-person urban travel",
    pain: "Unsafe open-air rides, and the gridlock of a car that takes two people to a shop.",
    fit: "An enclosed cabin with proper tandem seating — car-grade protection at two-wheeler scale.",
    ltv: "$3.5K–$4.5K",
  },
  {
    number: "03",
    title: "Premium Tech Aspirant",
    profile: "Age 30–50 · Tech-savvy",
    share: 15,
    accent: "#C8023B",
    tam: "15% of B2C TAM",
    age: "30–50",
    income: "Tech-savvy ($2K–$5K/mo)",
    location: "Premium Metros",
    trigger: "Category-defining design",
    pain: "Wants the most advanced urban vehicle on the road and will pay for design and software.",
    fit: "Steer-by-wire, crab-walk, air conditioning and an autonomous-ready cabin.",
    ltv: "$5K–$7K",
  },
];

/**
 * The Years 1–2 wedge — who buys first, before the mass B2C market opens.
 */
export const institutionalWedge = {
  title: "Years 1–2 — Institutional & Fleet Wedge",
  body:
    "Closed campuses (universities, IT parks, airports, resorts) and high-heat last-mile delivery fleets. Narrow footprint, non-road-legal premises, and a measured buyer — the first revenue is institutional, not consumer.",
  segments: [
    "Closed campuses — universities, IT parks, airports, resorts",
    "High-heat last-mile delivery fleets",
  ],
};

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

/**
 * The proof chips under Section 08's headline — what the workshop has
 * actually produced, stated once.
 */
export const buildProofChips = [
  "TRL 5 Prototype",
  "2 Prototypes built (Alpha & Beta)",
  "1 Patent granted, 1 published",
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
  eyebrow: "Section 14 — Your Verdict · continued",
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


// ---------- Section headlines: the 01-14 scroll story ----------
// One source of truth for every eyebrow, headline and 1-line bridge.
// Section components render these and hold no headlines of their own.
//
// A numbered section may run over two or three screens; the second and
// third carry the same eyebrow with a "· continued" marker, the way the
// market and the closing verdict already do.
export const sectionCopy = {
  hero: {
    eyebrow: "Jedlik Motors · Physical AI enclosed mobility",
    headline: "TWO-WHEELER FOOTPRINT. CAR COMFORT. AUTONOMOUS READY.",
    sub: "Meet the e-POD — an 800 mm enclosed, climate-controlled electric two-wheeler with automatic landing gear, patented crab-walk steer-by-wire, and working campus autonomy.",
    ctaPrimary: "Invest in us",
    ctaSecondary: "View appendix →",
  },
  problem: {
    eyebrow: "Section 02 — The Problem",
    headline:
      "TWO-WHEELERS SURVIVE TRAFFIC. CARS SURVIVE THE CLIMATE. NOTHING SURVIVES BOTH.",
    sub: "Across India and the GCC, urban mobility is trapped in a broken trade-off between exposure and gridlock.",
  },
  whyNow: {
    eyebrow: "Section 03 — Why Now",
    headline: "THREE SHIFTS JUST MADE THIS POSSIBLE.",
    sub: "Earlier enclosed two-wheelers failed on battery cost, gyro complexity, and B2C burn. Three structural shifts unlock the category today.",
  },
  wedge: {
    eyebrow: "Section 04 — The Wedge",
    headline: "ONE 800 MM CHASSIS. THREE SEQUENCED REVENUE ENGINES.",
    sub: "One standardized rolling chassis, powertrain, and steer-by-wire platform — software-governed across three speed tiers so commercial revenue starts before public-road homologation.",
  },
  trick: {
    eyebrow: "Section 05 — The Tech",
    headline: "HOW TWO WHEELS STAND, GLIDE, AND DRIVE THEMSELVES.",
    sub: "Zero steering column. Zero gyro complexity. Built around fail-operational redundancy from day one.",
  },
  features: {
    eyebrow: "Section 05 — The Tech · continued",
    headline: "EVERYTHING A CAR GIVES YOU. NONE OF THE TRAFFIC.",
    /* The callouts below carry the feature list, so this line does not
       enumerate them a second time. */
    sub: "Each of these is measured on the prototypes or targeted on the production spec — nothing here is a promise for later.",
  },
  physicalAI: {
    eyebrow: "Section 06 — Physical AI",
    headline: "INDIA'S LOWEST-COST PHYSICAL AI MOBILITY PLATFORM.",
    sub: "Instead of burning capital testing empty robotaxis on chaotic highways, paid fleets fund our proprietary Indian narrow-corridor driving dataset.",
  },
  map: {
    eyebrow: "Section 07 — The Map",
    headline: "WHY SEVEN ATTEMPTS STALLED — AND WHAT WE CHANGED.",
    sub: "The post-mortem on every closed attempt at an enclosed commuter — and the three decisions that take the category forward.",
  },
  build: {
    eyebrow: "Section 08 — Building the E-POD",
    headline: "NOT A RENDER. ALREADY IN STEEL.",
    sub: "Two physical prototypes (Alpha and Beta) built and tested in our own workshop — from 3D-printed scale models to welded tubular steel chassis and body fabrication.",
  },
  traction: {
    eyebrow: "Section 09 — Traction & Validation",
    headline: "INSTITUTIONAL PULL — BEFORE LAUNCH.",
    sub: "Campuses and global last-mile operators are actively evaluating the e-POD for enclosed, climate-controlled deployment.",
    stat: "60+",
    statLabel: "pre-trial & pre-booking registrations",
    statNote:
      "Organic inbound registrations from early commuters and fleet operators.",
  },
  validation: {
    eyebrow: "Section 09 — Traction & Validation · continued",
    headline: "₹0 AD SPEND. ORGANIC DEMAND ALREADY PROVEN.",
    sub: "Unsolicited inbound interest across LinkedIn, Instagram, YouTube, and direct email — proving strong organic pull and low future B2C customer acquisition cost.",
  },
  press: {
    eyebrow: "Section 09 — Traction & Validation · continued",
    headline: "10 NATIONAL & REGIONAL FEATURES — AT ₹0 PR SPEND.",
    /* The founders' 15+ years of experience is stated once, on the team
       screen that introduces them — not repeated here. */
    sub: "Earned organic coverage across automotive, deep-tech, and startup media before shipping a single commercial unit.",
  },
  fleet: {
    eyebrow: "Section 10 — Modular Platform",
    headline: "80% COMMON PLATFORM. THREE BOLT-ON REAR MODULES.",
    sub: "Zero custom-fabrication trap. Every B2B deployment shares the exact same rolling chassis, powertrain, steer-by-wire, and automatic landing gear — swapping only the rear module.",
  },
  market: {
    eyebrow: "Section 11 — The Market",
    headline: "230–250 MILLION RIDERS IN OUR FIRST MARKET.",
    sub: "Sized at the market's own prices — starting with B2B campuses & fleets in Years 1–2 and unlocking mass urban B2C from Year 3.",
  },
  customers: {
    eyebrow: "Section 11 — The Market · continued",
    headline: "Target customers.",
  },
  economics: {
    eyebrow: "Section 12 — Economics & Ops",
    headline: "DE-RISKED HOMOLOGATION. ASSET-LIGHT SCALE.",
    sub: "Revenue from closed campuses now, road-legal scale on a funded regulatory track, and a manufacturing model that carries no fixed plant on our balance sheet.",
  },
  team: {
    eyebrow: "Section 13 — The Forces",
    headline: "AUTOMOTIVE OEM DNA + IIT MADRAS LAB BACKING.",
    sub: "Founders who have shipped vehicles and run the plants that build them, with IIT Madras lab access and three mentors on call.",
  },
  fuel: {
    eyebrow: "Section 14 — The Fuel",
    headline: "BACK THE NEW CLASS.",
    sub: "Raising ₹7 Cr Pre-Seed to take the production-intent MVP through testing and approval, and put paid Phase 1 campus pilots on the road.",
  },
} as const;
