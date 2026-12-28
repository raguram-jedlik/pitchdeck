"use client";

import { useRef, useState } from "react";
import { motion, animate } from "framer-motion";
import {
  marketMetrics,
  geoExpansion,
  geoExpansionSource,
  sectionCopy,
} from "@/data/jedlikData";

function CountUpNumber({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const [display, setDisplay] = useState(0);
  const started = useRef(false);

  return (
    <motion.span
      viewport={{ once: true, margin: "-60px" }}
      onViewportEnter={() => {
        if (started.current) return;
        started.current = true;
        animate(0, value, {
          duration: 1.4,
          ease: "easeOut",
          onUpdate: (v) => setDisplay(v),
        });
      }}
    >
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </motion.span>
  );
}

/**
 * Market icon: a small inline SVG that represents the funnel stage.
 * TAM = a globe (the whole two-wheeler market), SAM = a 2-wheeler
 * silhouette inside a target ring (the electric slice), SOM = a flag on a
 * rising bar (the capturable target).
 */
function MarketIcon({ kind }: { kind: string }) {
  if (kind === "TAM") {
    return (
      <svg viewBox="0 0 64 64" className="h-12 w-12 md:h-14 md:w-14" aria-hidden="true">
        <circle cx="32" cy="32" r="22" fill="none" stroke="#000000" strokeWidth="2" />
        <ellipse cx="32" cy="32" rx="9" ry="22" fill="none" stroke="#000000" strokeWidth="1.5" />
        <path d="M10 32 H54 M13 20 H51 M13 44 H51" stroke="#000000" strokeWidth="1.5" />
        <path d="M22 12 Q32 8 42 12" fill="none" stroke="#C8023B" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "SAM") {
    return (
      <svg viewBox="0 0 64 64" className="h-12 w-12 md:h-14 md:w-14" aria-hidden="true">
        {/* Scooter silhouette, ringed to signal "the segment within the whole" */}
        <circle cx="32" cy="32" r="24" fill="none" stroke="#000000" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="20" cy="42" r="6" fill="none" stroke="#000000" strokeWidth="2" />
        <circle cx="42" cy="42" r="6" fill="none" stroke="#000000" strokeWidth="2" />
        <path
          d="M20 42 H30 L34 26 H42 M30 42 L34 30"
          fill="none"
          stroke="#C8023B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  // SOM: flag planted on a rising bar (the target we're going after)
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12 md:h-14 md:w-14" aria-hidden="true">
      <rect x="10" y="44" width="44" height="2" fill="#000000" />
      <rect x="14" y="34" width="8" height="10" fill="none" stroke="#000000" strokeWidth="2" />
      <rect x="28" y="24" width="8" height="20" fill="none" stroke="#000000" strokeWidth="2" />
      <rect x="42" y="14" width="8" height="30" fill="none" stroke="#000000" strokeWidth="2" />
      <path d="M46 14 V6 M46 6 L54 9 L46 12 Z" fill="#C8023B" stroke="#C8023B" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function MetricCard({
  m,
  i,
}: {
  m: (typeof marketMetrics)[number];
  i: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: i * 0.08 }}
      className="bg-paper-2 p-3 md:p-4"
    >
      <MarketIcon kind={m.label} />
      <p className="eyebrow mt-3">{m.label}</p>
      <p className="mt-2 font-display text-[22px] font-bold tracking-tight text-ink md:text-[26px]">
        <CountUpNumber
          value={m.numericValue}
          prefix={m.prefix ?? ""}
          suffix={m.suffix}
          decimals={m.numericValue % 1 !== 0 ? 1: 0}
        />
      </p>
      <p className="mt-1.5 max-w-[28ch] text-sm leading-relaxed text-muted md:text-base">
        {m.description}
      </p>
      {m.note && (
        <p className="mt-1 max-w-[28ch] text-sm leading-relaxed text-muted md:text-base">
          {m.note}
        </p>
      )}
    </motion.div>
  );
}

/**
 * Section 12: The Market.
 *
 * Two variants of the same screen:
 *
 *  - "brief" (default) — the deck at "/". It runs on two screens: the
 *    TAM/SAM/SOM funnel for our first market, and then "Where we go
 *    next" — the six global markets the same product follows India into.
 *
 *  - "bridge" — the standalone deck at "/bridge". It runs on one screen.
 *    This deck asks for a bridge to get the MVP to the road in India,
 *    so the global-expansion screen comes off: what is left is the
 *    market we are building for, sized at the market's own prices.
 */
export default function MarketSize({
  variant = "brief",
}: {
  variant?: "brief" | "bridge";
}) {
  const showExpansion = variant === "brief";

  return (
    <>
    <section className="snap-fit-center relative px-6 py-8 md:px-10 md:py-12">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{sectionCopy.market.eyebrow}</p>
        <h2 className="display-lg mt-4 max-w-[20ch] text-ink">
          {sectionCopy.market.headline}
        </h2>
        <p className="mt-3 max-w-[58ch] text-[17px] leading-relaxed text-muted md:text-[19px]">
          {sectionCopy.market.sub}
        </p>

        {/* Funnel: icon + count + description, aligned like the India stats below.
            Mobile: 2 cards in a row, the 3rd centered below at the same
            card width. Desktop: all 3 in a row. */}
        <div className="mt-5">
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted md:text-base">
            {sectionCopy.market.funnel}
          </h3>

          {/* Mobile layout */}
          <div className="mt-3 sm:hidden">
            <div className="grid grid-cols-2 gap-px bg-rule snap-dense-3">
              {marketMetrics.slice(0, 2).map((m, i) => (
                <MetricCard key={m.label} m={m} i={i} />
              ))}
            </div>
            <div className="mt-px flex justify-center snap-dense-3-last">
              <div className="w-1/2 bg-paper">
                <MetricCard m={marketMetrics[2]} i={2} />
              </div>
            </div>
          </div>

          {/* Desktop layout */}
          <div className="mt-3 hidden grid-cols-3 gap-px bg-rule sm:grid">
            {marketMetrics.map((m, i) => (
              <MetricCard key={m.label} m={m} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
    {showExpansion && (
    <section className="snap-fit-center relative px-6 py-8 md:px-10 md:py-12">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{sectionCopy.expansion.eyebrow}</p>
        <h2 className="display-lg mt-3 max-w-[24ch] text-ink">
          {sectionCopy.expansion.headline}
        </h2>

        {/* The market's own numbers live in the TAM/SAM/SOM cards on the
            first screen, so nothing is repeated here. What is left is
            where the same product goes after India. */}
        <div className="mt-5">

          {/* The six markets, ranked. A bar per market, scaled to its
              annual electric two- and three-wheeler sales, so the shape
              of the expansion is one glance rather than six numbers to
              hold in the head. */}
          <ul className="mt-4 space-y-3">
            {geoExpansion.map((g) => (
              <li
                key={g.region}
                className="grid grid-cols-[7rem_1fr_auto] items-center gap-3 md:grid-cols-[9rem_1fr_auto] md:gap-4"
              >
                <span className="font-display text-[14px] font-semibold uppercase tracking-tight text-ink md:text-[16px]">
                  {g.region}
                </span>
                <span className="h-2.5 w-full bg-rule md:h-3">
                  <span
                    className="block h-full bg-red"
                    style={{
                      width: `${(g.value / geoExpansion[0].value) * 100}%`,
                    }}
                  />
                </span>
                <span className="font-display text-[14px] font-bold tabular-nums tracking-tight text-red md:text-[16px]">
                  {g.display}
                </span>
              </li>
            ))}
          </ul>

          {/* The GCC is not a volume market: it is a heat market, and the
              first two institutional conversations are already there. */}
          <p className="mt-5 border-l-2 border-red pl-4 text-[15px] font-medium leading-relaxed text-ink md:text-[17px]">
            Plus GCC high-heat last-mile delivery fleets, where an enclosed,
            climate-controlled vehicle is not a preference but a requirement.
          </p>

          <p className="mt-3 text-sm text-muted md:text-base">{geoExpansionSource}</p>
        </div>
      </div>
    </section>
    )}
    </>
  );
}