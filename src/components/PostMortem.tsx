"use client";

import { motion } from "framer-motion";
import { postMortemRows, sectionCopy } from "@/data/jedlikData";

/**
 * Section 07 — The Map.
 *
 * A post-mortem on the closed attempts at an enclosed commuter, rather
 * than a positioning scatter. Three columns: what stalled, and what we
 * changed. The middle column is the point of the screen — every row
 * names a decision, not a claim.
 */
export default function PostMortem() {
  const copy = sectionCopy.map;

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
        <div className="mt-5 hidden grid-cols-[1.1fr_1fr_1fr] gap-x-6 border-b-2 border-ink pb-2 md:grid">
          <span className="eyebrow">Category / Precedent</span>
          <span className="eyebrow">Why It Stalled</span>
          <span className="eyebrow">How Jedlik Wins</span>
        </div>

        <ul className="mt-3 grid gap-px bg-rule md:mt-0">
          {postMortemRows.map((r, i) => (
            <motion.li
              key={r.precedent}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="grid gap-x-6 bg-paper-2 p-4 md:grid-cols-[1.1fr_1fr_1fr] md:p-0"
            >
              <div className="md:py-4">
                <span className="eyebrow md:hidden">Category / Precedent</span>
                <p className="mt-1 font-display text-[15px] font-semibold uppercase leading-snug tracking-tight text-ink md:mt-0 md:text-[16px]">
                  {r.precedent}
                </p>
              </div>
              <div className="md:py-4">
                <span className="eyebrow md:hidden">Why It Stalled</span>
                <p className="mt-1 text-sm leading-relaxed text-muted md:mt-0 md:text-[15px]">
                  {r.stalled}
                </p>
              </div>
              <div className="md:py-4">
                <span className="eyebrow md:hidden">How Jedlik Wins</span>
                <p className="mt-1 text-sm leading-relaxed text-ink md:mt-0 md:text-[15px]">
                  {r.wins}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
