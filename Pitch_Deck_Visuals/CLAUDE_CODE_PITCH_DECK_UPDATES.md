# Jedlik Motors Pitch Deck (`pitch.jedlik.in`) — Visual-First Refactor Spec for Claude Code

## Objective
Refactor the interactive web pitch deck at `pitch.jedlik.in` to be **visual-first and concise**:
1. Cut body copy by ~60% while preserving **100% of verified investor metrics, pricing, and regulatory figures**.
2. Replace text-heavy cards and the repetitive faded desert background render (currently repeated behind Slides 2–22) with the **11 new 16:9 visuals** in this folder (`Pitch_Deck_Visuals/`) plus the existing landing gear loop video (`../epod_landing_gear_website_loop.mp4` or `../Isometric.png`).
3. Merge duplicate **Slides 13 & 14** (`MODULAR PLATFORM` + `MODULAR PLATFORM · CONTINUED`) into a single high-impact slide, bringing the deck from 23 sections down to **22 sections** (or 21 if desired).
4. **Keep real proof untouched** on Slides 9 (workshop steel prototypes), 11 (social/email screenshots), 12 (10 press features), 19 (team headshots), 22 (CTA verdict), and 23 (footer).

## Global Design Rules
- Preserve the existing Jedlik Motors design system: snap-scrolling full-viewport sections, persistent top progress bar, top-left **Jedlik ("Redefine the class.")** logo after Slide 1, top-right **INVEST IN US** button, crimson primary accent, light off-white editorial theme for middle slides, dark hero/footer.
- Copy all 11 PNG files from `Pitch_Deck_Visuals/` (and `../epod_landing_gear_website_loop.mp4` / `../Isometric.png` if not already in the repo) into the project's public/assets image folder (e.g. `public/images/pitch/` or `assets/`), and convert/optimize to WebP if the build pipeline uses WebP while keeping crisp 16:9 quality.
- Remove the fixed/parallax faded desert e-POD background from slides that now feature full-bleed or large editorial visuals (Slides 2, 3, 4, 5, 6, 7, 8, 13) so the layout breathes cleanly.

---

## Asset Inventory & Slide Mapping

| Filename (in `Pitch_Deck_Visuals/`) | Target Slide | Placement & Treatment |
|---|---|---|
| `slide-02-problem-triptych.png` | Slide 2 (The Problem) | Full-bleed background (`object-cover`) with dark bottom gradient scrim for 3 stat overlays |
| `slide-03-edge-ai-pov.png` | Slide 3 (Why Now — Card 2) | Top 60% of Card 2 (`object-cover`, rounded top corners) |
| `slide-03-dubai-heatwave-fleet.png` | Slide 3 (Why Now — Card 3) | Top 60% of Card 3 (`object-cover`, rounded top corners) |
| `slide-04-phase1-campus-pod.png` | Slide 4 (The Wedge — Phase 1) | Top 55% of Column 1 (`object-cover`) |
| `slide-04-phase2-b2b-fleet.png` | Slide 4 (The Wedge — Phase 2) | Top 55% of Column 2 (`object-cover`) |
| `slide-04-phase3-b2c-highway.png` | Slide 4 (The Wedge — Phase 3) | Top 55% of Column 3 (`object-cover`) |
| `slide-05-crab-walk-top-view.png` | Slide 5 (The Tech — Bottom Right) | Right-column bottom card (`object-cover`), paired with existing Crab-Walk SVG |
| `../epod_landing_gear_website_loop.mp4` *(or `../Isometric.png`)* | Slide 5 (The Tech — Top Right) | Right-column top card (autoplay muted loop video, fallback `Isometric.png`) |
| `slide-06-cabin-features-hero.png` | Slide 6 (The Tech · Cabin) | Centered 75% width hero (`object-contain`) with 7 positioned callout pins around the vehicle |
| `slide-07-campus-autonomy-hud.png` | Slide 7 (Physical AI — Stage 01) | Hero banner/thumbnail above the 3-step Physical AI flywheel |
| `slide-08-footprint-comparison.png` | Slide 8 (The Map — Top Banner) | Full-width banner above the 3-row competitive table with 3 aligned width labels below |
| `slide-13-modular-platform-lineup.png` | Slide 13 (Merged Modular Platform) | Full-width hero above the 3 module cards and single 6-stat spec strip |

---

