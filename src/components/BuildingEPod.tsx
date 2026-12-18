"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { buildPhotos, buildProofChips, sectionCopy } from "@/data/jedlikData";

/**
 * Target scroll speed for the marquee, in pixels per second.
 *
 * A measured middle ground. The original fixed 14-second duration ran at
 * over 1000 px/sec on large cards, which read as a blur: the photos
 * were unreadable. A very slow drift (40 px/sec) reads as a slideshow
 * rather than a living deck. At 160 px/sec a photo takes a few seconds
 * to glide past: fast enough to feel alive, slow enough to actually be
 * looked at.
 *
 * Because the duration is derived from the measured track width (see
 * MARQUEE_PX_PER_SEC), the perceived speed stays identical at every
 * breakpoint even though the track is much longer on large screens.
 */
const MARQUEE_PX_PER_SEC = 160;

/**
 * Fallback duration used before the track has been measured (first paint)
 * and if measurement is unavailable. Matches the largest breakpoint at
 * MARQUEE_PX_PER_SEC so there is no visible speed jump on hydration.
 */
const FALLBACK_DURATION_S = 90;

/**
 * Building the E-POD: auto-marquee build photos, no touch.
 */
export default function BuildingEPod() {
  const marquee = [...buildPhotos, ...buildPhotos];
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Respect the OS "reduce motion" setting. When set, the marquee is not
  // animated at all (the animation class is simply not applied), so the
  // photos sit still rather than moving at some slower rate.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Derive the animation duration from the real track width so the scroll
  // speed is constant in px/sec regardless of card size. The track is
  // duplicated, so a -50% translate traverses exactly half of it (one full
  // copy of the photo list) and loops seamlessly.
  useEffect(() => {
    if (reducedMotion) return;

    const track = trackRef.current;
    if (!track) return;

    const apply = () => {
      const width = track.getBoundingClientRect().width;
      if (!width) return;
      const seconds = width / MARQUEE_PX_PER_SEC;
      track.style.setProperty(
        "--marquee-duration",
        `${seconds.toFixed(3)}s`
      );
    };

    apply();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", apply);
      return () => window.removeEventListener("resize", apply);
    }

    const ro = new ResizeObserver(apply);
    ro.observe(track);
    return () => ro.disconnect();
  }, [reducedMotion]);

  return (
    <section className="snap-fit-center relative px-6 py-6 text-ink md:px-10 md:py-8">
      <div className="mx-auto flex h-full max-w-deck flex-col">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex h-full flex-col"
        >
          <p className="eyebrow text-ink/60">{sectionCopy.build.eyebrow}</p>
          <h2 className="display-lg mt-2 max-w-[24ch] text-ink">
            {sectionCopy.build.headline}
          </h2>

          {/* The proof chips: what the workshop has actually produced. */}
          <ul className="mt-2 flex flex-wrap gap-2">
            {buildProofChips.map((chip) => (
              <li
                key={chip}
                className="border border-ink px-3 py-1.5 font-display text-[13px] font-semibold uppercase tracking-[0.16em] text-ink"
              >
                {chip}
              </li>
            ))}
          </ul>

          {/* The marquee takes whatever height is left, so the photos run
              two thirds of the frame rather than a strip at the bottom. */}
          <div className="relative mt-3 h-[46vh] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] md:h-auto md:flex-1 md:min-h-0">
            <div
              ref={trackRef}
              style={
                reducedMotion
                  ? undefined
                  : ({ "--marquee-duration": `${FALLBACK_DURATION_S}s` } as React.CSSProperties)
              }
              className={
                reducedMotion
                  ? "flex h-full w-max gap-2"
                  : "flex h-full w-max animate-marquee gap-2 motion-reduce:animate-none"
              }
            >
              {marquee.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={`${src}-${i}`}
                  src={src}
                  alt=""
                  aria-hidden={i >= buildPhotos.length}
                  /* NOT lazy-loaded. The browser decides what counts as
                     "near the viewport" from the element's layout box, and
                     the track's layout box is one straight 13,000px row that
                     slides sideways: so the cards that had not been
                     scrolled into view yet were never fetched, and the
                     marquee scrolled past blank frames. Every photo in the
                     track is needed, so they are all fetched up front; the
                     set is ~1.8MB in total, compressed for exactly this. */
                  className="h-full w-64 shrink-0 object-cover sm:w-80 md:w-[28rem] lg:w-[34rem]"
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}