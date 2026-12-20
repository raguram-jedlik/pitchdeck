# Graph Report - pitchdeck  (2026-12-20)

## Corpus Check
- 82 files · ~68,418 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .log 3, (none) 1, .ico 1)

## Summary
- 1043 nodes · 1689 edges · 91 communities (75 shown, 16 thin omitted)
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 286 edges (avg confidence: 0.83)
- Token cost: 961,536 input · 46,122 output

## Graph Freshness
- Built from commit: `47823112`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Market Size UI & Persona Metrics
- Steer-By-Wire & Crab-Walk Engineering
- Investor Feedback Setup Guide
- Competitor Set & Positioning
- Slide-by-Slide Implementation Spec
- Commuter Needs Taxonomy
- Prototype Build & Fabrication
- Brand Identity & Navigation
- Fonts, Tailwind Tokens & Layout
- Anna Incubator (SVG wordmark)
- detail/page.tsx
- Founding Team Portraits
- PDF Export Toolchain
- Deck Composition & Feedback Guide
- Dependencies & Package Scripts
- Investor Feedback Widget
- Main Deck Sections & Components
- TypeScript Build Configuration
- Icon System — Generic Metrics
- Icon System — Vehicle Specs
- PostMortem.tsx
- Traction: Endorsers & Use Cases
- Vercel Deployment Config
- Q: Why does the Footer close component bridge five separate communities - product, brand, hero, institutional backing and supporters - more than any other node except the page root?
- next.config.js
- e-Pod Reveal Frame (dark/blank)
- Patent, Logos & Media Assets
- ref_fs
- ref_path
- e-POD Feature Set & Renders
- Student Build Photos & Drivetrain
- Main Deck: 14 Sections & Engineering
- Prototype Assembly Photos
- Launch Emails & LinkedIn Trail
- e-POD Prototype & Production Renders
- e-POD product
- Government Startup Support Logos
- Deck Update Spec & Verification
- Regulatory, Homologation & Risk
- Narrative Beats & Reveal Spine
- Press Coverage & Founder Portraits
- Institutional Endorsement Posts
- Founders, Mentors & Cap Table
- Modular B2B Platform & Appendix
- Puppeteer Audit Scripts
- Colour Tokens & Reveal Callouts
- Deck Section Outline
- Motion Primitives (RevealText, ScaleIn, CountUp, DrawSVG, StickyTrack)
- shots.js
- route.ts
- Site Architecture & Design Principles
- dependencies
- Market Funnel & Personas
- react
- Funding Ask & Roadmap
- Jedlik Motors Pitch Deck (`pitch.jedlik.in`) — Autonomous Docking Slide Spec for Claude Code
- MediaCoverage.tsx
- check-overflow.js
- shot-hero.js
- jedlikData.ts
- Reveal Mechanics & Steer Diagrams
- Institutional Pull & Earned Media
- Market Size & Global Expansion
- Motion Rules & Scroll Animation
- Physical AI Data Flywheel
- Asset Pipeline & Performance Budget
- EV Update Media
- Varun at TN Startup Summit (event photograph)
- Question Mark e-POD Icon
- shot.js
- productSpecs
- Team Portrait - Shankar
- Red-Rim Steering Wheel
- Next.js ambient type references
- Muthuram Team Member Portrait
- Shankar Team Member Portrait
- scripts
- useFitScale.ts
- Docking.tsx
- check-containment.js
- compress-image.js
- Home
- tailwindcss
- _video.js

