"use client";

import { motion } from "framer-motion";
import {
  footprintLabels,
  pitchVisuals,
  postMortemRows,
  sectionCopy,
} from "@/data/jedlikData";

/**
 * Section 07: The Map.
 *
 * A post-mortem on the closed attempts at an enclosed commuter, rather
 * than a positioning scatter. Three columns: what stalled, and what we
 * changed. The middle column is the point of the screen: every row
 * names a decision, not a claim.
 *
 * The footprint banner above the table does the arguing visually. Three
 * vehicles, seen from directly above, side by side: the e-POD on the
 * left, a micro-EV in the middle, an urban sedan on the right. The
 * width gap is the whole case, and each label sits under the vehicle
 * it names.
 *
 * The labels are positioned as a percentage of the banner, so they stay
 * under their vehicle at every width.
 */
const LABEL_X = [23.8, 50.5, 75.2];

export default function PostMortem() {
  const copy = sectionCopy.map;

  return (
    <section className="relative px-6 py-6 md:px-10 md:py-8">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 className="display-lg mt-3 max-w-[56ch] text-ink">
          {copy.headline}
        </h2>

        {/* The footprint banner and its three labels. */}
        <motion.figure
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-3 max-w-[56rem]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pitchVisuals.footprint}
            alt="Three vehicles seen from directly above, side by side on a measurement grid: the narrow Jedlik e-POD, a small micro-EV, and a full-size urban sedan."
            /* Declared so the banner reserves its height before the file
               arrives; a lazy image with no intrinsic size collapses.

               The render is 16:9 and the frame is 16:9, so nothing is
               cropped: every vehicle is seen whole, which matters when
               the picture exists to compare their widths. The banner
               shares its measure with the table below it, so the two
               read as one block rather than a small picture sitting
               on top of a wide table. */
            width={1304}
            height={736}
            loading="lazy"
            className="block aspect-[2/1] w-full object-cover"
          />
          <figcaption className="mt-1.5">
            {/* On a phone the three labels cannot sit under their own
                vehicles, so they become a row of their own. */}
            <ul className="grid grid-cols-3 gap-1 md:hidden">
              {footprintLabels.map((label) => (
                <li
                  key={label}
                  className="text-center font-display text-[9px] font-semibold uppercase leading-tight tracking-[0.04em] text-ink"
                >
                  {label}
                </li>
              ))}
            </ul>
            <div className="relative hidden h-6 md:block">
              {footprintLabels.map((label, i) => (
                <span
                  key={label}
                  className="absolute -translate-x-1/2 whitespace-nowrap font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-ink md:text-[13px]"
                  style={{ left: `${LABEL_X[i]}%` }}
                >
                  {label}
                </span>
              ))}
            </div>
          </figcaption>
        </motion.figure>

        {/* The column heads: desktop only. */}
        <div className="mx-auto mt-3 hidden max-w-[56rem] grid-cols-[1.15fr_1fr_1fr] gap-x-5 border-b-2 border-ink pb-1 md:grid">
          <span className="eyebrow">Category / Precedent</span>
          <span className="eyebrow">Why It Stalled</span>
          <span className="eyebrow">How Jedlik Wins</span>
        </div>

        <ul className="mx-auto mt-2 grid max-w-[56rem] gap-px bg-rule md:mt-0">
          {postMortemRows.map((r, i) => (
            <motion.li
              key={r.precedent}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="grid gap-x-5 bg-paper-2 p-4 md:grid-cols-[1.15fr_1fr_1fr] md:p-0"
            >
              <div className="md:py-2">
                <span className="eyebrow md:hidden">Category / Precedent</span>
                <p className="mt-1 font-display text-[14px] font-semibold uppercase leading-snug tracking-tight text-ink md:mt-0 md:text-[15px]">
                  {r.precedent}
                </p>
              </div>
              <div className="md:py-2">
                <span className="eyebrow md:hidden">Why It Stalled</span>
                <p className="mt-1 text-sm leading-relaxed text-muted md:mt-0 md:text-[14px]">
                  {r.stalled}
                </p>
              </div>
              <div className="md:py-2">
                <span className="eyebrow md:hidden">How Jedlik Wins</span>
                <p className="mt-1 text-sm leading-relaxed text-ink md:mt-0 md:text-[14px]">
                  {r.wins}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
