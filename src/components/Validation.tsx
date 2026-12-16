"use client";

import { motion } from "framer-motion";
import { sectionCopy, validationHighlights } from "@/data/jedlikData";
import ValidationCollage from "@/components/charts/ValidationCollage";

/**
 * Section 03 — Validation, on the brief deck.
 *
 * The proof used to live only in the data room, one click away. The
 * founder's call was to bring it to the front, right after the traction
 * screen, so a reader meets the evidence before they meet the argument.
 *
 * The data room still carries the full wall of sixteen screenshots; this
 * screen carries the handful that make the case — a pre-order, a call to
 * production, the two inbound emails — in three columns so each one is
 * still readable inside a single screen.
 *
 * Two things this section must not do:
 *
 *   - It must not centre its content vertically without a safety net.
 *     The deck centres a section's content when it is shorter than the
 *     screen, but this section is taller than a 720px screen, and a
 *     plain centred overflow pushes the top of the slide — the eyebrow
 *     and the headline — up behind the header, where the reader never
 *     sees them. The frame uses `safe center`, so an overflow falls
 *     back to the top instead of hiding the headline.
 *   - It must fit. The fit floor is 0.85; below that the type starts to
 *     shrink, so the headline is kept to one line and the sub to one
 *     line, and the tiles are the only thing that gives.
 */
export default function Validation() {
  const copy = sectionCopy.validation;

  return (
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
          className="mt-3"
        >
          <ValidationCollage
            tiles={validationHighlights}
            columns="columns-2 md:columns-3"
          />
        </motion.div>
      </div>
    </section>
  );
}
