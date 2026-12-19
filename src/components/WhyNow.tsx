"use client";

import { motion } from "framer-motion";
import { whyNowCards, sectionCopy } from "@/data/jedlikData";

/**
 * Section 03: Why Now.
 *
 * The timing argument, in three cards. Each card is a shift in the
 * world that a previous attempt did not have: battery cost, the
 * electric powertrain, and the heat-driven demand from delivery fleets.
 *
 * The card leads with its picture, because the picture is the shift.
 * Two of them are photographs; the first is a chart, drawn inline so
 * it stays crisp and carries no extra request.
 */

/**
 * The battery-cost collapse, drawn rather than photographed.
 *
 * A dark panel with a single crimson curve falling from 2018 to today,
 * over a faint measurement grid. The ">60%" lives in the card's footer,
 * so the chart itself stays a shape and not a second headline.
 */
function BatteryCostCurve() {
  return (
    <svg
      viewBox="0 0 400 225"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="Chart: battery pack cost per kilowatt-hour falling by more than 60 percent between 2018 and today."
    >
      <rect width="400" height="225" fill="#0B0B0B" />
      {/* The measurement grid. */}
      {[45, 90, 135, 180].map((y) => (
        <line
          key={y}
          x1="34"
          x2="376"
          y1={y}
          y2={y}
          stroke="#FFFFFF"
          strokeOpacity="0.10"
          strokeWidth="1"
        />
      ))}
      {[100, 190, 280].map((x) => (
        <line
          key={x}
          x1={x}
          x2={x}
          y1="26"
          y2="199"
          stroke="#FFFFFF"
          strokeOpacity="0.10"
          strokeWidth="1"
        />
      ))}
      {/* The cost curve, and the area under it. */}
      <path
        d="M40 40 C 130 66, 176 118, 220 132 C 268 148, 320 172, 362 186 L362 199 L40 199 Z"
        fill="#C8023B"
        fillOpacity="0.16"
      />
      <path
        d="M40 40 C 130 66, 176 118, 220 132 C 268 148, 320 172, 362 186"
        fill="none"
        stroke="#C8023B"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* The two ends of the curve. */}
      <circle cx="40" cy="40" r="5" fill="#FFFFFF" />
      <circle cx="362" cy="186" r="5" fill="#C8023B" />
      <text
        x="40"
        y="26"
        fill="#FFFFFF"
        fillOpacity="0.75"
        fontSize="15"
        fontFamily="var(--font-display), system-ui, sans-serif"
      >
        2018
      </text>
      <text
        x="362"
        y="216"
        textAnchor="end"
        fill="#FFFFFF"
        fillOpacity="0.75"
        fontSize="15"
        fontFamily="var(--font-display), system-ui, sans-serif"
      >
        Today
      </text>
    </svg>
  );
}

export default function WhyNow() {
  const copy = sectionCopy.whyNow;

  return (
    <section className="snap-fit-center relative px-6 py-6 md:px-10 md:py-8">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 className="display-lg mt-3 max-w-[22ch] text-ink">
          {copy.headline}
        </h2>

        <ul className="mt-5 grid grid-cols-1 gap-px bg-rule md:grid-cols-3">
          {whyNowCards.map((c, i) => (
            <motion.li
              key={c.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col bg-paper-2"
            >
              {/* The picture carries the shift. It takes the top of the
                  card and the numbers sit under it. */}
              <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                {c.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={c.image}
                    alt={c.imageAlt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ): (
                  <BatteryCostCurve />
                )}
              </div>

              <div className="flex flex-1 flex-col p-4 md:p-5">
                <span className="font-display text-[24px] font-bold leading-none tracking-tight text-red md:text-[28px]">
                  {c.stat}
                </span>
                <h3 className="mt-2 font-display text-[15px] font-semibold uppercase leading-snug tracking-tight text-ink md:text-[17px]">
                  {c.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted md:text-base">
                  {c.body}
                </p>

                {/* A card that carries a list rather than a sentence:
                    the crimson dot is the deck's own list marker, so
                    no dashes are needed. */}
                {c.lines && (
                  <ul className="mt-2 space-y-1">
                    {c.lines.map((line) => (
                      <li
                        key={line}
                        className="flex gap-2 text-[13px] leading-snug text-ink/80 md:text-[14px]"
                      >
                        <span className="dot mt-1.5 shrink-0" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
