"use client";

import { motion } from "framer-motion";
import {
  sectionCopy,
  validationHighlights,
  validationWideTiles,
} from "@/data/jedlikData";
import ValidationCollage from "@/components/charts/ValidationCollage";

/**
 * Section 05: Validation, on the brief deck.
 *
 * The proof used to live only in the data room, one click away. The
 * founder's call was to bring it to the front, right after the traction
 * screen, so a reader meets the evidence before they meet the argument.
 *
 * This screen carries the eight captured reactions that make the case: a
 * call to take the vehicle to production, the challenge to the
 * "two-wheeler or four-wheeler" compromise, the traffic and pollution
 * note, the launch reactions, the buyer intent, and the two inbound
 * emails. Three columns on a desktop, so each one is still readable
 * inside a single screen.
 *
 * The second screen carries the other eight screenshots: the long-form
 * replies, whose own shape is a wide strip (a long LinkedIn comment
 * cropped to four or five times the width of its height). In a narrow
 * column those render as a smear of unreadable text a few dozen pixels
 * high, which is not a proof point, so they get two wide columns of
 * their own instead. Every one of the sixteen captures is on the deck.
 *
 * Two things this section must not do:
 *
 *   - It must not centre its content vertically without a safety net.
 *     The deck centres a section's content when it is shorter than the
 *     screen, but this section is taller than a 720px screen, and a
 *     plain centred overflow pushes the top of the slide: the eyebrow
 *     and the headline: up behind the header, where the reader never
 *     sees them. The frame uses `safe center`, so an overflow falls
 *     back to the top instead of hiding the headline.
 *   - It must fit. The fit floor is 0.85; below that the type starts to
 *     shrink, so the headline is kept to one line and the sub to one
 *     line, and the tiles are the only thing that gives.
 */
export default function Validation() {
  const copy = sectionCopy.validation;
  const continued = sectionCopy.validationContinued;

  return (
    <>
      <section className="snap-fit-center relative px-6 py-4 md:px-10 md:py-6">
        <div className="mx-auto max-w-deck">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 className="display-lg mt-3 max-w-[36ch] text-ink">
            {copy.headline}
          </h2>
          <p className="mt-3 max-w-[70ch] text-[17px] leading-relaxed text-muted md:text-[19px]">
            {copy.sub}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="mx-auto mt-3 max-w-[880px]"
          >
            <ValidationCollage
              tiles={validationHighlights}
              columns="columns-1 sm:columns-2 md:columns-3"
            />
          </motion.div>
        </div>
      </section>

      {/* The long-form replies: two columns, each wide enough to read. */}
      <section className="snap-fit-center relative px-6 py-4 md:px-10 md:py-6">
        <div className="mx-auto max-w-deck">
          <p className="eyebrow">{continued.eyebrow}</p>
          <h2 className="display-lg mt-3 max-w-[36ch] text-ink">
            {continued.headline}
          </h2>
          <p className="mt-3 max-w-[70ch] text-[17px] leading-relaxed text-muted md:text-[19px]">
            {continued.sub}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="mx-auto mt-3 max-w-[1180px]"
          >
            <ValidationCollage
              tiles={validationWideTiles}
              columns="columns-1 md:columns-2"
            />
          </motion.div>
        </div>
      </section>
    </>
  );
}
