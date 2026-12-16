"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { brand, productSpecs, sectionCopy } from "@/data/jedlikData";

/**
 * Section 01 — The Unveil.
 *
 * The opening is a film, not a layout: the e-POD drives on the bridge at
 * sunset, the camera goes inside to the cockpit, and the doors open. The
 * type sits over the film.
 *
 * The composition is set by where the vehicle actually is. The camera
 * tracks the e-POD, so it holds the middle of the frame in every shot —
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
 * the film flows under the type instead of sitting behind it — a 16:9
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
      {/* The type — over the film on a desktop, above it on a phone */}
      <div className="hero-copy relative z-10 mx-auto w-full max-w-deck pb-5 pt-0">
        <div className="max-w-[30rem] px-6 md:max-w-[34rem]">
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
            className="mt-3 max-w-[38ch] font-display text-xs font-semibold uppercase tracking-[0.18em] text-paper/85 md:text-sm"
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

      {/* The scrims — the top one carries the type, the bottom one the
          heritage line. */}
      <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0" />

      {/* The heritage line. It sits at the foot of the frame on a
          desktop, and under the film on a phone — it is a line of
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
