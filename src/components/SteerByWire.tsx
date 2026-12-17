"use client";

import { motion } from "framer-motion";
import {
  steerByWire,
  crabWalk,
  engineeringPillars,
  sectionCopy,
  type CrabMode,
} from "@/data/jedlikData";

/**
 * Crab-walk SVG diagram with mode-correct wheel animation.
 *   - Front Wheel Drive: only the front wheel turns
 *   - Circle:            front and rear turn in OPPOSITE directions
 *   - Glide:             front and rear turn in the SAME direction
 *
 * The transform-origin is set on each wheel so the rotation pivots from
 * the wheel's contact patch. Under prefers-reduced-motion the animation
 * stops but the resting angle is preserved.
 */
function CrabDiagram({ mode }: { mode: CrabMode }) {
  // Per-mode animation amplitudes (degrees from the resting angle)
  const frontAmp =
    mode.name === "Circle" ? 18 : 18; // swing magnitude, same in all modes
  const rearAmp = mode.name === "Front Wheel Drive" ? 0 : 18;
  // Phase relationship — Circle: front and rear are 180° out of phase;
  //                     Glide: front and rear in phase.
  const rearPhase = mode.name === "Circle" ? "reversed" : "synced";

  const frontAnim = `crab-front-${mode.name.replace(/\s+/g, "")} 3.4s ease-in-out infinite`;
  const rearAnim = `crab-rear-${mode.name.replace(/\s+/g, "")} 3.4s ease-in-out infinite`;

  return (
    <svg viewBox="0 0 90 150" className="h-20 w-auto md:h-[4.5rem]" aria-hidden="true">
      <rect x="24" y="18" width="42" height="114" rx="10" fill="#F4F4F4" />

      {/* front wheel — pivot from contact patch at the bottom */}
      <rect
        x="36"
        y="2"
        width="18"
        height="34"
        rx="7"
        fill="#000000"
        style={{
          transformOrigin: "45px 19px",
          transform: `rotate(${mode.front}deg)`,
          animation: frontAnim,
        }}
      />

      {/* rear wheel — pivot from contact patch at the top */}
      <rect
        x="36"
        y="114"
        width="18"
        height="34"
        rx="7"
        fill="#000000"
        style={{
          transformOrigin: "45px 131px",
          transform: `rotate(${mode.rear}deg)`,
          animation: rearAnim,
        }}
      />
    </svg>
  );
}

/**
 * Per-mode animation keyframes. Each mode derives its own animation block
 * in globals.css. The class name encodes front/rear amplitude and phase.
 */

function CrabModeBlock({ mode }: { mode: CrabMode }) {
  return (
    <div className="flex flex-col items-center">
      <CrabDiagram mode={mode} />
      <span className="mt-1 text-center font-display text-sm font-semibold uppercase tracking-tight text-ink md:text-base">
        {mode.name}
      </span>
    </div>
  );
}

export default function SteerByWire() {
  return (
    <section className="relative px-6 py-5 md:px-10 md:py-7">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{sectionCopy.trick.eyebrow}</p>
        <h2 className="display-lg mt-1 max-w-[26ch] text-ink">
          {sectionCopy.trick.headline}
        </h2>
        <p className="mt-1 max-w-[52ch] text-[17px] text-muted md:text-[19px]">
          {sectionCopy.trick.sub}
        </p>

        <div className="mt-1 grid grid-cols-1 gap-4 border-t border-rule pt-3 md:grid-cols-2 md:gap-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col"
          >
            <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-red md:text-base">
              {steerByWire.heading}
            </span>
            <p className="mt-2 text-[17px] leading-relaxed text-ink md:text-[19px]">
              {steerByWire.description}
            </p>

            <div className="mt-2 overflow-hidden border border-rule">
              {/* eslint-disable-next-line @next/next-img-element */}
              <img
                src={steerByWire.image}
                alt="Mechanical steering column compared with steer-by-wire"
                loading="lazy"
                /* Capped so the taller column can never exceed the page budget. */
                className="max-h-[190px] w-full object-contain"
              />
            </div>

            <ul className="mt-2 space-y-0.5 text-[15px] text-ink md:text-[17px]">
              {steerByWire.benefits.map((b) => (
                <li key={b}>— {b}</li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col"
          >
            <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-red md:text-base">
              {crabWalk.heading}
            </span>
            <p className="mt-2 text-[17px] leading-relaxed text-ink md:text-[19px]">
              {crabWalk.description}
            </p>

            <div className="mt-2 grid grid-cols-3 gap-3 border border-rule bg-paper/80 p-1.5 md:p-2">
              {crabWalk.modes.map((mode) => (
                <CrabModeBlock key={mode.name} mode={mode} />
              ))}
            </div>

            <ul className="mt-2 space-y-0.5 text-[15px] text-ink md:text-[17px]">
              {crabWalk.benefits.map((b) => (
                <li key={b}>— {b}</li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* The four engineering pillars — what the two diagrams above are
            built on. */}
        <ul className="mt-1 grid grid-cols-1 gap-px bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {engineeringPillars.map((p, i) => (
            <motion.li
              key={p.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="bg-paper-2 p-1.5 md:p-2"
            >
              <span className="dot" aria-hidden="true" />
              <h3 className="mt-0.5 font-display text-[14px] font-semibold uppercase leading-snug tracking-tight text-ink md:text-[15px]">
                {p.title}
              </h3>
              <p className="mt-0.5 text-sm leading-relaxed text-muted md:text-[15px]">
                {p.body}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}