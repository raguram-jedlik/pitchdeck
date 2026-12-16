"use client";

import { motion } from "framer-motion";
import { brand, productSpecs, sectionCopy } from "@/data/jedlikData";

/**
 * Section 01 — Hero + The Unveil, merged.
 *
 * The wordmark, the headline and the e-POD itself all land in the first
 * screen: the sunset-bridge driving loop plays immediately, so there is no
 * withheld-vehicle build-up and no mystery-box reveal later in the deck.
 *
 * The vehicle is the page. The clip used to be inset in the text column
 * and sized by whatever height the type left over, which left the e-POD
 * reading as a small object in a wide picture. It now runs the full width
 * of the page and is cropped top and bottom — the sky and the road go,
 * the vehicle stays whole — so the e-POD is close to twice the size it
 * used to be on screen. See `.hero-media` in globals.css for the frame
 * maths and the short-screen fallback.
 *
 * The animated sketch backdrop that used to sit behind the old hero is
 * gone — the e-POD footage is the hero image now.
 */
export default function Hero() {
  const copy = sectionCopy.hero;

  return (
    <section
      id="title"
      className="relative flex w-full flex-col overflow-hidden pb-6 pt-14 md:pb-8 md:pt-16"
    >
      {/*
        The vehicle is the page. The type is a caption above it, not a
        competitor for the screen: the wordmark is smaller, the promise
        is one line, and the reveal clip takes the rest of the viewport
        at full width, zoomed in on the e-POD.
      */}
      <div className="relative mx-auto w-full">
        <div className="relative mx-auto w-full max-w-deck px-6 md:px-10">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-display text-[clamp(2.25rem,5vw,3.75rem)] font-bold uppercase leading-none tracking-[-0.02em] text-red"
          >
            {brand.name}
          </motion.h1>

          {/* One line under the name: the promise the whole deck makes.
              On a phone it wraps, because one line of 14px across a
              335px screen would be unreadable. */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-3 max-w-[46ch] font-display text-xs font-semibold uppercase tracking-[0.16em] text-red md:max-w-none md:whitespace-nowrap md:text-sm"
          >
            {brand.sectionTitle}
          </motion.p>

          <div className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <p className="eyebrow">{copy.eyebrow}</p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold uppercase leading-none tracking-tight text-ink"
            >
              {copy.headline}
            </motion.h2>
          </div>
        </div>

        {/* The unveil — the e-POD on the bridge at sunset, shown at once */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="hero-media relative mt-4"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={productSpecs.poster}
            aria-label="The Jedlik e-POD driving on a bridge at sunset"
            className="block h-full w-full select-none object-cover"
          >
            <source src={productSpecs.video} type="video/mp4" />
          </video>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mx-auto mt-3 w-full max-w-deck px-6 text-xs leading-relaxed text-muted md:px-10 md:text-sm"
        >
          <span className="block max-w-[62rem]">{brand.note}</span>
        </motion.p>
      </div>
    </section>
  );
}
