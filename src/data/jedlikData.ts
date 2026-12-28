// ---------- Brand ----------
/*
 * The new editorial visuals (Pitch_Deck_Visuals/), converted to WebP and
 * served from /assets/pitch/. Every visual holds a 16:9 frame, so it fills
 * any width without cropping.
 */
export const pitchVisuals = {
  problemTriptych: "/assets/pitch/slide-02-problem-triptych.webp",
  edgeAiPov: "/assets/pitch/slide-03-edge-ai-pov.webp",
  electricPowertrain: "/assets/pitch/electric-powertrain-cutaway.webp",
  steerByWireCutaway: "/assets/pitch/steer-by-wire-cutaway.webp",
  dubaiHeatwave: "/assets/pitch/slide-03-dubai-heatwave-fleet.webp",
  phase1Campus: "/assets/pitch/slide-04-phase1-campus-pod.webp",
  phase2B2B: "/assets/pitch/slide-04-phase2-b2b-fleet.webp",
  phase3B2C: "/assets/pitch/slide-04-phase3-b2c-highway.webp",
  crabWalkTop: "/assets/pitch/slide-05-crab-walk-top-view.webp",
  crabWalkGif: "/assets/pitch/slide-05-crab-walk.gif",
  cabinHero: "/assets/pitch/slide-06-cabin-features-hero.webp",
  autonomyHud: "/assets/pitch/slide-07-campus-autonomy-hud.webp",
  footprint: "/assets/pitch/slide-08-footprint-comparison.webp",
  modularLineup: "/assets/pitch/slide-13-modular-platform-lineup.webp",
  landingGearVideo: "/assets/pitch/landing-gear-loop.mp4",
  landingGearPoster: "/assets/pitch/landing-gear-poster.jpg",
  dockingVideo: "/assets/pitch/docking-loop.mp4",
  dockingPoster: "/assets/pitch/docking-top.webp",
  dockingFront: "/assets/pitch/docking-front.webp",
} as const;

export const brand = {
  name: "Jedlik Motors",
  year: "2026",
  note: "Jedlik is named after Ányos Jedlik, who built the world's first electric motor in 1828. We are continuing that legacy on the world's roads.",
  logo: "/assets/logo-uploaded.png",
  silhouette: "/assets/epod-silhouette.png",
};