## God Nodes (most connected - your core abstractions)
1. `Home()` - 40 edges
2. `sectionCopy` - 37 edges
3. `framer-motion` - 34 edges
4. `puppeteer-core` - 23 edges
5. `Slide-by-Slide Implementation Spec` - 20 edges
6. `DetailPage()` - 19 edges
7. `react` - 19 edges
8. `Svg()` - 17 edges
9. `Svg()` - 16 edges
10. `compilerOptions` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Steer-by-Wire Comparison Diagram` --references--> `SteerByWire()`  [INFERRED]
  public/assets/steer-by-wire.png → src/components/SteerByWire.tsx
- `Urban Street Pencil Sketch (SE Asian city)` --references--> `Hero()`  [INFERRED]
  public/assets/street-sketch.png → src/components/Hero.tsx
- `Completed Prototype Road Validation (black enclosed body, windshield, road wheels)` --references--> `ProductReveal()`  [INFERRED]
  public/assets/build-6.jpg → src/components/ProductReveal.tsx
- `World Map (low-resolution SVG)` --references--> `MarketSize()`  [INFERRED]
  public/assets/world-map.svg → src/components/MarketSize.tsx
- `Tubular Chassis Frame Welding (two engineers fitting bare tube skeleton)` --references--> `RoadmapScrolly()`  [AMBIGUOUS]
  public/assets/build-5.jpg → src/components/RoadmapScrolly.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Propulsion and Control Wiring System** — public_assets_build_12_wiring_harness, public_assets_build_12_dc_motor, public_assets_build_12_electronic_speed_controller, public_assets_build_12_battery_pack [EXTRACTED 1.00]
- **Assembled Student Vehicle with Open Butterfly Doors** — public_assets_build_13_student_built_electric_vehicle, public_assets_build_13_butterfly_door_body, public_assets_build_13_red_steering_wheel, public_assets_build_13_suspension_and_wheel [EXTRACTED 1.00]
- **Front Fascia: Light Bar, Body Shell and Suspension** — public_assets_build_15_front_vehicle_view, public_assets_build_15_red_led_light_bar, public_assets_build_15_taped_body_panel, public_assets_build_15_suspension_shock_absorber, public_assets_build_15_wheel_and_tyre [EXTRACTED 1.00]
- **Build 16 hand-built prototype components** — public_assets_build_16_handbuilt_prototype, public_assets_build_16_independent_wheel_suspension, public_assets_build_16_single_saddle_seat, public_assets_build_16_black_canopy_spine, public_assets_build_16_unpainted_body_shell [EXTRACTED 1.00]
- **Crab Walk Steering EPOD System** — public_assets_images_ip_patent_thumb_crab_walk_steering_epod, public_assets_documents_ip_patent_crab_walk_steering_mechanism, public_assets_documents_ip_patent_epod [EXTRACTED 1.00]
- **E-POD Reveal Feature Set** — public_assets_epod_reveal_mobile_epod_vehicle, public_assets_epod_reveal_mobile_200km_range, public_assets_epod_reveal_mobile_top_speed_120_kmh, public_assets_epod_reveal_mobile_fully_enclosed, public_assets_epod_reveal_mobile_airbags, public_assets_epod_reveal_mobile_air_conditioning, public_assets_epod_reveal_mobile_pushback_seats [EXTRACTED 1.00]
- **E-Pod Reveal Feature Callout Set** — public_assets_epod_reveal_uploaded_epod_vehicle_reveal, public_assets_epod_reveal_mobile_airbags, public_assets_epod_reveal_mobile_air_conditioning, public_assets_epod_reveal_mobile_top_speed_120_kmh, public_assets_epod_reveal_uploaded_fully_enclosed, public_assets_epod_reveal_mobile_200km_range, public_assets_epod_reveal_mobile_pushback_seats [EXTRACTED 1.00]
- **Jedlik Brand Identity Assets** — public_assets_logo_cropped_jedlik_logo, public_assets_logo_cropped_redefine_the_class, public_assets_logo_cropped_jedlik_wordmark_lockup [EXTRACTED 1.00]
- **Jedlik brand presentation: logo, tagline and EV concept renders** — public_assets_media_foundervox_article_jedlik_brand, public_assets_media_foundervox_article_jedlik_tagline, public_assets_media_foundervox_article_jedlik_ev_renders [EXTRACTED 1.00]
- **Pitchdeck Site Architecture Layers** — docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_architecture, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_content_in_data, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_animation_in_motion_components, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_motion_primitives, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_ui_components, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_progress_rail [EXTRACTED 1.00]
- **Motion Ruleset** — docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_motion_rules, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_one_lenis_instance, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_sticky_over_pin, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_reduced_motion, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_nothing_hidden_without_trigger [EXTRACTED 1.00]
- **Jedlik Pitchdeck Narrative Beats** — docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_section_title, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_section_needs, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_section_positioning, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_section_team, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_section_funding, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_section_tease, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_section_reveal, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_section_tech, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_section_market, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_section_customers, docs_superpowers_specs_2026_08_05_jedlik_pitchdeck_design_section_close [EXTRACTED 1.00]
- **Jedlik Wordmark Family (Light + Dark)** — public_assets_logo, public_assets_logo_dark, public_assets_logo_mark, public_assets_logo_mark_dark [EXTRACTED 1.00]
- **Fleet and public-service use cases named by a LinkedIn commenter** — public_assets_validation_linkedin_10_nikhilgangamkote, public_assets_validation_linkedin_10_comment_use_cases, police_patrol_application, delivery_fleet_application, micro_ambulance_application [EXTRACTED 1.00]
- **Independent LinkedIn endorsers of the Jedlik Motors launch post** — public_assets_validation_linkedin_8_nitin_shrivastava, public_assets_validation_linkedin_8_comment_traffic_pollution, public_assets_validation_linkedin_8_dnyanesh_ramesh_rahane, public_assets_validation_linkedin_8_comment_need_of_hour, public_assets_validation_linkedin_8_shashidar_rao_k_p, public_assets_validation_linkedin_8_comment_market_by_storm [EXTRACTED 1.00]
- **Patent Grant Record 596007** — public_assets_documents_ip_patent_patent_certificate, public_assets_documents_ip_patent_patent_no_596007, public_assets_documents_ip_patent_application_no_202541011348, public_assets_documents_ip_patent_jedlik_motors_private_limited, public_assets_documents_ip_patent_patent_office_government_of_india, public_assets_documents_ip_patent_controller_of_patents [EXTRACTED 1.00]
- **Bolt-On Rear Module Family** — pitch_jedlik_update_spec_section_10_modular_platform, pitch_jedlik_update_spec_modular_rear_modules, pitch_jedlik_update_spec_module_a_campus_shuttle, pitch_jedlik_update_spec_module_b_dry_cargo, pitch_jedlik_update_spec_module_c_cold_chain [EXTRACTED 1.00]
- **Founder & Mentor Ecosystem** — pitch_jedlik_update_spec_section_13_team, pitch_jedlik_update_spec_team, pitch_jedlik_update_spec_raguram_sk, pitch_jedlik_update_spec_muthuram_b, pitch_jedlik_update_spec_nishanthraj_gv, pitch_jedlik_update_spec_iit_madras_mentors [EXTRACTED 1.00]
- **Electrical and drivetrain integration work on the prototype** — public_assets_build_8_electronics_wiring_test, public_assets_build_11_power_wiring_harness, public_assets_build_11_drivetrain_steering_linkage, public_assets_build_10_hanging_drive_unit [INFERRED 0.75]
- **E-POD Lifestyle Hero Imagery** — public_assets_epod_misty_desert_desert_hero_shot, public_assets_epod_reveal_poster_sunset_highway_hero, public_assets_epod_reveal_mobile_reveal_poster, public_assets_epod_fleet_config_cutaway_fleet_configuration [INFERRED 0.75]
- **epod vehicle program (prototype to production renders)** — public_assets_build_16_handbuilt_prototype, public_assets_epod_b2b_render_cad_render, public_assets_epod_desert_bg_desert_scene [INFERRED 0.75]
- **External LinkedIn Validation Endorsements** — public_assets_validation_linkedin_1_arpit_soni_linkedin_post, public_assets_validation_linkedin_2_ravi_chandra_indurti_linkedin_post, public_assets_supporters_startup_tn_startup_tn [INFERRED 0.75]
- **Jedlik Founding Team** — public_assets_team_nishanthraj, public_assets_team_raguram, public_assets_team_srikanthan, public_assets_team_swathi [INFERRED 0.75]
- **Micro 3-wheel city-pod competitive category** — public_assets_rival_pmv_ease, public_assets_rival_wings_robin, public_assets_rival_tshell_badboy [INFERRED 0.75]
- **India two-wheeler commuting market thesis voiced by interested parties** — public_assets_validation_linkedin_14_metro_markets, public_assets_validation_linkedin_16_india_first_comment, public_assets_validation_mail_9_autonomous_two_wheeler_vision [INFERRED 0.75]
- **External LinkedIn feedback on the e-POD MVP, protection value and pricing** — public_assets_validation_linkedin_3_mvp_to_production, public_assets_validation_linkedin_4_epod, public_assets_validation_linkedin_5_positive_endorsement, public_assets_validation_linkedin_6_price_is_key, public_assets_validation_linkedin_3_roof_protection [INFERRED 0.75]
- **Urban Congestion Frustrations** — public_assets_needs_parking, public_assets_needs_maneuver, public_assets_needs_speed [INFERRED 0.75]
- **Press and media coverage of the EV startup founder and product** — public_assets_media_ev_update_ev_update_media, public_assets_media_startup_news_tamil_startup_news_tamil, public_assets_media_foundervox_article_foundervox_article, public_assets_media_startuppedia_article_startuppedia_article [INFERRED 0.75]
- **Riveted tubular frame structure of the prototype** — public_assets_build_9_canopy_frame, public_assets_build_9_four_wheel_chassis, public_assets_build_10_chassis_frame_assembly, public_assets_build_8_riveted_aluminium_panels [INFERRED 0.75]
- **Startup Support / Incubator Ecosystem Logos used as deck supporters** — public_assets_supporters_anna_incubator_anna_incubator, public_assets_supporters_maarg_maarg, public_assets_supporters_nidhi_prayas_nidhi_prayas, public_assets_supporters_startup_india_dpiit_dpiit [INFERRED 0.75]
- **Urban Mobility Visual Stage** — public_assets_street_sketch, public_assets_ground, ground_plate_composition, urban_commuter_context [INFERRED 0.75]
- **Documentation set of the vehicle prototype build** — public_assets_build_8_image, public_assets_build_9_image, public_assets_build_10_image, public_assets_build_11_image, public_assets_build_9_vehicle_prototype [INFERRED 0.75]
- **Deck Brand Chrome Triad** — src_components_hero_hero, src_components_nav_nav, src_components_footer_footer [INFERRED 0.85]
- **Engineering Milestones Demonstrated Across Build Photo Set** — jedlik_concept_chassis_fabrication, jedlik_concept_drivetrain_integration, jedlik_concept_body_panel_fabrication, jedlik_concept_prototype_validation, jedlik_concept_team_assembly [INFERRED 0.85]
- **E-POD Climate-Controlled Cargo Zoning** — public_assets_epod_fleet_config_integrated_climate_control_system, public_assets_epod_fleet_config_secure_cargo_hold_multizone, public_assets_epod_fleet_config_heated_parcels, public_assets_epod_fleet_config_thermally_insulated_rack_cold, public_assets_epod_fleet_config_refrigerated_parcels [INFERRED 0.85]
- **epod production design language (enclosed pod, covered wheels, arched glazing)** — public_assets_epod_b2b_render_cad_render, public_assets_epod_desert_bg_desert_scene, public_assets_epod_b2b_render_enclosed_wheel_arch, public_assets_epod_desert_bg_closed_hubcaps, public_assets_epod_b2b_render_black_roof_arch, public_assets_epod_desert_bg_glass_canopy [INFERRED 0.85]
- **Sequential Jedlik Fabrication Sequence (frame -> suspension/drivetrain -> body -> road test)** — public_assets_build_5, public_assets_build_3, public_assets_build_1, public_assets_build_4, public_assets_build_6 [INFERRED 0.85]
- **Footer close section bridges five communities (brand, hero, institutional, supporters, product)** — graphify_out_memory_query_20260807_124434_why_does_the_footer_close_component_bridge_five_se_footer_close_component, graphify_out_memory_query_20260807_124434_why_does_the_footer_close_component_bridge_five_se_brand_identity, graphify_out_memory_query_20260807_124434_why_does_the_footer_close_component_bridge_five_se_build_photo_gallery, graphify_out_memory_query_20260807_124434_why_does_the_footer_close_component_bridge_five_se_supporters_incubators, graphify_out_memory_query_20260807_124434_why_does_the_footer_close_component_bridge_five_se_institutional_credibility, graphify_out_memory_query_20260807_124434_why_does_the_footer_close_component_bridge_five_se_jedlik_wordmark, graphify_out_memory_query_20260807_124434_why_does_the_footer_close_component_bridge_five_se_steerbywire_component [INFERRED 0.85]
- **Conventional micro-EV / L7e 4-wheel quadricycle category** — public_assets_rival_gensol_ezio, public_assets_rival_mg_comet [INFERRED 0.85]
- **Investor feedback capture flow (setup, storage, schema, retrieval, session join key)** — docs_feedback_capture_setup, docs_feedback_database_url, docs_feedback_feedback_table, docs_feedback_response_queries, docs_feedback_one_row_per_intent, docs_feedback_session_id, docs_feedback_privacy_policy [INFERRED 0.85]
- **Sequenced commercial wedge: wedge phases, funding roadmap, unit economics and first buyers** — src_data_jedlikdata_wedgephases, src_data_jedlikdata_roadmap, src_data_jedlikdata_economicscolumns, src_data_jedlikdata_fundingask, src_data_jedlikdata_institutionalwedge, src_data_jedlikdata_tractionsignals [INFERRED 0.85]
- **Jedlik EV Program: Prototype, Render, and Design Concept** — public_assets_media_efu_article_efu_ev_prototype, public_assets_media_efu_article_iterative_prototype_build, public_assets_media_entrackr_article_jedlik_ev_render, public_assets_media_entrackr_article_jedlik_ev_design_concept [INFERRED 0.85]
- **Jedlik Full Lockup Variants (with Tagline)** — public_assets_logo_lockup, public_assets_logo_png, public_apple_touch_icon [INFERRED 0.85]
- **Pre-release proof set: inbound validation, institutional traction, press and build evidence** — src_data_jedlikdata_validationtiles, src_data_jedlikdata_validationhighlights, src_data_jedlikdata_tractionsignals, src_data_jedlikdata_mediacoverage, src_data_jedlikdata_buildproofchips, src_data_jedlikdata_supporters [INFERRED 0.85]
- **Market Geography Argument Stack** — public_assets_world_map, market_geography, src_components_marketsize_marketsize [INFERRED 0.85]
- **Dynamic Ride Performance** — public_assets_needs_comfort, public_assets_needs_speed, public_assets_needs_pickup, public_assets_needs_efficiency [INFERRED 0.85]
- **Two-Wheeler Pain Points Jedlik Solves** — public_assets_needs_weather, public_assets_needs_helmet, public_assets_needs_storage, public_assets_needs_parking [INFERRED 0.85]
- **Three Sequenced Revenue Engines (Speed-Tier Progression)** — pitch_jedlik_update_spec_section_04_wedge, pitch_jedlik_update_spec_section_06_physical_ai, pitch_jedlik_update_spec_section_12_economics_ops, pitch_jedlik_update_spec_funding_roadmap [INFERRED 0.85]
- **Evidence Bundle for Working Prototype Validation** — public_assets_build_1, public_assets_build_6, jedlik_concept_road_testing, jedlik_concept_prototype_validation [INFERRED 0.85]
- **Scroll-driven deck composition (sections, fit scale, motion, data, footer)** — readme_deck_sections, readme_deck_routes, readme_fitscale_scroll_behaviour, readme_motion_design, readme_content_data_files, readme_footer_component [INFERRED 0.85]
- **Shankar team portrait asset** — team_shankar_portrait, team_shankar_shankar, team_shankar_professional_headshot_convention [INFERRED 0.85]
- **Traction validation testimonials (LinkedIn comments and inbound emails)** — public_assets_validation_linkedin_14_comment, public_assets_validation_linkedin_15_buy_intent_comment, public_assets_validation_linkedin_16_india_first_comment, public_assets_validation_mail_9_email_to_jedlink, public_assets_validation_mail_10_email_from_sagar [INFERRED 0.85]
- **Viewport-Triggered Reveal Animation Pattern** — src_components_marketsize_metriccard, src_components_marketsize_countupnumber, src_components_personas_personadonut, src_components_productreveal_productreveal, src_components_steerbywire_steerbywire, src_components_teamforces_teamforces [INFERRED 0.85]
- **Self-balancing enclosed two-wheeler competitive category** — public_assets_rival_lit_motors_c1, public_assets_rival_sina_version_e [INFERRED 0.90]
- **Light / Dark Asset Pairings** — public_assets_logo, public_assets_logo_dark, public_assets_logo_mark, public_assets_logo_mark_dark, light_dark_theming [INFERRED 0.95]

## Communities (91 total, 16 thin omitted)

### Community 0 - "Market Size UI & Persona Metrics"
Cohesion: 0.18
Nodes (12): World Map (low-resolution SVG), CountUpNumber(), MarketIcon(), MarketSize(), MetricCard(), PersonaDonut(), Personas(), GeoExpansion (+4 more)

### Community 1 - "Steer-By-Wire & Crab-Walk Engineering"
Cohesion: 0.27
Nodes (8): ProductReveal(), ClaimChips(), CrabDiagram(), CrabModeBlock(), SteerByWire(), VisualCard(), CrabMode, crabWalk

### Community 2 - "Investor Feedback Setup Guide"
Cohesion: 0.25
Nodes (7): 1. Create a database, 2. Local development, 3. Production, 4. Reading the responses, Feedback capture — setup, Notes, What is stored

### Community 3 - "Competitor Set & Positioning"
Cohesion: 0.13
Nodes (14): Gensol Ezio (micro 4-wheel EV hatchback), Gensol Ezio - WebP variant, Lit Motors C-1 (self-balancing enclosed 2-wheeler), Lit Motors C-1 - WebP variant, MG Comet EV (micro 4-wheel quadricycle), MG Comet EV - WebP variant, PMV EaS-E (micro 3-wheel quadricycle), PMV EaS-E - WebP variant (+6 more)

### Community 4 - "Slide-by-Slide Implementation Spec"
Cohesion: 0.08
Nodes (25): Asset Inventory & Slide Mapping, Global Design Rules, Jedlik Motors Pitch Deck (`pitch.jedlik.in`) — Visual-First Refactor Spec for Claude Code, Objective, Slide 10 — Traction & Validation, Slide 13 (MERGE OLD SLIDES 13 & 14) — Modular Platform, Slide 16 (Old 17) — Target Customers, Slide 17 (Old 18) — Economics, Homologation & Ops (+17 more)

### Community 5 - "Commuter Needs Taxonomy"
Cohesion: 0.25
Nodes (10): Ride Comfort, Smart Dashboard, Energy Efficiency, No Helmet Burden, Easy Maneuverability, Easy Parking, Quick Pickup / Acceleration, Top Speed (+2 more)

### Community 6 - "Prototype Build & Fabrication"
Cohesion: 0.16
Nodes (10): Drivetrain Road Test (driver in bare chassis on public road), Small-Scale Drivetrain Component Test Rig (blue chassis, two motors, electronics), Front Suspension Sub-Assembly with Seat (workshop, chain hoist), Aluminum Body Panel Fabrication (sheet-metal shell formed over frame), Tubular Chassis Frame Welding (two engineers fitting bare tube skeleton), Completed Prototype Road Validation (black enclosed body, windshield, road wheels), Team Assembly Workshop Session (three engineers on yellow/red chassis), Urban Street Pencil Sketch (SE Asian city) (+2 more)

### Community 7 - "Brand Identity & Navigation"
Cohesion: 0.28
Nodes (9): Jedlik Apple Touch Icon, Jedlik Wordmark (Light), Jedlik Wordmark (Dark), Jedlik Logo Lockup with Tagline, Jedlik Wordmark Compact (Light), Jedlik Wordmark Compact (Dark), Jedlik Wordmark Lockup (PNG), Jedlik Uploaded Logo (Legacy) (+1 more)

### Community 8 - "Fonts, Tailwind Tokens & Layout"
Cohesion: 0.17
Nodes (13): bodyFont, displayFont, headlineFont, labelFont, metadata, MotionConfig (framer-motion provider), RootLayout(), tamilFont (+5 more)

### Community 10 - "detail/page.tsx"
Cohesion: 0.05
Nodes (58): CAP_COLORS, capColorFor(), cycleColor(), DataTable(), DetailPage(), FUND_COLORS, isFounder(), metadata (+50 more)

### Community 11 - "Founding Team Portraits"
Cohesion: 0.40
Nodes (4): Nishanthraj (Team Member Portrait), Raguram (Team Member Portrait), Srikanthan (Team Member Portrait), Swathi (Team Member Portrait)

### Community 12 - "PDF Export Toolchain"
Cohesion: 0.14
Nodes (13): pdf-lib@^1.17.1, pdf-lib, fs, path, path, { PDFDocument }, countPages(), { execFileSync } (+5 more)

### Community 13 - "Deck Composition & Feedback Guide"
Cohesion: 0.08
Nodes (29): Honeypot Field and Per-IP Rate Limiting (10/min), Feedback Capture Setup Guide, Neon DATABASE_URL Configuration, feedback Table Schema (intent, vote, email, session_id), One Row per Session per Intent, Reading the Responses (Neon SQL queries), Self-Migrating Schema on Next Write, Brand Identity (Jedlik Motors) (+21 more)

### Community 14 - "Dependencies & Package Scripts"
Cohesion: 0.13
Nodes (21): devDependencies, autoprefixer@^10.4.20, eslint@^8.57.1, eslint-config-next@^14.2.18, postcss@^8.4.49, puppeteer-core@^25.16.0, @types/node@^22.9.0, @types/react@^18.3.12 (+13 more)

### Community 15 - "Investor Feedback Widget"
Cohesion: 0.19
Nodes (21): Feedback(), handleEmail(), handleVote(), Step, Vote, InvestButton(), handleSubmit(), Step (+13 more)

### Community 16 - "Main Deck Sections & Components"
Cohesion: 0.13
Nodes (15): framer-motion, B2BFleet(), ValidationCollage(), EconomicsOps(), PhysicalAI(), Problem(), FEATURES, ScrollReveal() (+7 more)

### Community 17 - "TypeScript Build Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 18 - "Icon System — Generic Metrics"
Cohesion: 0.19
Nodes (18): BurnIcon(), ComfortIcon(), CostIcon(), ErgonomicsIcon(), generalIcons, HelmetIcon(), IconFn, IncidentIcon() (+10 more)

### Community 19 - "Icon System — Vehicle Specs"
Cohesion: 0.17
Nodes (19): AutonomousIcon(), BatteryIcon(), BoltIcon(), CabinIcon(), CategoryIcon(), GaugeIcon(), GlobeIcon(), IconProps (+11 more)

### Community 20 - "PostMortem.tsx"
Cohesion: 0.22
Nodes (8): LABEL_X, PostMortem(), footprintLabels, Lit Motors C-1, MG Comet / Quadricycles, PMV Eas-E / Strom R3, PostMortemRow, postMortemRows

### Community 21 - "Traction: Endorsers & Use Cases"
Cohesion: 0.06
Nodes (33): Battery as a Service, Delivery Fleet Application, DroneMaker India, Jedlik Motors, Micro Ambulance Application, On-Road Cost of Ownership, Pasal Wealth, Police Patrol Application (+25 more)

### Community 24 - "Vercel Deployment Config"
Cohesion: 0.40
Nodes (4): buildCommand, framework, installCommand, outputDirectory

### Community 25 - "Q: Why does the Footer close component bridge five separate communities - product, brand, hero, institutional backing and supporters - more than any other node except the page root?"
Cohesion: 0.50
Nodes (3): Answer, Q: Why does the Footer close component bridge five separate communities - product, brand, hero, institutional backing and supporters - more than any other node except the page root?, Source Nodes

### Community 32 - "Patent, Logos & Media Assets"
Cohesion: 0.10
Nodes (29): Annual Renewal Fee Schedule (from 11 February 2027), Application No. 202541011348, Controller of Patents, Electrically Driven Pod (EPOD), Jedlik Motors Private Limited, Patent Certificate (Form SL No. 044209509), Patent No. 596007, The Patent Office, Government of India (+21 more)

### Community 34 - "ref_fs"
Cohesion: 0.12
Nodes (10): fs, puppeteer, fs, puppeteer, fs, puppeteer, fs, puppeteer (+2 more)

### Community 35 - "ref_path"
Cohesion: 0.22
Nodes (6): fs, path, puppeteer, fs, path, puppeteer

### Community 36 - "e-POD Feature Set & Renders"
Cohesion: 0.12
Nodes (28): E-POD Cutaway Fleet Configuration, Drivers-View Tablet Display (Navigation), Driving Cabin A/C Unit, Fleet Delivery Service Cargo, Heated Parcels Zone, Hot Food Solutions Cargo, Integrated Cabin Air Conditioning Unit, Integrated Climate Control System (A/C, Cold/Hot) (+20 more)

### Community 37 - "Student Build Photos & Drivetrain"
Cohesion: 0.10
Nodes (23): Battery Pack / Power Supply Wiring, DC Traction Motor with Mount, Electronic Speed Controller (ESC), Plywood Body Panel, Fabricated Steel Chassis Frame, Students Debugging Vehicle Electronics, Loose Wiring Harness (Red/Yellow Wires), Butterfly / Upside-Down Door Bodywork (+15 more)

### Community 38 - "Main Deck: 14 Sections & Engineering"
Cohesion: 0.16
Nodes (18): Aerodynamic Efficiency (Cd·A at 800 mm), Alpha Prototype (Frame / Geometry / Suspension Precursor), Automatic Deployable Landing Gear, Beta Prototype (Working Road-Tested Autonomy Pod), Competitor Post-Mortem Table (Seven Failed Attempts), Crab-Walk Parking / Sideways Steering, Patented Dual-Wheel Steer-by-Wire (9 Claims Granted), e-POD — 800 mm Enclosed Electric Two-Wheeler (+10 more)

### Community 39 - "Prototype Assembly Photos"
Cohesion: 0.15
Nodes (18): Structural frame assembly with angled struts, Mid-frame drive unit with mounted electronics, Build 10: vehicle frame under assembly outdoors beside parked cars, Outdoor paved courtyard used as the build workspace, Drivetrain and steering linkage at the floor pan, Build 11: overhead close-up of the team assembling the drivetrain and wiring, Battery pack and colour-coded power wiring harness, Seat rail and cushion mounting structure (+10 more)

### Community 40 - "Launch Emails & LinkedIn Trail"
Cohesion: 0.12
Nodes (18): LinkedIn comment: someone finally building it, 10 years overdue, Metro market expansion (Bangalore, Mumbai, Delhi, Chennai), @ramcotex (LinkedIn commenter), LinkedIn comment: 'I would really like to buy', @ceaser3571 (LinkedIn commenter), Jedlik reply thread on the comment, LinkedIn comment: someone solving this problem in India, @yogeshborhade2760 (LinkedIn commenter) (+10 more)

### Community 41 - "e-POD Prototype & Production Renders"
Cohesion: 0.17
Nodes (15): Black canopy spine / roof band running over the open cockpit, Hand-built epod prototype vehicle (build 16), Independent wheel suspension with coil-over shocks on both wheels, Single exposed saddle seat with headrest, Unpainted white composite body shell on a tubular chassis, Black roof arch / continuous glazing band over the cabin, epod B2B 3D render (exposed-view concept vehicle), Enclosed wheel arches with covered wheel discs (+7 more)

### Community 42 - "e-POD product"
Cohesion: 0.18
Nodes (5): Krishna K. (LinkedIn commenter, Sr Technical Program Manager), e-POD product, Gopan Gopinath (LinkedIn commenter, enterprise tech investments), Paras L. (LinkedIn commenter, Senior Campaign Manager at Be10x), R Ravindran (LinkedIn commenter, VP Head of Technology at Bridge Green Upcycle)

### Community 43 - "Government Startup Support Logos"
Cohesion: 0.21
Nodes (13): ANNA Incubator, ANNA Incubator logo, MAARG logo with #startupindia tag, MAARG, #startupindia (MAARG lockup), Agile Startup Support (gift tagline), DST (Department of Science and Technology), DST NIDHI-PRAYAS logo (+5 more)

### Community 44 - "Deck Update Spec & Verification"
Cohesion: 0.21
Nodes (9): Claude Code Execution Spec: Update `pitch.jedlik.in` (Main Deck + `/detail`), Guardrails & Preservation Rules, Instructions for Claude Code, Keep & Update in `/detail`, Part 2: Detailed Appendix (`/detail`) — Exact Updates, Remove Completely from `/detail`, Unit Economics (₹2.46L BOM, ₹4.0L Campus, 35–45% B2B GM), Verification Checklist Before Finishing (+1 more)

### Community 45 - "Regulatory, Homologation & Risk"
Cohesion: 0.24
Nodes (12): Pre-Launch 3P Service & 20-Minute LRU Swaps, PMV Eas-E & Strom R3 (B2C-First Micro-EV Precedents), Contract Manufacturing & Assembly-Only Dark Factory, Dual-Track Homologation Strategy, Fail-Operational Redundancy, Year 1–Year 5 Funding & Execution Roadmap, ARAI L2 + Amendment (Active ARAI/GARC Engagement, ₹50L Budget), Risk & Mitigation Register (4-Row Table) (+4 more)

### Community 46 - "Narrative Beats & Reveal Spine"
Cohesion: 0.22
Nodes (11): Competitor Positioning Map (Comfort x Maneuverability), Decision: Continuous Scroll, One Route, Narrative Structure of Eleven Beats, Beat 11 — CloseSection, Beat 2 — NeedsSection, Beat 3 — PositioningSection, Beat 4 — TeamSection, Beat 6 — TeaseSection (+3 more)

### Community 47 - "Press Coverage & Founder Portraits"
Cohesion: 0.24
Nodes (11): Founder portrait in black suit (FounderVox feature), FounderVox article image: Jedlik EV concept with founder, Jedlik, Jedlik two-seat electric vehicle concept renders (front, three-quarter, top views), Jedlik tagline: Redefine the class, Skyful brand agency logo, Skyful tagline: Where wonderful opportunities await your brand, Three-wheeled EV prototype on an urban road (+3 more)

### Community 48 - "Institutional Endorsement Posts"
Cohesion: 0.24
Nodes (11): StartupTN (Tamil Nadu startup support programme), StartupTN Logo, Tamil Nadu State Emblem, Arpit Soni, LinkedIn post by Arpit Soni endorsing the enclosed electric two-wheeler approach, Fully Enclosed Electric Two-Wheeler, Techcirclehub, Urban Mobility (+3 more)

### Community 49 - "Founders, Mentors & Cap Table"
Cohesion: 0.20
Nodes (10): Cap Table (Founders 87% / Incubator & Angels 13%), IIT Madras Mentors & Lab Access, Muthuram B — Co-Founder & CTO, Nishanthraj GV — Co-Founder & COO, Raguram SK — Founder & CEO, Section 13 — The Team & Ecosystem, Shankar Subramanian — Business Mentor, Srikanthan Sridharan — Electrical Mentor (IIT Madras) (+2 more)

### Community 50 - "Modular B2B Platform & Appendix"
Cohesion: 0.28
Nodes (9): 9-Block Business Model Canvas (Cleaned), Detailed Appendix (/detail), Modular Rear Module Architecture (80% Common Platform), Module A — 2-Seat Campus Shuttle (25 km/hr), Module B — 600 L Dry Urban Cargo (60 km/hr), Module C — Multi-Zone Cold-Chain / Heated Delivery (60 km/hr), Platform Specs Strip (800 mm, 10 kWh, 200 kg, 600 L, 1.5 hr DC), Revenue Mix (63 / 13 / 10 / 8 / 6 percent) (+1 more)

### Community 51 - "Puppeteer Audit Scripts"
Cohesion: 0.15
Nodes (8): puppeteer-core, puppeteer, puppeteer, puppeteer, height, puppeteer, width, puppeteer

### Community 52 - "Colour Tokens & Reveal Callouts"
Cohesion: 0.25
Nodes (8): Colour Tokens (crimson, navy, mist, paper, lime, ink), Decision: Light Palette Faithful to the Deck, e-POD Reveal, e-POD Callouts (Enclosed, Airbags, AC, 120 km/hr, 200 km, Pushback), Recurring Motifs (Logo Lockup, Year Marker, ? Silhouette), Beat 7 — RevealSection, Type System (Poppins Display, DM Sans Body), Visual System

### Community 53 - "Deck Section Outline"
Cohesion: 0.12
Nodes (17): Block 09A — Institutional Pull, Block 09B — Zero-CAC Organic Demand (Keep Existing Comment Photos), Block 09C — Earned Media (Keep All 10 Existing Clickable Media Article Links), Part 1: Main Deck (`/`) — 14-Section Structure & Exact Copy, Section 02 — The Problem (`SECTION 02 — THE PROBLEM`), Section 03 — Why Now (`SECTION 03 — WHY NOW`), Section 04 — The Sequenced Wedge (`SECTION 04 — THE WEDGE`), Section 05 — Core Engineering & Fail-Operational Safety (`SECTION 05 — THE TECH`) (+9 more)

### Community 54 - "Motion Primitives (RevealText, ScaleIn, CountUp, DrawSVG, StickyTrack)"
Cohesion: 0.29
Nodes (7): Animation Lives in components/motion/, Not Inside Sections, Crab-Walk Steering (FWD, Circle, Glide), Mobile Horizontal Carousel Instead of Pinned Timeline, Motion Primitives (RevealText, ScaleIn, CountUp, DrawSVG, StickyTrack), Beat 8 — TechSection, Steer-by-Wire, Sticky Over Pin

### Community 55 - "shots.js"
Cohesion: 0.50
Nodes (3): fs, path, puppeteer

### Community 56 - "route.ts"
Cohesion: 0.21
Nodes (15): clientIp(), dynamic, hits, POST(), rateLimited(), runtime, RFC-5322, db() (+7 more)

### Community 57 - "Site Architecture & Design Principles"
Cohesion: 0.33
Nodes (7): src/ Folder Architecture, Content Lives in src/data/, Not Inside Components, Decision: New Standalone Site in pitchdeck Repo, Decision: Vite + React 18 + TypeScript + Tailwind, Out of Scope (CMS, Backend, Analytics, Routing), ProgressRail, UI Components (Chip, Card, LogoLockup, ProgressRail)

### Community 58 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, framer-motion@^11.11.17, lucide-react@^0.462.0, @neondatabase/serverless@^1.1.0, next@^14.2.18, react@^18.3.1, react-dom@^18.3.1, lucide-react (+2 more)

### Community 59 - "Market Funnel & Personas"
Cohesion: 0.29
Nodes (7): Accuracy and Content Integrity, Market Funnel (TAM $7.0B, SAM $1.6B, SOM $70M ARR), Three Target Personas (60/25/15% of TAM), Beat 10 — CustomersSection, Beat 9 — MarketSection, SIAM 2024 (18M new 2-wheelers sold per year), Sources Note in Footer (Flagged, Not Blocking)

### Community 60 - "react"
Cohesion: 0.19
Nodes (8): Composite Supporter Logos Strip, react, SECTIONS, Footer(), brand, close, contactInfo, supporters

### Community 61 - "Funding Ask & Roadmap"
Cohesion: 0.29
Nodes (7): Decision: Investor Ask Included and Public, Jedlik Motors Interactive Pitchdeck Website Design Spec, Year 1-5 Funding Roadmap (Pre-Seed to Series B), Valuations and Return Multiples Labelled as Projections, Mobile-First Scroll-Driven Investor Narrative, Beat 5 — FundingSection, Superseded by pitch-jedlik-update-spec.md

### Community 62 - "Jedlik Motors Pitch Deck (`pitch.jedlik.in`) — Autonomous Docking Slide Spec for Claude Code"
Cohesion: 0.20
Nodes (9): Assets to Copy, Header, Jedlik Motors Pitch Deck (`pitch.jedlik.in`) — Autonomous Docking Slide Spec for Claude Code, Layout (Two-Column Split — Left 58% / Right 42% on Desktop, Stacked on Mobile), New Slide 6 — The Tech · Autonomous Docking (`#docking`), Objective, Single Bottom Spec Strip (Docked 4W Mode), Two Lightweight Tie-Ins on Existing Slides (+1 more)

