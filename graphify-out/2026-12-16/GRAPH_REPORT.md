# Graph Report - pitchdeck  (2026-12-16)

## Corpus Check
- 63 files · ~52,224 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .log 3, (none) 1, .ico 1)

## Summary
- 614 nodes · 1059 edges · 49 communities (22 shown, 27 thin omitted)
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 180 edges (avg confidence: 0.84)
- Token cost: 332,541 input · 46,122 output

## Graph Freshness
- Built from commit: `f952be17`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Market Sizing & Funding Roadmap
- E-Pod Product & Steer-by-Wire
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
- puppeteer-core
- Supporters in Closing Section
- package.json
- Feedback.tsx
- Product Reveal Narrative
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
- React Strict Mode Setting
- Next.js Type References
- Marquee Keyframe Animation

## God Nodes (most connected - your core abstractions)
1. `Home()` - 37 edges
2. `framer-motion` - 27 edges
3. `DetailPage()` - 21 edges
4. `react` - 19 edges
5. `QuadrantChart component` - 16 edges
6. `compilerOptions` - 16 edges
7. `Svg()` - 15 edges
8. `MarketSize component` - 14 edges
9. `SteerByWire section component with CrabDiagram subcomponent` - 14 edges
10. `Svg()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Tubular Chassis Frame Welding (two engineers fitting bare tube skeleton)` --references--> `RoadmapScrolly component`  [AMBIGUOUS]
  public/assets/build-5.jpg → src/components/RoadmapScrolly.tsx
- `Close Section` --implements--> `Footer (close) component`  [INFERRED]
  docs/superpowers/specs/2026-08-05-jedlik-pitchdeck-design.md → src/components/Footer.tsx
- `Footer (close) component` --references--> `Jedlik Wordmark (Light)`  [INFERRED]
  src/components/Footer.tsx → public/assets/logo.svg
- `Drivetrain Road Test (driver in bare chassis on public road)` --references--> `Hero section component`  [INFERRED]
  public/assets/build-1.jpg → src/components/Hero.tsx
- `Urban Street Pencil Sketch (SE Asian city)` --references--> `Hero section component`  [INFERRED]
  public/assets/street-sketch.png → src/components/Hero.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Competitive Positioning Quadrant (comfort vs maneuverability)** — src_data_jedlikdata_quadrantpoints, jedlik_concept_competitor_set, jedlik_concept_epod [INFERRED 0.85]
