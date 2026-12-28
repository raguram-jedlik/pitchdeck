# Claude Code Execution Spec: Update `pitch.jedlik.in` (Main Deck + `/detail`)

## Instructions for Claude Code

You are updating the live interactive web pitch deck for **Jedlik Motors Private Limited** (`pitch.jedlik.in`, including the main route `/` and appendix route `/detail`).

### Guardrails & Preservation Rules

1. **Preserve existing visual design system & layout mechanics:** Keep the current typography, color palette, dark/light sections, sticky header (`Jedlik — Redefine the class.` + crimson `INVEST IN US` button), interactive verdict footer (`YES, I'M INTERESTED` / `NOT FOR ME` / `KNOW MORE →`), contact details (`www.jedlik.in`, `info@jedlik.in`, `+91 90940 36915`, Instagram, LinkedIn), and `Supported By` logos (Anna Incubator, Startup India DPIIT, Startup TN, MAARG, NIDHI PRAYAS).
2. **Use the round year ranges everywhere:** Replace all calendar/fiscal roadmap years (`FY2026`, `FY2027`, `FY2028`, `FY2029`, `FY2030`, `2027`, `2028`, etc.) with the plan's own year ranges — **Years 1–2** (Pre-Seed), **Years 3–4** (Seed), **Years 5–6** (Series A), **Years 7–9** (Series B) — across both `/` and `/detail`. (Keep `FY2025` / `FY2025–26` strictly inside historical Kearney/Vahan market-sizing citations, and `2018` in the historical battery-cost stat.)
3. **Keep the existing hero video / media asset as-is:** Do NOT replace or remove the current hero video/render asset; update only the overlaid copy and metadata around it.
4. **Keep existing online comment screenshots & all 10 clickable media article links:** Preserve the LinkedIn/Instagram/YouTube/email comment collage and all 10 existing clickable media links—reframed under **Zero-CAC Organic Pull & Earned Media** in Section 09.
5. **Keep Market Size, Target Customers, Business Model, and The Fuel:** Retain the animated TAM/SAM/SOM counters, global expansion list, and 3-segment target-customer donut charts on `/`, plus the cleaned 9-block Business Model Canvas and Revenue Mix on `/detail`.
6. **Do NOT add an itemized BOM table or a 36-month cash-burn table:** Keep unit economics and financial roadmap at the clean high-level summary metrics specified below.
7. **Keep existing hardware diagrams & workshop photos:** Retain the mechanical-vs-steer-by-wire diagram, steering-mode diagram (`FRONT WHEEL DRIVE` / `CIRCLE` / `GLIDE`), workshop build photo strip (`Alpha` / `Beta` chassis), and the B2B cutaway illustration.
8. **Global string scrub:** After applying all edits, grep the entire codebase to confirm **zero** remaining instances of:
   * `₹1.2 L` / `1.2L` / `1.2 Lakh`
   * `52%` (gross margin)
   * `₹75 Cr` / `75 Cr`
   * `Toys & apparel` / `TV & movie` / `Flash sales`
   * `Headcount & Salaries Only`
   * `10,000M` / `$10,000M` / log-scale valuation chart
   * `PO RECEIVED` / `LOI SIGNED` (replace with `COMMERCIAL PILOT INTENT & EVALUATION`)
   * `120,000 units` / `180,000 units` / `₹156 Cr gross profit`
   * `FY2026` / `FY2027` / `FY2028` / `FY2029` / `FY2030` in roadmap or phase labels

---

## Part 1: Main Deck (`/`) — 14-Section Structure & Exact Copy

### Section 01 — Hero

* **Media:** Keep existing hero video / render untouched.
* **Eyebrow:** `JEDLIK MOTORS · PHYSICAL AI ENCLOSED MOBILITY`
* **Headline:** `TWO-WHEELER FOOTPRINT. CAR COMFORT. AUTONOMOUS READY.`
* **Subheadline:** `Meet the e-POD — an 800 mm enclosed, climate-controlled electric two-wheeler with automatic landing gear, patented crab-walk steer-by-wire, and working campus autonomy.`
* **Primary CTA:** `INVEST IN US` (scrolls to Section 14 / The Fuel)
* **Secondary CTA:** `VIEW APPENDIX →` (links to `/detail`)