### Community 63 - "MediaCoverage.tsx"
Cohesion: 0.60
Nodes (4): MediaCoverage(), Tile(), mediaCoverage, MediaCoverageItem

### Community 64 - "check-overflow.js"
Cohesion: 0.50
Nodes (3): height, puppeteer, width

### Community 65 - "shot-hero.js"
Cohesion: 0.50
Nodes (3): fs, path, puppeteer

### Community 66 - "jedlikData.ts"
Cohesion: 0.11
Nodes (25): Anna University, economicsColumns, fundingAsk, institutionalWedge, Kearney FY2025 (two-wheeler market pricing), Keeta Qatar (Meituan), MarketMetric, marketMetrics (+17 more)

### Community 67 - "Reveal Mechanics & Steer Diagrams"
Cohesion: 0.33
Nodes (4): e-Pod Blurred Pre-Reveal Frame, e-Pod Silhouette (transparent PNG), Desert Sand Ground Plate, Steer-by-Wire Comparison Diagram

### Community 68 - "Institutional Pull & Earned Media"
Cohesion: 0.29
Nodes (6): Anna University (Campus Shuttle Evaluation), Earned Media (Block 09C), Institutional Pull (Block 09A), Keeta Qatar (Meituan) Last-Mile Evaluation, Media Coverage Outlet Set (Foundervox, EFY, Entrackr, Startuppedia, EV Update, …), Section 09 — Institutional Pull, Zero-CAC Validation & Earned Media

