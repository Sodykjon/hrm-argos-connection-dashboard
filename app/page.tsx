import Link from "next/link";
import { getLatestSnapshot, getLatestCompletion, getLatestKadrlar } from "@/lib/data";
import { OverviewHero } from "@/components/OverviewHero";
import { LiveFeed } from "@/components/LiveFeed";
import { StatTile } from "@/components/StatTile";
import { NationalBoard } from "@/components/NationalBoard";
import { AttentionStrip } from "@/components/AttentionStrip";
import { ConnectionRegionTable } from "@/components/ConnectionRegionTable";
import { ReadinessRing } from "@/components/ReadinessRing";
import { PensionOverviewCard } from "@/components/pension/PensionOverviewCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { fmtInt, fmtPct } from "@/lib/format";
import { getS } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function OverviewPage() {
  const S = await getS();
  const { snapshot } = await getLatestSnapshot();
  const { snapshot: completion } = await getLatestCompletion();
  const { snapshot: pension } = await getLatestKadrlar();
  const { totals, regions } = snapshot;

  return (
    <div className="mx-auto max-w-[1240px] space-y-5 px-4 py-6 sm:px-6">
      <h1 className="text-[1.3rem] font-bold tracking-tight sm:text-[1.5rem]">
        {S.overview.mapTitle}
      </h1>

      {/* live streaming ticker */}
      <LiveFeed regions={regions} />

      {/* hero: commanding readiness figure */}
      <OverviewHero totals={totals} />

      {/* KPI row */}
      <RevealGroup className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <RevealItem className="h-full">
          <StatTile label={S.kpi.total} value={totals.total} accent="sov" hint={S.kpi.totalHint} />
        </RevealItem>
        <RevealItem className="h-full">
          <StatTile label={S.kpi.ulangan} value={totals.ulangan} accent="ul" shareOfTotal={totals.ulangan / totals.total} />
        </RevealItem>
        <RevealItem className="h-full">
          <StatTile label={S.kpi.ulanmagan} value={totals.ulanmagan} accent="un" shareOfTotal={totals.ulanmagan / totals.total} />
        </RevealItem>
        <RevealItem className="h-full">
          <StatTile label={S.kpi.ochirilgan} value={totals.ochirilgan} accent="och" shareOfTotal={totals.ochirilgan / totals.total} />
        </RevealItem>
      </RevealGroup>

      {/* map + ranking */}
      <Reveal>
        <NationalBoard regions={regions} />
      </Reveal>

      {/* lowest 3 */}
      <Reveal>
        <AttentionStrip regions={regions} />
      </Reveal>

      {/* regional summary table, leadership-PDF format */}
      <Reveal>
        <ConnectionRegionTable
          regions={regions}
          totals={totals}
          exportName={`HRM_ulanish_hududlar_${snapshot.date}`}
        />
      </Reveal>

      {/* pension exposure — above completion: the more consequential figure */}
      <Reveal>
        <PensionOverviewCard stat={pension.overall} />
      </Reveal>

      {/* data-completion summary */}
      <Reveal>
        <Link
          href="/toldirilish"
          className="card card-link group flex items-center gap-4 p-5 sm:gap-5"
        >
          <div className="shrink-0">
            <ReadinessRing percent={completion.overall.avg} size={92} />
          </div>
          <div className="min-w-0 flex-1">
            <span className="block text-[0.95rem] font-semibold">
              {S.completion.overviewCard}
            </span>
            <span className="mt-0.5 block text-[0.8rem] text-ink-soft">
              {S.completion.avg}:{" "}
              <span className="tnum font-semibold text-sov">
                {fmtPct(completion.overall.avg, 1)}
              </span>{" "}
              · <span className="tnum">{fmtInt(completion.overall.orgCount)}</span>{" "}
              {S.completion.orgsUnit} ·{" "}
              <span className="tnum font-semibold text-un">
                {fmtInt(completion.overall.zeroCount)}
              </span>{" "}
              — {S.completion.zero}
            </span>
          </div>
          <Arrow />
        </Link>
      </Reveal>

      {/* quick links */}
      <RevealGroup className="grid gap-3 sm:grid-cols-2">
        <RevealItem>
          <Link href="/ulanmaganlar" className="card card-link group flex items-center justify-between p-5">
            <span>
              <span className="block text-[0.95rem] font-semibold">{S.overview.seeUnconnected}</span>
              <span className="mt-0.5 block text-[0.78rem] text-ink-soft">
                <span className="tnum font-semibold text-un">{fmtInt(totals.ulanmagan)}</span>{" "}
                {S.overview.orgsUnit} · {S.overview.unconnectedHint}
              </span>
            </span>
            <Arrow />
          </Link>
        </RevealItem>
        <RevealItem>
          <Link href="/trend" className="card card-link group flex items-center justify-between p-5">
            <span>
              <span className="block text-[0.95rem] font-semibold">{S.overview.seeTrend}</span>
              <span className="mt-0.5 block text-[0.78rem] text-ink-soft">
                {S.overview.trendHint}
              </span>
            </span>
            <Arrow />
          </Link>
        </RevealItem>
      </RevealGroup>
    </div>
  );
}

function Arrow() {
  return (
    <svg
      className="shrink-0 text-sov-bright transition-transform group-hover:translate-x-0.5"
      width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden
    >
      <path d="M4 10h11m0 0-4-4m4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
