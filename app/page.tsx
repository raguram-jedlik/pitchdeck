import Nav from "@/components/Nav";
import ScrollReveal from "@/components/ScrollReveal";
import DeckShell from "@/components/DeckShell";
import Hero from "@/components/Hero";
import QuadrantChart from "@/components/QuadrantChart";
import SteerByWire from "@/components/SteerByWire";
import ProductReveal from "@/components/ProductReveal";
import BuildingEPod from "@/components/BuildingEPod";
import B2BFleet from "@/components/B2BFleet";
import MarketSize from "@/components/MarketSize";
import Personas from "@/components/Personas";
import MediaCoverage from "@/components/MediaCoverage";
import TeamForces from "@/components/TeamForces";
import Traction from "@/components/Traction";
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

          Narrative order (01-09):
            01 Hero + The Unveil          Hero
            02 The Map                    QuadrantChart
            03 The Trick                  SteerByWire
            04 What the E-POD Comes With  ProductReveal
            05 Building the E-POD         BuildingEPod
            06 B2B Fleet Solutions        B2BFleet
            07 Market + Target Customers  MarketSize, Personas
            08 In The News + The Forces   MediaCoverage, TeamForces
            08 The Forces - Traction      Traction
            09 The Fuel + Your Verdict    RoadmapScrolly, Feedback */}
      <DeckShell
        title="Jedlik Motors — Brief"
        sectionSelector=".deck-shell > section"
        fitToViewport
        extraFitSelector="#site-footer"
      >
        <Hero />
        <QuadrantChart />
        <SteerByWire />
        <ProductReveal />
        <BuildingEPod />
        <B2BFleet />
        <MarketSize />
        <Personas />
        <MediaCoverage />
        <TeamForces />
        <Traction />
        <RoadmapScrolly />
        <Feedback />
      </DeckShell>
      <Footer />
    </main>
  );
}