### Community 69 - "Market Size & Global Expansion"
Cohesion: 0.29
Nodes (7): Global Expansion Strip (Vietnam, Indonesia, EU-5, Thailand, Brazil, USA, GCC), Kearney (FY2025) Two-Wheeler Market Sizing, Section 11 — Market Size & Target Customers, TAM / SAM / SOM Sizing ($21B / $1.8B / $75M per year), Target Customer Segments (3 B2C Donut Segments + B2B Wedge), Vahan (FY2025–26) Electric Two-Wheeler Registrations, Zero-CAC Organic Demand (Block 09B)

### Community 70 - "Motion Rules & Scroll Animation"
Cohesion: 0.47
Nodes (6): breakthroughenergy.org Animation Reference, Decision: GSAP ScrollTrigger + Lenis, Motion Rules, Nothing Is Hidden Without a Trigger, One Lenis Instance Driving ScrollTrigger.update, prefers-reduced-motion is Honoured

### Community 71 - "Physical AI Data Flywheel"
Cohesion: 0.33
Nodes (4): Physical AI Data Flywheel, Section 03 — Why Now, Section 06 — Physical AI Data Flywheel, Fleet Shadow-Mode Autonomy

### Community 72 - "Asset Pipeline & Performance Budget"
Cohesion: 0.40
Nodes (5): Asset Pipeline (pdfimages to WebP with JPEG fallback), Pitch Deck-2.pdf as Content Source of Truth, Older MVP Deck Explicitly Out of Scope, Performance Budget: Under 2.5s LCP on 4G, Empirical Verification Checklist