### Section 02 — The Problem (`SECTION 02 — THE PROBLEM`)

* **Heading:** `TWO-WHEELERS SURVIVE TRAFFIC. CARS SURVIVE THE CLIMATE. NOTHING SURVIVES BOTH.`
* **Subheading:** `Across India and the GCC, urban mobility is trapped in a broken trade-off between exposure and gridlock.`
* **3 Problem Proof Cards:**
  1. **230M+ Riders Exposed to Extreme Climate:** Two-wheelers are the only footprint narrow enough to survive congested city streets—yet commuters and gig riders endure **45°C+ heatwaves, monsoons, dust, toxic exhaust, and zero crash protection**.
  2. **Cars & Buggies Are Too Wide and Too Expensive:** Four-wheelers and electric campus buggies deliver shelter and A/C—but cost **₹7–15L+**, move 1.2 people in a 1,200 kg steel box, and sit gridlocked in traffic they cannot filter through.
  3. **The Unsolved 800 mm Gap:** Campuses overpay for slow ₹10L+ buggies, delivery fleets lose peak-hour uptime to extreme heat and rain, and millions of daily commuters have no safe, weatherproof bridge between a scooter and a car.

### Section 03 — Why Now (`SECTION 03 — WHY NOW`)

* **Heading:** `THREE SHIFTS JUST MADE THIS POSSIBLE.`
* **Subheading:** `Earlier enclosed two-wheelers failed on battery cost, gyro complexity, and B2C burn. Three structural shifts unlock the category today.`
* **3 Cards:**
  1. **Battery Cost Collapse (>60% since 2018):** An enclosed, air-conditioned two-wheeler with a 10 kWh pack now fits inside a **₹2.46L BOM (battery included)**.
  2. **Sub-₹20K Edge AI Compute:** Camera-first **<25 km/hr** geofenced campus autonomy runs on low-cost automotive silicon—no expensive LiDAR rig required.
  3. **45°C+ Heatwaves & Quick-Commerce Scale:** Campuses and delivery fleets across India and the GCC face measurable heat-driven rider downtime, creating urgent B2B demand for enclosed narrow vehicles.

### Section 04 — The Sequenced Wedge (`SECTION 04 — THE WEDGE`)

* **Heading:** `ONE 800 MM CHASSIS. THREE SEQUENCED REVENUE ENGINES.`
* **Subheading:** `One standardized rolling chassis, powertrain, and steer-by-wire platform — software-governed across three speed tiers so commercial revenue starts before public-road homologation.`
* **3-Phase Progression Table / Cards:**

| Phase | Target Market | Governed Speed | Pricing & Model | Regulatory Path |
| :--- | :--- | :--- | :--- | :--- |
| **Phase 1 (Years 1–2)** | Closed Campuses (Universities, IT Parks, Airports, Resorts) | **25 km/hr** | **₹4.0L** outright CapEx sale (battery included) | Non-road-legal premises — **zero CMVR wait** |
| **Phase 2 (Years 3–4)** | Modular B2B Fleets (High-Heat Delivery, Patrol, Utility) | **60 km/hr** | **Modular client pricing** (35–45% target GM) | Post **ARAI L2 + Amendment** |
| **Phase 3 (Years 5–6)** | Urban B2C Commuters | **120 km/hr** | **₹3.0L + BaaS** (ex-battery vehicle) | Full road-legal scale |

### Section 05 — Core Engineering & Fail-Operational Safety (`SECTION 05 — THE TECH`)

