"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { brand, productSpecs, sectionCopy } from "@/data/jedlikData";

/**
 * Section 01: the cover.
 *
 * The opening is a film, not a layout: the e-POD drives on the bridge at
 * sunset, the camera goes inside to the cockpit, and the doors open. The
 * type sits over the film.
 *
 * The film is built by scripts/build-hero-film.sh from the three clips
 * in Pitch_Deck_Visuals. The bridge and the door shots carry a Gemini
 * sparkle watermark in the bottom-right corner; the build takes it out
 * before the three clips are cut together.
 *
 * The composition is set by where the vehicle actually is. The camera
 * tracks the e-POD, so it holds the middle of the frame in every shot:
 * which means the copy cannot sit over the middle. It lives in the top
 * band instead, over the sky in the bridge shot, the glass roof in the
 * cockpit and the black of the studio in the doors: three different
 * backgrounds for one lockup, and the vehicle stays whole below it in
 * all three.
 *
 * The scrim does the legibility work: a hard gradient down the top for
 * the copy, a softer one up from the foot for the heritage line. The
 * type never needs a panel of its own, so the film runs uninterrupted
 * behind it.
 *
 * On a phone the deck is a scrolling page rather than a slide deck, so
 * the film flows under the type instead of sitting behind it: a 16:9
 * film on a phone is too short to carry a headline over the car.
 *
 * The film stops when the reader is not looking at it, and it never
 * starts at all if the reader has asked for less motion.
 */
export default function Hero() {
  const copy = sectionCopy.hero;
  const reduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reduced) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(video);

    return () => observer.disconnect();
  }, [reduced]);

  return (
    <section
      id="title"
      className="relative flex w-full flex-col overflow-hidden bg-ink"
    >
      {/* The type: over the film on a desktop, above it on a phone */}
      <div className="hero-copy relative z-10 mx-auto w-full max-w-deck pb-5 pt-0">
        {/* The class in three pills. Each pill is one verified claim,
            so the cover carries the argument rather than a paragraph
            about it.

            The bottom padding matters on a phone. Below `sm` the film
            flows under the type instead of sitting behind it, so the
            copy block and the film are stacked in the normal flow: with
            no clearance the last pill — "Patented Crab-Walk" — ended
            flush against the top edge of the film, and the film cut
            through the pill's bottom border. The gap puts the film
            clear of the lockup at every width. */}
        <div className="max-w-[34rem] px-6 pb-6 sm:pb-0 md:max-w-[40rem]">
          {/* The eyebrow names the company and the category in one line:
              the cover's own label, above the wordmark. */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-[0.8125rem] font-semibold uppercase tracking-[0.18em] text-paper/70"
          >
            {copy.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-2 font-display text-[clamp(2.25rem,5vw,3.5rem)] font-bold uppercase leading-none tracking-[-0.02em] text-red"
          >
            {brand.name}
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-4 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold uppercase leading-[1.05] tracking-tight text-paper"
          >
            {copy.headline}
          </motion.h2>

          {/* The class in three pills. Each pill is one verified claim,
              so the cover carries the argument rather than a paragraph
              about it. */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-3 flex flex-wrap gap-2"
          >
            {copy.pills.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center border border-paper/35 px-3 py-1.5 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-paper/90 md:text-[13px]"
              >
                {pill}
              </span>
            ))}
          </motion.div>

          {/* No call to action on the cover. The cover states the class
              and the ask lives in the header, which is on every screen
              of the deck: one action, in one place, rather than a
              second one here that scrolls away with the film. */}
        </div>

      </div>

      {/* The film */}
      <div className="hero-film relative w-full">
        <video
          ref={videoRef}
          autoPlay={!reduced}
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

      {/* The scrims: the top one carries the type, the bottom one the
          heritage line. */}
      <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0" />

      {/* The heritage line. It sits at the foot of the frame on a
          desktop, and under the film on a phone: it is a line of
          provenance, not part of the lockup. */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="hero-note relative z-10 mx-auto w-full max-w-deck px-6 pb-6 pt-4 text-xs leading-relaxed text-paper/60 md:absolute md:bottom-6 md:left-6 md:max-w-[46ch] md:px-0 md:pb-0 md:pt-0 md:text-paper/50"
      >
        {brand.note}
      </motion.p>
    </section>
  );
}