- **Phased Funding Roadmap with Valuation Trajectory** — src_data_jedlikdata_roadmap, jedlik_concept_roadmap_phases, jedlik_concept_market_sizing [INFERRED 0.85]
- **Three-Persona Market Segmentation** — src_data_jedlikdata_personas, jedlik_concept_commuter_needs, jedlik_concept_india_market, jedlik_concept_market_sizing [INFERRED 0.85]
- **brand export reused across hero, nav, footer for wordmark/year** — src_components_hero_hero, src_components_nav_nav, src_components_footer_footer, src_data_jedlikdata_brand [EXTRACTED 1.00]
- **whileInView staggered fade-up reveal (delay = i * 0.04-0.08) shared across all five sections** — src_components_teamforces_teamforces, src_components_personas_personas, src_components_quadrantchart_quadrantchart, src_components_marketsize_marketsize, src_components_roadmapscrolly_roadmapscrolly [EXTRACTED 0.95]
- **Isolated mobile horizontal-scroll container using overflow-x:auto + overflow-y:hidden + [touch-action:pan-y_pan-x]** — src_components_teamforces_teamforces, src_components_roadmapscrolly_roadmapscrolly [EXTRACTED 0.95]
- **Strict red (#E5091E) / black / paper palette consistently applied across all analytical sections** — src_components_marketsize_marketsize, src_components_quadrantchart_quadrantchart, src_components_personas_personas, src_components_roadmapscrolly_roadmapscrolly, src_components_teamforces_teamforces [INFERRED 0.85]
- **Eleven-Beat Continuous Investor Narrative** — spec_title_section, spec_needs_section, spec_positioning_section, spec_team_section, spec_funding_section, spec_tease_section, spec_reveal_section, spec_technology_section, spec_market_section, spec_customers_section, spec_close_section [EXTRACTED 1.00]
- **Pitchdeck Visual Token System** — spec_crimson, spec_crimson_deep, spec_navy, spec_mist_gradient, spec_paper, spec_lime, spec_ink, spec_poppins, spec_dm_sans, spec_logo_lockup, spec_year_marker_2026, spec_question_mark_silhouette [EXTRACTED 1.00]
- **Steering Technology Demonstration** — spec_technology_section, spec_steer_by_wire, spec_crab_walk_steering, spec_front_wheel_drive_mode, spec_circle_mode, spec_glide_mode [EXTRACTED 1.00]
- **Jedlik Wordmark Family (Light + Dark)** — public_assets_logo, public_assets_logo_dark, public_assets_logo_mark, public_assets_logo_mark_dark [EXTRACTED 1.00]
- **Jedlik Full Lockup Variants (with Tagline)** — public_assets_logo_lockup, public_assets_logo_png, public_apple_touch_icon [INFERRED 0.85]
- **Light / Dark Asset Pairings** — public_assets_logo, public_assets_logo_dark, public_assets_logo_mark, public_assets_logo_mark_dark, light_dark_theming [INFERRED 0.95]
- **Urban Mobility Visual Stage** — public_assets_street_sketch, public_assets_ground, ground_plate_composition, urban_commuter_context [INFERRED 0.75]
- **Market Geography Argument Stack** — public_assets_world_map, market_geography, src_components_marketsize_marketsize [INFERRED 0.85]
- **Sequential Jedlik Fabrication Sequence (frame -> suspension/drivetrain -> body -> road test)** — public_assets_build_5, public_assets_build_3, public_assets_build_1, public_assets_build_4, public_assets_build_6 [INFERRED 0.85]
- **Evidence Bundle for Working Prototype Validation** — public_assets_build_1, public_assets_build_6, jedlik_concept_road_testing, jedlik_concept_prototype_validation [INFERRED 0.85]
- **Engineering Milestones Demonstrated Across Build Photo Set** — jedlik_concept_chassis_fabrication, jedlik_concept_drivetrain_integration, jedlik_concept_body_panel_fabrication, jedlik_concept_prototype_validation, jedlik_concept_team_assembly [INFERRED 0.85]
- **Self-balancing enclosed two-wheeler competitive category** — public_assets_rival_lit_motors_c1, public_assets_rival_sina_version_e [INFERRED 0.90]
- **Micro 3-wheel city-pod competitive category** — public_assets_rival_pmv_ease, public_assets_rival_wings_robin, public_assets_rival_tshell_badboy [INFERRED 0.75]
- **Conventional micro-EV / L7e 4-wheel quadricycle category** — public_assets_rival_gensol_ezio, public_assets_rival_mg_comet [INFERRED 0.85]
- **Jedlik Founding Team** — public_assets_team_muthuram, public_assets_team_nishanthraj, public_assets_team_raguram, public_assets_team_shankar, public_assets_team_srikanthan, public_assets_team_swathi [INFERRED 0.75]
- **Urban Congestion Frustrations** — public_assets_needs_parking, public_assets_needs_maneuver, public_assets_needs_speed [INFERRED 0.75]
- **Two-Wheeler Pain Points Jedlik Solves** — public_assets_needs_weather, public_assets_needs_helmet, public_assets_needs_storage, public_assets_needs_parking [INFERRED 0.85]
- **Dynamic Ride Performance** — public_assets_needs_comfort, public_assets_needs_speed, public_assets_needs_pickup, public_assets_needs_efficiency [INFERRED 0.85]

## Communities (49 total, 27 thin omitted)

### Community 0 - "Market Sizing & Funding Roadmap"
Cohesion: 0.07
Nodes (14): World Map (low-resolution SVG), SIAM 2024, CountUpNumber(), MarketIcon(), MarketSize component, MetricCard(), LtvBar(), PersonaDonut() (+6 more)

### Community 1 - "E-Pod Product & Steer-by-Wire"
Cohesion: 0.11
Nodes (10): e-Pod Blurred Pre-Reveal Frame, e-Pod Silhouette (transparent PNG), Desert Sand Ground Plate, Steer-by-Wire Comparison Diagram, CrabDiagram subcomponent (SVG with mode-driven wheel rotation), CrabModeBlock subcomponent (diagram + mode label), SteerByWire section component with CrabDiagram subcomponent, jedlikData.CrabMode type export (+2 more)

### Community 2 - "Site Architecture & Design Principles"
Cohesion: 0.06
Nodes (12): 1. Create a database, 2. Local development, 3. Production, 4. Reading the responses, Feedback capture — setup, Notes, What is stored, Jedlik Motors Interactive Pitchdeck (+4 more)

### Community 3 - "Competitor Set & Positioning"
Cohesion: 0.09
Nodes (22): Gensol Ezio (micro 4-wheel EV hatchback), Gensol Ezio - WebP variant, Lit Motors C-1 (self-balancing enclosed 2-wheeler), Lit Motors C-1 - WebP variant, MG Comet EV (micro 4-wheel quadricycle), MG Comet EV - WebP variant, PMV EaS-E (micro 3-wheel quadricycle), PMV EaS-E - WebP variant (+14 more)

### Community 4 - "jedlikData.ts"
Cohesion: 0.05
Nodes (54): Home(), Urban Street Pencil Sketch (SE Asian city), Composite Supporter Logos Strip, framer-motion, Ányos Jedlik, B2BFleet(), Block(), BuildingEPod() (+46 more)

### Community 5 - "Commuter Needs Taxonomy"
Cohesion: 0.25
Nodes (10): Ride Comfort, Smart Dashboard, Energy Efficiency, No Helmet Burden, Easy Maneuverability, Easy Parking, Quick Pickup / Acceleration, Top Speed (+2 more)

### Community 6 - "Prototype Build & Fabrication"
Cohesion: 0.25
Nodes (7): Drivetrain Road Test (driver in bare chassis on public road), Small-Scale Drivetrain Component Test Rig (blue chassis, two motors, electronics), Front Suspension Sub-Assembly with Seat (workshop, chain hoist), Aluminum Body Panel Fabrication (sheet-metal shell formed over frame), Tubular Chassis Frame Welding (two engineers fitting bare tube skeleton), Completed Prototype Road Validation (black enclosed body, windshield, road wheels), Team Assembly Workshop Session (three engineers on yellow/red chassis)

### Community 7 - "Brand Identity & Navigation"
Cohesion: 0.44
Nodes (8): Jedlik Apple Touch Icon, Jedlik Wordmark (Light), Jedlik Wordmark (Dark), Jedlik Logo Lockup with Tagline, Jedlik Wordmark Compact (Light), Jedlik Wordmark Compact (Dark), Jedlik Wordmark Lockup (PNG), Jedlik Uploaded Logo (Legacy)

### Community 8 - "layout.tsx"
Cohesion: 0.17
Nodes (8): bodyFont, displayFont, Font Setup (Space Grotesk + Inter), headlineFont, labelFont, metadata, RootLayout(), tamilFont

### Community 10 - "detail/page.tsx"
Cohesion: 0.05
Nodes (58): DetailPage(), isFounder(), metadata, Note(), Section(), SectionPages(), Stat(), next@^14.2.18 (+50 more)

### Community 11 - "Team Section"
Cohesion: 0.09
Nodes (12): Muthuram (Team Member Portrait), Nishanthraj (Team Member Portrait), Raguram (Team Member Portrait), Shankar (Team Member Portrait), Srikanthan (Team Member Portrait), Swathi (Team Member Portrait), Muthuram B, Nishanthraj GV (+4 more)

### Community 12 - "puppeteer-core"
Cohesion: 0.05
Nodes (37): pdf-lib@^1.17.1, pdf-lib, puppeteer-core, fs, puppeteer, fs, path, puppeteer (+29 more)

### Community 13 - "Supporters in Closing Section"
Cohesion: 0.29
Nodes (6): Anna Incubator, DPIIT Startup India, DST NIDHI PRAYAS, EDII-TN, MAARG, Startup India Seed Fund Scheme

### Community 14 - "package.json"
Cohesion: 0.06
Nodes (39): dependencies, framer-motion@^11.11.17, lucide-react@^0.462.0, @neondatabase/serverless@^1.1.0, react@^18.3.1, react-dom@^18.3.1, devDependencies, autoprefixer@^10.4.20 (+31 more)

### Community 15 - "Feedback.tsx"
Cohesion: 0.22
Nodes (19): Feedback(), handleEmail(), handleVote(), Step, Vote, InvestButton(), handleSubmit(), Step (+11 more)

### Community 17 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 18 - "IconStats.tsx"
Cohesion: 0.20
Nodes (17): BurnIcon(), ComfortIcon(), CostIcon(), ErgonomicsIcon(), generalIcons, HelmetIcon(), IconFn, IncidentIcon() (+9 more)

### Community 19 - "SpecVisuals.tsx"
Cohesion: 0.20
Nodes (16): AutonomousIcon(), BatteryIcon(), BoltIcon(), CategoryIcon(), GaugeIcon(), GlobeIcon(), IconProps, PatentIcon() (+8 more)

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

## Ambiguous Edges - Review These
- `RoadmapScrolly component` → `Tubular Chassis Frame Welding (two engineers fitting bare tube skeleton)`  [AMBIGUOUS]
  public/assets/build-5.jpg · relation: references
- `Jedlik Wordmark (Light)` → `Jedlik Uploaded Logo (Legacy)`  [AMBIGUOUS]
  public/assets/logo-uploaded.png · relation: references
- `Lit Motors C-1 (self-balancing enclosed 2-wheeler)` → `PMV EaS-E (micro 3-wheel quadricycle)`  [AMBIGUOUS]
  public/assets/rival-lit-motors-c1.png · relation: semantically_similar_to

## Knowledge Gaps
- **46 isolated node(s):** `RFC-5322`, `Next.js Config (reactStrictMode)`, `Next.js Type References`, `Tailwind Config (strict B/W/R theme)`, `Marquee Keyframe Animation` (+41 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 234 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **27 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `framer-motion` connect `jedlikData.ts` to `Market Sizing & Funding Roadmap`, `E-Pod Product & Steer-by-Wire`, `detail/page.tsx`, `package.json`, `Feedback.tsx`, `IconStats.tsx`, `SpecVisuals.tsx`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Are the 17 inferred relationships involving `Home()` (e.g. with `Build Photo Gallery` and `Closing Copy`) actually correct?**
  _`Home()` has 17 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-5322`, `Next.js Config (reactStrictMode)`, `Next.js Type References` to the rest of the system?**
  _46 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Market Sizing & Funding Roadmap` be split into smaller, more focused modules?**
  _Cohesion score 0.07017543859649122 - nodes in this community are weakly interconnected._
- **Why does `puppeteer-core` connect `puppeteer-core` to `package.json`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `RoadmapScrolly component` and `Tubular Chassis Frame Welding (two engineers fitting bare tube skeleton)`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._
- **What is the exact relationship between `Jedlik Wordmark (Light)` and `Jedlik Uploaded Logo (Legacy)`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._