# Jedlik Motors — Interactive Pitchdeck

A single-page, scroll-driven investor pitch site for Jedlik Motors, built with
Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

Live: **https://pitch.jedlik.in**

Three routes:

| Route | What it is |
|---|---|
| `/` | The deck — 23 full-screen sections plus the footer, one screen per scroll stop. |
| `/bridge` | The same deck, read as a **Bridge Round**: ₹1 Cr at a ₹25 Cr valuation, the nine-year roadmap with the Bridge as the current step, and the deck trimmed to the Indian market. 20 screens. Nothing on the site links here — it is a standalone document. |
| `/detail` | The long-form data room — specs, BOM, unit economics, cap table, milestones, patents. |

`/bridge` is the shorter, sharper reading of `/`. It differs in three places,
each one behind a `variant` prop:

| | `/` | `/bridge` |
|---|---|---|
| The ask (Section 15) | ₹7 Cr Pre-Seed, 4 buckets | ₹1 Cr Bridge at ₹25 Cr, 3 buckets (HR 80% / Admin 10% / R&D 10%) |
| The roadmap (Section 15) | 4 rounds, Pre-Seed is "Now" | 5 rounds, the Bridge is "Now" and the Pre-Seed follows it |
| The market (Section 12) | The funnel, then "Where we go next" | The funnel only — no other market is named |
| The proof (Section 10) | Traction, the comment wall, the press wall | Traction and the press wall — the comment images are gone, and the traction line says India is the market we are building for |

The closing "Know more" link to `/detail` is also dropped on `/bridge`, so the
deck ends on its own verdict instead of pointing at another document.

