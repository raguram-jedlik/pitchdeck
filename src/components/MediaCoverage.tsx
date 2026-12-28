"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { mediaCoverage, sectionCopy, type MediaCoverageItem } from "@/data/jedlikData";

/**
 * Section 10: the press wall: every article, podcast and community feature
 * the e-POD has earned so far, carried over from the jedlik-tron-drive
 * website's Media Coverage page. Sits just before the closing verdict
 * section so the deck ends on proof, then the ask.
 */

function Tile({
  item,
  index,
  span,
}: {
  item: MediaCoverageItem;
  index: number;
  /** Extra grid classes: the last tile spans the row at the 3-up
   *  breakpoint so the wall closes without an empty cell. */
  span?: string;
}) {
  // A tile with neither an image nor an outlet name has nothing to show.
  // Rendering it would leave an empty bordered box on the press wall.
  const hasImage = Boolean(item.image);
  const hasOutlet = Boolean(item.outlet && item.outlet.trim());
  if (!hasImage && !hasOutlet) return null;

  return (
    <motion.a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`group flex flex-col bg-paper-2 p-2 ${span ?? ""}`}
    >
      <div className="flex h-[58px] w-full items-center justify-center overflow-hidden bg-paper">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            className={
              item.fit === "contain"
                ? "max-h-[75%] max-w-[75%] object-contain transition-transform duration-500 group-hover:scale-105"
                : "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            }
          />
        ): (
          <span className="font-display text-[22px] font-bold tracking-tight text-red">
            {item.outlet.split(" ")[0]}
          </span>
        )}
      </div>

      <p className="mt-1 font-display text-sm font-semibold uppercase tracking-[0.16em] text-red md:text-base">
        {item.outlet}
      </p>
      <p
        className="mt-1 line-clamp-3 text-sm leading-snug text-ink md:text-base"
        lang={item.script === "tamil" ? "ta": undefined}
        style={
          item.script === "tamil"
            ? {
                fontFamily:
                  "var(--font-tamil), var(--font-body), system-ui, sans-serif",
              }
            : undefined
        }
      >
        {item.title}
      </p>

      <div className="mt-auto flex items-center justify-between pt-1">
        <span className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-muted md:text-base">
          {item.kind === "podcast" ? "Podcast": item.kind === "social" ? "Feature": "Article"}
        </span>
        <ExternalLink className="h-3.5 w-3.5 text-muted transition-colors group-hover:text-red" />
      </div>
    </motion.a>
  );
}

/**
 * Section 10: the press wall: every article, podcast and community feature
 * the e-POD has earned so far, carried over from the jedlik-tron-drive
 * website's Media Coverage page. Sits just before the closing verdict
 * section so the deck ends on proof, then the ask.
 *
 * The eyebrow names the section this screen belongs to. On the brief deck
 * that section also carries the comment wall; on the bridge deck it does
 * not, so the eyebrow there drops the "& Validation".
 */
export default function MediaCoverage({
  variant = "brief",
}: {
  variant?: "brief" | "bridge";
}) {
  const eyebrow =
    variant === "bridge"
      ? sectionCopy.bridge.press.eyebrow
      : sectionCopy.press.eyebrow;

  return (
    <section className="snap-fit-center relative px-6 py-8 md:px-10 md:py-12">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display-lg mt-3 max-w-[20ch] text-ink">
          {sectionCopy.press.headline}
        </h2>
        <p className="mt-3 max-w-[52ch] text-[17px] text-muted md:text-[19px]">
          {sectionCopy.press.sub}
        </p>

        <div className="mt-2 grid grid-cols-2 gap-px bg-rule sm:grid-cols-3 lg:grid-cols-5">
          {mediaCoverage.map((item, i) => (
            <Tile
              key={item.url}
              item={item}
              index={i}
              /* Ten features in a three-column grid leave two empty cells
                 in the last row. The last tile takes the whole row at
                 that width, and nothing at the widths where the wall
                 already divides evenly. */
              span={
                i === mediaCoverage.length - 1 ? "sm:col-span-3 lg:col-span-1": ""
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}