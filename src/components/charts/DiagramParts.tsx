"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const RED = "#C8023B";
const INK = "#000000";

/*
 * Business-model wheel label geometry.
 *
 * The wheel is drawn in a 360-unit viewBox. Each block sits in a circle
 * of radius BLOCK_R and its title is set in a bold display face. Text
 * has to be measured rather than counted, because a line that fits
 * comfortably between the left and right of the circle at its own
 * vertical offset can still poke out of the curve near the top or
 * bottom of the block.
 */
const BLOCK_R = 38;
const LABEL_FONT_SIZE = 12;
const LABEL_LINE_HEIGHT = 11;
const MAX_LINES = 3;

/**
 * Short forms used only on the radial wheel.
 *
 * "relationships" needs about 81 units of width at the label size and
 * the block circle only offers 69, so that one title uses a shorter
 * form on the wheel. Breaking the word across lines ("relations /
 * hips") looks like a typo. The full title still appears on the
 * detail cards, where there is room for it.
 */
const SHORT_LABELS: Record<string, string> = {
  "Customer relationships": "Customer relations",
};

/**
 * Advance width of every glyph the wheel can draw, in em.
 *
 * These are MEASURED, not estimated. The wheel used to assume a flat
 * 0.62em per character, which is far wider than the real face: it
 * over-estimated "activities" by about 60%, so the wrapper believed the
 * word could not fit inside its circle and broke it mid-word —
 * "activitie" / "s", and "propositi" / "on" for "proposition". A
 * hyphen-free word split across two lines reads as a typo.
 *
 * The table was measured off the loaded font with
 * `scripts/measure-glyphs.js`, which sums the same per-character
 * advances against a canvas and reports the difference. Every entry is
 * a slight OVER-estimate of the painted width (kerning pairs the
 * canvas applies but the sum does not), so a line that measures as
 * fitting here really does fit.
 *
 * A static table rather than a live canvas measurement, because the SVG
 * has to render identically on the server and in the browser.
 */
const GLYPH_EM: Record<string, number> = {
  " ": 0.254, A: 0.634, B: 0.664, C: 0.644, D: 0.666, E: 0.554,
  F: 0.534, G: 0.662, H: 0.656, I: 0.264, J: 0.61, K: 0.626,
  L: 0.542, M: 0.882, N: 0.67, O: 0.676, P: 0.604, Q: 0.676,
  R: 0.632, S: 0.606, T: 0.588, U: 0.672, V: 0.618, W: 0.898,
  X: 0.644, Y: 0.624, Z: 0.576, a: 0.578, b: 0.638, c: 0.586,
  d: 0.638, e: 0.577, f: 0.436, g: 0.638, h: 0.616, i: 0.266,
  j: 0.268, k: 0.564, l: 0.266, m: 0.854, n: 0.616, o: 0.612,
  p: 0.638, q: 0.638, r: 0.396, s: 0.524, t: 0.456, u: 0.616,
  v: 0.548, w: 0.784, x: 0.592, y: 0.616, z: 0.518, "&": 0.591,
  ".": 0.298, ",": 0.294, "-": 0.432, "'": 0.294, "(": 0.398,
  ")": 0.39, "/": 0.388,
};

/** Advance width of a character the table does not know, in em. */
const UNKNOWN_GLYPH_EM = 0.6;

/** Width of a line of text in viewBox units. */
function measureText(line: string): number {
  let em = 0;
  for (const ch of line) em += GLYPH_EM[ch] ?? UNKNOWN_GLYPH_EM;
  return em * LABEL_FONT_SIZE;
}

/**
 * The widest a line of text can be at a given vertical offset from the
 * circle's centre and still sit inside the circle's edge.
 *
 * For a circle of radius r whose centre is at (cx, cy), a line drawn at
 * y = cy + dy is bounded by the chord of the circle at that height:
 * half-width = sqrt(r^2 - dy^2). A little of that is given up as
 * padding so the glyphs never touch the stroke.
 */
function chordWidth(dy: number, r = BLOCK_R): number {
  const usable = Math.max(0, r - 2);
  return 2 * Math.sqrt(Math.max(0, usable * usable - dy * dy));
}

/**
 * Break a single word into chunks that each fit the given width, so a
 * long word like "relationships" is split rather than allowed to bleed
 * outside the circle.
 */
