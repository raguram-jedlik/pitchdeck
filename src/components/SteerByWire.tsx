"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  steerByWire,
  crabWalk,
  pitchVisuals,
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
    mode.name === "Circle" ? 18: 18; // swing magnitude, same in all modes
  const rearAmp = mode.name === "Front Wheel Drive" ? 0: 18;
  // Phase relationship: Circle: front and rear are 180° out of phase;
  //                     Glide: front and rear in phase.
  const rearPhase = mode.name === "Circle" ? "reversed": "synced";

  const frontAnim = `crab-front-${mode.name.replace(/\s+/g, "")} 3.4s ease-in-out infinite`;
  const rearAnim = `crab-rear-${mode.name.replace(/\s+/g, "")} 3.4s ease-in-out infinite`;

  return (
    /* The viewBox carries a few units of headroom above and below, so a
       wheel caught mid-swing at 24 degrees is not clipped by the edge of
       the diagram. */
    <svg viewBox="0 -8 90 166" className="h-24 w-auto md:h-[6.5rem]" aria-hidden="true">
      <rect x="24" y="18" width="42" height="114" rx="10" fill="#F4F4F4" stroke="#000000" strokeWidth="1.5" />

      {/* front wheel: pivot from contact patch at the bottom */}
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

      {/* rear wheel: pivot from contact patch at the top */}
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

/**
 * A row of short claims under a diagram. The deck's own crimson dot
 * carries the list marker, so no dash is needed.
 */
function ClaimChips({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
      {items.map((b) => (
        <li key={b} className="flex items-center gap-1.5 text-[14px] text-ink md:text-[15px]">
          <span className="dot shrink-0" aria-hidden="true" />
          {b}
        </li>
      ))}
    </ul>
  );
}

/**
 * A visual card: the picture on top, the caption under it.
 */
function VisualCard({
  children,
  title,
  caption,
}: {
  children: React.ReactNode;
  title: string;
  caption: string;
}) {
  return (
    <figure className="flex flex-col overflow-hidden border border-rule bg-paper-2">
      <div className="relative aspect-[2.3/1] overflow-hidden bg-ink">
        {children}
      </div>
      <figcaption className="p-3 md:p-4">
        <span className="block font-display text-[14px] font-bold uppercase leading-snug tracking-tight text-ink md:text-[15px]">
          {title}
        </span>
        <span className="mt-1 block text-[13px] leading-relaxed text-muted md:text-[14px]">
          {caption}
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Section 05: The Tech.
 *
 * Two columns. On the left the two diagrams the section is really about:
 * how the steering works and how the wheels turn. On the right the two
 * things those diagrams cannot show: the landing gear deploying, and the
 * crab-walk from directly above.
 */
export default function SteerByWire() {
  const reduced = useReducedMotion();

  return (
    <section className="relative px-6 py-5 md:px-10 md:py-7">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{sectionCopy.trick.eyebrow}</p>
        <h2 className="display-lg mt-1 max-w-[28ch] text-ink">
          {sectionCopy.trick.headline}
        </h2>

        <div className="mt-2 grid grid-cols-1 gap-5 border-t border-rule pt-3 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
          {/* ---------------- Left: the two diagrams ---------------- */}
          <div className="flex flex-col gap-4">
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
              <p className="mt-1 text-[15px] leading-relaxed text-ink md:text-[17px]">
                {steerByWire.description}
              </p>

              <div className="mt-2 w-fit overflow-hidden border border-rule">
                {/* eslint-disable-next-line @next/next/img-element */}
                <img
                  src={steerByWire.image}
                  alt="Cutaway of the e-POD: the steer-by-wire wiring running from the front wheel to the rear actuator, with the rotation arrows showing each wheel turning independently."
                  width={1280}
                  height={720}
                  loading="lazy"
                  /* Capped so the taller column can never exceed the page budget. */
                  className="max-h-[230px] w-auto object-contain"
                />
              </div>

              <ClaimChips items={steerByWire.benefits} />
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
              <p className="mt-1 text-[15px] leading-relaxed text-ink md:text-[17px]">
                {crabWalk.description}
              </p>

              <div className="mt-2 grid grid-cols-3 gap-3 border border-rule bg-paper/80 p-1.5 md:p-2">
                {crabWalk.modes.map((mode) => (
                  <CrabModeBlock key={mode.name} mode={mode} />
                ))}
              </div>

              <ClaimChips items={crabWalk.benefits} />
            </motion.div>
          </div>

          {/* ---------------- Right: the two visuals ---------------- */}
          <div className="flex flex-col gap-4">
            <VisualCard
              title="Auto deployable landing gear"
              caption="Deploys at stops · Zero gyro weight, power draw, or cost."
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <video
                src={pitchVisuals.landingGearVideo}
                poster={pitchVisuals.landingGearPoster}
                autoPlay={!reduced}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="The e-POD's landing gear deploying automatically as the vehicle comes to a stop"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </VisualCard>

            <VisualCard
              title="Patented crab-walk (granted, 9 claims)"
              caption="Dual-motor redundancy · Isolated 12V backup · Mechanical fail-safe."
            >
              {/*
                The crab-walk itself, in motion: the pod turning its four
                wheels and gliding sideways between two parked cars. A
                still frame of the same manoeuvre said "it parks like this";
                the loop says "it parks like this, every time, on its own".
              */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={pitchVisuals.crabWalkGif}
                alt="The e-POD gliding sideways between two parked cars, its four wheels turned to crab-walk into the gap."
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </VisualCard>
          </div>
        </div>
      </div>
    </section>
  );
}