* **Heading:** `HOW TWO WHEELS STAND, GLIDE, AND DRIVE THEMSELVES.`
* **Subheading:** `Zero steering column. Zero gyro complexity. Built around fail-operational redundancy from day one.`
* **Keep existing visuals:** Mechanical vs. Steer-by-Wire diagram + `FRONT WHEEL DRIVE` / `CIRCLE` / `GLIDE` top-down diagram.
* **4 Engineering Pillars:**
  1. **Automatic Deployable Landing Gear:** Deploys and retracts automatically at low speed and stops with **zero rider input**—eliminating the weight, power draw, and cost of gyroscopes.
  2. **Patented Dual-Wheel Steer-by-Wire (`GRANTED — 9 CLAIMS`):** Front and rear wheels steer together for sideways **crab-walk parking**, tight circle turns, and direct drive-by-wire autonomy control.
  3. **Fail-Operational Redundancy:** Dual-motor steering redundancy, isolated 12V backup power rail for steering and landing gear, and mechanical fail-safe landing-gear deployment on power fault.
  4. **Aerodynamic Efficiency:** Narrow 800 mm enclosed profile minimizes frontal drag ($C_d \cdot A$), enabling 120 km/hr B2C highway cruise without an oversized, high-cost motor.

### Section 06 — Physical AI Data Flywheel (`SECTION 06 — PHYSICAL AI`)

* **Heading:** `INDIA'S LOWEST-COST PHYSICAL AI MOBILITY PLATFORM.`
* **Subheading:** `Instead of burning capital testing empty robotaxis on chaotic highways, paid fleets fund our proprietary Indian narrow-corridor driving dataset.`
* **3-Step Flywheel:**
  1. **Years 1–2 — Live Campus Autonomy (<25 km/hr):** Working autonomy stack deployed on paid ₹4.0L campus pods, capturing real Indian pedestrian, rain, glare, and speed-breaker edge cases.
  2. **Years 3–4 — Fleet Shadow Mode (60 km/hr):** Human riders operate B2B delivery pods while the autonomy stack runs silently in the background, logging city-street kilometers at zero fleet cost.
  3. **Years 5+ — Progressive Urban Autonomy (B2C):** Graduated ADAS and urban autonomy trained on real Indian two-wheeler-corridor data.

### Section 07 — Why Earlier Attempts Failed (`SECTION 07 — THE MAP`)

* **Action:** Replace the old 2×2 positioning scatter plot with a crisp **Competitor Post-Mortem Table**.
* **Heading:** `WHY SEVEN ATTEMPTS STALLED — AND WHAT WE CHANGED.`
* **Table:**

| Category / Precedent | Why It Stalled | How Jedlik Wins |
| :--- | :--- | :--- |
| **Gyro Enclosed 2W** *(Lit Motors C-1)* | Heavy, high-cost CMG gyros stalled mass production for a decade. | **Automatic deployable landing gear** — light, low-cost, zero rider input. |
| **B2C-First Micro-EVs** *(PMV Eas-E, Strom R3)* | High consumer CAC, weak service networks, and premature B2C launch. | **Campus & B2B-first revenue** + pre-launch certified 3P service & 20-min LRU swaps. |
| **Narrow 3W & Micro-Cars** *(MG Comet, Quadricycles)* | Too wide for 2W traffic corridors, higher BOM, and ₹7L+ consumer pricing. | **800 mm true 2W corridor width**, fewer suspension/hub parts, ₹3.0L + BaaS B2C target. |

### Section 08 — Built in Steel (`SECTION 08 — BUILDING THE E-POD`)

* **Heading:** `NOT A RENDER. ALREADY IN STEEL.`
* **Subheading:** `Two physical prototypes (Alpha and Beta) built and tested in our own workshop — from 3D-printed scale models to welded tubular steel chassis and body fabrication.`
* **Visual:** Keep existing workshop build photo strip.
* **Proof Chips:** `TRL 7 PROTOTYPE` · `2 PROTOTYPES BUILT (ALPHA & BETA)` · `1 PATENT GRANTED, 1 PUBLISHED`

### Section 09 — Institutional Pull, Zero-CAC Validation & Earned Media (`SECTION 09 — TRACTION & VALIDATION`)

Structure this section into **three clean sub-blocks** (keeping all existing comment screenshots and all 10 existing clickable media links):

#### Block 09A — Institutional Pull

