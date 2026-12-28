import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/data/jedlikData";
import {
  snapshot,
  prototypeBuilds,
  platformCore,
  speedTiers,
  autonomyLadder,
  canvasBlocks,
  revenueStreams,
  unitEconomics,
  manufacturing,
  regulatory,
  patents,
  riskRegister,
  fundUse,
  roundSummary,
  capTable,
} from "@/data/detailData";
import DetailNav from "@/components/DetailNav";
import ScrollToTopOnMount from "@/components/ScrollToTopOnMount";
import { AnimatedBar, DonutChart, CHART_CYCLE, type ChartColor } from "@/components/charts/ChartParts";
import { SpecTile } from "@/components/charts/SpecVisuals";
import {
  CanvasWheel,
  CanvasBlockGrid,
} from "@/components/charts/DiagramParts";
import { IconStat, PrototypeCard } from "@/components/charts/IconStats";
import InvestButton from "@/components/InvestButton";
import DeckShell from "@/components/DeckShell";

/**
 * Founders are the people who built the company, so they are highlighted in
 * red on the ownership chart. Roles are written out in full in the data
 * ("Founder and CEO", "Co-founder and CTO", ...), so both spellings count.
 */
function isFounder(kind: string): boolean {
  return /(^|co-)founder/i.test(kind);
}

/**
 * The colours each pie runs through.
 *
 * Three charts, three different runs of the palette. The revenue chart
 * leads with the deck's crimson; the use-of-funds chart leads with slate
 * and keeps the crimson for the engineering team; the ownership chart
 * leads with crimson because the founders own 87% of it. So the three
 * read as three different arguments rather than one chart drawn three
 * times.
 */
const REVENUE_COLORS: ChartColor[] = ["red", "ink", "slate", "teal", "ochre"];
const FUND_COLORS: ChartColor[] = ["slate", "teal", "ochre", "plum"];
const CAP_COLORS: ChartColor[] = ["ink", "slate", "teal", "ochre", "plum"];

/**
 * Pick a colour for the nth slice of a chart, wrapping the cycle.
 */
function cycleColor(cycle: ChartColor[], i: number): ChartColor {
  return cycle[i % cycle.length] ?? CHART_CYCLE[i % CHART_CYCLE.length];
}

/**
 * The ownership chart: the founders are crimson, and everyone else walks
 * the palette in order, so the two investor blocks are told apart at a
 * glance instead of merging into one black band.
 */
function capColorFor(index: number, kind: string): ChartColor {
  if (isFounder(kind)) return "red";
  let n = 0;
  for (let j = 0; j < index; j++) {
    if (!isFounder(capTable[j].kind)) n++;
  }
  return cycleColor(CAP_COLORS, n);
}

export const metadata: Metadata = {
  title: `${brand.name}: Detailed Information`,
  description:
    "The full investor detail for the e-POD: technical specifications, business model, unit economics, manufacturing and service plan, homologation, IP, risk register, use of funds and cap table.",
};

/* ------------------------------------------------------------------ */
/* Small shared pieces                                                 */
/* ------------------------------------------------------------------ */

