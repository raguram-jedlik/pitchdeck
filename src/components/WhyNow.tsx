"use client";

import { motion } from "framer-motion";
import { whyNowCards, sectionCopy } from "@/data/jedlikData";

/**
 * Section 03 — Why Now.
 *
 * The timing argument, in three cards. Each card is a shift in the
 * world that a previous attempt did not have — battery cost, edge
 * compute, and the heat-driven demand from delivery fleets.
 */
export default function WhyNow() {
  const copy = sectionCopy.whyNow;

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

        <ul className="mt-5 grid grid-cols-1 gap-px bg-rule md:grid-cols-3">
          {whyNowCards.map((c, i) => (
            <motion.li
              key={c.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-paper-2 p-4 md:p-5"
            >
              <span className="dot" aria-hidden="true" />
              <h3 className="mt-3 font-display text-[15px] font-semibold uppercase leading-snug tracking-tight text-ink md:text-[17px]">
                {c.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
                {c.body}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