* **Heading:** `INSTITUTIONAL PULL — BEFORE LAUNCH.`
* **Subheading:** `Campuses and global last-mile operators are actively evaluating the e-POD for enclosed, climate-controlled deployment.`
* **3 Proof Cards:**
  1. **Anna University — `COMMERCIAL PILOT INTENT & EVALUATION`:** Campus shuttle evaluation for closed-premise, non-road-legal Years 1–2 deployment.
  2. **Keeta Qatar (Meituan) — `COMMERCIAL PILOT INTENT & EVALUATION`:** Evaluation for high-ambient-temperature last-mile delivery across Qatar operations.
  3. **`60+` Pre-Trial & Pre-Booking Registrations:** Organic inbound registrations from early commuters and fleet operators.

#### Block 09B — Zero-CAC Organic Demand (Keep Existing Comment Photos)

* **Heading:** `₹0 AD SPEND. ORGANIC DEMAND ALREADY PROVEN.`
* **Subheading:** `Unsolicited inbound interest across LinkedIn, Instagram, YouTube, and direct email — proving strong organic pull and low future B2C customer acquisition cost.`
* **Visual:** **Preserve the existing collage of 6 online comment & inbound email screenshots** intact.

#### Block 09C — Earned Media (Keep All 10 Existing Clickable Media Article Links)

* **Heading:** `10 NATIONAL & REGIONAL FEATURES — AT ₹0 PR SPEND.`
* **Subheading:** `Earned organic coverage across automotive, deep-tech, and startup media before shipping a single commercial unit.`
* **Visual / Links:** **Preserve all 10 existing clickable media cards/links** intact (Foundervox, Electronics For You, CMR India Podcast, Entrackr, Startuppedia, Startup News Tamil, EV Update, Tamil Nadu EV Summit, AIC Anna Incubator, Skyful).

### Section 10 — Modular B2B Architecture (`SECTION 10 — MODULAR PLATFORM`)

* **Heading:** `80% COMMON PLATFORM. THREE BOLT-ON REAR MODULES.`
* **Subheading:** `Zero custom-fabrication trap. Every B2B deployment shares the exact same rolling chassis, powertrain, steer-by-wire, and automatic landing gear — swapping only the rear module.`
* **Keep existing visual:** Side cutaway illustration of the fleet e-POD.
* **3 Standardized Rear Modules:**
  * **Module A — 2-Seat Campus Shuttle:** 25 km/hr governed, A/C cabin, working campus autonomy stack.
  * **Module B — 600 L Dry Urban Cargo:** 60 km/hr governed, lockable, weatherproof parcel hold.
  * **Module C — Multi-Zone Cold-Chain / Heated Delivery:** 60 km/hr governed, insulated hot/cold bays for food and temperature-sensitive delivery.
* **Platform Specs Strip:** `800 mm Width` · `10 kWh Battery (200 km Range)` · `200 kg Payload` · `600 L Cargo` · `1.5 hr DC Fast Charge` · `Dedicated Cabin A/C`

### Section 11 — Market Size & Target Customers (`SECTION 11 — THE MARKET`)

* **Keep existing visual components:** Animated TAM/SAM/SOM counters, Global Expansion strip, and 3-segment Target Customer donut charts.
* **Heading:** `230–250 MILLION RIDERS IN OUR FIRST MARKET.`
* **Subheading:** `Sized at the market's own prices — starting with B2B campuses & fleets in Years 1–4 and unlocking mass urban B2C from Years 5.`
* **Market Sizing (Animated Counters):**
  * **TAM — `$21B/yr`:** 21.7M new two-wheelers/year in our first market, valued at \~\$965 average selling price *(Kearney, FY2025)*.
  * **SAM — `$1.8B/yr`:** The electric slice — 1.47M units/year at 6.6% of sales, valued at a blended \$1,200–\$1,450 per unit *(Vahan, FY2025–26)*.
  * **SOM — `$75M/yr`:** 25,000 units/year by **Year 9** across ten cities — 1.7% of the electric two-wheeler segment.
* **Global Expansion (`WHERE WE GO NEXT`):**
  * `Vietnam: 740K/yr` · `Indonesia: 87K/yr` · `EU-5: 65K/yr` · `Thailand: 24K/yr` · `Brazil: 8.9K/yr` · `USA: 8.3K/yr` + GCC high-heat last-mile delivery fleets.
