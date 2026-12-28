import Nav from "@/components/Nav";
import ScrollReveal from "@/components/ScrollReveal";
import DeckShell from "@/components/DeckShell";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import WhyNow from "@/components/WhyNow";
import Wedge from "@/components/Wedge";
import SteerByWire from "@/components/SteerByWire";
import ProductReveal from "@/components/ProductReveal";
import Docking from "@/components/Docking";
import PhysicalAI from "@/components/PhysicalAI";
import PostMortem from "@/components/PostMortem";
import BuildingEPod from "@/components/BuildingEPod";
import Traction from "@/components/Traction";
import MediaCoverage from "@/components/MediaCoverage";
import B2BFleet from "@/components/B2BFleet";
import MarketSize from "@/components/MarketSize";
import Personas from "@/components/Personas";
import EconomicsOps from "@/components/EconomicsOps";
import TeamForces from "@/components/TeamForces";
import RoadmapScrolly from "@/components/RoadmapScrolly";
import Feedback from "@/components/Feedback";
import Footer from "@/components/Footer";

/**
 * The bridge deck: pitch.jedlik.in/bridge
 *
 * A standalone reading of the same brief deck that lives at "/". It is
 * reached by its own link only: no button anywhere on the site points
 * here, so the two decks never compete for the reader.
 *
 * Four deliberate differences from "/":
 *
 *  1. The closing "Know more" link to /detail is gone. This deck is
 *     read on its own, and a button on the last screen would send the
 *     reader off to another document instead of letting the deck end.
 *
 *  2. Section 15 (The Fuel) differs in content: it asks for the ₹1 Cr,
 *     six-month Bridge at a ₹25 Cr valuation, split three ways (HR 80%,
 *     Admin 10%, R&D 10%), and the nine-year roadmap gains the Bridge as
 *     its current step, ahead of the Pre-Seed.
 *
 *  3. Section 10 drops the comment wall — the two screens of captured
 *     public reactions — so the section is one traction screen and the
 *     press wall. The traction screen also names the market we are
 *     building for, which on this deck is India and only India.
 *
 *  4. Section 12 drops the global-expansion screen — "Where we go
 *     next", the six markets the product follows India into — so the
 *     section is the market we are building for, sized at the market's
 *     own prices.
 */
export default function Bridge() {
  return (
    /* The bridge deck runs on the same clean paper as the brief deck,
       with the same faded desert backdrop: the two read as one
       document, and the shared sections keep their layout untouched. */
    <main className="deck-brief deck-photo-bg relative">
      <ScrollReveal />
      <Nav />
      {/* DeckShell enforces one-section-at-a-time scrolling: every section
          is exactly one screen tall and its content is scaled to fit, so
          the whole deck is read one page at a time.

          The section order matches the brief deck exactly (01-15):

            01 Hero                        Hero
            02 The Problem                 Problem
            03 Why Now                     WhyNow
            04 The Wedge                   Wedge
            05 The Tech                    SteerByWire, ProductReveal
            06 The Tech · Docking          Docking
            07 Physical AI                 PhysicalAI
            08 The Map                     PostMortem
            09 Building the E-POD          BuildingEPod
            10 Traction                    Traction, MediaCoverage
            11 Modular Platform            B2BFleet
            12 The Market                  MarketSize, Personas
                                          (no global-expansion screen)
            13 Economics & Ops             EconomicsOps
            14 The Forces                  TeamForces
            15 The Fuel + Your Verdict    RoadmapScrolly, Feedback

          A numbered section may run over more than one screen; the
          second and third carry the same eyebrow with a "· continued"
          marker, so the deck's numbering stays gapless. */}
      <DeckShell
        title="Jedlik Motors: Bridge"
        sectionSelector=".deck-shell > section"
        fitToViewport
        extraFitSelector="#site-footer"
      >
        <Hero />
        <Problem />
        <WhyNow />
        <Wedge />
        <SteerByWire />
        <ProductReveal />
        <Docking />
        <PhysicalAI />
        <PostMortem />
        <BuildingEPod />
        <Traction variant="bridge" />
        <MediaCoverage variant="bridge" />
        <B2BFleet />
        <MarketSize variant="bridge" />
        <Personas />
        <EconomicsOps />
        <TeamForces />
        <RoadmapScrolly variant="bridge" />
        {/* No "Know more" link on this deck: it closes on the verdict. */}
        <Feedback showKnowMore={false} />
      </DeckShell>
      <Footer />
    </main>
  );
}
