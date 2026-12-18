"use client";

import { motion } from "framer-motion";
import { economicsColumns, sectionCopy } from "@/data/jedlikData";

/**
 * Section 12: Economics & Ops.
 *
 * Three pillars: the regulatory path that lets revenue start before
 * homologation, the unit economics of one vehicle, and the asset-light
 * manufacturing and service model underneath them.
 *
 * Each pillar carries three numbers rather than a list of sentences. A
 * reader scanning the screen should get the whole case from the numbers
 * alone, and be able to ask for the detail afterwards.
 */
export default function EconomicsOps() {
  const copy = sectionCopy.economics;

  return (
    <section className="snap-fit-center relative px-6 py-6 md:px-10 md:py-8">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 className="display-lg mt-3 max-w-[22ch] text-ink">
          {copy.headline}
        </h2>
        <p className="mt-3 max-w-[58ch] text-[17px] leading-relaxed text-muted md:text-[19px]">
          {copy.sub}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-px bg-rule md:grid-cols-3">
          {economicsColumns.map((col, i) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-paper-2 p-4 md:p-5"
            >
              <h3 className="border-b border-rule pb-2 font-display text-[14px] font-semibold uppercase leading-snug tracking-tight text-red md:text-[15px]">
                {col.title}
              </h3>
              <ul className="mt-3 space-y-3">
                {col.items.map((item) => (
                  <li key={item.stat}>
                    <span className="block font-display text-[20px] font-bold leading-none tracking-tight text-ink md:text-[24px]">
                      {item.stat}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted md:text-[15px]">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
