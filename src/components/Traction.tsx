"use client";

import { motion } from "framer-motion";
import { tractionSignals, sectionCopy } from "@/data/jedlikData";

/**
 * Section 10: Institutional Pull, behind the vehicle.
 *
 * The anchor institutions are one of the strongest proof points in the
 * deck, and they used to sit at the bottom of the team section, reading
 * as a footnote under the portraits.
 *
 * One screen carries the whole of it: the organic registrations, then
 * the institutions that are evaluating the e-POD. Each item states the
 * counterparty, the status and what it unlocks. Nothing here is a
 * customer order or a revenue commitment: both counterparties are at the
 * commercial-pilot intent and evaluation stage.
 *
 * Two variants of the same screen:
 *
 *  - "brief" (default) — the deck at "/". It opens Section 10, which
 *    also carries the comment wall, so it is named "Traction &
 *    Validation" and its line still says the operators are global.
 *
 *  - "bridge" — the standalone deck at "/bridge". There the comment wall
 *    is gone, so the section is Traction on its own, and the line names
 *    the market we are building for: India, and only India.
 */
export default function Traction({
  variant = "brief",
}: {
  variant?: "brief" | "bridge";
}) {
  const copy = sectionCopy.traction;
  const isBridge = variant === "bridge";
  const eyebrow = isBridge ? sectionCopy.bridge.traction.eyebrow : copy.eyebrow;
  const sub = isBridge ? sectionCopy.bridge.traction.sub : copy.sub;

  return (
    <section id="traction" className="snap-fit-center relative px-6 py-5 md:px-10 md:py-7">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display-lg mt-3 max-w-[18ch] text-ink">
          {copy.headline}
        </h2>
        <p className="mt-3 max-w-[52ch] text-[17px] leading-relaxed text-muted md:text-[19px]">
          {sub}
        </p>

        {/* The registrations: the one traction number, stated once. */}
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
              <span className="font-display text-[17px] font-bold uppercase leading-snug tracking-tight text-ink md:text-[19px]">
                {t.party}
              </span>
              <p className="mt-1.5 text-sm leading-relaxed text-muted md:text-base">
                <span className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-red md:text-base">
                  {t.status}
                </span>
                <span aria-hidden="true"> · </span>
                {t.unlocks}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
