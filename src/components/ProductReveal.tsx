"use client";

import { motion } from "framer-motion";
import { productSpecs, sectionCopy } from "@/data/jedlikData";

/**
 * Section 04 — What the e-POD Comes With.
 *
 * The feature list only. The unveil stage (the driving loop) now lives in
 * the hero at the top of the deck, and the tease block that used to
 * withhold the vehicle is gone.
 */
export default function ProductReveal() {
  const copy = sectionCopy.features;

  return (
    <section className="relative px-6 py-8 md:px-10 md:py-12">
      <div className="mx-auto max-w-deck">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 className="display-lg mt-3 max-w-[20ch] text-ink">
            {copy.headline}
          </h2>
          <p className="mt-3 max-w-[52ch] text-[17px] text-muted md:text-[19px]">
            {copy.sub}
          </p>

          <ul className="mt-6 grid gap-px bg-rule sm:grid-cols-2 md:mt-8">
            {productSpecs.features.map((f, i) => (
              /* Seven features in a two-column grid would leave an empty
                 cell in the last row — a grey box with nothing in it. The
                 last feature spans both columns so the grid closes
                 clean. */
              <li
                key={f.label}
                className={`flex gap-3 bg-paper-2 p-4 md:p-5 ${
                  i === productSpecs.features.length - 1 ? "sm:col-span-2" : ""
                }`}
              >
                <span className="dot mt-2 shrink-0" aria-hidden="true" />
                <span>
                  <span className="block text-[15px] font-semibold uppercase tracking-tight text-ink md:text-[17px]">
                    {f.label}
                  </span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-muted md:text-base">
                    {f.note}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}