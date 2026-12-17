# Graph Report - pitchdeck  (2026-12-17)

## Corpus Check
- 78 files · ~61,694 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .log 3, (none) 1, .ico 1)

## Summary
- 686 nodes · 1149 edges · 69 communities (39 shown, 30 thin omitted)
- Extraction: 85% EXTRACTED · 15% INFERRED · 0% AMBIGUOUS · INFERRED: 174 edges (avg confidence: 0.84)
- Token cost: 332,541 input · 46,122 output

## Graph Freshness
- Built from commit: `9003290f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Market Sizing & Funding Roadmap
- SteerByWire
- Site Architecture & Design Principles
- Competitor Set & Positioning
- jedlikData.ts
- Commuter Needs Taxonomy
- Prototype Build & Fabrication
- Brand Identity & Navigation
- layout.tsx
- Anna Incubator (SVG wordmark)
- detail/page.tsx
- Team Section
- optimize-pdf.js
- Supporters in Closing Section
- package.json
- Feedback.tsx
- app/page.tsx
- compilerOptions
- IconStats.tsx
- SpecVisuals.tsx
- route.ts
- Styling Build Config
- useFitScale.ts
- vercel.json
- Q: Why does the Footer close component bridge five separate communities - product, brand, hero, institutional backing and supporters - more than any other node except the page root?
- next.config.js
- e-Pod Reveal Frame (dark/blank)
- ref_fs
- ref_path
- React Strict Mode Setting
- Next.js Type References
- Marquee Keyframe Animation
- puppeteer-core
- Market Section
- Part 1: Main Deck (`/`) — 14-Section Structure & Exact Copy
- ProductReveal
- shots.js
- Home
- Footer (close) component
- framer-motion
- Positioning Section
- B2BFleet.tsx
- compress-image.js
- measure-type.js
- MediaCoverage.tsx
- check-overflow.js
- shot-hero.js
- Wedge.tsx
- check-overlap.js
- _video.js

## God Nodes (most connected - your core abstractions)
1. `Home()` - 40 edges
2. `framer-motion` - 33 edges
3. `puppeteer-core` - 22 edges
4. `react` - 20 edges
5. `sectionCopy` - 19 edges
6. `DetailPage()` - 17 edges
7. `Svg()` - 17 edges
8. `Svg()` - 16 edges
9. `compilerOptions` - 16 edges
10. `Part 1: Main Deck (`/`) — 14-Section Structure & Exact Copy` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Tubular Chassis Frame Welding (two engineers fitting bare tube skeleton)` --references--> `RoadmapScrolly()`  [AMBIGUOUS]
  public/assets/build-5.jpg → src/components/RoadmapScrolly.tsx
- `Drivetrain Road Test (driver in bare chassis on public road)` --references--> `Hero()`  [INFERRED]
  public/assets/build-1.jpg → src/components/Hero.tsx
- `Urban Street Pencil Sketch (SE Asian city)` --references--> `Hero()`  [INFERRED]
  public/assets/street-sketch.png → src/components/Hero.tsx
- `Title Section` --implements--> `Hero()`  [INFERRED]
  docs/superpowers/specs/2026-08-05-jedlik-pitchdeck-design.md → src/components/Hero.tsx
- `Prototype Validation Milestone` --references--> `RoadmapScrolly()`  [INFERRED]
  public/assets/build-6.jpg → src/components/RoadmapScrolly.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Isolated mobile horizontal-scroll container using overflow-x:auto + overflow-y:hidden + [touch-action:pan-y_pan-x]** — src_components_teamforces_teamforces, src_components_roadmapscrolly_roadmapscrolly [EXTRACTED 0.95]
