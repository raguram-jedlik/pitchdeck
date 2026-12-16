"use client";

import { motion } from "framer-motion";
import { brand, productSpecs, sectionCopy } from "@/data/jedlikData";

/**
 * Section 01 — The Unveil.
 *
 * The opening is a film, not a layout: the e-POD drives on the bridge at
 * sunset, the camera goes inside to the cockpit, and the doors open. The
 * type sits over it, the way it sits over the video on the Tron site.
 *
 * The film is absolutely positioned on purpose. DeckShell fits each
 * section to one screen by scaling its content, and it skips absolutely
 * positioned children — so the film always fills the screen at its own
 * size while the type scales with everything else.
 *
 * The scrim under the type is two layers: a flat black over the whole
 * frame, and a gradient that is heaviest at the top and the bottom. The
 * type has to read over three very different shots — a bright sunset, a
 * black cockpit and a black studio — and one overlay cannot do that
 * without flattening the sunset.
 */
export default function Hero() {
  const copy = sectionCopy.hero;

  return (
    <section
      id="title"
      className="snap-fit-center relative flex w-full flex-col overflow-hidden bg-ink"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={productSpecs.poster}
        aria-label="The Jedlik e-POD driving on a bridge at sunset, its cockpit, and its doors opening"
        className="absolute inset-0 h-full w-full select-none object-cover"
      >
        <source src={productSpecs.video} type="video/mp4" />
      </video>

      {/* The scrims */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/35" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/80"
      />
      {/* A soft bed under the type: the vehicle drives through the middle
          of the frame, and the wordmark has to sit on top of it without
          fighting it. The vignette sinks the centre and leaves the edges
          of the shot alone. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(55%_40%_at_50%_46%,rgba(0,0,0,0.72),transparent_100%)]"
      />
      {/* The red hairline the Tron site runs along the foot of its hero */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-red to-transparent"
      />

      <div className="relative mx-auto flex w-full max-w-deck flex-col items-center px-6 py-24 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="eyebrow text-paper/60"
        >
          {copy.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="display-xl mt-4 text-red"
        >
          {brand.name}
        </motion.h1>

        {/* The promise the whole deck makes. The hero used to carry a
            second marketing line underneath it, which said the same
            thing as the map section two screens later. */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="mt-4 max-w-[40ch] font-display text-sm font-semibold uppercase tracking-[0.18em] text-paper/90 md:text-base"
        >
          {brand.sectionTitle}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.38 }}
          className="display-lg mt-6 max-w-[18ch] text-paper"
        >
          {copy.headline}
        </motion.h2>
      </div>

      {/* The heritage line, set in the dark at the foot of the frame. */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="relative mx-auto mt-8 hidden max-w-deck px-6 text-center text-xs leading-relaxed text-paper/45 md:absolute md:inset-x-0 md:bottom-6 md:mt-0 md:block"
      >
        {brand.note}
      </motion.p>
    </section>
  );
}
