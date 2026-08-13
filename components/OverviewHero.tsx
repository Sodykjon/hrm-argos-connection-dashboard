import type { Totals } from "@/lib/types";
import { NationalBar } from "./NationalBar";
import { AnimatedNumber } from "./motion/AnimatedNumber";
import { toPct, fmtInt, fmtPct } from "@/lib/format";
import { getLang, getS } from "@/lib/i18n/server";

/** One commanding figure (connected share), the goal gap, a context line and
 *  the national stacked bar. Flat panel — the number itself is the drama. */
export async function OverviewHero({ totals }: { totals: Totals }) {
  const S = await getS();
  const lang = await getLang();
  const gap = 1 - totals.percent;
  return (
    <section className="card rise p-5 sm:p-6">
      <span className="eyebrow">{S.overview.heroEyebrow}</span>

      <div className="mt-2 flex flex-wrap items-end gap-x-5 gap-y-2">
        <AnimatedNumber
          value={toPct(totals.percent)}
          kind="pct"
          className="tnum text-[3.4rem] font-bold leading-[0.9] text-ink sm:text-[4.6rem]"
        />
        <div className="mb-1.5 space-y-1">
          <span className="block w-fit rounded-md border border-goal/40 bg-goal-soft px-2 py-0.5 text-[0.72rem] font-semibold text-goal">
            {S.goal.target100}
          </span>
          <div className="text-[0.72rem] text-ink-faint">
            {S.goal.gapLabel}{" "}
            <span className="tnum font-semibold text-goal">{fmtPct(gap, 1)}</span>
          </div>
        </div>
      </div>

      <p className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[0.95rem] text-ink-soft sm:text-[1.05rem]">
        {/* Uzbek says "of 3 886, 3 241 connected"; Russian puts the
            connected figure first — same numbers, idiomatic order. */}
        {lang === "ru" ? (
          <>
            <AnimatedNumber value={totals.ulangan} className="tnum font-bold text-ul" />
            <span>{S.units.of}</span>
            <span className="tnum font-semibold text-ink">{fmtInt(totals.total)}</span>
          </>
        ) : (
          <>
            <span className="tnum font-semibold text-ink">{fmtInt(totals.total)}</span>
            <span>{S.units.of}</span>
            <AnimatedNumber value={totals.ulangan} className="tnum font-bold text-ul" />
          </>
        )}
        <span>{S.overview.orgsConnected}</span>
      </p>

      <div className="mt-5 max-w-2xl">
        <NationalBar totals={totals} />
      </div>
    </section>
  );
}
