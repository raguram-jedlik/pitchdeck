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
 */
export default function Validation() {
  const copy = sectionCopy.validation;

  return (
    <section className="snap-fit-center relative px-6 py-5 md:px-10 md:py-7">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 className="display-lg mt-3 max-w-[24ch] text-ink">
          {copy.headline}
        </h2>
        <p className="mt-3 max-w-[52ch] text-[17px] leading-relaxed text-muted md:text-[19px]">
          {copy.sub}
        </p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mt-5"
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
