"use client";

import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { brand } from "@/data/jedlikData";
import InvestButton from "@/components/InvestButton";

/**
 * Nav: the logo and the Invest CTA. The hero carries the full logo so the
 * brand mark isn't duplicated. A 2px red progress bar sits above.
 *
 * The header is fixed, so it stays pinned in the top-left corner even
 * once the dark footer (which has its own logo near its top) scrolls
 * into that same screen position. Hide the nav once the footer is in
 * view so the two logos never overlap: the footer carries its own
 * contact details, so the CTA is not needed there.
 */
export default function Nav() {
  const { scrollYProgress } = useScroll();
  const [overFooter, setOverFooter] = useState(false);
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    /*
     * The header steps aside for the footer's own logo, but only once the
     * footer is genuinely on screen.
     *
     * The bottom margin matters. Without it, the few pixels of the footer
     * that peek above the fold at the bottom of the last slide were
     * enough to hide the header, and the closing call to action lost its
     * logo and its "Invest in us" button exactly when the reader was
     * deciding whether to act. The root is now trimmed at both ends: the
     * footer has to reach past the header at the top AND intrude a
     * further 120px at the bottom before the header stands down.
     */
    const observer = new IntersectionObserver(
      ([entry]) => setOverFooter(entry.isIntersecting),
      { rootMargin: "-88px 0px -120px 0px", threshold: 0 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  // Land at the top of the deck on a fresh load.
  //
  // The browser restores the previous scroll position on reload, which
  // can leave a section's eyebrow tucked under the fixed header. Jump to
  // the top unless the URL carries an in-page anchor.
  /*
   * The hero is a dark film, and the logo is a dark mark: left up, it
   * would sit on the black as an invisible smudge. The hero carries the
   * wordmark itself, so the header's logo steps out while the hero is on
   * screen and comes back the moment it is not.
   */
  useEffect(() => {
    const hero = document.getElementById("title");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOverHero(entry.isIntersecting),
      { rootMargin: "-15% 0px 0px 0px", threshold: 0 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.location.hash) return;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-red"
        style={{ scaleX: scrollYProgress }}
      />
      <header
        className={`deck-header fixed top-0 left-0 right-0 z-40 flex items-start py-2 transition-opacity duration-300 md:gap-6 ${
          overFooter ? "pointer-events-none opacity-0": "opacity-100"
        }`}
      >
        {/* The logo sits at the viewport's left edge, the way the detail
            deck's header does, and NOT in the deck's own measure.

            Inside the measure it landed exactly on top of every
            section's eyebrow: the logo's wordmark and its "Redefine the
            class." line sat over "SECTION 09: TRACTION & VALIDATION",
            because the section's first line starts directly under the
            fixed header and passes under it as the deck scrolls.

            Out here at the edge it has the gutter to itself: and small
            enough (48px) to clear the content column's left edge (130px
            on a 1440px screen), so no section's first line can ever run
            into it, however far the reader has scrolled.

            On a phone the deck is an ordinary scrolling page, not a deck
            of fixed slides: everything scrolls under the header, so a
            logo pinned up there would sit permanently on top of the text
            going past. The phone's header keeps the CTA alone; the cover
            carries the wordmark. */}
        <a
          href="#title"
          aria-label={`${brand.name} home`}
          className={`absolute left-6 top-2 hidden min-h-[44px] items-center transition-opacity duration-300 md:flex ${
            overHero ? "pointer-events-none opacity-0": "opacity-100"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo-cropped.png" alt={brand.name} className="h-12 w-auto" />
        </a>

        {/* The CTA keeps the deck's measure: it lines up with the right
            edge of the content below it. */}
        <div className="mx-auto flex w-full max-w-deck items-start justify-end gap-3">
          <InvestButton />
        </div>
      </header>
    </>
  );
}