### Community 73 - "EV Update Media"
Cohesion: 0.50
Nodes (4): EV Update Media, www.evupdatemedia.com, Startup News Tamil outlet logo, Startup News Tamil tagline: India's First Live Startup News, On-Air & On-Road

### Community 74 - "Varun at TN Startup Summit (event photograph)"
Cohesion: 0.83
Nodes (4): Varun at TN Startup Summit (event photograph), TN Incubator Programme Document, TN Startup Summit, Varun

### Community 75 - "Question Mark e-POD Icon"
Cohesion: 0.67
Nodes (4): Question Mark e-POD Icon, Car Silhouette, Question Mark Glyph, Unknown e-POD Status

### Community 76 - "shot.js"
Cohesion: 0.50
Nodes (3): fs, path, puppeteer

### Community 77 - "productSpecs"
Cohesion: 0.24
Nodes (8): FlywheelStep, flywheelSteps, Jedlik E-POD (the product), platformSpecs, problemCards, productSpecs, ProofCard, steerByWire

### Community 78 - "Team Portrait - Shankar"
Cohesion: 1.00
Nodes (3): Team Portrait - Shankar, Professional Headshot Convention (pitch deck team imagery), Shankar (team member portrait subject)

### Community 83 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, build:prod, dev, lint, start

