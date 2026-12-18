"use client";

import { motion } from "framer-motion";
import { pitchVisuals, problemCards, sectionCopy } from "@/data/jedlikData";

/**
 * Section 02: The Problem.
 *
 * The first thing the reader meets after the cover, and the claim the
 * whole deck answers: two-wheelers fit the traffic, cars fit the
 * climate, and the product that fits both does not exist yet.
 *
 * The triptych is the argument now, not the cards beside it. Three
 * panels, three numbers, one per panel: a rider in monsoon rain, a
 * highway at gridlock, a city street full of cars. The three stat
 * overlays sit on the foot of the frame, each one under the panel it
 * describes, so the eye reads picture then number in one pass.
 *
 * Two treatments, because a photograph and a phone screen are different
 * problems.
 *
 *   On a desktop the photograph is full-bleed and the type sits over it.
 *   Two scrims do the legibility work: one down the top for the
 *   headline, one up from the foot for the stat overlays, and a soft
 *   shadow under the type for the frames where the picture is bright.
 *
 *   On a phone the triptych becomes a band across the top of the page,
 *   so all three panels stay readable rather than one panel being
 *   cropped to nothing, and the type sits on the black ground below it
 *   rather than over a car roof.
 */
export default function Problem() {
  const copy = sectionCopy.problem;

  return (
    <section className="relative overflow-hidden bg-ink">
      {/* The photograph, full-bleed on a desktop. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={pitchVisuals.problemTriptych}
        alt="Three panels: a two-wheeler rider in monsoon rain, a highway packed with cars nose to tail, and a city street of cars."
        className="absolute inset-0 hidden h-full w-full object-cover md:block"
      />

      {/* The two scrims. The top one carries the headline over the sky
          and the road; the bottom one is heavy enough for white type on
          a photograph of wet tarmac, which is the brightest part of
          the frame under the middle panel. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_bottom,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.52)_20%,rgba(0,0,0,0.18)_38%,rgba(0,0,0,0)_56%),linear-gradient(to_top,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.78)_18%,rgba(0,0,0,0.40)_38%,rgba(0,0,0,0)_60%)] md:block"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-deck flex-col px-6 py-5 md:h-full md:justify-between md:px-10 md:py-8">
        {/* On a phone the triptych is a band across the top of the page,
            so all three panels stay readable. */}
        <div className="-mx-6 mb-4 md:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pitchVisuals.problemTriptych}
            alt="Three panels: a two-wheeler rider in monsoon rain, a highway packed with cars nose to tail, and a city street of cars."
            className="block aspect-[16/9] w-full object-cover"
          />
        </div>

        <div>
          <p className="eyebrow text-paper/70 [text-shadow:0_1px_10px_rgba(0,0,0,0.6)]">
            {copy.eyebrow}
          </p>
          <h2 className="display-lg mt-3 max-w-[28ch] text-paper [text-shadow:0_2px_20px_rgba(0,0,0,0.55)]">
            {copy.headline}
          </h2>
        </div>

        {/* The three numbers, one under each panel of the triptych. */}
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6 md:mt-0">
          {problemCards.map((c, i) => (
            <motion.li
              key={c.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <span className="block h-px w-10 bg-red" aria-hidden="true" />
              <span className="mt-2 block font-display text-[26px] font-bold leading-none tracking-tight text-paper md:text-[32px]">
                {c.stat}
              </span>
              <h3 className="mt-2 font-display text-[15px] font-semibold uppercase leading-snug tracking-tight text-paper md:text-[17px]">
                {c.title}
              </h3>
              <p className="mt-1 max-w-[30ch] text-sm leading-relaxed text-paper/85 md:text-[15px]">
                {c.body}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