function splitWord(word: string, budget: number): string[] {
  const chunks: string[] = [];
  let current = "";
  for (const ch of word) {
    const candidate = current + ch;
    if (current && measureText(candidate) > budget) {
      chunks.push(current);
      current = ch;
    } else {
      current = candidate;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

/**
 * CanvasWheel — the nine-block business model canvas drawn as a radial
 * diagram rather than a flat grid. Blocks sit around a circle with a
 * central hub. Hovering a block highlights it and its spokes.
 *
 * Labels are wrapped onto short lines and set inside generous circles so
 * nothing ever bleeds past the circle edge. Titles are never truncated.
 *
 * The radial diagram is deliberately its own component, separate from
 * `CanvasBlockGrid`, so the two halves of section 06 can live on
 * separate pages. Fitting the wheel and all nine detail cards onto one
 * screen forced the whole section down to the 0.5 scale floor, which
 * rendered the body copy at about 6px on a desktop.
 */
export function CanvasWheel({
  blocks,
}: {
  blocks: { title: string; items: string[] }[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [active, setActive] = useState<number | null>(null);

  const n = blocks.length;
  // Ring radius and viewBox are sized so nine circles of BLOCK_R fit
  // around the hub with clear air between neighbours. Circumference
  // spacing at R=152 is about 106 units, comfortably more than the
  // 76-unit diameter of a block circle.
  const R = 152;
  const C = 190;
  const cx = 190;
  const cy = 190;

  const pos = (i: number) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R };
  };

  /**
   * The width a line may occupy, given how many lines the stack has.
   *
   * The lines are centred on the circle's centre, so line `i` of an
   * `n`-line stack sits at a vertical offset of
   * `(i - (n - 1) / 2) * LABEL_LINE_HEIGHT` from it. The chord of the
   * circle is widest through the middle and narrows towards the top
   * and bottom, so the OUTER lines of a tall stack get less room than
   * the middle one.
   *
   * This matters: a single global budget taken at the worst-case
   * offset holds every line to the narrowest chord, which leaves the
   * middle line using only a fraction of the room it actually has.
   */
  const lineBudgets = (n: number): number[] =>
    Array.from({ length: n }, (_, i) => {
      const dy = (i - (n - 1) / 2) * LABEL_LINE_HEIGHT;
      return chordWidth(dy);
    });

  /**
   * Split a block title into lines that genuinely fit inside the circle.
   *
   * Each candidate line is measured against the chord available at that
   * line's own vertical offset, so a line near the top or bottom of the
   * block is held to a narrower width than one running through the
   * middle.
   *
   * Words are never broken across lines. A title that cannot be laid
   * out on word boundaries at a readable size uses the short form in
   * `SHORT_LABELS` instead — splitting "relationships" into "relations
   * hips" reads as a mistake.
   */
  const wrap = (title: string): string[] => {
    const label = SHORT_LABELS[title] ?? title;
    const words = label.split(" ");

    /*
     * Try the shortest stack first: one line leaves the text on the
     * circle's centre line, where the chord is widest, and every extra
     * line pushes the outer lines further from it. Each attempt lays
     * the words out greedily against the per-line budgets for that
     * stack height, and is accepted only if every word is placed.
     */
    for (let n = 1; n <= MAX_LINES; n++) {
      const budgets = lineBudgets(n);
      const lines: string[] = [];
      let placed = 0;

      for (let li = 0; li < n; li++) {
        let current = "";
        while (placed < words.length) {
          const candidate = current ? `${current} ${words[placed]}` : words[placed];
          if (measureText(candidate) > budgets[li]) break;
          current = candidate;
          placed++;
        }
        // No word at all fits on this line: this stack height is too
        // small for the title.
        if (!current) break;
        lines.push(current);
      }

      if (placed === words.length) return lines;
    }

    /*
     * Nothing fits on word boundaries — a single word is wider than
     * the circle. Breaking the characters is a last resort, but a
     * smeared label is worse than a broken one.
     */
    const tightest = Math.min(...lineBudgets(MAX_LINES));
    return words.flatMap((w) =>
      measureText(w) > tightest ? splitWord(w, tightest) : [w]
    );
  };

  return (
    <div ref={ref} className="mx-auto w-full max-w-[min(520px,52vh)]">
      <svg viewBox="0 0 380 380" className="w-full" role="img" aria-label="Business model canvas">
          {/* spokes */}
          {blocks.map((b, i) => {
            const p = pos(i);
            return (
              <motion.line
                key={b.title}
                x1={cx}
                y1={cy}
                x2={p.x}
                y2={p.y}
                stroke={active === i ? RED : "#E5E5E5"}
                strokeWidth={active === i ? 1.6 : 1}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.05 }}
              />
            );
          })}

          {/* centre hub */}
          <motion.circle
            cx={cx}
            cy={cy}
            r="48"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="1.5"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
          <text
            x={cx}
            y={cy - 4}
            textAnchor="middle"
            className="fill-[#000000] font-display"
            fontSize="14"
            fontWeight="700"
            letterSpacing="0.06em"
          >
            JEDLIK
          </text>
          <text
            x={cx}
            y={cy + 14}
            textAnchor="middle"
            className="fill-[#6B6B6B] font-display"
            fontSize="12"
            letterSpacing="0.14em"
          >
            E-POD
          </text>

          {/* blocks */}
          {blocks.map((b, i) => {
            const p = pos(i);
            const isActive = active === i;
            const lines = wrap(b.title);
            // Centre the actual stack of lines on the circle's centre.
            const startY = p.y - ((lines.length - 1) * LABEL_LINE_HEIGHT) / 2;
            return (
              <motion.g
                key={b.title}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.55, delay: 0.15 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isActive ? 32 : BLOCK_R}
                  fill={isActive ? RED : "#FFFFFF"}
                  stroke={isActive ? RED : INK}
                  strokeWidth="1.5"
                />
                {lines.map((line, li) => (
                  <text
                    key={line + li}
                    x={p.x}
                    y={startY + li * LABEL_LINE_HEIGHT}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="font-display"
                    fontSize={LABEL_FONT_SIZE}
                    fontWeight="700"
                    fill={isActive ? "#FFFFFF" : INK}
                  >
                    {line}
                  </text>
                ))}
              </motion.g>
            );
          })}
        </svg>
    </div>
  );
}

