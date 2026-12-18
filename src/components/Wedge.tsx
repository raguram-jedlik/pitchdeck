"use client";

import { motion } from "framer-motion";
import { wedgePhases, sectionCopy } from "@/data/jedlikData";

/**
 * Section 04: The Wedge.
 *
 * One chassis, three speed tiers, three revenue engines, sequenced so
 * commercial revenue starts before public-road homologation.
 *
 * The progression is three columns rather than a table. Each column
 * carries the vehicle that phase actually looks like, the market it
 * sells into, and the three numbers that decide whether it works:
 * the governed speed, the price, and the regulatory path.
 */
export default function Wedge() {
  const copy = sectionCopy.wedge;

  return (
    <section className="relative px-6 py-6 md:px-10 md:py-8">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 className="display-lg mt-3 max-w-[22ch] text-ink">
          {copy.headline}
        </h2>
        <p className="mt-3 max-w-[58ch] text-[17px] leading-relaxed text-muted md:text-[19px]">
          {copy.sub}
        </p>

        <ul className="mt-5 grid grid-cols-1 gap-px bg-rule md:grid-cols-3">
          {wedgePhases.map((p, i) => (
            <motion.li
              key={p.phase}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col bg-paper-2"
            >
              {/* The vehicle this phase actually looks like. */}
              <div className="relative aspect-[16/9] overflow-hidden bg-ink">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.imageAlt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute left-0 top-0 bg-red px-2.5 py-1 font-display text-[12px] font-bold uppercase tracking-[0.18em] text-paper">
                  {p.phase}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4 md:p-5">
                <h3 className="font-display text-[17px] font-bold uppercase leading-snug tracking-tight text-ink md:text-[19px]">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted md:text-[15px]">
                  {p.detail}
                </p>

                {/* The three numbers that decide the phase. */}
                <dl className="mt-3 space-y-1.5 border-t border-rule pt-3">
                  {p.items.map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-[7.5rem_1fr] items-start gap-2"
                    >
                      <dt className="font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
                        {item.label}
                      </dt>
                      <dd className="text-[14px] font-medium leading-snug text-ink md:text-[15px]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