### Community 84 - "useFitScale.ts"
Cohesion: 0.43
Nodes (5): SnapSection(), computeFitScale(), FitScaleState, MIN_SCALE, useFitScale()

### Community 85 - "Docking.tsx"
Cohesion: 0.60
Nodes (4): Docking(), StanceCard(), Step(), docking

### Community 86 - "check-containment.js"
Cohesion: 0.50
Nodes (3): height, puppeteer, width

### Community 87 - "compress-image.js"
Cohesion: 0.50
Nodes (3): fs, path, puppeteer

### Community 88 - "Home"
Cohesion: 0.24
Nodes (10): Home(), BuildingEPod(), TeamForces(), buildPhotos, buildProofChips, founders, mentors, sectionCopy (+2 more)

## Ambiguous Edges - Review These
- `RoadmapScrolly()` → `Tubular Chassis Frame Welding (two engineers fitting bare tube skeleton)`  [AMBIGUOUS]
  public/assets/build-5.jpg · relation: references
- `Lit Motors C-1 (self-balancing enclosed 2-wheeler)` → `PMV EaS-E (micro 3-wheel quadricycle)`  [AMBIGUOUS]
  public/assets/rival-lit-motors-c1.png · relation: semantically_similar_to
- `Retail / Education Cargo (label partially legible)` → `Secure Cargo Hold (Multi-Zone)`  [AMBIGUOUS]
  public/assets/epod-fleet-config.jpg · relation: references
