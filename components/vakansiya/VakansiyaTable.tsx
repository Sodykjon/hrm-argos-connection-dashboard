"use client";

import { useMemo, useState } from "react";
import type { KadrlarStat } from "@/lib/types";
import { CHART_SEQ } from "@/lib/echarts";
import { riskRamp, riskT } from "@/lib/pension-metrics";
import { vacancyMetrics } from "@/lib/vakansiya-metrics";
import { fmtInt, fmtPct, toPct } from "@/lib/format";
import { isGeographicRegion, regionLabel } from "@/lib/regions";
import { useS, useLang } from "@/lib/i18n/client";

// Same sequential ramp the map uses, so the in-cell bar matches the region.
const seqColor = (t: number) =>
  CHART_SEQ[Math.round(t * (CHART_SEQ.length - 1))];

export function VakansiyaTable({
  rows,
  exportName,
}: {
  rows: KadrlarStat[];
  exportName: string;
}) {
  const S = useS();
  const lang = useLang();
  const [q, setQ] = useState("");
  const [desc, setDesc] = useState(true); // worst-first by default

  const enriched = useMemo(
    () => rows.map((stat) => ({ stat, m: vacancyMetrics(stat) })),
    [rows],
  );

  // Scaled to the geographic spread, matching the map and the ranking. Include
  // the level rows and a single-hospital branch sets ramp.max, compressing
  // every viloyat's bar and colour toward the bottom of the scale.
  const ramp = useMemo(
    () =>
      riskRamp(
        enriched
          .filter(({ stat }) => isGeographicRegion(stat.name))
          .map((r) => r.m.rate),
      ),
    [enriched],
  );

  // One list. Республика муассасалари sorts and ranks with the viloyats like
  // any other row -- it is 65 810 people, larger than nine of the fourteen
  // regions, and setting it apart made the table harder to read rather than
  // more honest. The footnote below says what it is. The map and the
  // «Ҳудудлар рейтинги» beside it stay geographic, because neither can place a
  // row that is not a place.
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = enriched.filter(({ stat }) => {
      if (!needle) return true;
      return (
        stat.name.toLowerCase().includes(needle) ||
        regionLabel(stat.name, lang).toLowerCase().includes(needle)
      );
    });
    return [...out].sort((a, b) =>
      desc ? b.m.rate - a.m.rate : a.m.rate - b.m.rate,
    );
  }, [enriched, q, desc, lang]);

  const hasNonGeographic = useMemo(
    () => filtered.some(({ stat }) => !isGeographicRegion(stat.name)),
    [filtered],
  );

  async function exportXlsx() {
    const XLSX = await import("xlsx");
    // Headers follow the chosen language; region names go through
    // regionLabel for display only — the canonical key is never exported.
    const data = filtered.map(({ stat, m }, i) => ({
      [S.vakansiya.col.n]: i + 1,
      [S.vakansiya.col.region]: regionLabel(stat.name, lang),
      [S.vakansiya.col.stavka]: stat.stavka,
      [S.vakansiya.col.filled]: stat.total,
      [S.vakansiya.col.vacant]: stat.vacant,
      [S.vakansiya.col.rate]: toPct(m.rate),
      [S.vakansiya.col.accepted]: stat.accepted,
      [S.vakansiya.col.dismissed]: stat.dismissed,
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    ws["!cols"] = [
      { wch: 5 }, { wch: 34 }, { wch: 14 }, { wch: 14 },
      { wch: 12 }, { wch: 14 }, { wch: 16 }, { wch: 14 },
    ];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, S.vakansiya.sheet);
    XLSX.writeFile(wb, `${exportName}.xlsx`);
  }

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-line-soft p-4 sm:flex-row sm:items-center">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={S.vakansiya.search}
          className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-3.5 py-2 text-[0.85rem] outline-none focus:border-sov"
        />
        <button
          onClick={exportXlsx}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-sov px-4 py-2 text-[0.82rem] font-semibold text-white transition-colors hover:bg-sov-deep"
        >
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M8 1.5v8m0 0 3-3m-3 3-3-3M2.5 12v1.5A1 1 0 0 0 3.5 14.5h9a1 1 0 0 0 1-1V12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {S.vakansiya.export}
        </button>
      </div>

      <div className="flex items-center justify-between px-4 py-2 text-[0.75rem] text-ink-faint">
        <span className="tnum font-medium text-ink-soft">
          {S.vakansiya.count(filtered.length)}
        </span>
      </div>

      <div className="scroll-quiet max-h-[70vh] overflow-auto">
        <table className="w-full border-collapse text-left text-[0.82rem]">
          <thead className="sticky top-0 z-10 bg-surface">
            <tr className="border-y border-line">
              <th className="eyebrow w-10 px-3 py-2 text-left font-medium">
                {S.vakansiya.col.n}
              </th>
              <th className="eyebrow px-3 py-2 text-left font-medium">
                {S.vakansiya.col.region}
              </th>
              <th className="eyebrow hidden px-3 py-2 text-right font-medium md:table-cell">
                {S.vakansiya.col.stavka}
              </th>
              <th className="eyebrow hidden px-3 py-2 text-right font-medium sm:table-cell">
                {S.vakansiya.col.filled}
              </th>
              <th className="eyebrow px-3 py-2 text-right font-medium">
                {S.vakansiya.col.vacant}
              </th>
              <th className="eyebrow hidden px-3 py-2 text-right font-medium lg:table-cell">
                {S.vakansiya.col.accepted}
              </th>
              <th className="eyebrow hidden px-3 py-2 text-right font-medium lg:table-cell">
                {S.vakansiya.col.dismissed}
              </th>
              <th className="eyebrow px-3 py-2 text-right font-medium">
                <button
                  onClick={() => setDesc((v) => !v)}
                  className="inline-flex items-center gap-1 hover:text-ink"
                >
                  {S.vakansiya.col.rate}
                  <span className="text-[0.9em]">{desc ? "↓" : "↑"}</span>
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(({ stat, m }, i) => (
              <Row
                key={stat.name}
                name={regionLabel(stat.name, lang)}
                stat={stat}
                rate={m.rate}
                rank={i + 1}
                ramp={ramp}
              />
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-ink-faint">
                  {S.vakansiya.empty}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {hasNonGeographic && (
        <p className="border-t border-line-soft px-4 py-3 text-[0.72rem] leading-relaxed text-ink-faint">
          {S.kadrlar.republicNote}
        </p>
      )}
    </div>
  );
}

function Row({
  name,
  stat,
  rate,
  rank,
  ramp,
}: {
  name: string;
  stat: KadrlarStat;
  rate: number;
  rank: number;
  ramp: { min: number; max: number };
}) {
  const color = seqColor(riskT(rate, ramp));
  // Clamped: the ramp spans the geographic rows only, so a non-geographic row
  // above that spread would compute past 100 % and clip without saying so.
  const width = ramp.max > 0 ? Math.min(100, (rate / ramp.max) * 100) : 0;

  return (
    <tr className="border-b border-line-soft align-top hover:bg-surface-2">
      <td className="tnum px-3 py-2 text-ink-faint">{rank}</td>
      <td className="px-3 py-2">
        <div className="max-w-[38ch] font-medium leading-snug">{name}</div>
      </td>
      <td className="tnum hidden px-3 py-2 text-right text-ink-soft md:table-cell">
        {fmtInt(stat.stavka)}
      </td>
      <td className="tnum hidden px-3 py-2 text-right text-ink-soft sm:table-cell">
        {fmtInt(stat.total)}
      </td>
      <td className="tnum px-3 py-2 text-right font-medium">
        {fmtInt(stat.vacant)}
      </td>
      <td className="tnum hidden px-3 py-2 text-right text-ink-soft lg:table-cell">
        {fmtInt(stat.accepted)}
      </td>
      <td className="tnum hidden px-3 py-2 text-right text-ink-soft lg:table-cell">
        {fmtInt(stat.dismissed)}
      </td>
      <td className="px-3 py-2">
        <div className="flex items-center justify-end gap-2">
          <span className="cellbar w-16 shrink-0">
            <i style={{ width: `${width}%`, background: color }} />
          </span>
          <span className="tnum shrink-0 text-[0.82rem] font-semibold text-ink">
            {fmtPct(rate, 1)}
          </span>
        </div>
      </td>
    </tr>
  );
}