function Section({
  id,
  index,
  eyebrow,
  title,
  lede,
  children,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  lede?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-rule px-6 py-14 md:px-10 md:py-20">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">
          {index}: {eyebrow}
        </p>
        <h2 className="display-lg mt-4 max-w-[20ch] text-ink">{title}</h2>
        {lede ? (
          <p className="mt-5 max-w-[62ch] text-sm leading-relaxed text-muted md:text-base">{lede}</p>
        ): null}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

/**
 * A long topic split into one full-viewport snap section per content block.
 *
 * Forcing a multi-screen topic into a single fitted slide crushes it to the
 * 0.5 scale floor and still clips the tail. Instead each block becomes its
 * own `main > section`, so DeckShell's existing per-section fit gives it a
 * full screen at full scale, and the detail deck's proximity snap rests at
 * each block. The first block carries the real eyebrow/title/lede; every
 * later block shows a small continuation header naming the block, so the
 * reader always knows which section they are in without the topic's intro
 * repeating on every screen.
 */
function SectionPages({
  id,
  index,
  eyebrow,
  title,
  lede,
  blocks,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  lede?: string;
  blocks: { key: string; label: string; node: React.ReactNode }[];
}) {
  return (
    <>
      {blocks.map((b, i) => (
        <section
          key={b.key}
          id={i === 0 ? id: `${id}-part-${i + 1}`}
          className="scroll-mt-24 border-t border-rule px-6 py-14 md:px-10 md:py-20"
        >
          <div className="mx-auto max-w-deck">
            {i === 0 ? (
              <>
                <p className="eyebrow">
                  {index}: {eyebrow}
                </p>
                <h2 className="display-lg mt-4 max-w-[20ch] text-ink">{title}</h2>
                {lede ? (
                  <p className="mt-5 max-w-[62ch] text-sm leading-relaxed text-muted md:text-base">
                    {lede}
                  </p>
                ): null}
              </>
            ): (
              <>
                <p className="eyebrow">
                  {index}: {eyebrow}
                  <span className="text-muted"> · continued</span>
                </p>
                <h2 className="mt-3 font-display text-xl font-bold tracking-tight text-ink md:text-2xl">
                  {b.label}
                </h2>
              </>
            )}
            <div className="mt-8">{b.node}</div>
          </div>
        </section>
      ))}
    </>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  // An empty note still paints a red-bordered panel: a visible empty box.
  // Skip it when there is nothing to say.
  const hasContent =
    children !== null &&
    children !== undefined &&
    children !== false &&
    !(typeof children === "string" && children.trim() === "");
  if (!hasContent) return null;

  return (
    <p className="mt-6 border-l-2 border-red bg-red-soft/40 px-4 py-3 text-sm leading-relaxed text-ink md:text-base">
      {children}
    </p>
  );
}

/**
 * A two-column register.
 *
 * On a desktop it is a table. On a phone a 640px-wide table would have to
 * scroll sideways inside the page, so below `md` each row becomes a
 * stacked block with its own heading: the reader scrolls down, not
 * sideways.
 */
function DataTable({
  head,
  rows,
}: {
  head: string[];
  rows: (string | number)[][];
}) {
  return (
    <>
      {/* Phone: stacked. */}
      <ul className="grid gap-px bg-rule md:hidden">
        {rows.map((r, i) => (
          <li key={i} className="bg-paper-2 p-4">
            <p className="font-display text-[15px] font-bold leading-snug tracking-tight text-ink">
              {r[0]}
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{r[1]}</p>
          </li>
        ))}
      </ul>

      {/* Desktop: the table. */}
      <div className="-mx-6 hidden overflow-x-auto px-6 md:mx-0 md:block md:px-0">
        <table className="w-full min-w-[640px] border-collapse bg-paper-2 text-left">
          <thead>
            <tr>
              {head.map((h) => (
                <th
                  key={h}
                  className="border-b-2 border-ink pb-3 pr-6 font-display text-[0.75rem] font-bold uppercase tracking-[0.16em] text-ink"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-rule align-top">
                {r.map((c, j) => (
                  <td
                    key={j}
                    className={`py-3.5 pr-6 text-[15px] leading-relaxed ${
                      j === 0 ? "font-display font-semibold text-ink": "text-muted"
                    }`}
                  >
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* The page                                                            */
/* ------------------------------------------------------------------ */

export default function DetailPage() {
  return (
    <main className="deck-detail deck-photo-bg relative">
      <ScrollToTopOnMount />
      <DetailNav />

      {/* ---------- Hero ---------- */}
      <section id="detail-top" className="px-6 pb-12 pt-28 md:px-10 md:pb-16 md:pt-36">
        <div className="mx-auto max-w-deck">
          <p className="eyebrow">Detailed information: e-POD</p>
          <h1 className="display-lg mt-4 text-ink">
            The full
            <br />
            picture
          </h1>
          <p className="mt-6 max-w-[60ch] text-sm leading-relaxed text-muted md:text-base">
            Everything behind the brief deck: the technical specifications, the
            business model, the cost curve, how the factory is built, where the
            money goes, who owns what, and what could go wrong. Every figure
            here comes from the company&rsquo;s own records and founder-confirmed
            numbers.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center border border-rule px-5 py-2.5 font-display text-sm font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink"
            >
              &larr; Back to the deck
            </Link>
            <a
              href="#snapshot"
              className="inline-flex min-h-[44px] items-center bg-red px-5 py-2.5 font-display text-sm font-bold uppercase tracking-[0.16em] text-paper transition-colors hover:bg-red-deep"
            >
              Start with the snapshot
            </a>
          </div>
        </div>
      </section>

      {/* ---------- 01 Snapshot ---------- */}
      <DeckShell
        title="Jedlik Motors: Detailed"
        sectionSelector=".deck-shell > section"
        fitToViewport
      >
      <Section
        id="snapshot"
        index="01"
        eyebrow="Snapshot"
        title="Where the company stands today"
        lede="Two physical prototypes built and driven. A granted patent, a second filing published, and a funded plan to take both to a finished vehicle."
      >
        <div className="grid grid-cols-2 gap-px border border-rule bg-rule md:grid-cols-3">
          {snapshot.map((s, i) => (
            <IconStat key={s.label} label={s.label} value={s.value} index={i} />
          ))}
        </div>
      </Section>

      {/* ---------- 02 Prototypes ---------- */}
      <Section
        id="prototypes"
        index="02"
        eyebrow="Prototypes"
        title="Two vehicles have been built"
        lede="Alpha and Beta. Two vehicles, built and tested."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {prototypeBuilds.map((b, i) => (
            <PrototypeCard key={b.name} name={b.name} detail={b.detail} index={i} />
          ))}
        </div>
      </Section>

      {/* ---------- 03 Technical specifications (phased) ---------- */}
      <SectionPages
        id="specifications"
        index="03"
        eyebrow="Technical specifications"
        title="One platform, phased in"
        lede="The platform core is fixed; the speed tier and the autonomy level are software-governed and phased."
        blocks={[
          {
            key: "core",
            label: "Platform core",
            node: (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {platformCore.map((s, i) => (
                  <SpecTile key={s.spec} spec={s.spec} value={s.value} index={i} />
                ))}
              </div>
            ),
          },
          {
            key: "tiers",
            label: "Software-governed speed tiers",
            node: (
              <div className="grid gap-px border border-rule bg-rule md:grid-cols-3">
                {speedTiers.map((t) => (
                  <div key={t.tier} className="bg-paper-2 p-6">
                    <p className="font-display text-3xl font-bold tracking-tight text-red">
                      {t.tier}
                    </p>
                    <p className="mt-2 font-display text-sm font-semibold uppercase tracking-[0.16em] text-ink">
                      {t.label}
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">
                      {t.body}
                    </p>
                  </div>
                ))}
              </div>
            ),
          },
          {
            key: "autonomy",
            label: "The autonomy ladder",
            node: (
              <div className="grid gap-px border border-rule bg-rule md:grid-cols-3">
                {autonomyLadder.map((a) => (
                  <div key={a.stage} className="bg-paper-2 p-6">
                    <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-red">
                      {a.stage}
                    </p>
                    <p className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-ink">
                      {a.title}
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">
                      {a.body}
                    </p>
                  </div>
                ))}
              </div>
            ),
          },
        ]}
      />

      {/* ---------- 04 Business model ---------- */}
      <SectionPages
        id="model"
        index="04"
        eyebrow="Business model"
        title="How the business is put together"
        lede="The nine blocks of the business model canvas, as the founders have framed them."
        blocks={[
          {
            key: "wheel",
            label: "The nine blocks",
            node: <CanvasWheel blocks={canvasBlocks} />,
          },
          {
            key: "blocks-1",
            label: "Key partners and key activities",
            node: <CanvasBlockGrid blocks={canvasBlocks.slice(0, 2)} columns={2} />,
          },
          {
            key: "blocks-2",
            label: "Key resources and the value proposition",
            node: <CanvasBlockGrid blocks={canvasBlocks.slice(2, 4)} columns={2} />,
          },
          {
            key: "blocks-3",
            label: "Customer relationships and channels",
            node: <CanvasBlockGrid blocks={canvasBlocks.slice(4, 6)} columns={2} />,
          },
          {
            key: "blocks-4",
            label: "Customer segments, costs and revenue",
            node: <CanvasBlockGrid blocks={canvasBlocks.slice(6)} columns={2} />,
          },
        ]}
      />

      {/* ---------- 05 Revenue mix ---------- */}
      <Section
        id="revenue"
        index="05"
        eyebrow="Revenue mix"
        title="Where the money comes from"
        lede="Vehicle and fleet sales carry the business. The rest is the recurring layer that builds on top of a growing fleet."
      >
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center">
          <DonutChart
            slices={revenueStreams.map((r, i) => ({
              label: r.label,
              value: r.share,
              color: cycleColor(REVENUE_COLORS, i),
            }))}
            centreLabel="Vehicle & fleet sales"
            centreValue={`${revenueStreams[0].share}%`}
            showLegend={false}
          />

          <div className="space-y-5">
            {revenueStreams.map((r, i) => (
              <div key={r.label} className="bg-paper-2 px-4 py-3">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[15px] font-medium text-ink">{r.label}</span>
                  <span className="font-display text-[15px] font-bold text-ink">{r.share}%</span>
                </div>
                <AnimatedBar
                  percent={r.share}
                  color={cycleColor(REVENUE_COLORS, i)}
                  delay={i * 0.1}
                  className="mt-2"
                />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ---------- 06 Unit economics & pricing ---------- */}
      <Section
        id="economics"
        index="06"
        eyebrow="Unit economics & pricing"
        title="What one vehicle costs, and what it earns"
        lede="One battery-included BOM, three pricing models, one per phase."
      >
        <div className="grid gap-px border-y-2 border-ink bg-rule md:grid-cols-3">
          {unitEconomics.phases.map((p) => (
            <div key={p.phase} className="bg-paper-2 px-4 py-5">
              <p className="eyebrow">{p.phase}</p>
              <p className="mt-2 font-display text-xl font-bold leading-tight tracking-tight text-ink md:text-2xl">
                {p.price}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted md:text-base">
                {p.model}
              </p>
              <p className="mt-2 font-display text-sm font-semibold uppercase tracking-[0.12em] text-red">
                {p.margin}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 border border-rule bg-paper-2 px-4 py-3">
          <span className="eyebrow">BOM, including the 10 kWh battery</span>
          <span className="font-display text-2xl font-bold tracking-tight text-red">
            {unitEconomics.bom}
          </span>
          <span className="text-sm text-muted md:text-base">{unitEconomics.bomNote}</span>
        </div>

        <Note>{unitEconomics.note}</Note>
      </Section>

      {/* ---------- 07 Manufacturing & service ---------- */}
      <Section
        id="manufacturing"
        index="07"
        eyebrow="Manufacturing & service"
        title="Asset-light by design"
        lede="No stamping, no paint shop, no owned service network on the balance sheet."
      >
        <div className="grid gap-px border border-rule bg-rule md:grid-cols-2">
          {[
            manufacturing.parts,
            manufacturing.factory,
            manufacturing.service,
            manufacturing.tyres,
            manufacturing.redundancy,
          ].map((o) => (
            <div key={o.title} className="bg-paper-2 p-6">
              <h3 className="font-display text-base font-bold tracking-tight text-ink">
                {o.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{o.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- 08 Regulatory & homologation ---------- */}
      <Section
        id="regulatory"
        index="08"
        eyebrow="Regulatory & homologation"
        title={regulatory.category}
        lede={regulatory.body}
      >
        <div className="grid gap-px border border-rule bg-rule md:grid-cols-3">
          {regulatory.items.map((o) => (
            <div key={o.title} className="bg-paper-2 p-6">
              <h3 className="font-display text-base font-bold leading-snug tracking-tight text-ink">
                {o.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{o.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- 09 Intellectual property ---------- */}
      <Section
        id="ip"
        index="09"
        eyebrow="Intellectual property"
        title="Two patents"
        lede="One granted, one published and under examination. International filings are funded by this round."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {patents.map((p) => (
            <div key={p.title} className="border border-rule bg-paper-2 p-6">
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <h3 className="min-w-0 font-display text-base font-bold leading-snug tracking-tight text-ink">
                  {p.title}
                </h3>
                <span
                  className={`shrink-0 whitespace-normal px-2.5 py-1 text-left font-display text-[0.75rem] font-bold uppercase leading-tight tracking-[0.16em] ${
                    p.status === "Granted" ? "bg-red text-paper": "border border-rule text-muted"
                  }`}
                >
                  {p.status}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">{p.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- 10 Risk & mitigation ---------- */}
      <Section
        id="risk"
        index="10"
        eyebrow="Risk & mitigation"
        title="The four risks, and what we have already done about them"
        lede="Each risk is named, and each has a mitigation that is funded or built, not an intention."
      >
        <DataTable
          head={["Key Risk", "Concrete Mitigation"]}
          rows={riskRegister.map((r) => [r.risk, r.mitigation])}
        />
      </Section>

      {/* ---------- 11 Use of funds & cap table ---------- */}
      <SectionPages
        id="round"
        index="11"
        eyebrow="Use of funds & cap table"
        title="₹7 crore, and exactly what it buys"
        lede="Every rupee is assigned to a named use. This is the plan, not the intention."
        blocks={[
          {
            key: "allocation",
            label: "How the round is split",
            node: (
              <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-start">
                <div className="lg:sticky lg:top-0">
                  <DonutChart
                    size={260}
                    slices={fundUse.map((f, i) => ({
                      label: f.bucket,
                      value: f.percent,
                      color: cycleColor(FUND_COLORS, i),
                    }))}
                    centreLabel={roundSummary.window}
                    centreValue={roundSummary.ask}
                    showLegend={false}
                    bare
                  />
                  <p className="mt-5 text-sm leading-relaxed text-muted">
                    <span className="font-display font-bold uppercase tracking-[0.16em] text-ink">
                      {roundSummary.valuation}.
                    </span>{" "}
                    The split covers the production-intent MVP and initial tooling,
                    the engineering and autonomy team, the ARAI/GARC testing and IP
                    budget, and the Years 1–2 campus pilot operations and buffer.
                  </p>
                </div>

                <div className="space-y-5">
                  {fundUse.map((f, i) => (
                    <div key={f.bucket} className="border border-rule bg-paper-2 p-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                          {f.bucket}
                        </h3>
                        <p className="font-display text-lg font-bold text-ink">
                          {f.amount}
                          <span className="ml-2 text-sm font-semibold text-muted">
                            {f.percent}%
                          </span>
                        </p>
                      </div>
                      <AnimatedBar
                        percent={f.percent}
                        color={cycleColor(FUND_COLORS, i)}
                        delay={i * 0.1}
                        height="h-1.5"
                        className="mt-3"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ),
          },
          {
            key: "captable",
            label: "Who owns the company",
            node: (
              <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
                <DonutChart
                  size={280}
                  slices={capTable.map((h, i) => ({
                    label: h.name,
                    value: h.percent,
                    color: capColorFor(i, h.kind),
                  }))}
                  centreLabel="Founders hold"
                  centreValue="87%"
                  showLegend={false}
                  bare
                />

                <div className="space-y-4">
                  {capTable.map((h, i) => (
                    <div key={h.name}>
                      <div className="flex items-baseline justify-between gap-4">
                        <div>
                          <span
                            className={`text-sm font-medium ${
                              isFounder(h.kind) ? "text-red": "text-ink"
                            }`}
                          >
                            {h.name}
                          </span>
                          <span className="ml-2 text-xs text-muted">{h.kind}</span>
                        </div>
                        <span className="font-display text-sm font-bold text-ink">{h.percent}%</span>
                      </div>
                      <AnimatedBar
                        percent={h.percent}
                        color={capColorFor(i, h.kind)}
                        height="h-2"
                        className="mt-1.5"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ),
          },
        ]}
      />

      {/* ---------- Closing: the ask ---------- */}
      <section
        id="invest"
        className="scroll-mt-24 border-t border-rule bg-ink px-6 py-20 md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-deck">
          <p className="eyebrow text-paper/60">The ask</p>
          <h2 className="display-lg mt-4 max-w-[18ch] text-paper">
            ₹7 crore, and we build it
          </h2>
          <p className="mt-6 max-w-[46ch] text-sm leading-relaxed text-paper/70 md:text-base">
            We have shown you the vehicle, the market and the plan. If it holds
            up, take the round with us.
          </p>

          <div className="mt-10">
            <InvestButton
              label="Invest in Us"
              className="!m-0 !border-red !bg-red !px-6 !py-3.5 !text-sm hover:!border-paper hover:!bg-paper hover:!text-ink"
            />
            <p className="mt-4 text-sm leading-relaxed text-paper/50">
              Data room, financial model, and a time to talk.
            </p>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-paper/15 pt-8">
            <a
              href="#detail-top"
              className="-mx-1 inline-flex min-h-[44px] items-center px-1 py-2 font-display text-sm font-bold uppercase tracking-[0.16em] text-paper/70 transition-colors hover:text-paper"
            >
              Top of this page
            </a>
            <Link
              href="/"
              className="-mx-1 inline-flex min-h-[44px] items-center px-1 py-2 font-display text-sm font-bold uppercase tracking-[0.16em] text-paper/70 transition-colors hover:text-paper"
            >
              Back to the short deck
            </Link>
            <p className="w-full text-sm text-paper/40 md:w-auto md:ml-auto">
              Raguram SK · Muthuram B · Nishanthraj GV: Jedlik Motors
            </p>
          </div>
        </div>
      </section>
      </DeckShell>
    </main>
  );
}