- `Jedlik` → `Skyful brand agency logo`  [AMBIGUOUS]
  public/assets/media/skyful.jpg · relation: conceptually_related_to
- `Jedlik Wordmark (Light)` → `Jedlik Uploaded Logo (Legacy)`  [AMBIGUOUS]
  public/assets/logo-uploaded.png · relation: references
- `Varun` → `Varun at TN Startup Summit (event photograph)`  [AMBIGUOUS]
  public/assets/media/varun-tn-summit.jpg · relation: references

## Knowledge Gaps
- **122 isolated node(s):** `RFC-5322`, `Build Photo Gallery`, `Institutional Credibility Proof`, `SteerByWire section component`, `Supporters / Incubators` (+117 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 333 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `puppeteer-core` connect `Puppeteer Audit Scripts` to `check-overflow.js`, `shot-hero.js`, `ref_fs`, `ref_path`, `PDF Export Toolchain`, `shot.js`, `Dependencies & Package Scripts`, `shots.js`, `check-containment.js`, `compress-image.js`, `_video.js`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `Home()` (e.g. with `buildPhotos` and `close`) actually correct?**
  _`Home()` has 14 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-5322`, `Build Photo Gallery`, `Institutional Credibility Proof` to the rest of the system?**
  _122 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Competitor Set & Positioning` be split into smaller, more focused modules?**
  _Cohesion score 0.12631578947368421 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `Main Deck Sections & Components` to `Market Size UI & Persona Metrics`, `Steer-By-Wire & Crab-Walk Engineering`, `jedlikData.ts`, `Fonts, Tailwind Tokens & Layout`, `detail/page.tsx`, `Dependencies & Package Scripts`, `Investor Feedback Widget`, `Icon System — Generic Metrics`, `Icon System — Vehicle Specs`, `PostMortem.tsx`, `Docking.tsx`, `Home`, `dependencies`, `react`, `MediaCoverage.tsx`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `RoadmapScrolly()` and `Tubular Chassis Frame Welding (two engineers fitting bare tube skeleton)`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._
- **What is the exact relationship between `Lit Motors C-1 (self-balancing enclosed 2-wheeler)` and `PMV EaS-E (micro 3-wheel quadricycle)`?**
  _Edge tagged AMBIGUOUS (relation: semantically_similar_to) - confidence is low._