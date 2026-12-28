"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/**
 * The coverage circle: the market being filled, drawn as one ring per
 * horizon of the roadmap.
 *
 * The centre is the market. Each ring is one horizon, and the number on
 * the ring is how many cities that horizon reaches. The ring is filled to
 * that horizon's share of the ceiling, so the artwork reads as a circle
 * filling up as the plan runs.
 *
 * Every ring carries its count in the artwork and the same count in the
 * legend beside it, so the chart is never read by colour alone.
 */
export interface CoverageRing {
  /** The horizon, in plan years. */
  years: string;
  /** Cities reached by that horizon. */
  cities: number;
  /** What happens at that horizon. */
  note: string;
}

export default function CoverageCircle({
  rings,
  ceiling = 10,
  size = 290,
  centreLabel = "India",
  centreNote = "First market",
}: {
  rings: CoverageRing[];
  ceiling?: number;
  size?: number;
  centreLabel?: string;
  centreNote?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const cx = size / 2;
  const cy = size / 2;

  /*
   * The counts sit on one diagonal ray, one per ring, so they read as a
   * scale running out from the market rather than a column of numbers
   * stacked on the rim. The ray is at one o'clock; the arcs start at
   * three o'clock, so no count sits on the end of its own fill.
   */
  const labelAngle = (-45 * Math.PI) / 180;
  const labelX = Math.cos(labelAngle);
  const labelY = Math.sin(labelAngle);

  /*
   * The rings are laid out from the centre outwards, in the order the
   * horizons arrive: the first ring sits closest to the market in the
   * middle, the last one is the outermost. The radii are stepped so the
   * gaps between the rings stay even, and the outermost ring still clears
   * the edge of the viewBox.
   */
  const thickness = size * 0.048;
  const inner = size * 0.215;
  const step = (size * 0.5 - inner - thickness / 2) / Math.max(1, rings.length - 1);

  return (
    <div
      className="relative mx-auto w-full"
      style={{ maxWidth: size, aspectRatio: "1 / 1" }}
    >
      <svg
        ref={ref}
        className="h-full w-full"
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={rings
          .map((r) => `${r.years}: ${r.cities} ${r.cities === 1 ? "city" : "cities"}`)
          .join(", ")}
      >
        {rings.map((r, i) => {
          const radius = inner + step * i;
          const circumference = 2 * Math.PI * radius;
          const filled = Math.min(1, r.cities / ceiling);
          const length = circumference * filled;

          return (
            <g key={r.years}>
              {/* The empty track: the whole horizon, before it is reached. */}
              <circle
                cx={cx}
                cy={cy}
                r={radius}
                fill="none"
                stroke="#E5E5E5"
                strokeWidth={thickness}
              />
              {/* The filled part: the share of the ceiling this horizon
                  reaches. It starts at one o'clock, so the top of the ring
                  is left clear for the count. */}
              <motion.circle
                cx={cx}
                cy={cy}
                r={radius}
                fill="none"
                stroke={i === 0 ? "#C8023B" : "#141414"}
                strokeWidth={thickness}
                strokeLinecap="butt"
                strokeDasharray={`${length} ${circumference - length}`}
                initial={{ strokeDasharray: `0 ${circumference}` }}
                animate={
                  inView
                    ? { strokeDasharray: `${length} ${circumference - length}` }
                    : { strokeDasharray: `0 ${circumference}` }
                }
                transition={{ duration: 1, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* The count, sat on the ring. The paper halo behind the
                  glyphs keeps the stroke from running through the type
                  without breaking the arc. */}
              <text
                x={cx + labelX * radius}
                y={cy + labelY * radius}
                textAnchor="middle"
                dominantBaseline="middle"
                className="font-display"
                fontSize={size * 0.052}
                fontWeight={700}
                fill={i === 0 ? "#C8023B" : "#000000"}
                stroke="#FBFAF7"
                strokeWidth={size * 0.022}
                paintOrder="stroke"
              >
                {r.cities}
              </text>
            </g>
          );
        })}

        {/* The market, in the hole in the middle. */}
        <text
          x={cx}
          y={cy - size * 0.018}
          textAnchor="middle"
          dominantBaseline="middle"
          className="font-display"
          fontSize={size * 0.062}
          fontWeight={700}
          letterSpacing="0.04em"
          fill="#C8023B"
        >
          {centreLabel}
        </text>
        <text
          x={cx}
          y={cy + size * 0.052}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={size * 0.038}
          fontWeight={500}
          letterSpacing="0.16em"
          fill="#6B6B6B"
        >
          {centreNote.toUpperCase()}
        </text>
      </svg>
    </div>
  );
}
