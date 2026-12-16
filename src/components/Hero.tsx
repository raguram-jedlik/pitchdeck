"use client";

import { motion } from "framer-motion";
import { brand, productSpecs, sectionCopy } from "@/data/jedlikData";

/**
 * Section 01 — The Unveil.
 *
 * The opening is a film, not a layout: the e-POD drives on the bridge at
 * sunset, the camera goes inside to the cockpit, and the doors open.
 *
 * The type does NOT sit on the film. It has its own band above it, the
 * way a poster has its caption above the print. The vehicle drives
 * through the middle of the frame, so any type laid over it would cover
 * the product for a third of every loop — and a hero whose headline
 * sits on the thing it is selling is a bad trade.
 *
 * The film is absolutely positioned on a desktop screen and in the flow
 * on a phone. DeckShell fits each section to one screen by scaling its
 * content and skips absolutely positioned children, so on a desktop the
 * film always fills the width at its own size while the type scales
 * with everything else; on a phone, where the deck is a scrolling page,
 * it simply sits under the type.
 *
 * The film is cut from the Tron project's own footage (jedlik-vehicle,
 * interior-1 and interior-3) into a 10s loop.
 */
export default function Hero() {
  const copy = sectionCopy.hero;

  return (
    <section
      id="title"
      className="relative flex w-full flex-col overflow-hidden bg-ink"
    >
      {/* The type — its own band, clear of the film. The band is a fixed
          height on a desktop so the film can start exactly where the type
          ends; on a phone it takes the height its type needs. It is not
          a positioning context: the film is positioned against the
          section, so the two always meet at the same line. */}
      <div className="hero-band z-10 mx-auto flex w-full max-w-deck flex-col justify-center">
        <div className="px-6 pb-4">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-bold uppercase leading-none tracking-[-0.02em] text-red"
        >
          {brand.name}
        </motion.h1>

        {/* The promise the whole deck makes. The hero used to carry a
            second marketing line underneath it, which said the same
            thing as the map section two screens later. */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-3 max-w-[46ch] font-display text-xs font-semibold uppercase tracking-[0.18em] text-paper/80 md:text-sm"
        >
          {brand.sectionTitle}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold uppercase leading-none tracking-tight text-paper"
        >
          {copy.headline}
        </motion.h2>

          {/* The heritage line, under the type and clear of the film. */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-5 max-w-[52ch] text-xs leading-relaxed text-paper/45"
          >
            {brand.note}
          </motion.p>
        </div>
      </div>

      {/*
        The film is a child of the section, not of the type band: the
        band's inner wrapper is scaled by the fit, and a scaled element
        becomes the containing block for anything positioned inside it.
        On a phone the fit is off and the film simply flows under the
        type, full width.
      */}
      <div className="hero-film relative w-full">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={productSpecs.poster}
          aria-label="The Jedlik e-POD driving on a bridge at sunset, its cockpit, and its doors opening"
          className="block h-auto w-full select-none object-cover md:h-full"
        >
          <source src={productSpecs.video} type="video/mp4" />
        </video>

        {/* The red hairline the Tron site runs along the foot of its hero */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-red to-transparent"
        />
      </div>
    </section>
  );
}
