"use client";

import { motion } from "framer-motion";
import { problemCards, sectionCopy } from "@/data/jedlikData";

/**
 * Section 02 — The Problem.
 *
 * The first thing the reader meets after the cover, and the claim the
 * whole deck answers: two-wheelers fit the traffic, cars fit the
 * climate, and the product that fits both does not exist yet.
 *
 * Three cards, each led by the number that carries it. The cards are
 * the argument — the headline only names the trade-off they spell out.
 */
export default function Problem() {
  const copy = sectionCopy.problem;

  return (
    <section className="relative px-6 py-6 md:px-10 md:py-8">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 className="display-lg mt-3 max-w-[24ch] text-ink">
          {copy.headline}
        </h2>
        <p className="mt-3 max-w-[58ch] text-[17px] leading-relaxed text-muted md:text-[19px]">
          {copy.sub}
        </p>

        <ul className="mt-5 grid grid-cols-1 gap-px bg-rule md:grid-cols-3">
          {problemCards.map((c, i) => (
            <motion.li
              key={c.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col bg-paper-2 p-4 md:p-5"
            >
              <span className="font-display text-[26px] font-bold leading-none tracking-tight text-red md:text-[30px]">
                {c.stat}
              </span>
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
