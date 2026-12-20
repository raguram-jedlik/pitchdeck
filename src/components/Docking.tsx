"use client";

import { motion, useReducedMotion } from "framer-motion";
import { docking, pitchVisuals } from "@/data/jedlikData";

/**
 * Section 06: Autonomous docking.
 *
 * The second patent, sitting immediately after the granted crab-walk so
 * the two filings read as one body of work.
 *
 * The slide is one argument in two columns. On the left the film: two
 * pods finding each other, aligning, locking, and rolling away as one
 * four-wheel vehicle. Under it the three steps of that sequence, numbered,
 * because a docking sequence that is not named is a video and nothing
 * else.
 *
 * On the right the front stance — the photograph that shows the locked
 * pair on four wheels — and the three reasons a city customer would want
 * it: split the week, dock at the weekend, and stop paying for a car
 * that sits still all week.
 *
 * The strip along the foot carries the docked-mode numbers, so the
 * headline claim ("one four-wheeler") is quantified before it is asked
 * about.
 */

/**
 * A numbered step in the docking sequence.
 */
function Step({
  number,
  title,
  body,
}: {
  number: string;
  title: string;
  body: string;
}) {
  return (
    <li className="flex min-w-0 flex-col gap-0.5 border-l-2 border-red pl-2.5">
      <span className="font-display text-[12px] font-bold uppercase tracking-[0.18em] text-red">
        {number} · {title}
      </span>
      <span className="text-[12px] leading-snug text-muted md:text-[13px]">
        {body}
      </span>
    </li>
  );
}

/**
 * A picture with a caption pill over its foot.
 */
function StanceCard() {
  return (
    <figure className="flex flex-col overflow-hidden border border-rule bg-paper-2">
      <div className="relative aspect-[16/9] overflow-hidden bg-paper-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pitchVisuals.dockingFront}
          alt="Two e-PODs locked nose to nose on four road wheels, seen from the front, with the coupler between them."
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <figcaption className="flex flex-wrap items-center gap-2 p-3 md:p-3.5">
        <span className="border border-red bg-red-soft/50 px-2 py-1 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-red md:text-[12px]">
          {docking.stanceCaption}
        </span>
      </figcaption>
    </figure>
  );
}

export default function Docking() {
  const reduced = useReducedMotion();

  return (
    <section id="docking" className="relative px-6 py-5 md:px-10 md:py-7">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{docking.eyebrow}</p>
        <p className="mt-1 font-display text-sm font-semibold uppercase tracking-[0.2em] text-red md:text-base">
          {docking.kicker}
        </p>
        <h2 className="display-lg mt-1 max-w-[26ch] text-ink">
          {docking.headline}
        </h2>
        <p className="mt-2 max-w-[74ch] text-[15px] leading-relaxed text-ink md:text-[17px]">
          {docking.sub}
        </p>

        <div className="mt-3 grid grid-cols-1 gap-4 border-t border-rule pt-3 lg:grid-cols-[1.4fr_1fr] lg:gap-6">
          {/* ---------------- Left: the docking film and its steps ------- */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-3"
          >
            <figure className="flex flex-col overflow-hidden border border-rule bg-paper-2">
              <div className="relative aspect-[16/9] overflow-hidden bg-paper-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <video
                  src={pitchVisuals.dockingVideo}
                  poster={pitchVisuals.dockingPoster}
                  autoPlay={!reduced}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Two e-PODs driving side by side, aligning and locking into one four-wheel vehicle"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </figure>

            {/* The three steps of the sequence, under the film that shows
                them. The strip wraps to a single column on a phone so the
                steps stay readable rather than becoming three narrow
                columns of four-word labels. */}
            <ol className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
              {docking.steps.map((s) => (
                <Step key={s.number} number={s.number} title={s.title} body={s.body} />
              ))}
            </ol>
          </motion.div>

          {/* ---------------- Right: the stance and the urban case ------- */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-3"
          >
            <StanceCard />

            <ul className="flex flex-col gap-2">
              {docking.bullets.map((b) => (
                <li key={b.title} className="flex gap-2">
                  <span className="dot mt-[7px] shrink-0" aria-hidden="true" />
                  <p className="text-[13px] leading-snug text-muted md:text-[14px]">
                    <span className="font-display font-semibold uppercase tracking-[0.08em] text-ink">
                      {b.title}:
                    </span>{" "}
                    {b.body}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* The docked-mode numbers, along the foot of the slide. */}
        <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-rule pt-2.5">
          {docking.specStrip.map((s) => (
            <li
              key={s}
              className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-muted md:text-[12px]"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
