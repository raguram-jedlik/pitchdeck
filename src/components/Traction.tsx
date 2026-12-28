"use client";

import { motion } from "framer-motion";
import {
  sectionCopy,
  tractionCoverage,
  tractionStats,
} from "@/data/jedlikData";
import CoverageCircle from "@/components/charts/CoverageCircle";

/**
 * Section 10: Traction.
 *
 * One screen, and mostly numbers. The left column is the counts —
 * registrations, spend, enquiries, pilots. The right column is the
 * coverage circle: the Indian market being filled, one ring per horizon
 * of the roadmap, with the number of cities on the ring itself.
 *
 * The market in the middle of the circle is India, and India is the only
 * market this deck names. The plan does not claim anything else yet.
 */
export default function Traction() {
  const copy = sectionCopy.traction;

  return (
    <section id="traction" className="snap-fit-center relative px-6 py-5 md:px-10 md:py-7">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 className="display-lg mt-3 max-w-[18ch] text-ink">
          {copy.headline}
        </h2>
        <p className="mt-3 max-w-[46ch] text-[17px] leading-relaxed text-muted md:text-[19px]">
          {copy.sub}
        </p>

        <div className="mt-5 grid gap-6 md:grid-cols-[1.05fr_0.95fr] md:gap-8">
          {/* ---------------- The counts ---------------- */}
          <div>
            {/* The registrations: the one traction number, stated once. */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-y-2 border-ink bg-paper-2 px-4 py-3"
            >
              <span className="font-display text-4xl font-bold leading-none tracking-tight text-red md:text-5xl">
                {copy.stat}
              </span>
              <span className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-ink md:text-base">
                {copy.statLabel}
              </span>
              <span className="w-full text-sm leading-relaxed text-muted md:text-base">
                {copy.statNote}
              </span>
            </motion.div>

            {/* Three counts, each with its one-line note. */}
            <ul className="mt-4 grid grid-cols-1 gap-px bg-rule sm:grid-cols-3">
              {tractionStats.map((s, i) => (
                <motion.li
                  key={s.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                  className="bg-paper-2 p-3.5 md:p-4"
                >
                  <span className="font-display text-[26px] font-bold leading-none tracking-tight text-ink md:text-[30px]">
                    {s.value}
                  </span>
                  <span className="mt-1.5 block font-display text-[12px] font-semibold uppercase leading-snug tracking-[0.14em] text-ink md:text-[13px]">
                    {s.label}
                  </span>
                  <span className="mt-1 block text-[13px] leading-snug text-muted md:text-[14px]">
                    {s.note}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* ---------------- The coverage circle ---------------- */}
          <div>
            <CoverageCircle rings={tractionCoverage} />

            {/* The same counts in words, so the circle is never read by
                colour alone. */}
            <ul className="mt-3 grid grid-cols-1 gap-x-5 gap-y-1.5">
              {tractionCoverage.map((r) => (
                <li
                  key={r.years}
                  className="flex gap-2 text-[13px] leading-snug text-muted md:text-[14px]"
                >
                  <span className="dot mt-[0.3rem] shrink-0" aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-ink">{r.years}</span>{" "}
                    · {r.cities} {r.cities === 1 ? "city" : "cities"} — {r.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
