"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { fundingAsk, roadmap, sectionCopy } from "@/data/jedlikData";

/**
 * Section 14 — The Fuel.
 *
 * Two screens. The first is the ask and exactly what it buys; the second
 * is the five-year funding and execution roadmap.
 *
 * Mobile: horizontal snap-scroll row. Desktop: vertical timeline with a
 * single black rule that fills red as the user scrolls past each
 * milestone. Year 1 (Pre-Seed) is the NOW raise — visibly marked with a
 * red "Now" chip on both layouts.
 */
export default function RoadmapScrolly() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const fillHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <>
      {/* ---------------- The ask ---------------- */}
      <section id="the-fuel" className="relative px-6 py-6 md:px-10 md:py-8">
        <div className="mx-auto max-w-deck">
          <p className="eyebrow">{sectionCopy.fuel.eyebrow}</p>
          <h2 className="display-lg mt-3 max-w-[18ch] text-ink">
            {sectionCopy.fuel.headline}
          </h2>
          <p className="mt-3 max-w-[58ch] text-[17px] leading-relaxed text-muted md:text-[19px]">
            {sectionCopy.fuel.sub}
          </p>

          {/* The ask, stated once, in the deck's own red. */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="mt-4 border-y-2 border-ink bg-paper-2 px-4 py-3"
          >
            <p className="font-display text-[15px] font-bold uppercase leading-snug tracking-[0.06em] text-red md:text-[17px]">
              {fundingAsk.callout}
            </p>
          </motion.div>

          {/* Pre-Seed use of funds */}
          <h3 className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted md:text-base">
            Pre-Seed use of funds — ₹7 Cr, Year 1 execution
          </h3>

          <ul className="mt-2 grid grid-cols-1 gap-px bg-rule sm:grid-cols-2">
            {fundingAsk.buckets.map((b, i) => (
              <motion.li
                key={b.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="bg-paper-2 p-3.5 md:p-4"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-[18px] font-bold tracking-tight text-ink md:text-[20px]">
                    {b.percent}%
                  </span>
                  <span className="font-display text-[15px] font-bold text-red md:text-[16px]">
                    {b.amount}
                  </span>
                </div>
                <div className="mt-2 h-1 w-full bg-rule">
                  <div
                    className="h-full bg-ink"
                    style={{ width: `${b.percent}%` }}
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted md:text-[15px]">
                  {b.label}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- The five-year roadmap ---------------- */}
      <section ref={ref} className="relative px-6 py-5 md:px-10 md:py-7">
        <div className="mx-auto max-w-deck">
          <p className="eyebrow">
            {sectionCopy.fuel.eyebrow}
            <span className="text-muted"> · continued</span>
          </p>
          <h2 className="display-lg mt-3 max-w-[18ch] text-ink">
            Five-year funding &amp; execution roadmap
          </h2>

          {/* Mobile: horizontal snap-scroll row.
              pt-4 reserves room for the "Now" badge — overflow-x-auto forces
              overflow-y to auto too (CSS spec), which was clipping it. */}
          <div className="relative mt-6 -mx-6 overflow-x-auto pb-4 pt-3 md:hidden">
            <ol className="flex w-max snap-x snap-mandatory gap-4 px-6">
              {roadmap.map((m, i) => (
                <motion.li
                  key={`${m.year}-${m.label}-${i}`}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className={`relative w-[260px] shrink-0 snap-center border bg-paper p-5 pt-6 ${
                    m.isNow ? "border-red" : "border-rule"
                  }`}
                >
                  {m.isNow && (
                    <span className="absolute -top-3 left-4 z-10 inline-block bg-red px-2.5 py-1 font-display text-[13px] font-bold uppercase tracking-[0.18em] text-paper shadow-sm">
                      Now
                    </span>
                  )}
                  <span
                    className={`font-display text-[22px] font-bold tracking-tight ${
                      m.isNow ? "text-red" : "text-ink"
                    }`}
                  >
                    {m.year}
                  </span>
                  <span className="mt-1 block font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">
                    {m.label}
                  </span>
                  <ul className="mt-3 space-y-1 text-sm leading-relaxed text-ink md:text-base">
                    {m.points.map((p) => (
                      <li key={p}>— {p}</li>
                    ))}
                  </ul>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Desktop: vertical timeline */}
          <div className="relative mt-6 hidden md:block">
            {/* base rule */}
            <div className="absolute top-0 bottom-0 left-2 w-px bg-rule md:left-3" />
            {/* red fill */}
            <motion.div
              style={{ height: fillHeight }}
              className="absolute top-0 left-2 w-px bg-red md:left-3"
            />

            <ol className="flex flex-col gap-6">
              {roadmap.map((m, i) => (
                <motion.li
                  key={`${m.year}-${m.label}-${i}`}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.04 }}
                  className="relative pl-10 md:pl-14"
                >
                  {/* Marker on the rule — big red disc for NOW, small black for others */}
                  <span
                    className={`absolute top-2 left-2 -translate-x-1/2 rounded-full md:left-3 ${
                      m.isNow
                        ? "h-3 w-3 bg-red shadow-[0_0_0_4px_rgba(229,9,30,0.2)]"
                        : "h-2 w-2 bg-ink"
                    }`}
                  />

                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
                    <span
                      className={`font-display text-[26px] font-bold tracking-tight md:text-[30px] ${
                        m.isNow ? "text-red" : "text-ink"
                      }`}
                    >
                      {m.year}
                    </span>
                    <span
                      className={`font-display text-sm font-semibold uppercase tracking-[0.16em] md:text-base ${
                        m.isNow ? "text-red" : "text-muted"
                      }`}
                    >
                      {m.label}
                    </span>
                    {m.isNow && (
                      <span className="inline-flex w-fit items-center bg-red px-2.5 py-1 font-display text-[13px] font-bold uppercase tracking-[0.18em] text-paper">
                        Now
                      </span>
                    )}
                  </div>
                  <ul className="mt-2 space-y-1 text-[15px] leading-relaxed text-ink md:text-[17px]">
                    {m.points.map((p) => (
                      <li key={p}>— {p}</li>
                    ))}
                  </ul>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
