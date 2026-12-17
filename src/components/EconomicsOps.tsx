"use client";

import { motion } from "framer-motion";
import { economicsColumns, sectionCopy } from "@/data/jedlikData";

/**
 * Section 12 — Economics & Ops.
 *
 * Three columns: the regulatory path that lets revenue start before
 * homologation, the unit economics of one vehicle, and the
 * asset-light manufacturing and service model underneath them.
 */
export default function EconomicsOps() {
  const copy = sectionCopy.economics;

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
              <h3 className="border-b border-rule pb-2 font-display text-[15px] font-semibold uppercase leading-snug tracking-tight text-red md:text-[16px]">
                {col.title}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {col.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-sm leading-relaxed text-muted md:text-[15px]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-rule"
                    />
                    <span>{item}</span>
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
