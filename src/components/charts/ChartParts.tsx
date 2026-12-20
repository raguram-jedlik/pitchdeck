"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/* ------------------------------------------------------------------ */
/* Shared primitives.                                                  */
/* ------------------------------------------------------------------ */

const RULE = "#E5E5E5";

/**
 * The chart palette.
 *
 * The page itself is strict black / white / red. A pie chart cannot work
 * that way: five slices drawn in three values read as one grey blob, and
 * two charts built the same way look like the same chart twice — which
 * is exactly what happened when every chart in the data room was red,
 * ink and grey.
 *
 * So the charts get a small categorical set: the deck's crimson and ink
 * first, then four muted print hues — slate, teal, ochre and plum — that
 * sit on warm paper without turning the page into a dashboard. Each
 * chart takes a different run of the cycle, so no two charts read alike,
 * and every slice inside a chart is told apart from its neighbours.
 */
export const CHART_COLORS = {
  red: "#C8023B",
  ink: "#141414",
  slate: "#3F5A73",
  teal: "#1F6F6B",
  ochre: "#B5730F",
  plum: "#6B2D5C",
  muted: "#6B6B6B",
} as const;

export type ChartColor = keyof typeof CHART_COLORS;

/**
 * The run of hues a chart walks through when it is not told otherwise.
 */
export const CHART_CYCLE: ChartColor[] = [
  "red",
  "ink",
  "slate",
  "teal",
  "ochre",
  "plum",
];

/**
 * AnimatedBar: a horizontal bar that grows from zero when scrolled into
 * view. The fill takes a chart colour, so a bar and the slice it belongs
 * to are always the same colour.
 */