- **brand export reused across hero, nav, footer for wordmark/year** — src_components_hero_hero, src_components_nav_nav, src_components_footer_footer, src_data_jedlikdata_brand [EXTRACTED 1.00]
- **Jedlik Wordmark Family (Light + Dark)** — public_assets_logo, public_assets_logo_dark, public_assets_logo_mark, public_assets_logo_mark_dark [EXTRACTED 1.00]
- **Eleven-Beat Continuous Investor Narrative** — spec_title_section, spec_needs_section, spec_positioning_section, spec_team_section, spec_funding_section, spec_tease_section, spec_reveal_section, spec_technology_section, spec_market_section, spec_customers_section, spec_close_section [EXTRACTED 1.00]
- **Steering Technology Demonstration** — spec_technology_section, spec_steer_by_wire, spec_crab_walk_steering, spec_front_wheel_drive_mode, spec_circle_mode, spec_glide_mode [EXTRACTED 1.00]
- **Pitchdeck Visual Token System** — spec_crimson, spec_crimson_deep, spec_navy, spec_mist_gradient, spec_paper, spec_lime, spec_ink, spec_poppins, spec_dm_sans, spec_logo_lockup, spec_year_marker_2026, spec_question_mark_silhouette [EXTRACTED 1.00]
- **Jedlik Founding Team** — public_assets_team_muthuram, public_assets_team_nishanthraj, public_assets_team_raguram, public_assets_team_shankar, public_assets_team_srikanthan, public_assets_team_swathi [INFERRED 0.75]
- **Micro 3-wheel city-pod competitive category** — public_assets_rival_pmv_ease, public_assets_rival_wings_robin, public_assets_rival_tshell_badboy [INFERRED 0.75]
- **Urban Congestion Frustrations** — public_assets_needs_parking, public_assets_needs_maneuver, public_assets_needs_speed [INFERRED 0.75]
- **Urban Mobility Visual Stage** — public_assets_street_sketch, public_assets_ground, ground_plate_composition, urban_commuter_context [INFERRED 0.75]
- **Three-Persona Market Segmentation** — src_data_jedlikdata_personas, jedlik_concept_commuter_needs, jedlik_concept_india_market, jedlik_concept_market_sizing [INFERRED 0.85]
- **Engineering Milestones Demonstrated Across Build Photo Set** — jedlik_concept_chassis_fabrication, jedlik_concept_drivetrain_integration, jedlik_concept_body_panel_fabrication, jedlik_concept_prototype_validation, jedlik_concept_team_assembly [INFERRED 0.85]
- **Sequential Jedlik Fabrication Sequence (frame -> suspension/drivetrain -> body -> road test)** — public_assets_build_5, public_assets_build_3, public_assets_build_1, public_assets_build_4, public_assets_build_6 [INFERRED 0.85]
- **Phased Funding Roadmap with Valuation Trajectory** — src_data_jedlikdata_roadmap, jedlik_concept_roadmap_phases, jedlik_concept_market_sizing [INFERRED 0.85]
- **Conventional micro-EV / L7e 4-wheel quadricycle category** — public_assets_rival_gensol_ezio, public_assets_rival_mg_comet [INFERRED 0.85]
- **Jedlik Full Lockup Variants (with Tagline)** — public_assets_logo_lockup, public_assets_logo_png, public_apple_touch_icon [INFERRED 0.85]
- **Market Geography Argument Stack** — public_assets_world_map, market_geography, src_components_marketsize_marketsize [INFERRED 0.85]
- **Dynamic Ride Performance** — public_assets_needs_comfort, public_assets_needs_speed, public_assets_needs_pickup, public_assets_needs_efficiency [INFERRED 0.85]
- **Two-Wheeler Pain Points Jedlik Solves** — public_assets_needs_weather, public_assets_needs_helmet, public_assets_needs_storage, public_assets_needs_parking [INFERRED 0.85]
- **Evidence Bundle for Working Prototype Validation** — public_assets_build_1, public_assets_build_6, jedlik_concept_road_testing, jedlik_concept_prototype_validation [INFERRED 0.85]
- **Self-balancing enclosed two-wheeler competitive category** — public_assets_rival_lit_motors_c1, public_assets_rival_sina_version_e [INFERRED 0.90]
- **Light / Dark Asset Pairings** — public_assets_logo, public_assets_logo_dark, public_assets_logo_mark, public_assets_logo_mark_dark, light_dark_theming [INFERRED 0.95]