## Slide-by-Slide Implementation Spec

### Slide 1 — Title / Hero (`#title`)
- **Visual:** Keep existing full-bleed golden-hour highway hero render and bottom Jedlik (1828) attribution strip.
- **Copy Changes:**
  - Eyebrow: `JEDLIK MOTORS · PHYSICAL AI ENCLOSED MOBILITY`
  - Headline: `JEDLIK MOTORS`
  - Subheadline: `TWO-WHEELER FOOTPRINT. CAR COMFORT. AUTONOMOUS READY.`
  - **Replace** the 24-word body paragraph with **3 compact pills**:
    - `800 mm Enclosed EV`
    - `Auto Landing Gear`
    - `Patented Crab-Walk`

### Slide 2 — The Problem
- **Visual:** Full-bleed `slide-02-problem-triptych.png` filling the viewport (or main content frame) with a subtle top scrim for the headline and a bottom dark gradient scrim (`linear-gradient(to top, rgba(0,0,0,0.85), transparent)`) for legible white/crimson stat overlays.
- **Headline:** `TWO-WHEELERS SURVIVE TRAFFIC. CARS SURVIVE CLIMATE. NOTHING SURVIVES BOTH.`
- **3 Bottom Stat Overlays (aligned to the 3 panels):**
  1. Left panel: **`230M+ Riders`** — `45°C heat, monsoons, zero crash protection.`
  2. Center panel: **`₹7–15L+ Cars & Buggies`** — `1,200 kg steel box moving 1.2 people in gridlock.`
  3. Right panel: **`The 800 mm Gap`** — `Enclosed, A/C, filters cleanly through traffic.`

### Slide 3 — Why Now
- **Headline:** `THREE SHIFTS UNLOCKED THIS CATEGORY.`
- **Layout:** 3 equal cards side-by-side (`grid-cols-3`), each with a visual top 60% and a crisp 2-line stat footer:
  1. **Card 1:** Clean minimalist dark/crimson graphic showing **`>60%`** battery cost drop curve (`2018 → Today`)
     - Title: `>60% CHEAPER BATTERIES`
     - Copy: `10 kWh pack fits inside a ₹2.46L BOM (battery included).`
  2. **Card 2:** `slide-03-edge-ai-pov.png`
     - Title: `SUB-₹20K EDGE AI`
     - Copy: `Camera-first <25 km/hr campus autonomy. Zero LiDAR.`
  3. **Card 3:** `slide-03-dubai-heatwave-fleet.png`
     - Title: `45°C+ HEAT & QUICK-COMMERCE`
     - Copy: `Urgent India & GCC fleet downtime drives enclosed demand.`

### Slide 4 — The Wedge (3 Sequenced Revenue Engines)
- **Headline:** `ONE 800 MM CHASSIS. THREE REVENUE ENGINES.`
- **Subtitle (optional 1-liner):** `Same rolling chassis & steer-by-wire platform — software-governed across three speed tiers.`
- **Layout:** Replace the 5-column text table with a **3-column visual strip** (`grid-cols-3`):
  1. **Phase 1 · Years 1–2** — Image: `slide-04-phase1-campus-pod.png`
     - `Closed Campuses` (Universities, IT Parks, Airports, Resorts)
     - `25 km/hr governed`
     - `₹4.0L outright CapEx (battery incl.)`
     - `Zero CMVR wait`
  2. **Phase 2 · Years 3–4** — Image: `slide-04-phase2-b2b-fleet.png`
     - `Modular B2B Fleets` (High-Heat Delivery, Patrol, Utility)
     - `60 km/hr governed`
     - `Modular client pricing (35–45% target GM)`
     - `ARAI L2 + Amendment`
  3. **Phase 3 · Years 5–6** — Image: `slide-04-phase3-b2c-highway.png`
     - `Urban B2C Commuters`
     - `120 km/hr governed`
     - `₹3.0L + BaaS (ex-battery vehicle)`
     - `Full road-legal scale`

