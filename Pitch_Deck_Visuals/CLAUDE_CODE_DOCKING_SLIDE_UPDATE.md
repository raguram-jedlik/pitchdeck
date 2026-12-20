# Jedlik Motors Pitch Deck (`pitch.jedlik.in`) — Autonomous Docking Slide Spec for Claude Code

## Objective
Add **1 new visual-first slide** covering **Autonomous Dual-Unit Docking (Urban B2C)** right after **Slide 5 (`The Tech`)** so both patents (Granted Crab-Walk + Published Autonomous Docking) sit back-to-back. Keep copy ultra-concise and match the existing `pitch.jedlik.in` editorial design system (snap-scrolling full-viewport sections, off-white middle-slide theme, crimson primary accent, dynamic progress bar).

---

## Assets to Copy
Copy these 3 files from `/Users/raguram/Documents/Renders/Detail Design/` into the project's public/assets pitch folder (e.g., `public/images/pitch/` or `assets/`), optimizing PNGs to WebP if the pipeline uses WebP:

| Source File (in `Detail Design/`) | Role on Slide | Treatment |
|---|---|---|
| `epod_docking_top_website_loop.mp4` | Primary hero visual (Left 58%) | `autoplay muted loop playsinline`, `object-cover`, `poster="ePOD_Docked_Top.png"` |
| `ePOD_Docked_Top.png` | Video poster / fallback + optional toggle/still | Crisp 16:9 top-down docked stance |
| `ePOD_Docked_Front.png` | Secondary visual card (Top Right) | `object-cover`, shows 4-wheel stance & central coupler |

---

## New Slide 6 — The Tech · Autonomous Docking (`#docking`)
*(Insert immediately after Slide 5 `The Tech`, shifting subsequent slides by +1 and updating the top progress bar / section count dynamically.)*

### Header
- **Eyebrow:** `PATENT PUBLISHED · URBAN B2C MODULARITY`
- **Headline:** `TWO COMMUTERS BY DAY. ONE FOUR-WHEELER ON DEMAND.`
- **Subtitle (1 line):** `Two e-PODs autonomously align, lock via dual chassis rods, and drive as a unified 4-seat, 4-wheel car.`

### Layout (Two-Column Split — Left 58% / Right 42% on Desktop, Stacked on Mobile)

**Left Column — Live Docking Loop**
- Autoplay muted loop of `epod_docking_top_website_loop.mp4` (`poster="ePOD_Docked_Top.png"`), rounded card matching Slide 5's landing gear video treatment.
- **3-Step Micro-Strip** directly below the video:
  1. `01 · AUTO-ALIGN` — Parallel approach via steer-by-wire
  2. `02 · DUAL-ROD LOCK` — Front & rear IP67-sealed couplers engage
  3. `03 · 4-WHEEL DRIVE` — Landing gear retracts; unified 4W torque

**Right Column — Front Stance + Urban B2C Value**
- **Top Card:** `ePOD_Docked_Front.png` (`object-cover`, subtle caption pill: `4-WHEEL STANCE · LANDING GEAR RETRACTED`)
- **Bottom 3 Compact Urban B2C Bullets (1 line each):**
  - **Weekday Split:** Two 800 mm e-PODs filter through traffic to separate offices—71% of Indian car trips have 1–2 people.
  - **Weekend Dock:** Combine into one 4-seat, 4-wheel family car for outings, airport runs, and highway drives.
  - **Zero Idle Car:** One parking bay, zero duplicate car EMI—add a 2nd e-POD for your partner and unlock a 4-wheeler.

### Single Bottom Spec Strip (Docked 4W Mode)
`SEATS: 4 Adults` · `BATTERY: 20 kWh Combined` · `RANGE: 200+ km (4W)` · `SEALING: IP67 Dry Bays` · `STABILITY: Rigid 4-Wheel Chassis`

---

## Two Lightweight Tie-Ins on Existing Slides
1. **Slide 9 → now Slide 10 (`Building the e-POD`):** Update the patent badge pill from `1 PATENT GRANTED, 1 PUBLISHED` to `PATENTED: CRAB-WALK (GRANTED) · DUAL-UNIT DOCKING (PUBLISHED)`.
2. **Slide 16 → now Slide 17 (`Target Customers` — Card 2: `25% · URBAN HOUSEHOLD`):** Update one chip to `2 Pods Dock → 4-Seat Car`.

---

## Verification Checklist for Claude Code
- [ ] `epod_docking_top_website_loop.mp4`, `ePOD_Docked_Top.png`, and `ePOD_Docked_Front.png` load cleanly with no broken paths or distortion.
- [ ] Video plays smoothly muted on desktop and mobile (`autoplay muted loop playsinline`) with `ePOD_Docked_Top.png` as `poster`.
- [ ] Top progress bar, snap-scroll navigation, and slide numbers update dynamically after inserting Slide 6.
- [ ] Copy fits cleanly inside a single `100vh` desktop viewport (1440px & 1280px) with zero vertical overflow, and stacks cleanly on mobile (<768px).