* **Target Customers (Years 1–4 B2B Wedge + Years 5+ B2C Segments with Donut Charts):**
  * **Years 1–4 Institutional & Fleet Wedge:** Closed Campuses (Universities, IT Parks, Airports, Resorts) + High-Heat Last-Mile Delivery Fleets.
  * **Years 5+ B2C Segments (3 Donut Charts):**
    1. **Weather-Exposed Commuters (`60% of B2C TAM`):** Age 28–45 · Salaried (\$600–\$2K/mo) · Tier-1 Metros · Trigger: Monsoon & 45°C heat commute · **LTV: \$3.5K–\$4.5K**. Pain: Rain, heat, dust, exhaust. Solution: Closed A/C cabin with wipers.
    2. **Urban Household Buyer (`25% of B2C TAM`):** Age 30–45 · Household (\$800–\$2.5K/mo) · South & Southeast Asia · Trigger: Safer daily 2-person urban travel · **LTV: \$3.5K–\$4.5K**. Pain: Unsafe open-air rides and car gridlock. Solution: Enclosed cabin with proper tandem seating.
    3. **Premium Tech Aspirant (`15% of B2C TAM`):** Age 30–50 · Tech-savvy (\$2K–\$5K/mo) · Premium Metros · Trigger: Category-defining design · **LTV: \$5K–\$7K**. Need: Wants the most advanced urban vehicle. Solution: Steer-by-wire, crab-walk, A/C, autonomous-ready cabin.

### Section 12 — Regulatory, Unit Economics & Asset-Light Operations (`SECTION 12 — ECONOMICS & OPS`)

* **Heading:** `DE-RISKED HOMOLOGATION. ASSET-LIGHT SCALE.`
* **3 Structured Columns / Cards:**
  1. **Dual-Track Homologation:**
     * **Immediate Revenue (Years 1–2):** Closed campuses, IT parks, airports, and industrial premises require no CMVR road approval.
     * **Road-Legal (`ARAI L2 + Amendment`):** Active ARAI/GARC engagement with **₹50L testing budget** allocated in Pre-Seed; initial technical submission in **30–60 days**, full L2 amendment targeted over **9–15 months** ahead of Years 3–4 public-road rollout.
  2. **Unit Economics (Battery-Included BOM):**
     * **Full-Spec BOM (incl. 10 kWh battery):** **₹2.46L**
     * **Phase 1 Campus Pod (Years 1–2):** **₹4.0L** outright sale → **\~38.5% Gross Margin** (₹1.54L gross profit/unit)
     * **Phase 2 B2B Fleet (Years 3–4):** Modular client pricing → **35–45% target Gross Margin**
     * **Phase 3 B2C (Years 5+):** **₹3.0L + BaaS** (ex-battery vehicle) → **\~43–46% Hardware Gross Margin** + recurring BaaS revenue
  3. **Contract Manufacturing & 3P Service:**
     * **100% Contract-Manufactured Components** via Chennai/Hosur/Pune Tier-1 suppliers.
     * **Assembly-Only Dark Factory** (1,000+ units/yr capacity) + hard moulds funded in the **Years 3–4 ₹25 Cr Seed** round.
     * **Pre-Launch 3P Service + LRU Swaps:** Certified third-party service partners onboarded in every launch city beforehand (80% standard wear-and-tear) + **20-minute swap-out Line-Replaceable Units (LRUs)** for proprietary steering, landing-gear, and ECU modules.

### Section 13 — The Team & Ecosystem (`SECTION 13 — THE FORCES`)

* **Heading:** `AUTOMOTIVE OEM DNA + IIT MADRAS LAB BACKING.`
* **Founders:**
  * **Raguram SK — Founder & CEO:** Hands-on hybrid and electric vehicle builder; previously founded and operated an EV two-wheeler dealership with deep ground-level Indian EV sales and service insight; automotive industry experience.
  * **Muthuram B — Co-Founder & CTO:** Mechanical techno-commercial engineering and automotive program execution.
  * **Nishanthraj GV — Co-Founder & COO:** Automotive OEM and Tier-1 industry experience across **TVS, Daimler, and ZF**.
  * *(Note for founder review before deploy: ensure exact personal OEM company names listed per founder match LinkedIn profiles.)*