// ---------- Section 2: Commuter Needs ----------
// ---------- Section 4: Team & Advisors ----------
export interface TeamMember {
  name: string;
  role: string;
  image?: string;
  detail?: string;
  /** True when the source photo is a circular avatar crop with a solid
   * background fill outside the circle: the image needs to be zoomed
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
      "EV builder; previously founded and ran an EV 2W dealership.",
  },
  {
    name: "Muthuram B",
    role: "Co-Founder & CTO",
    image: "/assets/team-muthuram.jpg",
    detail: "Mechanical engineering & automotive programme execution.",
  },
  {
    name: "Nishanthraj GV",
    role: "Co-Founder & COO",
    image: "/assets/team-nishanthraj.jpg",
    detail: "Automotive OEM & Tier-1 experience across TVS, Daimler & ZF.",
  },
];

export const teamHighlight =
  "Combined 15+ years experience in automotive design across leading two-wheeler, commercial-vehicle and consumer-electronics programmes.";

/**
 * Traction signals: institutions actively evaluating the e-POD.
 *
 * These are placed as a data row, not prose: each item states the
 * counterparty, the status, and what it unlocks. Nothing here is a
 * customer order or a revenue commitment: both counterparties are at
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
    status: "Commercial pilot intent",
    unlocks: "Years 1–2 closed-campus shuttle",
  },
  {
    party: "Keeta Qatar (Meituan)",
    status: "Commercial pilot intent",
    unlocks: "Pre-Seed pilot · high-heat last-mile delivery",
  },
];

// ---------- Validation: unsolicited inbound proof ----------
//
// Real reactions to the public launch, captured as screenshots. The two
// inbound-email screenshots are published with the sender's address blurred;
// the recipient line and message body are left intact so the message reads
// as a genuine enquiry. Nothing here is written copy: each tile is a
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
   * the set of tiles that are actually readable in a narrow column:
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

/**
 * The long-form replies: the screenshots whose own shape is a wide strip.
 *
 * They are held back from the feature wall on purpose: in a narrow column
 * a five-to-one strip reads as a smear rather than as a comment. They get
 * their own screen instead, in two columns, where each one is wide enough
 * to be read.
 */
export const validationWideTiles = validationTiles.filter((t) => t.wide);

export const mentors: TeamMember[] = [
  {
    name: "Srikanthan Sridharan",
    role: "Electrical Mentor",
    detail:
      "Asst. Prof., IIT Madras: lab access & electrical mentorship.",
    image: "/assets/team-srikanthan.jpg",
  },
  {
    name: "Swathi Thombarappu",
    role: "Mechanical Mentor",
    detail: "EV EE System Integration.",
    image: "/assets/team-swathi.jpg",
  },
  {
    name: "Shankar Subramanian",
    role: "Business Mentor",
    detail: "Governance, Growth & Strategic Advisory.",
    image: "/assets/team-shankar.jpg",
  },
];

// ---------- Section 5: Roadmap ----------
// Years are counted from the start of the plan, never as calendar or fiscal
// years: Years 1–2 are now, Years 7–9 are the 25,000-unit / 10-city horizon.
//
// The rounds are not one year each. Each round spans the years it needs:
// Pre-Seed carries the campus business, Seed carries the fleet business,
// Series A carries mass B2C, and Series B carries the geographic expansion.
export interface Milestone {
  year: string;
  label: string;
  /** Three to five crisp tags per step. */
  tags: string[];
  isNow?: boolean;
}

export const roadmap: Milestone[] = [
  {
    year: "Years 1–2",
    label: "Pre-Seed",
    tags: [
      "₹7 Cr",
      "DVT + ARAI (₹50L)",
      "Paid ₹4.0L campus pilots",
      "1 city · Chennai",
      "Keeta Qatar pilot",
    ],
    isNow: true,
  },
  {
    year: "Years 3–4",
    label: "Seed",
    tags: [
      "1,000+/yr Dark Factory",
      "Ph 2 B2B (60 km/hr) + shadow mode",
      "2 cities + 1 pilot (Keeta)",
    ],
  },
  {
    year: "Years 5–6",
    label: "Series A",
    tags: [
      "3× capacity",
      "Multi-city B2C (₹3.0L + BaaS)",
      "OTA ADAS + 3P service",
      "4 cities",
      "Localized powertrain/battery",
    ],
  },
  {
    year: "Years 7–9",
    label: "Series B",
    tags: [
      "10 cities · 25K units/yr",
      "Long-range variant",
      "Expanded urban autonomy",
      "GCC / SEA / EU homologation",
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
      label: "DVT MVP completion & initial tooling",
    },
    {
      percent: 30,
      amount: "₹2.10 Cr",
      label: "Core engineering, autonomy & pilot team",
    },
    {
      percent: 15,
      amount: "₹1.05 Cr",
      label: "ARAI / GARC L2 testing (₹50L) & IP",
    },
    {
      percent: 15,
      amount: "₹1.05 Cr",
      label: "Phase 1 campus pilots & buffer",
    },
  ],
};

// ---------- The Bridge Round ----------
//
// The standalone bridge deck (/bridge) raises a ₹1 Cr, six-month bridge at a
// ₹25 Cr valuation. It sits ahead of the Pre-Seed on the nine-year roadmap:
// the bridge buys the runway that expands the team and keeps R&D moving
// toward the MVP, and the Pre-Seed then carries the campus business.
export const bridgeFundingAsk = {
  callout:
    "Raising ₹1 Cr Bridge · 6-Month Runway · Valuation: ₹25 Cr (Open to iSAFE / Convertible Note)",
  useOfFundsHeading: "Bridge use of funds · ₹1 Cr, 6-month execution",
  buckets: [
    {
      percent: 80,
      amount: "₹80L",
      label: "HR — Core team & engineering expansion",
    },
    {
      percent: 10,
      amount: "₹10L",
      label: "Admin — Operations, legal & workspace",
    },
    {
      percent: 10,
      amount: "₹10L",
      label: "R&D — Ongoing prototyping, electronics & autonomy",
    },
  ],
};

/**
 * The nine-year roadmap as the bridge deck tells it: the bridge is the
 * current step, ahead of the Pre-Seed, and everything after it is unchanged.
 */
export const bridgeRoadmap: Milestone[] = [
  {
    year: "Months 0–6",
    label: "Bridge",
    tags: [
      "₹1 Cr · ₹25 Cr valuation",
      "Team expansion (80%)",
      "R&D for MVP",
      "6-month runway",
    ],
    isNow: true,
  },
  {
    year: "Years 1–2",
    label: "Pre-Seed",
    tags: [
      "₹7 Cr",
      "DVT + ARAI (₹50L)",
      "Paid ₹4.0L campus pilots",
      "1 city · Chennai",
      "Keeta Qatar pilot",
    ],
  },
  {
    year: "Years 3–4",
    label: "Seed",
    tags: [
      "1,000+/yr Dark Factory",
      "Ph 2 B2B (60 km/hr) + shadow mode",
      "2 cities + 1 pilot (Keeta)",
    ],
  },
  {
    year: "Years 5–6",
    label: "Series A",
    tags: [
      "3× capacity",
      "Multi-city B2C (₹3.0L + BaaS)",
      "OTA ADAS + 3P service",
      "4 cities",
      "Localized powertrain/battery",
    ],
  },
  {
    year: "Years 7–9",
    label: "Series B",
    tags: [
      "10 cities · 25K units/yr",
      "Long-range variant",
      "Expanded urban autonomy",
      "GCC / SEA / EU homologation",
    ],
  },
];

// ---------- Section 6: Product Reveal ----------
export const productSpecs = {
  // The opening film: the e-POD on the bridge at sunset, then the
  // cockpit, then the doors. Cut together from the three clips in
  // Pitch_Deck_Visuals (hero.mp4, interior-2.mp4, "Door opening.mp4")
  // by scripts/build-hero-film.sh, which also removes the Gemini
  // sparkle watermark burned into the bottom-right corner of the
  // bridge and door shots. No audio stream is muxed into the file, and
  // the <video> is muted too.
  video: "/assets/epod-hero-loop.mp4",
  // Poster frame: a frame of the bridge shot, shown before playback starts.
  poster: "/assets/epod-reveal-poster.jpg",
};

// ---------- Section 08: Steer by Wire ----------
export const steerByWire = {
  heading: "Steer-by-wire",
  description:
    "No rigid steel column. A computer sends the turn through a wire, like a game controller.",
  image: pitchVisuals.steerByWireCutaway,
  benefits: [
    "Lighter weight",
    "Zero rigid column",
    "Ultra-precise response",
  ],
};

export interface CrabMode {
  name: string;
  front: number; // degrees
  rear: number;  // degrees
}

export const crabWalk = {
  heading: "Patented crab-walk",
  description:
    "Front and rear wheels turn the same way at once, so the e-POD glides sideways into tight parking.",
  modes: [
    { name: "Front Wheel Drive", front: 24, rear: 0 },
    { name: "Circle", front: 24, rear: -24 },
    { name: "Glide", front: 24, rear: 24 },
  ] satisfies CrabMode[],
  benefits: [
    "Granted, 9 claims",
    "Glides sideways into ultra-tight parking",
  ],
};

/*
 * Section 06: Autonomous docking.
 *
 * The second patent. The crab-walk is the granted one; this is the
 * published one, and it is the one that turns two single-occupant pods
 * into a four-seat car on demand.
 */
export const docking = {
  eyebrow: "Section 06 · The Tech · Autonomous Docking",
  kicker: "Patent published · Urban B2C modularity",
  headline: "TWO COMMUTERS BY DAY. ONE FOUR-WHEELER ON DEMAND.",
  sub: "Two e-PODs autonomously align, lock via dual chassis rods, and drive as a unified 4-seat, 4-wheel car.",
  steps: [
    {
      number: "01",
      title: "Auto-align",
      body: "Parallel approach via steer-by-wire",
    },
    {
      number: "02",
      title: "Dual-rod lock",
      body: "Front & rear IP67-sealed couplers engage",
    },
    {
      number: "03",
      title: "4-wheel drive",
      body: "Landing gear retracts; unified 4W torque",
    },
  ],
  stanceCaption: "4-wheel stance · Landing gear retracted",
  bullets: [
    {
      title: "Weekday split",
      body: "Two 800 mm e-PODs filter through traffic to separate offices—71% of Indian car trips have 1–2 people.",
    },
    {
      title: "Weekend dock",
      body: "Combine into one 4-seat, 4-wheel family car for outings, airport runs, and highway drives.",
    },
    {
      title: "Zero idle car",
      body: "One parking bay, zero duplicate car EMI—add a 2nd e-POD for your partner and unlock a 4-wheeler.",
    },
  ],
  specStrip: [
    "Seats: 4 adults",
    "Battery: 20 kWh combined",
    "Range: 200+ km (4W)",
    "Sealing: IP67 dry bays",
    "Stability: Rigid 4-wheel chassis",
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
    title: "Riders",
    body: "45°C heat, monsoons, zero crash protection.",
  },
  {
    stat: "₹7–15L+",
    title: "Cars & Buggies",
    body: "1,200 kg steel box moving 1.2 people in gridlock.",
  },
  {
    stat: "800 mm",
    title: "The Gap",
    body: "Enclosed, A/C, filters cleanly through traffic.",
  },
];

// ---------- Section 03: Why Now ----------

export interface ShiftCard {
  /** The number that carries the shift. */
  stat: string;
  title: string;
  body: string;
  /** Short lines under the body, for the card that carries a list rather
   *  than a sentence. */
  lines?: string[];
  /** The editorial visual that leads the card. Card 1 carries a chart
   *  instead, so it has no image. */
  image?: string;
  imageAlt?: string;
}

export const whyNowCards: ShiftCard[] = [
  {
    stat: ">60%",
    title: "Cheaper Batteries",
    body: "10 kWh pack fits inside a ₹2.46L BOM (battery included).",
  },
  {
    stat: "200 km",
    title: "Electric Powertrain",
    body: "Drive, steer and store energy in one chassis.",
    lines: [
      "10 kWh pack, 1.5 hr DC fast charge",
      "Wheel units steer as well as drive",
      "No mechanical column, no gyro",
    ],
    image: pitchVisuals.electricPowertrain,
    imageAlt:
      "Cutaway of the e-POD: the battery pack under the floor, the high-voltage cabling running back to the rear drive unit, and the motor built into the front wheel hub.",
  },
  {
    stat: "45°C+",
    title: "Heat & Quick-Commerce",
    body: "Urgent India & GCC fleet downtime drives enclosed demand.",
    image: pitchVisuals.dubaiHeatwave,
    imageAlt:
      "The e-POD on a Gulf city street at midday, palm trees and towers behind, under hard overhead sun.",
  },
];

// ---------- Section 04: The Wedge ----------

export interface WedgePhase {
  phase: string;
  title: string;
  detail: string;
  image: string;
  imageAlt: string;
  items: { label: string; value: string }[];
}

export const wedgePhases: WedgePhase[] = [
  {
    phase: "Phase 1 · Years 1–2",
    title: "Closed Campuses",
    detail: "Universities, IT Parks, Airports, Resorts",
    image: pitchVisuals.phase1Campus,
    imageAlt:
      "The e-POD on a landscaped university campus, carrying two passengers past pedestrians on a paved walkway, with a university crest on the door.",
    items: [
      { label: "Governed speed", value: "25 km/hr" },
      { label: "Pricing", value: "₹4.0L outright CapEx (battery incl.)" },
      { label: "Regulatory", value: "Zero CMVR wait" },
    ],
  },
  {
    phase: "Phase 2 · Years 3–4",
    title: "Modular B2B Fleets",
    detail: "High-Heat Delivery, Patrol, Utility",
    image: pitchVisuals.phase2B2B,
    imageAlt:
      "The e-POD in quick-commerce livery on a city street, with a rider at the wheel.",
    items: [
      { label: "Governed speed", value: "60 km/hr" },
      { label: "Pricing", value: "Modular client pricing (35–45% target GM)" },
      { label: "Regulatory", value: "ARAI L2 + Amendment" },
    ],
  },
  {
    phase: "Phase 3 · Years 5–6",
    title: "Urban B2C Commuters",
    detail: "Mass two-wheeler commuters",
    image: pitchVisuals.phase3B2C,
    imageAlt:
      "The e-POD on an open highway at speed, riding alongside cars.",
    items: [
      { label: "Governed speed", value: "120 km/hr" },
      { label: "Pricing", value: "₹3.0L + BaaS (ex-battery vehicle)" },
      { label: "Regulatory", value: "Full road-legal scale" },
    ],
  },
];

// ---------- Section 05: Engineering pillars ----------

// ---------- Section 06: Physical AI flywheel ----------

export interface FlywheelStep {
  title: string;
  /** The governed speed the step runs at. */
  speed: string;
  body: string;
}

export const flywheelSteps: FlywheelStep[] = [
  {
    title: "Live Campus",
    speed: "<25 km/hr",
    body: "Paid ₹4.0L pods log Indian pedestrians, rain, glare & speed breakers.",
  },
  {
    title: "Fleet Shadow Mode",
    speed: "60 km/hr",
    body: "Human B2B riders log city km silently at zero fleet cost.",
  },
  {
    title: "Urban Autonomy",
    speed: "B2C",
    body: "Graduated ADAS trained on narrow 2W-corridor data.",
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
    precedent: "Gyro 2W (Lit Motors C-1)",
    stalled: "Heavy CMG gyros stalled production",
    wins: "Auto landing gear (light, zero input)",
  },
  {
    precedent: "B2C Micro-EVs (PMV, Strom R3)",
    stalled: "High B2C CAC & weak service",
    wins: "B2B-first + 3P service & 20-min LRUs",
  },
  {
    precedent: "Micro-Cars (MG Comet, Quadricycles)",
    stalled: "Too wide for 2W lanes · ₹7L+",
    wins: "800 mm width · ₹3.0L + BaaS",
  },
];

/**
 * The three footprints, aligned left to right under the comparison banner.
 * Each label sits directly below the vehicle it names.
 */
export const footprintLabels = [
  "800 mm · Jedlik e-POD",
  "~1,505 mm · Micro-EV",
  "~1,850 mm · Urban Sedan",
];

// ---------- Section 10: Modular B2B architecture ----------

export interface RearModule {
  name: string;
  body: string;
}

export const rearModules: RearModule[] = [
  {
    name: "Module A · 2-Seat Shuttle",
    body: "25 km/hr · A/C cabin · Campus autonomy",
  },
  {
    name: "Module B · 600 L Dry Cargo",
    body: "60 km/hr · Lockable rear cabin parcel racks",
  },
  {
    name: "Module C · Hot / Cold Chain",
    body: "60 km/hr · Heated & refrigerated insulated bays + NAV tablet",
  },
];

export const platformSpecs: { label: string; value: string }[] = [
  { label: "Width", value: "800 mm" },
  { label: "Battery", value: "10 kWh (200 km)" },
  { label: "Payload", value: "200 kg" },
  { label: "Cargo", value: "600 L" },
  { label: "Charging", value: "1.5 hr DC" },
  { label: "Cabin", value: "Dedicated A/C" },
];

// ---------- Section 12: Regulatory, economics & asset-light operations ----------

export interface OpsColumn {
  title: string;
  /** Each pillar carries three scannable numbers, not paragraphs. */
  items: { stat: string; text: string }[];
}

export const economicsColumns: OpsColumn[] = [
  {
    title: "Dual-Track Homologation",
    items: [
      { stat: "Years 1–2", text: "Zero CMVR on closed campuses" },
      { stat: "₹50L", text: "ARAI / GARC L2 + Amendment budget" },
      { stat: "30–60d", text: "Filing, then 9–15 mo approval" },
    ],
  },
  {
    title: "Unit Economics · ₹2.46L Full BOM",
    items: [
      { stat: "38.5% GM", text: "Ph 1: ₹4.0L campus pod sale (₹1.54L/unit)" },
      { stat: "35–45% GM", text: "Ph 2: Modular B2B fleet pricing" },
      { stat: "43–46% GM", text: "Ph 3: ₹3.0L + BaaS hardware, plus recurring BaaS" },
    ],
  },
  {
    title: "Asset-Light Ops",
    items: [
      { stat: "100%", text: "Contract-mfg parts (Chennai / Hosur / Pune)" },
      { stat: "1,000+/yr", text: "Assembly-Only Dark Factory (Yr 3–4 Seed)" },
      { stat: "20-min", text: "LRU swaps + pre-launch 3P service" },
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
  /** A second line, for a verified figure the one-line description
   *  had no room for. */
  note?: string;
}

export const marketMetrics: MarketMetric[] = [
  {
    label: "TAM",
    value: "$21B/yr",
    numericValue: 21,
    prefix: "$",
    suffix: "B/yr",
    description: "21.7M 2Ws/yr @ ~$965 ASP (Kearney FY25)",
  },
  {
    label: "SAM",
    value: "$1.8B/yr",
    numericValue: 1.8,
    prefix: "$",
    suffix: "B/yr",
    description: "1.47M EV 2Ws/yr @ 6.6% share (Vahan FY25-26)",
    note: "Blended selling price $1,200–$1,450 per unit",
  },
  {
    label: "SOM",
    value: "$75M/yr",
    numericValue: 75,
    prefix: "$",
    suffix: "M/yr",
    description: "25,000 units/yr by Yr 9 · 10 cities (1.7% EV 2W)",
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

/** Source note for the geo expansion block: rendered under the list. */
export const geoExpansionSource =
  "Electric two- and three-wheeler sales, 2025. IEA Global EV Data Explorer (Global EV Outlook 2026).";

// ---------- Section 9: Personas ----------
export interface Persona {
  number: string;
  title: string;
  share: number; // % of TAM
  accent: string; // hex for donut stroke
  tam: string;
  /** Three chips: the trigger, the place, the lifetime value. */
  chips: string[];
}

export const personas: Persona[] = [
  {
    number: "01",
    title: "Weather-Exposed Commuter",
    share: 60,
    accent: "#C8023B",
    tam: "60% of B2C TAM",
    chips: ["45°C Heat & Monsoon", "Tier-1 Metros", "LTV $3.5K–$4.5K"],
  },
  {
    number: "02",
    title: "Urban Household",
    share: 25,
    accent: "#C8023B",
    tam: "25% of B2C TAM",
    chips: ["2 Pods Dock → 4-Seat Car", "South & SE Asia", "LTV $3.5K–$4.5K"],
  },
  {
    number: "03",
    title: "Premium Tech Aspirant",
    share: 15,
    accent: "#C8023B",
    tam: "15% of B2C TAM",
    chips: ["Crab-Walk & Autonomy", "Premium Metros", "LTV $5K–$7K"],
  },
];

/**
 * The Years 1–4 wedge, who buys first, before the mass B2C market opens.
 */
export const institutionalWedge = {
  title: "Years 1–4 · Institutional Wedge",
  body:
    "First revenue comes from closed campuses and high-heat delivery fleets, at zero consumer CAC.",
  segments: [
    "Closed campuses: universities, IT parks, airports, resorts",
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
    alt: "Startup India, DPIIT",
  },
  {
    name: "Startup TN",
    src: "/assets/supporters/startup-tn.png",
    alt: "Startup Tamil Nadu",
  },
  {
    name: "MAARG",
    src: "/assets/supporters/maarg.webp",
    alt: "MAARG, Mentorship, Advisory, Assistance, Resilience, Growth",
  },
  {
    name: "NIDHI PRAYAS",
    src: "/assets/supporters/nidhi-prayas.png",
    alt: "NIDHI PRAYAS, DST India",
  },
];

/**
 * The proof chips under Section 08's headline: what the workshop has
 * actually produced, stated once.
 */
export const buildProofChips = [
  "TRL 7 Prototype",
  "2 Prototypes built (Alpha & Beta)",
  "Patented: Crab-Walk (granted) · Dual-Unit Docking (published)",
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
    title: "10 Years of Startup India, Anna Incubator",
    url: "https://www.linkedin.com/posts/aic-anna-incubator_10yearsofstartupindia-startupindia-annaincubator-ugcPost-7418539328378769408-hun7",
    image: "/assets/media/anna-incubator.jpg",
    fit: "contain",
    kind: "social",
  },
  {
    outlet: "Skyful",
    title: "World EV Day, Jedlik Motors Startup Story",
    url: "https://www.linkedin.com/posts/sky-ful_worldevday-jedlik-startupstories-ugcPost-7238793805900955649-z9Y2",
    image: "/assets/media/skyful.jpg",
    fit: "contain",
    kind: "social",
  },
]

// ---------- Section 11: Feedback ----------
export const feedbackCopy = {
  eyebrow: "Section 15 · Your Verdict · continued",
  heading: "Did this land for you?",
  sub: "One click. We read every response.",
  voteUp: "Yes, I'm interested",
  voteDown: "Not for me",
  // Shown only after a positive vote: the ask is earned, not upfront.
  emailPrompt: "Shall we keep you posted?",
  emailSub: "Leave an address and we'll send progress on the e-POD. Optional.",
  emailPlaceholder: "you@firm.com",
  emailSubmit: "Send",
  emailSkip: "No thanks",
  thanksUp: "Thank you, we'll be in touch.",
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
  thanks: "Thank you, we'll be in touch shortly.",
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
    eyebrow: "Physical AI enclosed mobility",
    headline: "TWO-WHEELER FOOTPRINT. CAR COMFORT. AUTONOMOUS READY.",
    /* The cover states the class in three pills rather than a paragraph:
       width, the landing gear, and the crab-walk. */
    pills: ["800 mm Enclosed EV", "Auto Landing Gear", "Patented Crab-Walk"],
  },
  problem: {
    eyebrow: "Section 02 · The Problem",
    headline:
      "TWO-WHEELERS SURVIVE TRAFFIC. CARS SURVIVE CLIMATE. NOTHING SURVIVES BOTH.",
  },
  whyNow: {
    eyebrow: "Section 03 · Why Now",
    headline: "THREE SHIFTS UNLOCKED THIS CATEGORY.",
  },
  wedge: {
    eyebrow: "Section 04 · The Wedge",
    headline: "ONE 800 MM CHASSIS. THREE REVENUE ENGINES.",
    sub: "Same rolling chassis and steer-by-wire platform, software-governed across three speed tiers.",
  },
  trick: {
    eyebrow: "Section 05 · The Tech",
    headline: "ZERO GYROS. ZERO STEERING COLUMN. FAIL-OPERATIONAL.",
  },
  features: {
    eyebrow: "Section 05 · The Tech · continued",
    headline: "EVERYTHING A CAR GIVES YOU. NONE OF THE TRAFFIC.",
  },
  physicalAI: {
    eyebrow: "Section 07 · Physical AI",
    headline: "PAID FLEETS FUND OUR INDIAN AUTONOMY DATASET.",
  },
  map: {
    eyebrow: "Section 08 · The Map",
    headline: "WHY SEVEN ATTEMPTS STALLED, AND WHAT WE CHANGED.",
  },
  build: {
    eyebrow: "Section 09 · Building the E-POD",
    headline: "NOT A RENDER. ALREADY IN STEEL.",
  },
  traction: {
    eyebrow: "Section 10 · Traction & Validation",
    headline: "INSTITUTIONAL PULL BEFORE LAUNCH.",
    sub: "Campuses and global last-mile operators are actively evaluating the e-POD.",
    stat: "60+",
    statLabel: "Organic pre-trial & pre-booking registrations",
    statNote:
      "Organic inbound registrations from early commuters and fleet operators.",
  },
  validation: {
    eyebrow: "Section 10 · Traction & Validation · organic demand",
    headline: "₹0 AD SPEND. ORGANIC DEMAND ALREADY PROVEN.",
    sub: "Unsolicited inbound demand across LinkedIn, Instagram, YouTube & email.",
  },
  /* The second half of the organic-demand screen: the long-form replies
     that do not fit a narrow column, given a screen of their own. */
  validationContinued: {
    eyebrow: "Section 10 · Traction & Validation · organic demand · continued",
    headline: "SIXTEEN CAPTURES. NOT ONE REQUESTED.",
    sub: "The long-form replies and the two inbound emails, as they arrived.",
  },
  press: {
    eyebrow: "Section 10 · Traction & Validation · press coverage",
    headline: "10 NATIONAL & REGIONAL FEATURES AT ₹0 PR SPEND.",
    /* The founders' 15+ years of experience is stated once, on the team
       screen that introduces them, not repeated here. */
    sub: "Earned automotive & deep-tech coverage before shipping unit #1.",
  },
  /**
   * The bridge deck's Section 10.
   *
   * The bridge deck drops the comment wall — the captures of the public
   * reactions that sat on two screens — so its Section 10 is one traction
   * screen and the press wall. The traction screen also names the market
   * we are building for, which on this deck is India and only India.
   *
   * The brief deck at "/" keeps the wall and the wider framing, and reads
   * its copy from `sectionCopy` instead.
   */
  bridge: {
    traction: {
      eyebrow: "Section 10 · Traction",
      sub: "Campuses and delivery fleets are actively evaluating the e-POD. India is the market we are building for.",
    },
    press: {
      eyebrow: "Section 10 · Traction · press coverage",
    },
  },
  fleet: {
    eyebrow: "Section 11 · Modular Platform",
    headline: "80% COMMON PLATFORM. ONE BODY. THREE CABIN MODULES.",
    sub: "Same rolling chassis and outer shell, simply remove the rear seat to swap in dry cargo or hot/cold thermal racks.",
  },
  market: {
    eyebrow: "Section 12 · The Market",
    headline: "230–250 MILLION RIDERS IN OUR FIRST MARKET.",
    sub: "Sized at the market's own prices, starting with B2B campuses & fleets.",
    funnel: "Our first market, sized at the market's own prices",
  },
  /* The global-expansion screen, the second half of The Market. */
  expansion: {
    eyebrow: "Section 12 · The Market · continued",
    headline: "WHERE WE GO NEXT.",
  },
  customers: {
    eyebrow: "Section 12 · The Market · target customers",
    headline: "YEARS 1–4: INSTITUTIONAL WEDGE. YEARS 5+: MASS B2C.",
  },
  economics: {
    eyebrow: "Section 13 · Economics & Ops",
    headline: "DE-RISKED HOMOLOGATION. ASSET-LIGHT SCALE.",
    sub: "Revenue from closed campuses now, road-legal scale on a funded regulatory track.",
  },
  team: {
    eyebrow: "Section 14 · The Forces",
    headline: "AUTOMOTIVE OEM DNA + IIT MADRAS LAB BACKING.",
    sub: "Founders who have shipped vehicles and run the plants that build them.",
  },
  fuel: {
    eyebrow: "Section 15 · The Fuel",
    headline: "BACK THE NEW CLASS.",
    sub: "Raising ₹7 Cr Pre-Seed to take the production-intent MVP through testing and approval.",
    bridgeSub:
      "Raising a ₹1 Cr, 6-month Bridge at a ₹25 Cr valuation to expand the team and keep R&D moving toward the MVP.",
    roadmap: "Nine-year funding & execution roadmap",
  },
} as const;
