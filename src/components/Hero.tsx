"use client";

import { motion } from "framer-motion";
import { brand, productSpecs, sectionCopy } from "@/data/jedlikData";

/**
 * Section 01 — Hero + The Unveil, merged.
 *
 * The wordmark, the headline and the e-POD itself all land in the first
 * screen: the sunset-bridge driving loop plays immediately, so there is no
 * withheld-vehicle build-up and no mystery-box reveal later in the deck.
 *
 * The animated sketch backdrop that used to sit behind the old hero is
 * gone — the e-POD footage is the hero image now.
 */
export default function Hero() {
  const copy = sectionCopy.hero;

  return (
    <section
      id="title"
      className="relative flex w-full flex-col overflow-hidden px-6 pb-8 pt-14 md:px-10 md:pb-10 md:pt-16"
    >
      <div className="relative mx-auto flex w-full max-w-deck flex-1 flex-col">
        {/* Big company name — the wordmark */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="display-xl text-red"
        >
          {brand.name}
        </motion.h1>

        {/* One line under the title, naming the service the e-POD is for.
            It reads as a single line on a desktop — the measure was set
            to 46ch, which broke the sentence in two. On a phone it still
            wraps, because one line of 16px across a 335px screen would be
            unreadable. */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mt-3 max-w-[46ch] font-display text-sm font-semibold uppercase tracking-[0.16em] text-red md:max-w-none md:whitespace-nowrap md:text-base"
        >
          {brand.sectionTitle}
        </motion.p>

        <div className="mt-4 md:mt-5">
          <p className="eyebrow">{copy.eyebrow}</p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="display-lg mt-3 max-w-[18ch] text-ink"
          >
            {copy.headline}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-3 max-w-[52ch] text-[17px] leading-relaxed text-muted md:max-w-[64ch] md:text-[19px]"
          >
            {copy.sub}
          </motion.p>
        </div>

        {/* The unveil — the e-POD on the bridge at sunset, shown at once */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="relative mt-3 w-full md:mt-3"
        >
          {/* The clip is shown whole — never cropped — and it is aligned
              with the type above it rather than centred in the column.

              Its HEIGHT is the free space in the section and its width
              follows from the 16:9 frame, so the video fills the measure
              on any screen and always shows every pixel of the shot.
              Sized by width instead, a frame that fills a 1080px screen
              pushes the hero past a 900px screen, where the whole section
              (wordmark included) then gets scaled down to fit.

              The 460px is the space the hero's type block and the frame's
              own padding take up; the height is what is left over. */}
          <div className="relative w-full overflow-hidden bg-paper-3 md:w-fit">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={productSpecs.poster}
              aria-label="The Jedlik e-POD driving on a bridge at sunset"
              className="block h-auto w-full select-none object-cover md:h-[calc(100dvh-460px)] md:w-auto"
            >
              <source src={productSpecs.video} type="video/mp4" />
            </video>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-3 max-w-2xl text-sm leading-relaxed text-muted md:max-w-[62rem] md:text-base"
        >
          {brand.note}
        </motion.p>
      </div>
    </section>
  );
}