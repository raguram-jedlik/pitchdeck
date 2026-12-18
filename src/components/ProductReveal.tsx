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
 */
const FEATURES = [
  {
    label: "Fully enclosed cabin",
    x: 41.8,
    y: 26.6,
  },
  {
    label: "Autonomous steer-by-wire",
    x: 48.2,
    y: 42.4,
  },
  {
    label: "Dedicated A/C",
    x: 52.9,
    y: 45.7,
  },
  {
    label: "Built-in airbags",
    x: 56.4,
    y: 33.7,
  },
  {
    label: "Tandem pushback seats",
    x: 61.3,
    y: 41.0,
  },
  {
    label: "120 km/hr top speed",
    x: 26.8,
    y: 64.9,
  },
  {
    label: "200 km range (10 kWh)",
    x: 72.5,
    y: 63.9,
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
                  className="absolute z-10 flex h-[22px] w-[22px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-red bg-paper font-display text-[11px] font-bold leading-none text-red shadow-[0_1px_4px_rgba(0,0,0,0.25)] md:h-[26px] md:w-[26px] md:text-[13px]"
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
