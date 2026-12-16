import Nav from "@/components/Nav";
import ScrollReveal from "@/components/ScrollReveal";
import DeckShell from "@/components/DeckShell";
import Hero from "@/components/Hero";
import Traction from "@/components/Traction";
import Validation from "@/components/Validation";
import QuadrantChart from "@/components/QuadrantChart";
import SteerByWire from "@/components/SteerByWire";
import ProductReveal from "@/components/ProductReveal";
import BuildingEPod from "@/components/BuildingEPod";
import B2BFleet from "@/components/B2BFleet";
import MarketSize from "@/components/MarketSize";
import Personas from "@/components/Personas";
import MediaCoverage from "@/components/MediaCoverage";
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

          Narrative order (01-12):
            01 Hero + The Unveil          Hero
            02 Traction                   Traction
            03 Validation                 Validation
            04 The Map                    QuadrantChart
            05 The Trick                  SteerByWire
            06 What the E-POD Comes With  ProductReveal
            07 Building the E-POD         BuildingEPod
            08 B2B Fleet Solutions        B2BFleet
            09 Market + Target Customers  MarketSize, Personas
            10 In The News + The Forces   MediaCoverage, TeamForces
            12 The Fuel + Your Verdict    RoadmapScrolly, Feedback

          Traction and validation lead the deck: a reader meets the
          signed institution and the market's own reaction before they
          meet the argument for the vehicle. */}
      <DeckShell
        title="Jedlik Motors — Brief"
        sectionSelector=".deck-shell > section"
        fitToViewport
        extraFitSelector="#site-footer"
      >
        <Hero />
        <Traction />
        <Validation />
        <QuadrantChart />
        <SteerByWire />
        <ProductReveal />
        <BuildingEPod />
        <B2BFleet />
        <MarketSize />
        <Personas />
        <MediaCoverage />
        <TeamForces />
        <RoadmapScrolly />
        <Feedback />
      </DeckShell>
      <Footer />
    </main>
  );
}
