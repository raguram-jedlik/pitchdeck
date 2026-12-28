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
    /* The brief deck runs on clean paper.
       The data room keeps the faded desert backdrop, but on this deck it
       sat behind every middle slide and repeated the same render twenty
       times over. The editorial visuals carry those slides now, and the
       paper, the engineering grid and the grain are all the background
       they need. */
    /* The data room keeps its faded desert backdrop, and so does the brief
       deck now: the same photograph, so the two halves of the deck read as
       one document. The grid that used to sit behind the middle slides is
       gone (see globals.css). */
    <main className="deck-brief deck-photo-bg relative">
      <ScrollReveal />
      <Nav />
      {/* DeckShell enforces one-section-at-a-time scrolling: every section
          is exactly one screen tall and its content is scaled to fit, so
          the whole deck is read one page at a time.

          Narrative order (01-15), and the screens each section runs on:
            01 Hero                        Hero
            02 The Problem                 Problem
            03 Why Now                     WhyNow
            04 The Wedge                   Wedge
            05 The Tech                    SteerByWire, ProductReveal
            06 The Tech · Docking          Docking
            07 Physical AI                 PhysicalAI
            08 The Map                     PostMortem
            09 Building the E-POD          BuildingEPod
            10 Traction & Validation       Traction, Validation, MediaCoverage
            11 Modular Platform            B2BFleet
            12 The Market                  MarketSize, Personas
            13 Economics & Ops             EconomicsOps
            14 The Forces                  TeamForces
            15 The Fuel + Your Verdict    RoadmapScrolly, Feedback

          A numbered section may run over more than one screen; the
          second and third carry the same eyebrow with a "· continued"
          marker, so the deck's numbering stays gapless. */}
      <DeckShell
        title="Jedlik Motors: Brief"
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
