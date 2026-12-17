import Nav from "@/components/Nav";
import ScrollReveal from "@/components/ScrollReveal";
import DeckShell from "@/components/DeckShell";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import WhyNow from "@/components/WhyNow";
import Wedge from "@/components/Wedge";
import SteerByWire from "@/components/SteerByWire";
import ProductReveal from "@/components/ProductReveal";
import PhysicalAI from "@/components/PhysicalAI";
import PostMortem from "@/components/PostMortem";
import BuildingEPod from "@/components/BuildingEPod";
import Traction from "@/components/Traction";
import Validation from "@/components/Validation";
import MediaCoverage from "@/components/MediaCoverage";
import B2BFleet from "@/components/B2BFleet";
import MarketSize from "@/components/MarketSize";
import Personas from "@/components/Personas";
import EconomicsOps from "@/components/EconomicsOps";
import TeamForces from "@/components/TeamForces";
import RoadmapScrolly from "@/components/RoadmapScrolly";
import Feedback from "@/components/Feedback";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    /* The photo backdrop is the one the data room uses, so the two decks
       read as the same publication. */
    <main className="deck-photo-bg relative">
      <ScrollReveal />
      <Nav />
      {/* DeckShell enforces one-section-at-a-time scrolling: every section
          is exactly one screen tall and its content is scaled to fit, so
          the whole deck is read one page at a time.

          Narrative order (01-14):
            01 Hero                        Hero
            02 The Problem                 Problem
            03 Why Now                     WhyNow
            04 The Wedge                   Wedge
            05 The Tech                    SteerByWire, ProductReveal
            06 Physical AI                 PhysicalAI
            07 The Map                     PostMortem
            08 Building the E-POD          BuildingEPod
            09 Traction & Validation       Traction, Validation, MediaCoverage
            10 Modular Platform            B2BFleet
            11 The Market                  MarketSize, Personas
            12 Economics & Ops             EconomicsOps
            13 The Forces                  TeamForces
            14 The Fuel + Your Verdict    RoadmapScrolly, Feedback

          A numbered section may run over more than one screen; the
          second and third carry the same eyebrow with a "· continued"
          marker, so the deck's numbering stays gapless. */}
      <DeckShell
        title="Jedlik Motors — Brief"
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
        <PhysicalAI />
        <PostMortem />
        <BuildingEPod />
        <Traction />
        <Validation />
        <MediaCoverage />
        <B2BFleet />
        <MarketSize />
        <Personas />
        <EconomicsOps />
        <TeamForces />
        <RoadmapScrolly />
        <Feedback />
      </DeckShell>
      <Footer />
    </main>
  );
}