export function AnimatedBar({
  percent,
  color = "red",
  height = "h-2",
  delay = 0,
  className = "",
}: {
  percent: number;
  color?: ChartColor;
  height?: string;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const fill = CHART_COLORS[color] ?? CHART_COLORS.red;

  return (
    <div ref={ref} className={`w-full bg-rule ${className}`}>
      <motion.div
        className={height}
        style={{ backgroundColor: fill }}
        initial={{ width: 0 }}
        animate={inView ? { width: `${percent}%` } : { width: 0 }}
        transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

/**
 * DonutChart: a pie/donut built from SVG arcs. `slices` is a list of
 * { label, value, color } where color is a key of CHART_COLORS.
 * Centre slot holds an optional headline.
 *
 * The centre slot is the fiddly part. The hole in the middle of the ring
 * is a circle of a known diameter, and a headline set in it has to live
 * INSIDE that circle: a long label set on one line runs straight through
 * the ring and lands on the slices, which is what "the header clashes
 * with the pie" means. So the headline is given a box that is a measured
 * fraction of the hole, and the label wraps inside it: the number on top,
 * the label under it, both contained.
 *
 * The slice separators matter for the same reason. Two adjacent slices in
 * the same colour merge into one shape, so each arc is drawn a little
 * short and the rule-coloured track shows through as a hairline between
 * them.
 */
export function DonutChart({
  slices,
  size = 220,
  thickness = 34,
  centreLabel,
  centreValue,
  showLegend = true,
  bare = false,
}: {
  slices: { label: string; value: number; color: ChartColor }[];
  size?: number;
  thickness?: number;
  centreLabel?: string;
  centreValue?: string;
  /**
   * Set false when the surrounding layout already spells the slices out
   * as labelled rows. The built-in legend would then duplicate that
   * content and push the chart out of alignment with it.
   */
  showLegend?: boolean;
  /**
   * Set true when the chart sits beside its own labelled list: the panel
   * padding is dropped so the artwork lines up with the list.
   */
  bare?: boolean;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hover, setHover] = useState<number | null>(null);

  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const r = (size - thickness) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * r;

  /*
   * The hole, in viewBox units. The headline box is a fraction of it, so
   * the type can never reach the ring however long the label is. The box
   * is expressed as a percentage of the holder, which is what makes the
   * constraint hold at every width: the artwork scales with the box and
   * the headline scales with the artwork.
   */
  const hole = Math.max(0, size - thickness);
  const centreWidth = hole > 0 ? (hole * 0.74 / size) * 100 : 100;

  /*
   * The gap between two slices, in units of the circumference. Two
   * adjacent slices in the same colour would otherwise read as one
   * shape; a hairline of the rule colour between them keeps them apart.
   */
  const gap = slices.length > 1 ? Math.min(3, circumference * 0.006) : 0;

  const colorOf = (c: ChartColor) => CHART_COLORS[c] ?? CHART_COLORS.red;

  let offset = 0;
  const arcs = slices.map((s) => {
    const frac = s.value / total;
    const full = frac * circumference;
    const len = Math.max(1, full - gap);
    const arc = { ...s, len, offset: offset + gap / 2, frac };
    offset += full;
    return arc;
  });

  return (
    <div
      className={`chart-panel flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8 ${
        showLegend ? "": "sm:justify-center"
      } ${bare ? "chart-panel-bare": ""}`}
    >
      {/*
       * The holder is fluid: it takes the width of its column but never
       * exceeds `size`, so the donut scales down on narrow phones instead of
       * overflowing its container. `mx-auto` keeps it centred in the column.
       * The svg itself is width/height 100% over a fixed viewBox, so the
       * artwork scales with the box.
       */}
      <div
        className="relative mx-auto w-full shrink-0 sm:shrink"
        style={{ maxWidth: size, aspectRatio: "1 / 1" }}
      >
        <svg
          ref={ref}
          className="h-full w-full"
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          /*
            A chart is not a picture of numbers: it is a set of named
            shares. The label spells them out, so the chart is not read
            by colour alone. The rows beside the chart carry the same
            numbers, which is the fallback for anyone who cannot see it.
          */
          aria-label={arcs
            .map((a) => `${a.label} ${a.value}%`)
            .join(", ")}
        >
          <g transform={`rotate(-90 ${cx} ${cy})`}>
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke={RULE}
              strokeWidth={thickness}
            />
            {arcs.map((a, i) => (
              <motion.circle
                key={a.label}
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke={colorOf(a.color)}
                strokeWidth={hover === i ? thickness + 5: thickness}
                strokeDasharray={`${a.len} ${circumference - a.len}`}
                strokeDashoffset={-a.offset}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                initial={{ strokeDasharray: `0 ${circumference}`, opacity: 0 }}
                animate={
                  inView
                    ? { strokeDasharray: `${a.len} ${circumference - a.len}`, opacity: 1 }
                    : { strokeDasharray: `0 ${circumference}`, opacity: 0 }
                }
                transition={{ duration: 0.9, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              />
            ))}
          </g>
        </svg>
        {/* The headline, held inside the hole. The number sits on top, the
            label under it, and the label wraps rather than running out
            through the ring. */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            className="flex flex-col items-center gap-0.5 text-center"
            style={{ width: `${centreWidth}%` }}
          >
            {hover !== null ? (
              <>
                <span className="font-display text-[1.05rem] font-bold leading-none text-ink md:text-xl">
                  {arcs[hover].value}
                  {arcs[hover].frac < 0.01 ? "%": ""}
                </span>
                <span className="text-[10px] font-medium uppercase leading-[1.3] tracking-[0.1em] text-muted md:text-[11px]">
                  {arcs[hover].label}
                </span>
              </>
            ) : (
              <>
                {centreValue ? (
                  <span className="font-display text-[1.05rem] font-bold leading-none text-ink md:text-xl">
                    {centreValue}
                  </span>
                ) : null}
                {centreLabel ? (
                  <span className="text-[10px] font-medium uppercase leading-[1.3] tracking-[0.1em] text-muted md:text-[11px]">
                    {centreLabel}
                  </span>
                ) : null}
              </>
            )}
          </div>
        </div>
      </div>

      {showLegend ? (
        <ul className="w-full space-y-2.5">
          {arcs.map((a, i) => (
            <li
              key={a.label}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className="flex items-center gap-3 text-[15px]"
            >
              <span
                className="h-2.5 w-2.5 shrink-0"
                style={{ backgroundColor: colorOf(a.color) }}
              />
              <span className="flex-1 text-ink">{a.label}</span>
              <span className="font-display font-bold text-ink">{a.value}%</span>
            </li>
          ))}
        </ul>
      ): null}
    </div>
  );
}
