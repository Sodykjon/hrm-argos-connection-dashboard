import Link from "next/link";
import type { KadrlarStat } from "@/lib/types";
import { pensionMetrics } from "@/lib/pension-metrics";
import { fmtInt, fmtPct } from "@/lib/format";
import { getS } from "@/lib/i18n/server";

/** Mirrors the completion card's shape, one rung higher on the page. */
export async function PensionOverviewCard({ stat }: { stat: KadrlarStat }) {
  const S = await getS();
  const m = pensionMetrics(stat);
  const sharePct = Math.max(0, Math.min(100, m.exposedShare * 100));

  return (
    <Link
      href="/pensiya"
      className="card card-link group flex items-center gap-4 p-5 sm:gap-5"
    >
      <div className="min-w-0 flex-1">
        <span className="block text-[0.95rem] font-semibold">
          {S.pension.overviewCard}
        </span>
        <span className="mt-1.5 flex items-baseline gap-2">
          <span className="tnum text-[1.6rem] font-bold leading-none text-ink">
            {fmtPct(m.exposedShare, 1)}
          </span>
          {/* An unlabelled figure this size reads as whatever the heading
              implies — the label is not optional. */}
          <span className="text-[0.72rem] text-ink-faint">
            {S.pension.col.share}
          </span>
        </span>
        {/* Share of the whole workforce, on an absolute 0–100% track. */}
        <span className="cellbar mt-2 block max-w-[280px]">
          <i style={{ width: `${sharePct}%`, background: "var(--color-un)" }} />
        </span>
        <span className="mt-2 block text-[0.8rem] text-ink-soft">
          <span className="tnum font-semibold text-ink">{fmtInt(m.exposed)}</span>{" "}
          {S.pension.peopleUnit} ·{" "}
          <span className="tnum">{fmtInt(stat.pensionWorking)}</span>{" "}
          {S.pension.col.working} ·{" "}
          <span className="tnum">{fmtInt(stat.reaching)}</span>{" "}
          {S.pension.col.reaching}
        </span>
      </div>
      <Arrow />
    </Link>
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
