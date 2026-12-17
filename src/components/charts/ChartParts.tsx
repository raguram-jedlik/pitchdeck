"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/* ------------------------------------------------------------------ */
/* Shared primitives. Strict black / white / red — no other hues.      */
/* ------------------------------------------------------------------ */

const RED = "#C8023B";
const INK = "#000000";
const RULE = "#E5E5E5";
const MUTED = "#6B6B6B";

/**
 * AnimatedBar — a horizontal bar that grows from zero when scrolled into
 * view. Colour is ink or red; the track is a hairline rule colour.
 */
export function AnimatedBar({
  percent,
  color = "red",
  height = "h-2",
  delay = 0,
  className = "",
}: {
  percent: number;
  color?: "red" | "ink";
  height?: string;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const fill = color === "red" ? RED : INK;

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
 * DonutChart — a pie/donut built from SVG arcs. `slices` is a list of
 * { label, value, color } where color is "red" | "ink" | "muted".
 * Centre slot holds an optional headline.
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
  slices: { label: string; value: number; color: "red" | "ink" | "muted" }[];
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

  const colorOf = (c: "red" | "ink" | "muted") =>
    c === "red" ? RED : c === "ink" ? INK : MUTED;

  let offset = 0;
  const arcs = slices.map((s) => {
    const frac = s.value / total;
    const len = frac * circumference;
    const arc = { ...s, len, offset, frac };
    offset += len;
    return arc;
  });

  return (
    <div
      className={`chart-panel flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8 ${
        showLegend ? "" : "sm:justify-center"
      } ${bare ? "chart-panel-bare" : ""}`}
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
          aria-label="Chart"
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
                strokeWidth={hover === i ? thickness + 5 : thickness}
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
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          {hover !== null ? (
            <>
              <span className="font-display text-xl font-bold text-ink">
                {arcs[hover].value}
                {arcs[hover].frac < 0.01 ? "%" : ""}
              </span>
              <span className="mt-1 max-w-[9rem] text-xs leading-snug text-muted">
                {arcs[hover].label}
              </span>
            </>
          ) : (
            <>
              {centreValue ? (
                <span className="font-display text-xl font-bold text-ink">{centreValue}</span>
              ) : null}
              {centreLabel ? (
                <span className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">
                  {centreLabel}
                </span>
              ) : null}
            </>
          )}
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
      ) : null}
    </div>
  );
}
