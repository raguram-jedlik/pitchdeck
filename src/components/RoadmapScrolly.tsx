"use client";

import { motion } from "framer-motion";
import {
  bridgeFundingAsk,
  bridgeRoadmap,
  fundingAsk,
  roadmap,
  sectionCopy,
} from "@/data/jedlikData";

/**
 * Section 14: The Fuel.
 *
 * Two screens. The first is the ask and exactly what it buys; the second
 * is the nine-year funding and execution roadmap.
 *
 * The roadmap is a staircase, not a list. Each round's step sits a little
 * higher than the one before it, so the shape of the plan is visible
 * before a word of it is read. Under the year range and the round, the
 * tags carry what that step actually is.
 *
 * Two variants of the same section:
 *
 *  - "brief" (default) — the Pre-Seed ask of ₹7 Cr over four buckets, and
 *    the four-round roadmap, with the Pre-Seed marked as the current step.
 *
 *  - "bridge" — the standalone bridge deck at /bridge: a ₹1 Cr, six-month
 *    bridge at a ₹25 Cr valuation split three ways (HR 80%, Admin 10%,
 *    R&D 10%), and the same nine-year roadmap with the bridge added ahead
 *    of the Pre-Seed as the current step.
 */
export default function RoadmapScrolly({
  variant = "brief",
}: {
  variant?: "brief" | "bridge";
}) {
  const isBridge = variant === "bridge";
  const ask = isBridge ? bridgeFundingAsk : fundingAsk;
  const steps = isBridge ? bridgeRoadmap : roadmap;
  const sub = isBridge ? sectionCopy.fuel.bridgeSub : sectionCopy.fuel.sub;

  return (
    <>
      {/* ---------------- The ask ---------------- */}
      <section id="the-fuel" className="snap-fit-center relative px-6 py-6 md:px-10 md:py-8">
        <div className="mx-auto max-w-deck">
          <p className="eyebrow">{sectionCopy.fuel.eyebrow}</p>
          <h2 className="display-lg mt-3 max-w-[18ch] text-ink">
            {sectionCopy.fuel.headline}
          </h2>
          <p className="mt-3 max-w-[58ch] text-[17px] leading-relaxed text-muted md:text-[19px]">
            {sub}
          </p>

          {/* The ask, stated once, in the deck's own red. */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="mt-4 border-y-2 border-ink bg-paper-2 px-4 py-3"
          >
            <p className="font-display text-[15px] font-bold uppercase leading-snug tracking-[0.06em] text-red md:text-[17px]">
              {ask.callout}
            </p>
          </motion.div>

          {/* Use of funds */}
          <h3 className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted md:text-base">
            {isBridge
              ? bridgeFundingAsk.useOfFundsHeading
              : "Pre-Seed use of funds · ₹7 Cr, Years 1–2 execution"}
          </h3>

          <ul
            className={`mt-2 grid grid-cols-1 gap-px bg-rule ${
              isBridge ? "sm:grid-cols-3" : "sm:grid-cols-2"
            }`}
          >
            {ask.buckets.map((b, i) => (
              <motion.li
                key={b.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="bg-paper-2 p-3.5 md:p-4"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-[18px] font-bold tracking-tight text-ink md:text-[20px]">
                    {b.percent}%
                  </span>
                  <span className="font-display text-[15px] font-bold text-red md:text-[16px]">
                    {b.amount}
                  </span>
                </div>
                <div className="mt-2 h-1 w-full bg-rule">
                  <div
                    className="h-full bg-ink"
                    style={{ width: `${b.percent}%` }}
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted md:text-[15px]">
                  {b.label}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- The nine-year roadmap ---------------- */}
      <section id="the-roadmap" className="snap-fit-center relative px-6 py-5 md:px-10 md:py-7">
        <div className="mx-auto max-w-deck">
          <p className="eyebrow">
            {sectionCopy.fuel.eyebrow}
            <span className="text-muted"> · continued</span>
          </p>
          <h2 className="display-lg mt-3 max-w-[18ch] text-ink">
            {sectionCopy.fuel.roadmap}
          </h2>

          {/* The staircase itself. It sits in a row of its own, above the
              cards, so the rounds can rise without pushing the sets of
              copy out of line with each other. The steps are filled from
              a common baseline, so the profile of the plan reads as one
              shape. */}
          <div
            aria-hidden="true"
            className={`mt-4 hidden grid-cols-1 gap-px sm:grid-cols-2 lg:grid ${
              isBridge ? "lg:grid-cols-5" : "lg:grid-cols-4"
            }`}
          >
            {steps.map((m, i) => (
              <span key={`${m.year}-riser`} className="deck-step flex items-end">
                <span
                  className={`deck-step-block w-full ${
                    m.isNow ? "bg-red": "bg-ink/10"
                  }`}
                  style={{ "--deck-step": i + 1 } as React.CSSProperties}
                />
              </span>
            ))}
          </div>

          {/* The rounds, side by side. */}
          <ol
            className={`mt-px grid grid-cols-1 gap-px bg-rule sm:grid-cols-2 lg:grid ${
              isBridge ? "lg:grid-cols-5" : "lg:grid-cols-4"
            }`}
          >
            {steps.map((m, i) => (
              <motion.li
                key={`${m.year}-${m.label}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="flex flex-col bg-paper-2"
              >
                <div className="flex flex-1 flex-col p-3 md:p-4">
                  <span
                    className={`font-display text-[20px] font-bold tracking-tight md:text-[24px] ${
                      m.isNow ? "text-red": "text-ink"
                    }`}
                  >
                    {m.year}
                  </span>
                  <span className="mt-0.5 font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-muted md:text-[13px]">
                    {m.label}
                  </span>

                  {m.isNow && (
                    <span className="mt-1.5 inline-flex w-fit items-center bg-red px-2 py-0.5 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-paper">
                      Now
                    </span>
                  )}

                  <ul className="mt-2 space-y-1">
                    {m.tags.map((tag) => (
                      <li
                        key={tag}
                        className="flex gap-2 text-[13px] leading-snug text-ink md:text-[14px]"
                      >
                        <span className="dot mt-[0.35rem] shrink-0" aria-hidden="true" />
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