## Communities (69 total, 30 thin omitted)

### Community 0 - "Market Sizing & Funding Roadmap"
Cohesion: 0.07
Nodes (17): World Map (low-resolution SVG), CountUpNumber(), MarketIcon(), MarketSize(), MetricCard(), LtvBar(), PersonaDonut(), Personas() (+9 more)

### Community 1 - "SteerByWire"
Cohesion: 0.11
Nodes (11): e-Pod Blurred Pre-Reveal Frame, e-Pod Silhouette (transparent PNG), Desert Sand Ground Plate, Steer-by-Wire Comparison Diagram, CrabDiagram(), CrabModeBlock(), SteerByWire(), CrabMode (+3 more)

### Community 2 - "Site Architecture & Design Principles"
Cohesion: 0.06
Nodes (12): 1. Create a database, 2. Local development, 3. Production, 4. Reading the responses, Feedback capture — setup, Notes, What is stored, Jedlik Motors Interactive Pitchdeck (+4 more)

### Community 3 - "Competitor Set & Positioning"
Cohesion: 0.13
Nodes (14): Gensol Ezio (micro 4-wheel EV hatchback), Gensol Ezio - WebP variant, Lit Motors C-1 (self-balancing enclosed 2-wheeler), Lit Motors C-1 - WebP variant, MG Comet EV (micro 4-wheel quadricycle), MG Comet EV - WebP variant, PMV EaS-E (micro 3-wheel quadricycle), PMV EaS-E - WebP variant (+6 more)

### Community 4 - "jedlikData.ts"
Cohesion: 0.09
Nodes (21): BuildingEPod(), B2BFeature, buildPhotos, buildProofChips, CommuterNeed, EngineeringPillar, feedbackCopy, FlywheelStep (+13 more)

### Community 5 - "Commuter Needs Taxonomy"
Cohesion: 0.25
Nodes (10): Ride Comfort, Smart Dashboard, Energy Efficiency, No Helmet Burden, Easy Maneuverability, Easy Parking, Quick Pickup / Acceleration, Top Speed (+2 more)

### Community 6 - "Prototype Build & Fabrication"
Cohesion: 0.25
Nodes (7): Drivetrain Road Test (driver in bare chassis on public road), Small-Scale Drivetrain Component Test Rig (blue chassis, two motors, electronics), Front Suspension Sub-Assembly with Seat (workshop, chain hoist), Aluminum Body Panel Fabrication (sheet-metal shell formed over frame), Tubular Chassis Frame Welding (two engineers fitting bare tube skeleton), Completed Prototype Road Validation (black enclosed body, windshield, road wheels), Team Assembly Workshop Session (three engineers on yellow/red chassis)

### Community 7 - "Brand Identity & Navigation"
Cohesion: 0.19
Nodes (10): Jedlik Apple Touch Icon, Jedlik Wordmark (Light), Jedlik Wordmark (Dark), Jedlik Logo Lockup with Tagline, Jedlik Wordmark Compact (Light), Jedlik Wordmark Compact (Dark), Jedlik Wordmark Lockup (PNG), Jedlik Uploaded Logo (Legacy) (+2 more)

### Community 8 - "layout.tsx"
Cohesion: 0.12
Nodes (12): bodyFont, displayFont, Font Setup (Space Grotesk + Inter), headlineFont, labelFont, metadata, RootLayout(), tamilFont (+4 more)

### Community 10 - "detail/page.tsx"
Cohesion: 0.06
Nodes (51): DataTable(), DetailPage(), isFounder(), metadata, Note(), Section(), SectionPages(), next@^14.2.18 (+43 more)

### Community 11 - "Team Section"
Cohesion: 0.12
Nodes (12): Muthuram (Team Member Portrait), Nishanthraj (Team Member Portrait), Raguram (Team Member Portrait), Shankar (Team Member Portrait), Srikanthan (Team Member Portrait), Swathi (Team Member Portrait), Muthuram B, Nishanthraj GV (+4 more)

