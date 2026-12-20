"use client";

import { motion } from "framer-motion";
import { pitchVisuals, sectionCopy } from "@/data/jedlikData";

/**
 * Section 05, continued: What the e-POD Comes With.
 *
 * The feature list only. The unveil stage (the driving loop) now lives in
 * the hero at the top of the deck, and the tease block that used to
 * withhold the vehicle is gone.
 *
 * Seven cards used to carry these seven features, one sentence each. The
 * cabin render now carries them instead: the seven claims are pinned to
 * the seven parts of the vehicle they describe, and the legend beneath
 * names each pin in the same order.
 *
 * The pins are positioned as a percentage of the picture, so they hold
 * their place on the vehicle at every width. The picture is 16:9 and the
 * frame is 16:9, so a percentage of the width and a percentage of the
 * height both land on the same pixel of the source image.
 *
 * The four cabin features sit close together on the source image, so
 * their pins have been pulled apart along the canopy: on a phone, where
 * the render is barely 300px wide, the old positions put 02 and 03 on
 * top of each other and neither number could be read. The pins below
 * are spaced so that no two of them touch at the narrowest width the
 * deck is read at, and each still lands on the part it names.
 */
const FEATURES = [
  {
    label: "Fully enclosed cabin",
    x: 41.8,
    y: 22.0,
  },
  {
    label: "Autonomous steer-by-wire",
    x: 47.2,
    y: 44.8,
  },
  {
    label: "Dedicated A/C",
    x: 50.0,
    y: 29.0,
  },
  {
    label: "Built-in airbags",
    x: 40.0,
    y: 37.0,
  },
  {
    label: "Tandem pushback seats",
    x: 65.0,
    y: 46.0,
  },
  {
    label: "120 km/hr top speed",
    x: 24.0,
    y: 63.0,
  },
  {
    label: "200 km range (10 kWh)",
    x: 75.0,
    y: 66.0,
  },
] as const;

export default function ProductReveal() {
  const copy = sectionCopy.features;

  return (
    <section className="relative px-6 py-6 md:px-10 md:py-8">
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

          {/* The cabin render on its own light panel, with the seven
              claims pinned to the parts of the vehicle they describe. */}
          <figure className="mx-auto mt-4 max-w-[52rem] bg-paper-2 p-2 md:p-3">
            <div className="relative w-full overflow-hidden bg-[#f4f4f2]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={pitchVisuals.cabinHero}
                alt="The Jedlik e-POD in three-quarter view: a white and grey enclosed two-wheeler with its scissor door open, showing the tandem seats, the steering wheel and the deployed landing gear."
                /* Declared so the render reserves its height before the
                   file arrives; a lazy image with no intrinsic size
                   collapses and the fit budget is measured wrong. */
                width={1304}
                height={736}
                className="block h-auto w-full object-cover"
              />

              {/* The pins. Each one is a crimson ring around a number,
                  placed on the part of the vehicle the claim is about. */}
              {FEATURES.map((f, i) => (
                <span
                  key={f.label}
                  aria-hidden="true"
                  className="absolute z-10 flex h-[20px] w-[20px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-red bg-paper font-display text-[10px] font-bold leading-none text-red shadow-[0_1px_4px_rgba(0,0,0,0.25)] md:h-[26px] md:w-[26px] md:text-[13px]"
                  style={{ left: `${f.x}%`, top: `${f.y}%` }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              ))}
            </div>

            {/* The legend. Every entry carries the number of its pin, so
                the two read as one list. */}
            <figcaption className="mt-3 grid grid-cols-1 gap-x-8 gap-y-1.5 sm:grid-cols-2">
              {FEATURES.map((f, i) => (
                <span
                  key={f.label}
                  className="flex items-center gap-2 font-display text-[13px] font-semibold uppercase leading-snug tracking-[0.1em] text-ink md:text-[14px]"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border border-red font-display text-[10px] font-bold leading-none text-red"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {f.label}
                </span>
              ))}
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
