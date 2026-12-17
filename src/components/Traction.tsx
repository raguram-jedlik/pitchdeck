"use client";

import { motion } from "framer-motion";
import { tractionSignals, sectionCopy } from "@/data/jedlikData";

/**
 * Section 09A — Institutional Pull, behind the vehicle.
 *
 * The anchor institutions are one of the strongest proof points in the
 * deck, and they used to sit at the bottom of the team section, reading
 * as a footnote under the portraits.
 *
 * Each item states the counterparty, the status and what it unlocks.
 * Nothing here is a customer order or a revenue commitment — both
 * counterparties are at the commercial-pilot intent and evaluation stage.
 */
export default function Traction() {
  const copy = sectionCopy.traction;

  return (
    <section className="snap-fit-center relative px-6 py-5 md:px-10 md:py-7">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 className="display-lg mt-3 max-w-[18ch] text-ink">
          {copy.headline}
        </h2>
        <p className="mt-3 max-w-[52ch] text-[17px] leading-relaxed text-muted md:text-[19px]">
          {copy.sub}
        </p>

        {/* The registrations — the one traction number, stated once. */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-y-2 border-ink bg-paper-2 px-4 py-3"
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

        <ul className="mt-4 grid grid-cols-1 gap-px bg-rule md:grid-cols-2">
          {tractionSignals.map((t, i) => (
            <motion.li
              key={t.party}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-paper-2 p-4 md:p-5"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-[15px] font-semibold text-ink md:text-[17px]">
                  {t.party}
                </span>
                <span className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-red md:text-base">
                  {t.status}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
                {t.unlocks}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
