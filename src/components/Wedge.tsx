"use client";

import { motion } from "framer-motion";
import { wedgePhases, sectionCopy } from "@/data/jedlikData";

/**
 * Section 04 — The Wedge.
 *
 * One chassis, three speed tiers, three revenue engines — sequenced so
 * commercial revenue starts before public-road homologation.
 *
 * The progression is a five-column table on a desktop. On a phone the
 * table would have to scroll sideways inside a slide, so each phase
 * becomes a stacked card and every column carries its own label.
 */

const COLUMNS = [
  { key: "phase", label: "Phase" },
  { key: "market", label: "Target Market" },
  { key: "speed", label: "Governed Speed" },
  { key: "pricing", label: "Pricing & Model" },
  { key: "regulatory", label: "Regulatory Path" },
] as const;

const GRID = "md:grid-cols-[1fr_1.4fr_0.8fr_1.3fr_1.2fr]";

export default function Wedge() {
  const copy = sectionCopy.wedge;

  return (
    <section className="relative px-6 py-6 md:px-10 md:py-8">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 className="display-lg mt-3 max-w-[22ch] text-ink">
          {copy.headline}
        </h2>
        <p className="mt-3 max-w-[58ch] text-[17px] leading-relaxed text-muted md:text-[19px]">
          {copy.sub}
        </p>

        {/* The column heads — desktop only. */}
        <div className={`mt-5 hidden gap-x-4 border-b-2 border-ink pb-2 md:grid ${GRID}`}>
          {COLUMNS.map((c) => (
            <span key={c.key} className="eyebrow">
              {c.label}
            </span>
          ))}
        </div>

        <ul className="mt-3 grid gap-px bg-rule md:mt-0">
          {wedgePhases.map((p, i) => (
            <motion.li
              key={p.phase}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`grid gap-x-4 bg-paper-2 p-4 md:p-0 ${GRID}`}
            >
              <div className="md:py-3">
                <span className="eyebrow md:hidden">Phase</span>
                <p className="mt-1 font-display text-[15px] font-bold uppercase tracking-tight text-red md:mt-0 md:text-[16px]">
                  {p.phase}
                </p>
              </div>
              <div className="md:py-3">
                <span className="eyebrow md:hidden">Target Market</span>
                <p className="mt-1 text-sm leading-relaxed text-ink md:mt-0 md:text-[15px]">
                  {p.market}
                </p>
              </div>
              <div className="md:py-3">
                <span className="eyebrow md:hidden">Governed Speed</span>
                <p className="mt-1 font-display text-[15px] font-bold tracking-tight text-ink md:mt-0 md:text-[16px]">
                  {p.speed}
                </p>
              </div>
              <div className="md:py-3">
                <span className="eyebrow md:hidden">Pricing &amp; Model</span>
                <p className="mt-1 text-sm leading-relaxed text-ink md:mt-0 md:text-[15px]">
                  {p.pricing}
                </p>
              </div>
              <div className="md:py-3">
                <span className="eyebrow md:hidden">Regulatory Path</span>
                <p className="mt-1 text-sm leading-relaxed text-muted md:mt-0 md:text-[15px]">
                  {p.regulatory}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