### Community 12 - "optimize-pdf.js"
Cohesion: 0.14
Nodes (13): pdf-lib@^1.17.1, pdf-lib, fs, path, path, { PDFDocument }, countPages(), { execFileSync } (+5 more)

### Community 13 - "Supporters in Closing Section"
Cohesion: 0.29
Nodes (6): Anna Incubator, DPIIT Startup India, DST NIDHI PRAYAS, EDII-TN, MAARG, Startup India Seed Fund Scheme

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (38): dependencies, framer-motion@^11.11.17, lucide-react@^0.462.0, @neondatabase/serverless@^1.1.0, react@^18.3.1, react-dom@^18.3.1, devDependencies, autoprefixer@^10.4.20 (+30 more)

### Community 15 - "Feedback.tsx"
Cohesion: 0.17
Nodes (21): framer-motion, react, Feedback(), handleEmail(), handleVote(), Step, Vote, InvestButton() (+13 more)

### Community 16 - "app/page.tsx"
Cohesion: 0.13
Nodes (15): EconomicsOps(), PhysicalAI(), PostMortem(), Problem(), ScrollReveal(), Traction(), WhyNow(), economicsColumns (+7 more)

### Community 17 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 18 - "IconStats.tsx"
Cohesion: 0.19
Nodes (18): BurnIcon(), ComfortIcon(), CostIcon(), ErgonomicsIcon(), generalIcons, HelmetIcon(), IconFn, IncidentIcon() (+10 more)

### Community 19 - "SpecVisuals.tsx"
Cohesion: 0.17
Nodes (19): AutonomousIcon(), BatteryIcon(), BoltIcon(), CabinIcon(), CategoryIcon(), GaugeIcon(), GlobeIcon(), IconProps (+11 more)

### Community 20 - "route.ts"
Cohesion: 0.21
Nodes (15): clientIp(), dynamic, hits, POST(), rateLimited(), runtime, RFC-5322, db() (+7 more)

### Community 23 - "useFitScale.ts"
Cohesion: 0.43
Nodes (5): SnapSection(), computeFitScale(), FitScaleState, MIN_SCALE, useFitScale()

### Community 24 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, framework, installCommand, outputDirectory

### Community 25 - "Q: Why does the Footer close component bridge five separate communities - product, brand, hero, institutional backing and supporters - more than any other node except the page root?"
Cohesion: 0.50
Nodes (3): Answer, Q: Why does the Footer close component bridge five separate communities - product, brand, hero, institutional backing and supporters - more than any other node except the page root?, Source Nodes

### Community 34 - "ref_fs"
Cohesion: 0.15
Nodes (8): fs, puppeteer, fs, puppeteer, fs, puppeteer, fs, puppeteer

### Community 35 - "ref_path"
Cohesion: 0.22
Nodes (6): fs, path, puppeteer, fs, path, puppeteer

### Community 51 - "puppeteer-core"
Cohesion: 0.14
Nodes (9): puppeteer-core@^25.16.0, puppeteer-core, puppeteer, puppeteer, puppeteer, height, puppeteer, width (+1 more)

### Community 53 - "Part 1: Main Deck (`/`) — 14-Section Structure & Exact Copy"
Cohesion: 0.08
Nodes (25): Block 09A — Institutional Pull, Block 09B — Zero-CAC Organic Demand (Keep Existing Comment Photos), Block 09C — Earned Media (Keep All 10 Existing Clickable Media Article Links), Claude Code Execution Spec: Update `pitch.jedlik.in` (Main Deck + `/detail`), Guardrails & Preservation Rules, Instructions for Claude Code, Keep & Update in `/detail`, Part 1: Main Deck (`/`) — 14-Section Structure & Exact Copy (+17 more)

### Community 55 - "shots.js"
Cohesion: 0.50
Nodes (3): fs, path, puppeteer

### Community 56 - "Home"
Cohesion: 0.27
Nodes (6): Home(), TeamForces(), commuterNeeds, founders, mentors, teamHighlight

