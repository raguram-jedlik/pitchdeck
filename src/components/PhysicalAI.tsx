"use client";

import { motion } from "framer-motion";
import { flywheelSteps, sectionCopy } from "@/data/jedlikData";

/**
 * Section 06 — Physical AI.
 *
 * The flywheel: paid deployments fund the dataset, the dataset trains
 * the autonomy stack, and the autonomy stack makes the next deployment
 * cheaper. Three steps, counted in years rather than fiscal periods.
 */
export default function PhysicalAI() {
  const copy = sectionCopy.physicalAI;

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

        <ol className="mt-5 grid grid-cols-1 gap-px bg-rule md:grid-cols-3">
          {flywheelSteps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-paper-2 p-4 md:p-5"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[22px] font-bold leading-none tracking-tight text-red md:text-[26px]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-[15px] font-semibold uppercase leading-snug tracking-tight text-ink md:text-[17px]">
                  {s.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                {s.body}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