The deck's eyebrow numbers (Section 02 – Section 15) are the *story*, not the
scroll count: several of them continue across two screens ("Section 05 — The
Tech" / "Section 05 — The Tech · continued").

## Running it

```bash
npm install         # once, on a fresh clone
npm run dev          # dev server on http://localhost:3000
npm run build:prod   # typecheck + lint + build into .next-prod
npm run start        # serve .next-prod (honours PORT, default 3111)
```

`npm run build` also works for a typecheck-and-build, but it writes to `.next` —
the dev server's directory — while `npm run start` serves from `.next-prod`.
The two never collide (`next.config.js` sets `distDir` from `NEXT_DIST_DIR`),
but use `build:prod` + `start` as a pair for the production path.

To run several copies side by side (deck plus verification instances), see
`.claude/launch.json` — it defines the project on ports 3001–3005.

## Design

Black, white, and red — nothing else. No glow, no glass, no parallax orbs, no
gradient text, no decorative icons. Just type, hairline rules, and photography.

### Type scale

The brief deck and the data room are set at the same size, so a number read in
the deck reads the same in the detail deck. On a desktop the scale is:

| Role | Size |
|---|---|
| Body copy | 16px (`text-sm md:text-base`) |
| Card notes, list items | 15–16px |
| Micro-labels, eyebrows, chart labels | 13px |
| Stat values | 22–26px |
| Section headline | 51px (`display-lg`) |
| Hero wordmark | 104px (`display-xl`) |

Nothing in the brief deck is set below 13px, and the hero is no longer scaled
down to fit — every section sits at scale 1, one section per screen. The hero's
video is capped by *width* (900px on a desktop) rather than cropped, so the
whole 16:9 frame is always on screen.

The palette is defined once in `tailwind.config.ts`:

| Token | Value | Role |
|---|---|---|
| `ink` | `#000000` | Type on paper. |
| `paper` | `#FBFAF7` | Page ground — warm off-white, so it reads as stock, not a blank screen. |
| `paper-2` / `paper-3` | `#F4F2ED` / `#EDEAE3` | Layered surfaces (cards, rails, table headers). |
| `muted` | `#6B6B6B` | Secondary text. |
| `rule` | `#E5E5E5` | Hairlines. |
| `red` | `#C8023B` | The single accent. `red-deep` `#9C0614`, `red-soft` `#FBD9DC`. |

Fonts are four `next/font/google` faces wired to CSS variables in
`app/layout.tsx`: Space Grotesk (`--font-display`), Inter (`--font-body`),
Antonio (`--font-headline`), Roboto Mono (`--font-label`).

Section eyebrows (`Section 09 — Your Verdict · continued`) and the red wordmark
at the reveal are the only colour accents.

## Editing content

**All copy and every figure lives in two files:**

- [`src/data/jedlikData.ts`](src/data/jedlikData.ts) — the deck (`/`).
- [`src/data/detailData.ts`](src/data/detailData.ts) — the data room (`/detail`).

Section components render that data and hold no copy of their own, so a wording
or number change is a one-line edit in one file. Do not hunt through
components for copy — it is not there.

## Layout

```
app/
  layout.tsx            fonts, metadata, root HTML shell
  page.tsx              composes the deck sections in order (13 components
                        render the full-screen sections on /)
  detail/page.tsx       the data room
  api/feedback/route.ts POST /api/feedback — investor vote + intent capture
  globals.css           Tailwind entrypoint + deck scroll/snap tokens
src/
  data/jedlikData.ts    all deck content — the only file you edit for copy
  data/detailData.ts    all data-room content
  components/           one component per section (Hero, QuadrantChart,
                        SteerByWire, ProductReveal, BuildingEPod, B2BFleet,
                        MarketSize, Personas, MediaCoverage, TeamForces,
                        Traction, RoadmapScrolly, Feedback, Footer) plus the
                        shared Nav, DeckShell, SnapSection, DetailNav,
                        InvestButton, KnowMoreCta, RevealHeadline,
                        ScrollReveal, ScrollToTopOnMount
  components/charts/    shared chart and diagram parts, grouped by file:
                        ChartParts.tsx (CountUpNumber, AnimatedBar,
                        DonutChart, LineChart, ColumnChart), DiagramParts.tsx
                        (CanvasWheel, CanvasBlockGrid, StageTimeline,
                        CompareBars), IconStats.tsx (IconStat, PrototypeCard,
                        ValuePropStrip), SpecVisuals.tsx (SpecTile,
                        SpecGauge), ValidationCollage.tsx
  hooks/useFitScale.ts  scales a section's content to fit one screen
  lib/visitor.ts        the visitor's session id, shared by every capture point
  lib/feedbackStore.ts  Neon-backed storage for investor feedback
public/assets/          e-POD renders and video, build photos, team portraits,
                        rivals, supporters, needs icons, press media,
                        validation screenshots, the IP patent PDF
scripts/
  export-pdf.js         headless Chrome -> Jedlik-Pitch-Deck-Brief.pdf
  export-detail-pdf.js  headless Chrome -> Jedlik-Pitch-Deck-Detailed.pdf
  optimize-pdf.js       shrinks the exported PDFs in place
  shot.js               headless Chrome -> per-section screenshots
  shot-section.js       headless Chrome -> one section, plus its font sizes
  shot-traction.js      headless Chrome -> the traction section, plus its items
  shot-hero.js          headless Chrome -> the hero section
  diag-hero.js          headless Chrome -> hero layout diagnostics
  compress-image.js     re-encode a photo as a smaller JPEG (the build
                        photos are fetched by every visitor, so they are
                        kept at ~150KB each)
  measure-type.js       headless Chrome -> per-section fit scale and the
                        rendered size of every piece of type (use it to
                        check that a section still fits one screen)
docs/
  FEEDBACK.md           how to point the feedback widget at a database
  superpowers/specs/    the original design spec
```

## The deck, in order

`app/page.tsx` composes the brief deck. Every entry below is one full-screen
section:

| # | Component | Story beat |
|---|---|---|
| 1 | `Hero` | The cover — the film and the class in three pills |
| 2 | `Problem` | Section 02 — The Problem |
| 3 | `WhyNow` | Section 03 — Why Now |
| 4 | `Wedge` | Section 04 — The Wedge |
| 5 | `SteerByWire` | Section 05 — The Tech |
| 6 | `ProductReveal` | Section 05 — The Tech · continued |
| 7 | `Docking` | Section 06 — The Tech · Autonomous Docking |
| 8 | `PhysicalAI` | Section 07 — Physical AI |
| 9 | `PostMortem` | Section 08 — The Map |
| 10 | `BuildingEPod` | Section 09 — Building the E-POD |
| 11 | `Traction` | Section 10 — Traction & Validation |
| 12 | `Validation` | Section 10 — Traction & Validation · organic demand |
| 13 | `MediaCoverage` | Section 10 — Traction & Validation · press coverage |
| 14 | `B2BFleet` | Section 11 — Modular Platform |
| 15 | `MarketSize` | Section 12 — The Market |
| 16 | `Personas` | Section 12 — The Market · target customers |
| 17 | `EconomicsOps` | Section 13 — Economics & Ops |
| 18 | `TeamForces` | Section 14 — The Forces |
| 19 | `RoadmapScrolly` | Section 15 — The Fuel |
| 20 | `Feedback` | Section 15 — Your Verdict · continued |

`Footer` sits outside `DeckShell` and is fitted separately, so it gets its own
scroll stop.

This is the list for the deck at `/`. The bridge deck at `/bridge` drops
`Validation`, drops the global-expansion screen inside `MarketSize`, and
passes `variant="bridge"` to `Traction`, `MediaCoverage`, `MarketSize` and
`RoadmapScrolly`.

Three of these components run on two screens each — `Validation` (the comment
wall and the long-form replies), `MarketSize` (the funnel, then the
global-expansion screen) and `RoadmapScrolly` — so the deck at `/` is 23
full-screen sections, and the bridge deck is 20.

## Motion

Framer Motion is used for *subtle* scroll-driven entrances — staggered reveals
on view, a count-up on the market figures, a single red bar that grows down
the funding timeline, and one constant-speed marquee over the build photos. No
3D tilt, no scroll-jacking. `prefers-reduced-motion` collapses everything to
its final state.

The deck's scroll behaviour lives in `DeckShell` + `useFitScale`: every section
is exactly one screen tall, and a section whose content is taller than the
screen is scaled down (via the standalone CSS `scale` property, so it composes
with Framer Motion's `transform` rather than overwriting it) until all of it
fits at once. The reader never has to scroll twice to finish reading. Below
640px the fit is switched off entirely and the deck becomes an ordinary
scrolling page.

## Investor feedback

The verdict widget (Section 09) and the header Invest button both write to
`POST /api/feedback`, which stores into Neon via `@neondatabase/serverless`.
The schema is created lazily on first write, so there is no migration step.

`DATABASE_URL` is optional. With no database configured every write degrades to
a no-op that reports `stored: false` instead of throwing — a dead database is
our problem, never something an investor sees on screen. See
[`docs/FEEDBACK.md`](docs/FEEDBACK.md) for the setup.

## Scripts

```bash
# regenerate the brief deck PDF (1920x1080 slides -> Jedlik-Pitch-Deck-Brief.pdf)
PUPPETEER_CORE=1 CHROME_PATH=/path/to/chrome EXPORT_URL=http://localhost:3000 \
  node scripts/export-pdf.js

# regenerate the detailed deck PDF (-> Jedlik-Pitch-Deck-Detailed.pdf)
PUPPETEER_CORE=1 CHROME_PATH=/path/to/chrome EXPORT_URL=http://localhost:3000/detail \
  node scripts/export-detail-pdf.js

# screenshot the deck, one PNG per section, into .shots/
CHROME_PATH=/path/to/chrome node scripts/shot.js http://localhost:3000 mylabel
```

`PUPPETEER_CORE=1` makes `export-pdf.js` use `puppeteer-core` (the only Puppeteer
installed) and point it at the Chrome binary named by `CHROME_PATH`. Without it
the script tries to require the full `puppeteer` package, which is not a
dependency and will fail. `shot.js` always uses `puppeteer-core`.

The two deck PDFs in the repo root are build artefacts, regenerated with the
commands above and committed so they can be emailed without a build step.

## Deploying

Push to `main`. Vercel builds and deploys to pitch.jedlik.in automatically —
there is no CI workflow file and no deploy step to run by hand. `vercel.json`
pins the framework and the build command.
