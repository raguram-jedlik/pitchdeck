"use client";

import { motion } from "framer-motion";
import { flywheelSteps, pitchVisuals, sectionCopy } from "@/data/jedlikData";

/**
 * Section 06: Physical AI.
 *
 * The flywheel: paid deployments fund the dataset, the dataset trains
 * the autonomy stack, and the autonomy stack makes the next deployment
 * cheaper. Three steps, counted in years rather than fiscal periods.
 *
 * The picture leads. The e-POD on a wet campus road, running on its own
 * eyes, is the argument in one frame, and the three steps underneath
 * say when it happens.
 */
export default function PhysicalAI() {
  const copy = sectionCopy.physicalAI;

  return (
    <section className="relative px-6 py-6 md:px-10 md:py-8">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 className="display-lg mt-3 max-w-[26ch] text-ink">
          {copy.headline}
        </h2>

        {/* The hero banner. */}
        <motion.figure
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className="mt-4 overflow-hidden border border-rule"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pitchVisuals.autonomyHud}
            alt="The e-POD on a rain-soaked campus road, camera-only detection boxes tracking pedestrians with umbrellas and a speed breaker ahead."
            /* The intrinsic size is declared so the browser reserves the
               right height before the file arrives. A lazy image with no
               size collapses to nothing, and the deck's fit-to-viewport
               budget is measured against the collapsed height. */
            width={1304}
            height={736}
            loading="lazy"
            className="block aspect-[3/1] w-full object-cover"
          />
        </motion.figure>

        {/* The three steps, counted in years. */}
        <ol className="mt-4 grid grid-cols-1 gap-px bg-rule md:grid-cols-3">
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
                <span className="font-display text-[12px] font-semibold uppercase tracking-[0.18em] text-muted md:text-[13px]">
                  {i === 0 ? "Years 1–2" : i === 1 ? "Years 3–4" : "Years 5+"}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <h3 className="font-display text-[15px] font-semibold uppercase leading-snug tracking-tight text-ink md:text-[17px]">
                  {s.title}
                </h3>
                <span className="border border-rule px-1.5 py-0.5 font-display text-[12px] font-semibold uppercase tracking-[0.12em] text-red">
                  {s.speed}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
                {s.body}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