* **Mentors & Lab Access:**
  * **Srikanthan Sridharan** — Electrical Mentor (*Assistant Professor, Dept. of Engineering Design, IIT Madras — providing IIT-M lab access and technical mentorship*)
  * **Swathi Thombarappu** — Mechanical Mentor (*EV EE System Integration*)
  * **Shankar Subramanian** — Business Mentor (*Governance, Growth & Strategic Advisory*)

### Section 14 — The Fuel: Funding Ask & 9-Year Roadmap (`SECTION 14 — THE FUEL`)

* **Heading:** `BACK THE NEW CLASS.`
* **The Ask Callout:** `Raising ₹7 Cr Pre-Seed · Valuation: TBD (Open to Priced Round or iSAFE)`
* **Pre-Seed Use of Funds (₹7 Cr — Years 1–2 Execution):**
  * **40% (₹2.80 Cr):** Production-intent MVP (DVT) completion + initial pilot & hard tooling kickoff
  * **30% (₹2.10 Cr):** Core engineering, autonomy stack & pilot team
  * **15% (₹1.05 Cr):** ARAI/GARC L2 + Amendment testing (₹50L), IP & compliance
  * **15% (₹1.05 Cr):** Phase 1 campus pilot operations & working capital buffer
* **9-Year Funding & Execution Roadmap (Years 1–2 to Years 7–9):**
  * **YEARS 1–2 — PRE-SEED (NOW):** Ask: **₹7 Cr** | Valuation: **TBD** | Goals: Production-intent MVP (DVT), initial tooling kickoff, ARAI L2 + Amendment testing (₹50L), paid Phase 1 closed-campus pilots (25 km/hr, ₹4.0L). **1 city (Chennai) + Keeta Qatar pilot.**
  * **YEARS 3–4 — SEED:** Ask: **₹25 Cr** | Goals: Continued hard tooling & body/canopy moulds, **Assembly-Only Dark Factory** (1,000+ units/yr, 100% contract-manufactured parts), Phase 2 modular B2B fleet launch (60 km/hr) + shadow-mode autonomy. **2 cities + 1 pilot (Keeta).**
  * **YEARS 5–6 — SERIES A:** Goals: 3× assembly capacity, multi-city Phase 3 B2C launch (`₹3.0L + BaaS`, 120 km/hr), OTA & progressive ADAS rollout, pre-launch 3P service expansion. **4 cities.** Localized powertrain/battery.
  * **YEARS 7–9 — SERIES B:** Goals: 10-city hub (25,000 units/yr SOM), long-range variant, expanded urban autonomy stack, global GCC/SEA/EU high-speed road-legal homologation.
* **Keep Interactive Verdict & Footer:** `DID THIS LAND FOR YOU?` (`YES, I'M INTERESTED` / `NOT FOR ME` / `KNOW MORE →` linking to `/detail`), contact info, Supported By logos, and forward-looking disclaimer.

---

## Part 2: Detailed Appendix (`/detail`) — Exact Updates

### Remove Completely from `/detail`

* Remove `₹1.2L BOM` and `52% gross margin` comparison block.
* Remove `Toys & apparel for kids (3%)`, `TV & movie placements`, and `Flash sales` from the Business Model Canvas and Revenue Mix.
* Remove `Headcount & Salaries Only` from Use of Funds.
* Remove the `$10,000M` log-scale Revenue & Valuation chart.
* Remove the `120,000–180,000 units × ₹1.30L = ₹156 Cr vs. ₹25 Cr factory` break-even calculation.
* Remove `PM E-DRIVE` as a base-case dependency (note it only as optional future upside post-L2 amendment).
* Do **not** include an itemized BOM table or a 36-month cash-burn table.

