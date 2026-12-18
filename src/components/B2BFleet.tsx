"use client";

import { motion } from "framer-motion";
import {
  pitchVisuals,
  platformSpecs,
  rearModules,
  sectionCopy,
} from "@/data/jedlikData";

/**
 * Section 10: the modular platform.
 *
 * One body, three rear modules. The lineup render carries that at a
 * glance: three identical e-PODs, the only difference behind the front
 * seat. Under it, the three modules in words, and the six numbers every
 * one of them shares.
 *
 * This used to run over two screens. The second repeated the six specs
 * and listed cabin air conditioning three times, so it was cut: the
 * whole argument now lives on one screen.
 */
export default function B2BFleet() {
  const copy = sectionCopy.fleet;

  return (
    <section className="relative px-6 py-6 md:px-10 md:py-8">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 className="display-lg mt-2 max-w-[30ch] text-ink">
          {copy.headline}
        </h2>
        <p className="mt-2 max-w-[58ch] text-[16px] leading-relaxed text-muted md:text-[18px]">
          {copy.sub}
        </p>

        {/* The three vehicles, side by side. The banner crops the frame
            to a wide band, which keeps the whole slide on one screen
            without losing any of the vehicles. */}
        <motion.figure
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className="mt-4 overflow-hidden border border-rule"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pitchVisuals.modularLineup}
            alt="Three identical Jedlik e-PODs side by side: one with the rear seat in place as a passenger shuttle, one with the rear converted to a dry parcel hold, and one with heated and refrigerated cargo bays."
            width={1304}
            height={736}
            loading="lazy"
            className="block aspect-[3.4/1] w-full object-cover"
          />
        </motion.figure>

        {/* The three bolt-on rear modules. */}
        <ul className="mt-4 grid grid-cols-1 gap-px bg-rule md:grid-cols-3">
          {rearModules.map((m, i) => (
            <motion.li
              key={m.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="bg-paper-2 p-3 md:p-4"
            >
              <span className="dot" aria-hidden="true" />
              <h3 className="mt-1 font-display text-[14px] font-semibold uppercase leading-snug tracking-tight text-ink md:text-[16px]">
                {m.name}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted md:text-[15px]">
                {m.body}
              </p>
            </motion.li>
          ))}
        </ul>

        {/* The six numbers every module shares. */}
        <ul className="mt-4 grid grid-cols-2 gap-px bg-rule sm:grid-cols-3 lg:grid-cols-6">
          {platformSpecs.map((s) => (
            <li key={s.label} className="bg-paper-2 p-2 md:p-3">
              <p className="eyebrow">{s.label}</p>
              <p className="mt-0.5 font-display text-[15px] font-bold leading-snug tracking-tight text-ink md:text-[16px]">
                {s.value}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