### Community 57 - "Footer (close) component"
Cohesion: 0.36
Nodes (5): Composite Supporter Logos Strip, Footer (close) component, close, contactInfo, supporters

### Community 58 - "framer-motion"
Cohesion: 0.47
Nodes (4): ValidationCollage(), Validation(), validationHighlights, ValidationTile

### Community 59 - "Positioning Section"
Cohesion: 0.22
Nodes (7): Gensol EV/Ezio, Lit Motors C-1, MG Comet, PMV Eas-E, Sina Version-E, T-Shell Bad Boy, Wings Robin

### Community 60 - "B2BFleet.tsx"
Cohesion: 0.29
Nodes (6): B2BFleet(), Block(), b2bFeatures, b2bFleet, platformSpecs, rearModules

### Community 61 - "compress-image.js"
Cohesion: 0.50
Nodes (3): fs, path, puppeteer

### Community 62 - "measure-type.js"
Cohesion: 0.50
Nodes (3): fs, path, puppeteer

### Community 63 - "MediaCoverage.tsx"
Cohesion: 0.50
Nodes (4): MediaCoverage(), Tile(), mediaCoverage, MediaCoverageItem

### Community 64 - "check-overflow.js"
Cohesion: 0.50
Nodes (3): height, puppeteer, width

### Community 65 - "shot-hero.js"
Cohesion: 0.50
Nodes (3): fs, path, puppeteer

### Community 66 - "Wedge.tsx"
Cohesion: 0.50
Nodes (3): COLUMNS, Wedge(), wedgePhases

## Ambiguous Edges - Review These
- `RoadmapScrolly()` → `Tubular Chassis Frame Welding (two engineers fitting bare tube skeleton)`  [AMBIGUOUS]
  public/assets/build-5.jpg · relation: references
- `Lit Motors C-1 (self-balancing enclosed 2-wheeler)` → `PMV EaS-E (micro 3-wheel quadricycle)`  [AMBIGUOUS]
  public/assets/rival-lit-motors-c1.png · relation: semantically_similar_to
- `Jedlik Wordmark (Light)` → `Jedlik Uploaded Logo (Legacy)`  [AMBIGUOUS]
  public/assets/logo-uploaded.png · relation: references

## Knowledge Gaps
- **46 isolated node(s):** `RFC-5322`, `Muthuram B`, `Nishanthraj GV`, `Raguram SK`, `Shankar Subramanian` (+41 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 277 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `framer-motion` connect `Feedback.tsx` to `Market Sizing & Funding Roadmap`, `SteerByWire`, `Wedge.tsx`, `jedlikData.ts`, `layout.tsx`, `detail/page.tsx`, `package.json`, `app/page.tsx`, `IconStats.tsx`, `SpecVisuals.tsx`, `ProductReveal`, `Home`, `Footer (close) component`, `framer-motion`, `B2BFleet.tsx`, `MediaCoverage.tsx`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `Home()` (e.g. with `buildPhotos` and `close`) actually correct?**
  _`Home()` has 16 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-5322`, `Muthuram B`, `Nishanthraj GV` to the rest of the system?**
  _46 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Market Sizing & Funding Roadmap` be split into smaller, more focused modules?**
  _Cohesion score 0.07179487179487179 - nodes in this community are weakly interconnected._
- **Why does `puppeteer-core` connect `puppeteer-core` to `check-overflow.js`, `shot-hero.js`, `ref_fs`, `check-overlap.js`, `ref_path`, `_video.js`, `optimize-pdf.js`, `package.json`, `shots.js`, `compress-image.js`, `measure-type.js`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `RoadmapScrolly()` and `Tubular Chassis Frame Welding (two engineers fitting bare tube skeleton)`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._
- **What is the exact relationship between `Lit Motors C-1 (self-balancing enclosed 2-wheeler)` and `PMV EaS-E (micro 3-wheel quadricycle)`?**
  _Edge tagged AMBIGUOUS (relation: semantically_similar_to) - confidence is low._