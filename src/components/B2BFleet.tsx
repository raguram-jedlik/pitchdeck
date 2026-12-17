"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  b2bFleet,
  b2bFeatures,
  platformSpecs,
  rearModules,
  sectionCopy,
} from "@/data/jedlikData";

/**
 * Section 10 — the modular B2B architecture.
 *
 * The brief deck is written for investors. This section is the product
 * story only: the vehicle picture from the B2B Deck and the features a
 * fleet operator buys. No cost-per-km tables, no savings figures, no
 * pilot commercials — those belong in the operator conversation, not in
 * the investor brief.
 *
 * Split into two blocks, each its own full-viewport section so the
 * fit-to-viewport shell never crushes the picture or the feature lists:
 *
 *   Block A: the vehicle picture + the three rear modules + the spec strip
 *   Block B: the cabin and cargo feature bands + the vehicle specifications
 */

function Block({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`relative px-6 py-6 md:px-10 md:py-9 ${className}`}>
      <div className="mx-auto max-w-deck">{children}</div>
    </section>
  );
}

export default function B2BFleet() {
  const cabin = b2bFeatures.filter((f) => f.group === "Cabin");
  const cargo = b2bFeatures.filter((f) => f.group === "Cargo");

  /** One band of features — Cabin on page 1, Cargo on page 2. */
  const FeatureBand = ({
    title,
    items,
  }: {
    title: string;
    items: typeof b2bFeatures;
  }) => (
    <div>
      {/* Group label sits on a full-bleed rail so the two
          groups read as distinct bands, not a running list. */}
      <h3 className="flex items-center gap-2.5 border-y border-rule py-1.5 font-display text-[13px] font-semibold uppercase tracking-[0.22em] text-ink">
        <span className="dot shrink-0" aria-hidden="true" />
        {title}
        <span className="ml-auto text-[13px] font-medium tracking-[0.12em] text-muted">
          {String(items.length).padStart(2, "0")}
        </span>
      </h3>
      <ul className="mt-1.5 space-y-0.5">
        {items.map((f, i) => (
          <motion.li
            key={f.label}
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="flex gap-2.5 rounded-sm px-1.5 py-1 transition-colors hover:bg-paper-2"
          >
            <span
              aria-hidden="true"
              className="mt-[0.3rem] h-1 w-1 shrink-0 rounded-full bg-rule"
            />
            <span className="min-w-0">
              <span className="font-display text-[15px] font-bold leading-snug tracking-tight text-ink md:text-[17px]">
                {f.label}
              </span>
              <span className="mt-0.5 block text-sm leading-relaxed text-muted md:text-base">
                {f.detail}
              </span>
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      {/* ------------- Block A — the picture, the modules, the spec strip ------------- */}
      <Block>
        <p className="eyebrow">{sectionCopy.fleet.eyebrow}</p>
        <h2 className="display-lg mt-1 max-w-[30ch] text-ink">
          {sectionCopy.fleet.headline}
        </h2>
        <p className="mt-1 max-w-[58ch] text-[17px] leading-relaxed text-muted md:text-[19px]">
          {sectionCopy.fleet.sub}
        </p>

        <div className="mt-3 grid grid-cols-1 items-start gap-6 lg:grid-cols-[0.85fr_1fr] lg:gap-8">
          <motion.figure
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="group relative"
          >
            {/* The diagram fills its frame at every width and never
                scrolls sideways — the page width is the frame width. */}
            <div className="relative overflow-hidden border border-rule bg-black">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-10 h-1 bg-red"
              />
              <Image
                src={b2bFleet.configImage}
                alt={b2bFleet.configImageAlt}
                width={2279}
                height={1556}
                className="h-auto w-full"
                priority
              />
            </div>
            <figcaption className="mt-0.5 text-sm leading-relaxed text-muted md:text-base">
              <span className="font-display font-semibold uppercase tracking-[0.14em] text-ink">
                {b2bFleet.config}
              </span>
              <span className="mt-0.5 block sm:mt-0 sm:ml-2 sm:inline">
                {b2bFleet.configNote}
              </span>
            </figcaption>
          </motion.figure>

          {/* The three bolt-on rear modules */}
          <ul className="grid gap-px self-stretch bg-rule">
            {rearModules.map((m, i) => (
              <motion.li
                key={m.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className="bg-paper-2 p-1 md:p-1.5"
              >
                <span className="dot" aria-hidden="true" />
                <h3 className="mt-0.5 font-display text-[15px] font-semibold uppercase leading-snug tracking-tight text-ink md:text-[16px]">
                  {m.name}
                </h3>
                <p className="mt-0.5 text-sm leading-relaxed text-muted md:text-[15px]">
                  {m.body}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* The platform spec strip — the 80% every module shares. */}
        <ul className="mt-3 grid grid-cols-2 gap-px bg-rule sm:grid-cols-3 lg:grid-cols-6">
          {platformSpecs.map((s) => (
            <li key={s.label} className="bg-paper-2 p-1">
              <p className="eyebrow">{s.label}</p>
              <p className="mt-0.5 font-display text-[14px] font-bold leading-snug tracking-tight text-ink md:text-[15px]">
                {s.value}
              </p>
            </li>
          ))}
        </ul>
      </Block>

      {/* ---------------- Block B — the vehicle specifications ---------------- */}
      <Block className="lg:py-7">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_1fr] lg:gap-8">
          {/* Left: the claim the specs back up */}
          <div>
            <p className="eyebrow">
              {sectionCopy.fleet.eyebrow}
              <span className="text-muted"> · continued</span>
            </p>
            <h2 className="mt-2 font-display text-[22px] font-bold tracking-tight text-ink md:text-[26px]">
              Built to work, all day, in any weather
            </h2>
            <p className="mt-2 max-w-[46ch] text-[15px] leading-relaxed text-muted md:text-[17px]">
              {b2bFleet.lede}
            </p>

            {/* The two product pillars the spec table then quantifies. */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {b2bFleet.pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="border-l-2 border-red bg-paper-2/70 px-3 py-2.5 sm:px-3.5 sm:py-3"
                >
                  <p className="font-display text-[15px] font-bold leading-snug tracking-tight text-ink md:text-[17px]">
                    {p.title}
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted md:text-base">
                    {p.body}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* The cargo features continue the band from page 1. */}
            <div className="mt-5">
              <FeatureBand title="Cargo" items={cargo} />
            </div>
          </div>

          {/* Right: the cabin band and the platform specifications */}
          <div>
            <FeatureBand title="Cabin" items={cabin} />

            <h3 className="mt-5 font-display text-[13px] font-semibold uppercase tracking-[0.22em] text-ink">
              Platform specifications
            </h3>
            {/* Two columns even on a phone: the cards are short, and a
                single column would stretch the slide to six stacked rows. */}
            <div className="mt-2 grid items-start grid-cols-2 gap-px border border-rule bg-paper-2">
              {platformSpecs.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="bg-paper p-3 md:p-4"
                >
                  <p className="eyebrow">{s.label}</p>
                  <p className="mt-1.5 font-display text-[15px] font-bold leading-snug tracking-tight text-ink md:text-[16px]">
                    {s.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Block>
    </>
  );
}