### Slide 5 — The Tech (How It Stands & Glides)
- **Headline:** `ZERO GYROS. ZERO STEERING COLUMN. FAIL-OPERATIONAL.`
- **Layout:** Two-column split (Left 52% / Right 48%):
  - **Left Column:** Keep the two existing animated SVG diagrams (`STEER-BY-WIRE` vs. Mechanical, and `CRAB-WALK` wheel modes) with tight 1-line captions (remove the 4 verbose bottom paragraph cards).
  - **Right Column (2 stacked visual cards):**
    1. Top card: Autoplay muted loop of `epod_landing_gear_website_loop.mp4` (fallback: `Isometric.png`)
       - Caption: **`AUTO DEPLOYABLE LANDING GEAR`** — `Deploys at stops · Zero gyro weight, power draw, or cost.`
    2. Bottom card: `slide-05-crab-walk-top-view.png`
       - Caption: **`PATENTED CRAB-WALK (GRANTED — 9 CLAIMS)`** — `Dual-motor redundancy · Isolated 12V backup · Mechanical fail-safe.`

### Slide 6 — The Tech · Cabin & Specs (Replace 7 Text Cards)
- **Headline:** `EVERYTHING A CAR GIVES YOU. NONE OF THE TRAFFIC.`
- **Layout:** Delete the 7 cream text cards. Display `slide-06-cabin-features-hero.png` centered (~75% width, `object-contain` on matching light `#f4f4f2` / off-white background) with **7 clean crimson-dot callout pins** pointing to the vehicle (or stacked cleanly on mobile):
  - `Autonomous Steer-by-Wire`
  - `Fully Enclosed Cabin`
  - `Built-in Airbags`
  - `Dedicated A/C`
  - `Tandem Pushback Seats`
  - `120 km/hr Top Speed`
  - `200 km Range (10 kWh)`

### Slide 7 — Physical AI Flywheel
- **Headline:** `PAID FLEETS FUND OUR INDIAN AUTONOMY DATASET.`
- **Layout:**
  - **Top Hero Visual (50% height):** `slide-07-campus-autonomy-hud.png` (wide rounded banner with subtle dark edge).
  - **Bottom 3-Step Horizontal Flow (`01 → 02 → 03`):**
    1. **`01 · Years 1–2` Live Campus (`<25 km/hr`)** — `Paid ₹4.0L pods log Indian pedestrians, rain, glare & speed breakers.`
    2. **`02 · Years 3–4` Fleet Shadow Mode (`60 km/hr`)** — `Human B2B riders log city km silently at zero fleet cost.`
    3. **`03 · Years 5+` Urban Autonomy (B2C)** — `Graduated ADAS trained on narrow 2W-corridor data.`

### Slide 8 — The Map (Competitive Post-Mortem)
- **Headline:** `WHY SEVEN ATTEMPTS STALLED — AND WHAT WE CHANGED.`
- **Layout:**
  - **Top Visual Banner:** `slide-08-footprint-comparison.png` with 3 aligned labels directly below each vehicle:
    - `800 mm · Jedlik e-POD` | `~1,505 mm · Micro-EV` | `~1,850 mm · Urban Sedan`
  - **Bottom Compact 3-Row Table (`Category` | `Why It Stalled` | `How Jedlik Wins`):**
    - `Gyro 2W (Lit Motors C-1)` | `Heavy CMG gyros stalled production` | `Auto landing gear (light, zero input)`
    - `B2C Micro-EVs (PMV, Strom R3)` | `High B2C CAC & weak service` | `B2B-first + 3P service & 20-min LRUs`
    - `Micro-Cars (MG Comet, Quadricycles)` | `Too wide for 2W lanes · ₹7L+` | `800 mm width · ₹3.0L + BaaS`

### Slide 9 — Building the e-POD *(KEEP REAL PHOTOS)*
- **Headline:** `NOT A RENDER. ALREADY IN STEEL.`
- **Change:** Remove the 25-word subtitle. Keep the 3 badge pills (`TRL 7 PROTOTYPE` · `2 PROTOTYPES BUILT (ALPHA & BETA)` · `1 PATENT GRANTED, 1 PUBLISHED`) and increase the height of the real workshop photo marquee to ~65–70% of the viewport.

### Slide 10 — Traction & Validation
- **Headline:** `INSTITUTIONAL PULL — BEFORE LAUNCH.`
- **Copy Tighten:**
  - Top banner: **`60+`** — `Organic pre-trial & pre-booking registrations`
  - Left card: **`Anna University`** — `Commercial Pilot Intent · Years 1–2 Closed-Campus Shuttle`
  - Right card: **`Keeta Qatar (Meituan)`** — `Commercial Pilot Intent · High-Heat Last-Mile Delivery`