### Keep & Update in `/detail`

 1. **01 — Snapshot:** Stage: **TRL 7** (Alpha & Beta prototypes built and tested); **1 patent granted (9 claims), 1 published**; **6 months current runway**; Dual-track commercial & regulatory roadmap.
 2. **02 — Prototypes:** Keep **01 Alpha** (frame/geometry/suspension precursor) and **02 Beta** (full working road-tested prototype with automatic landing gear, steer-by-wire, and <25 km/hr campus autonomy stack).
 3. **03 — Technical Specifications (Phased):**
    * **Platform Core:** 800 mm width · 200 kg pod weight · 10 kWh battery · 200 km range · 1.5 hr DC fast charge · Automatic deployable landing gear (zero rider input) · Dual-wheel steer-by-wire (granted patent, redundant dual motor) · Cabin A/C.
    * **Software-Governed Speed Tiers:** `25 km/hr` (Years 1–2 Campus) · `60 km/hr` (Years 3–4 B2B Fleet) · `120 km/hr` (Years 5+ B2C aerodynamic cruise).
    * **Autonomy:** `<25 km/hr` closed-campus autonomy working today → `60 km/hr` shadow-mode data collection → progressive public-road ADAS/autonomy.
 4. **04 — Business Model Canvas (9 Blocks — Cleaned & Aligned):**
    * **Key Partners:** Tier-1 contract manufacturers, battery cell/pack suppliers, hub motor & electronics suppliers, certified 3P city service partners, BaaS/NBFC financing partners, delivery & campus fleet partners, ARAI, GARC, IIT Madras mentors.
    * **Key Activities:** Vehicle & autonomy R&D, contract-manufacturing QA, final assembly (Assembly Dark Factory), ARAI L2 + Amendment homologation, modular B2B & B2C commercialization.
    * **Key Resources:** Automotive OEM founding team (TVS/Daimler/ZF/EV retail), granted steer-by-wire & docking IP, IIT-M lab access via mentors, proprietary narrow-corridor autonomy dataset.
    * **Value Proposition:** Car-grade climate protection and safety in an 800 mm two-wheeler footprint; working campus autonomy; 3 bolt-on B2B rear modules; ₹4.0L campus CapEx (Years 1–2) and ₹3.0L + BaaS B2C (Years 5+).
    * **Customer Relationships:** Direct institutional & fleet onboarding (Years 1–4), 20-minute LRU swap service SLA via certified 3P partners, organic digital community & pre-trial program (Years 5+).
    * **Channels:** Direct institutional sales (campuses, IT parks, airports), B2B fleet & delivery partnerships, organic social & earned media (₹0 CAC), digital direct-to-consumer booking (Years 5+).
    * **Customer Segments:** Closed campuses & resorts (Years 1–2), high-heat B2B delivery & utility fleets (Years 3–4), weather-exposed commuters, urban households & tech aspirants (Years 5+).
    * **Cost Structure:** R&D & autonomy engineering, contract-manufactured BOM (`₹2.46L`), ARAI/GARC testing (`₹50L`), tooling & moulds (Seed), assembly-only dark factory CapEx (Seed), 3P service & LRU inventory.
    * **Revenue Sources:** Outright campus & B2B fleet sales, B2C vehicle sales (`₹3.0L + BaaS`), BaaS/energy partnerships, delivery-fleet partnerships, service & LRU maintenance subscriptions, autonomy/ADAS software subscriptions, modular rear units & accessories.
 5. **05 — Revenue Mix (Cleaned — 100%):**
    * Vehicle & Fleet Sales: **63%**
    * Delivery & Fleet Partnerships: **13%**
    * Service & LRU Subscriptions: **10%**
    * Autonomous / ADAS Mobility Subscription: **8%**
    * Modular Rear Units & Accessories: **6%**
 6. **06 — Unit Economics & Pricing Summary:**
    * **BOM (including 10 kWh battery):** `₹2.46L`
    * **Phase 1 (Years 1–2 — Closed Campus):** `₹4.0L` outright CapEx sale (\~38.5% gross margin)
    * **Phase 2 (Years 3–4 — Modular B2B Fleet):** Client-configured modular pricing (35–45% target gross margin)
    * **Phase 3 (Years 5+ — B2C):** `₹3.0L + BaaS` (ex-battery vehicle)
 7. **07 — Manufacturing & Service Strategy:**
    * **Parts:** 100% contract-manufactured via Tier-1 suppliers.
    * **Assembly Dark Factory (Funded in Years 3–4 ₹25 Cr Seed):** Assembly-only facility (1,000+ units/yr capacity) built alongside continued hard tooling and moulds.
    * **Service:** Pre-launch partnerships with certified third-party service providers in every target city (80% standard repairs) + 20-minute swap-out Line-Replaceable Units (LRUs) for proprietary steering, landing-gear, and ECU modules.
 8. **08 — Regulatory & Homologation:**
    * **Category:** `ARAI L2 + Amendment` (active engagement with ARAI/GARC; **₹50L** testing budget).
    * **Non-Road-Legal Revenue:** Immediate Years 1–2 closed-campus deployments generate revenue prior to public-road ARAI certification.
 9. **09 — Intellectual Property:**
    * **Granted Patent (9 Claims):** Centre-hub steer-by-wire / crab-walk steering for an enclosed two-wheeler electric pod.
    * **Published Patent (Under Examination):** Modular electro-mechanical docking state machine with fused distance-sensor and camera stack.