/**
 * CanvasBlockGrid — the nine business-model blocks written out in full.
 *
 * Split out of `CanvasWheel` so the detail cards can be paginated
 * independently of the radial diagram. The cards keep the hover link to
 * the wheel, so hovering a block here still highlights it on the
 * diagram page.
 */
export function CanvasBlockGrid({
  blocks,
  columns = 3,
}: {
  blocks: { title: string; items: string[] }[];
  columns?: 2 | 3;
}) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div
      className={`grid items-start gap-px border border-rule bg-paper-2 ${
        columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"
      }`}
    >
      {blocks.map((b) => {
        const hasTitle = Boolean(b.title && b.title.trim());
        const hasItems = Boolean(b.items && b.items.length > 0);
        // A cell with neither a title nor any items has nothing to show.
        // Rendering it would leave an empty bordered box in the grid.
        if (!hasTitle && !hasItems) return null;

        return (
        <div
          key={b.title}
          onMouseEnter={() => setActive(b.title)}
          onMouseLeave={() => setActive(null)}
          className={`bg-paper-2 p-5 transition-colors ${
            active === b.title ? "outline outline-1 outline-red" : ""
          }`}
        >
          {hasTitle ? (
            <p className="font-display text-[15px] font-bold uppercase tracking-[0.16em] text-red">
              {b.title}
            </p>
          ) : null}
          {hasItems ? (
            <ul className="mt-3 space-y-1.5">
              {b.items.map((it) => (
                <li key={it} className="text-[0.9375rem] leading-relaxed text-muted">
                  {it}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        );
      })}
    </div>
  );
}

/**
 * StageTimeline — the go-to-market path shown as a set of stage cards.
 * The rising staircase graphic was removed; the cards carry the story.
 */
export function StageTimeline({
  stages,
}: {
  stages: { stage: string; scale: string; detail: string }[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    // `items-start` stops the short stage cards from stretching to the
    // height of the tallest sibling, which left a blank panel beside the
    // break-even card. The container keeps `bg-paper-2` rather than
    // `bg-rule` so the area below the shorter cards reads as paper, not as
    // a grey stripe; the `gap-px` hairlines still separate the cards.
    <div
      ref={ref}
      className="grid items-start gap-px border border-rule bg-paper-2 md:grid-cols-2 lg:grid-cols-4"
    >
      {stages.map((s, i) => (
        <motion.div
          key={s.stage}
          className="bg-paper-2 p-6"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
        >
          <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-red">
            Stage {i + 1}
          </p>
          <p className="mt-2 font-display text-lg font-bold tracking-tight text-ink">{s.stage}</p>
          <p className="mt-3 font-display text-[15px] font-semibold text-ink">{s.scale}</p>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.detail}</p>
        </motion.div>
      ))}
    </div>
  );
}

/**
 * CompareBars — two-bar comparison (ours vs manual / now vs later).
 * Animates both bars and shows the delta between them.
 */
export function CompareBars({
  rows,
}: {
  rows: { label: string; ours: string; theirs: string; effect: string; oursValue?: number; theirsValue?: number }[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="chart-panel space-y-7">
      {rows.map((r, i) => {
        const max = Math.max(r.oursValue ?? 0, r.theirsValue ?? 0, 1);
        return (
          <div key={r.label}>
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-display text-[15px] font-semibold text-ink">{r.label}</span>
              <span className="text-[15px] text-muted">{r.effect}</span>
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-3">
                <span className="w-24 shrink-0 font-display text-xs font-bold uppercase tracking-[0.14em] text-muted">
                  Dark factory
                </span>
                <div className="h-6 flex-1 bg-rule">
                  <motion.div
                    className="h-6"
                    style={{ backgroundColor: RED }}
                    initial={{ width: 0 }}
                    animate={
                      inView ? { width: `${((r.oursValue ?? 0) / max) * 100}%` } : { width: 0 }
                    }
                    transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <span className="w-32 shrink-0 text-right font-display text-sm font-bold text-ink">
                  {r.ours}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-24 shrink-0 font-display text-xs font-bold uppercase tracking-[0.14em] text-muted">
                  Manual CKD
                </span>
                <div className="h-6 flex-1 bg-rule">
                  <motion.div
                    className="h-6 bg-ink"
                    initial={{ width: 0 }}
                    animate={
                      inView ? { width: `${((r.theirsValue ?? 0) / max) * 100}%` } : { width: 0 }
                    }
                    transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <span className="w-32 shrink-0 text-right font-display text-sm font-bold text-muted">
                  {r.theirs}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