### Slides 11 & 12 — Organic Demand & Press *(KEEP REAL SCREENSHOTS)*
- **Keep:** All existing social/email screenshots (Slide 11) and 10 clickable media cards (Slide 12).
- **Trim subtitles to 1 short line each:**
  - Slide 11: `Unsolicited inbound demand across LinkedIn, Instagram, YouTube & email.`
  - Slide 12: `Earned automotive & deep-tech coverage before shipping unit #1.`

### Slide 13 (MERGE OLD SLIDES 13 & 14) — Modular Platform
- **Action:** Delete the duplicate Slide 14 (`MODULAR PLATFORM · CONTINUED`) which repeated the 6 specs and listed cabin A/C three times. Consolidate into this single slide:
- **Headline:** `80% COMMON PLATFORM. ONE BODY. THREE CABIN MODULES.`
- **Subtitle:** `Same rolling chassis and outer shell — simply remove the rear seat to swap in dry cargo or hot/cold thermal racks.`
- **Hero Visual:** `slide-13-modular-platform-lineup.png` (full-width banner showing all 3 identical e-PODs side-by-side).
- **3 Aligned Compact Cards Below Image:**
  - `MODULE A · 2-SEAT SHUTTLE` — `25 km/hr · A/C cabin · Campus autonomy`
  - `MODULE B · 600 L DRY CARGO` — `60 km/hr · Lockable rear cabin parcel racks`
  - `MODULE C · HOT / COLD CHAIN` — `60 km/hr · Heated & refrigerated insulated bays + NAV tablet`
- **Single Bottom Spec Strip (6 metrics):**
  `WIDTH: 800 mm` · `BATTERY: 10 kWh (200 km)` · `PAYLOAD: 200 kg` · `CARGO: 600 L` · `CHARGING: 1.5 hr DC` · `CABIN: Dedicated A/C`

### Slides 14 & 15 (Old 15 & 16) — The Market & Global Expansion
- **Market Sizing (Old Slide 15):** Keep animated counters, shorten descriptions to 1 line:
  - `TAM $21B/yr` — `21.7M 2Ws/yr @ ~$965 ASP (Kearney FY25)`
  - `SAM $1.8B/yr` — `1.47M EV 2Ws/yr @ 6.6% share (Vahan FY25-26)`
  - `SOM $75M/yr` — `25,000 units/yr by Yr 9 · 10 cities (1.7% EV 2W)`
- **Where We Go Next (Old Slide 16):** Keep the 6 markets (`Vietnam 740K/yr`, `Indonesia 87K/yr`, `EU-5 65K/yr`, `Thailand 24K/yr`, `Brazil 8.9K/yr`, `USA 8.3K/yr`), GCC high-heat callout, and IEA 2025 source; optionally render over a minimalist inline SVG world map with crimson pins.

### Slide 16 (Old 17) — Target Customers
- **Headline:** `YEARS 1–4: INSTITUTIONAL WEDGE. YEARS 5+: MASS B2C.`
- **Top Wedge Bar:** `First revenue comes from closed campuses and high-heat delivery fleets — zero consumer CAC.`
- **3 Compact B2C Cards (keep donut rings, trim demographic walls to 3 chips each):**
  1. `60% · WEATHER-EXPOSED COMMUTER` — Chips: `45°C Heat & Monsoon` · `Tier-1 Metros` · `LTV $3.5K–$4.5K`
  2. `25% · URBAN HOUSEHOLD` — Chips: `Safe 2-Person Travel` · `South & SE Asia` · `LTV $3.5K–$4.5K`
  3. `15% · PREMIUM TECH ASPIRANT` — Chips: `Crab-Walk & Autonomy` · `Premium Metros` · `LTV $5K–$7K`

### Slide 17 (Old 18) — Economics, Homologation & Ops
- **Headline:** `DE-RISKED HOMOLOGATION. ASSET-LIGHT SCALE.`
- **Replace 12 bullet paragraphs with 3 Scannable KPI Pillars:**
  1. **DUAL-TRACK HOMOLOGATION:**
     - `Years 1–2: Zero CMVR` (closed campuses)
     - `₹50L` ARAI / GARC L2 + Amendment budget
     - `30–60d` filing → `9–15 mo` approval
  2. **UNIT ECONOMICS (`₹2.46L` FULL BOM):**
     - `Ph 1:` ₹4.0L sale → **`38.5% GM`** (`₹1.54L/unit`)
     - `Ph 2:` Modular B2B → **`35–45% GM`**
     - `Ph 3:` ₹3.0L + BaaS → **`43–46% HW GM`** + recurring BaaS
  3. **ASSET-LIGHT OPS:**
     - `100%` contract-mfg parts (Chennai / Hosur / Pune)
     - `1,000+/yr` Assembly-Only Dark Factory (Yr 2 Seed)
     - `20-min` LRU swaps + pre-launch 3P service