10. **10 — Risk & Mitigation Register (4-Row Table):**

| Key Risk | Concrete Mitigation |
| :--- | :--- |
| **ARAI L2 Amendment Timeline** | Non-road-legal closed-campus deployments generate Years 1–2 revenue before road certification; ₹50L ARAI/GARC testing budgeted in Pre-Seed. |
| **Steer-by-Wire & Stability Safety** | Automatic deployable landing gear (zero rider input), dual-motor steering redundancy, isolated 12V backup power rail, and mechanical fail-safe drop on power loss. |
| **Hardware CapEx & Tooling Burn** | 100% contract-manufactured parts; the Years 1–2 Pre-Seed funds MVP + initial tooling only; full hard moulds and assembly-only Dark Factory deferred to Years 3–4 ₹25 Cr Seed. |
| **City-Level Service Readiness** | Certified third-party service partners onboarded per city prior to launch for 80% standard wear-and-tear + 20-minute LRU swap modules for proprietary tech. |

11. **11 — Use of Funds & Cap Table:**
    * **Use of Funds (`₹7 Cr` Pre-Seed — Years 1–2 · Valuation TBD):** 40% MVP (DVT) & initial tooling (`₹2.80 Cr`) · 30% Core engineering & autonomy team (`₹2.10 Cr`) · 15% ARAI/GARC testing (₹50L) & IP (`₹1.05 Cr`) · 15% Campus pilot ops & buffer (`₹1.05 Cr`).
    * **Cap Table:** Keep existing cap table breakdown (`Founders 87%`: Raguram SK 39%, Muthuram B 24%, Nishanthraj GV 24%; `Incubator & Angels 13%`: Arihant 6%, AIC Anna Incubator 3%, Poornima 3%, Ambili Arun Kumar 1%).

---

## Verification Checklist for Claude Code Before Finishing

* \[ \] Hero video / existing visual assets preserved intact.
* \[ \] All roadmap/phase timelines use the round year ranges **Years 1–2 / 3–4 / 5–6 / 7–9** (no `FY2026–FY2030` or `2027/2028` phase dates).
* \[ \] Section 02 Problem Statement ("The 800 mm Paradox") added right after Hero.
* \[ \] Section 11 restores Market Size (TAM/SAM/SOM + global expansion) and Target Customers (3 donut charts + Years 1–4 B2B callout).
* \[ \] Existing online comment screenshots (Block 09B) and all 10 clickable media article links (Block 09C) preserved intact and reframed as Zero-CAC Organic Pull & Earned Media.
* \[ \] Section 14 ("The Fuel") includes the ₹7 Cr Pre-Seed Ask (Valuation TBD) and full Years 1–2 to Years 7–9 funding roadmap.
* \[ \] `/detail` restores cleaned 9-block Business Model Canvas + Revenue Mix (without toys/apparel, TV placements, or flash sales), with no itemized BOM table, no 36-month cash-burn table, and no `$10,000M` log-scale valuation chart.
* \[ \] Zero stale references to `₹1.2L`, `52%`, `₹75 Cr`, `Toys & apparel`, `Headcount & Salaries Only`, `PO RECEIVED`, or `120,000 units` anywhere in the repo.
* \[ \] Desktop and mobile layouts verified with zero overflow or broken links between `/` and `/detail`.