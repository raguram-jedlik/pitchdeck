"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { institutionalWedge, personas, sectionCopy } from "@/data/jedlikData";

/**
 * Inline TAM donut for a persona. SVG-only, no chart library.
 */
function PersonaDonut({ share, accent }: { share: number; accent: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [draw, setDraw] = useState(0);
  const size = 88;
  const radius = size / 2 - 10;
  const circumference = 2 * Math.PI * radius;
  const pct = share / 100;

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, pct, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setDraw(v),
    });
    return () => controls.stop();
  }, [inView, pct]);

  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="-rotate-90"
      aria-hidden="true"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#E5E5E5"
        strokeWidth="10"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={accent}
        strokeWidth="10"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - draw)}
        strokeLinecap="butt"
      />
      <text
        x={size / 2}
        y={size / 2 + 5}
        textAnchor="middle"
        fill="#000"
        fontSize="18"
        fontWeight="700"
        transform={`rotate(90 ${size / 2} ${size / 2})`}
        style={{ fontFamily: "var(--font-display), system-ui, sans-serif" }}
      >
        {share}%
      </text>
    </svg>
  );
}

export default function Personas() {
  return (
    <section className="snap-fit-center relative px-6 py-6 md:px-10 md:py-8">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{sectionCopy.customers.eyebrow}</p>
        <h2 className="display-lg mt-3 max-w-[28ch] text-ink">
          {sectionCopy.customers.headline}
        </h2>

        {/* The Years 1–4 wedge: the buyers who come first. */}
        <div className="mt-3 border-l-2 border-red bg-paper-2/70 px-4 py-2">
          <h3 className="font-display text-[14px] font-semibold uppercase tracking-[0.16em] text-ink md:text-[15px]">
            {institutionalWedge.title}
          </h3>
          <p className="mt-0.5 max-w-[70ch] text-sm leading-relaxed text-muted md:text-base">
            {institutionalWedge.body}
          </p>
          <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
            {institutionalWedge.segments.map((s) => (
              <li
                key={s}
                className="flex items-center gap-2 text-sm font-medium text-ink"
              >
                <span className="dot" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
        </div>

        <h3 className="mt-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted md:text-base">
          Years 5+ · B2C Segments
        </h3>

        {/* Three segments, each a donut and three chips. */}
        <div className="mt-1 grid grid-cols-1 gap-px bg-rule sm:grid-cols-3">
          {personas.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-paper-2 p-4 md:p-5"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-[15px] font-bold text-red">
                  {p.number}
                </span>
                <span className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-muted md:text-base">
                  {p.tam}
                </span>
              </div>

              {/* Infographic: donut for TAM share */}
              <div className="mt-2 flex items-center gap-3 md:mt-2.5 md:gap-4">
                <PersonaDonut share={p.share} accent={p.accent} />
                <h3 className="font-display text-[17px] font-semibold uppercase leading-tight tracking-tight text-ink md:text-[19px]">
                  {p.title}
                </h3>
              </div>

              {/* The three chips: what triggers the buy, where they are,
                  and what they are worth. */}
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {p.chips.map((chip) => (
                  <li
                    key={chip}
                    className="border border-rule px-2 py-1 text-[12px] font-medium leading-none tracking-tight text-ink md:text-[13px]"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