### Slide 18 (Old 19) — The Forces *(KEEP REAL HEADSHOTS)*
- **Keep:** All 6 headshots and the `15+ years` footer.
- **Tighten bios to 1–2 crisp lines:**
  - `RAGURAM SK (Founder & CEO)` — `EV builder; previously founded & ran an EV 2W dealership.`
  - `MUTHURAM B (Co-Founder & CTO)` — `Mechanical engineering & automotive programme execution.`
  - `NISHANTHRAJ GV (Co-Founder & COO)` — `Automotive OEM & Tier-1 experience across TVS, Daimler & ZF.`
  - `SRIKANTHAN SRIDHARAN (Electrical Mentor)` — `Asst. Prof., IIT Madras — lab access & electrical mentorship.`
  - `SWATHI THOMBARAPPU (Mechanical Mentor)` — `EV EE System Integration.`
  - `SHANKAR SUBRAMANIAN (Business Mentor)` — `Governance, Growth & Strategic Advisory.`

### Slide 19 (Old 20) — The Fuel (`#the-fuel`)
- **Keep:** `RAISING ₹7 CR PRE-SEED · VALUATION: TBD (OPEN TO PRICED ROUND OR ISAFE)` banner and 2×2 progress-bar cards.
- **Tighten labels:**
  - `40% · ₹2.80 Cr` — `DVT MVP completion & initial tooling`
  - `30% · ₹2.10 Cr` — `Core engineering, autonomy & pilot team`
  - `15% · ₹1.05 Cr` — `ARAI / GARC L2 testing (₹50L) & IP`
  - `15% · ₹1.05 Cr` — `Phase 1 campus pilots & buffer`

### Slide 20 (Old 21) — Nine-Year Roadmap
- **Layout:** Convert two-column text list into a **horizontal 4-step milestone staircase** (one step per funding round) with 3–5 crisp tags per step:
  - **Yrs 1–2 · PRE-SEED (NOW):** `₹7 Cr` · `DVT + ARAI (₹50L)` · `Paid ₹4.0L campus pilots` · `1 city · Chennai` · `Keeta Qatar pilot`
  - **Yrs 3–4 · SEED:** `₹25 Cr` · `1,000+/yr Dark Factory` · `Ph 2 B2B (60 km/hr) + shadow mode` · `2 cities + 1 pilot (Keeta)`
  - **Yrs 5–6 · SERIES A:** `3× capacity` · `Multi-city B2C (₹3.0L + BaaS)` · `OTA ADAS + 3P service` · `4 cities` · `Localized powertrain/battery`
  - **Yrs 7–9 · SERIES B:** `10 cities · 25K units/yr` · `Long-range variant` · `Expanded urban autonomy` · `GCC / SEA / EU homologation`

### Slides 21 & 22 (Old 22 & 23) — Verdict CTA & Footer *(KEEP AS-IS)*
- Leave interactive feedback buttons (`YES, I'M INTERESTED`, `NOT FOR ME`, `KNOW MORE →`) and black footer (`www.jedlik.in`, contact table, 5 incubator logos) untouched.

---

## Verification Checklist for Claude Code
- [ ] All 11 images in `Pitch_Deck_Visuals/` load cleanly with zero broken paths or aspect-ratio distortion.
- [ ] Old Slide 14 is removed and progress bar / section numbering updates dynamically.
- [ ] Text overlays on Slide 2 (`slide-02-problem-triptych.png`) have high contrast (WCAG AA+) via a bottom scrim.
- [ ] Slide 6 callout pins align cleanly around `slide-06-cabin-features-hero.png` on desktop (1440px, 1280px) and stack gracefully on mobile (<768px).
- [ ] Slide 5 landing gear video loops smoothly muted (`autoplay muted loop playsinline`) with `Isometric.png` as `poster`.
