import type { TarkibRegion } from "@/lib/tarkib";
import { fmtInt, fmtPct } from "@/lib/format";
import { getS } from "@/lib/i18n/server";

// Fixed order and colors: CHART_SERIES from lib/echarts, assigned in order.
// Hexes are mirrored here so this server component doesn't pull the echarts
// bundle — keep in sync with lib/echarts.ts CHART_SERIES.
const SEGMENTS: Array<{
  keys: string[];
  labelKey: "vrach" | "orta" | "kichik" | "boshqa" | "rest";
  color: string;
}> = [
  { keys: ["vrach"], labelKey: "vrach", color: "#3987e5" }, // CHART_SERIES[0]
  { keys: ["orta"], labelKey: "orta", color: "#d95926" }, // CHART_SERIES[1]
  { keys: ["kichik"], labelKey: "kichik", color: "#199e70" }, // CHART_SERIES[2]
  { keys: ["boshqa"], labelKey: "boshqa", color: "#c98500" }, // CHART_SERIES[3]
  { keys: ["notibbiy", "provfarm"], labelKey: "rest", color: "#d55181" }, // CHART_SERIES[4]
];

export async function CompositionStack({ region }: { region: TarkibRegion }) {
  const S = await getS();
  const total = region.jismoniy || 1;
  const byKey = Object.fromEntries(region.cats.map((c) => [c.key, c.jismoniy]));
  const parts = SEGMENTS.map((seg) => ({
    ...seg,
    value: seg.keys.reduce((acc, k) => acc + (byKey[k] ?? 0), 0),
  }));

  // Short names for the direct labels under the wide segments; the full
  // legend below carries every segment with exact counts.
  const shortLabel = (key: (typeof SEGMENTS)[number]["labelKey"]): string =>
    key === "rest" ? S.tarkib.cat.rest : S.tarkib.spec.grpShort[key];

  return (
    <div>
      {/* stacked bar: 2px gaps let the panel show through between segments */}
      <div className="flex h-4 w-full gap-[2px] overflow-hidden rounded-[3px]">
        {parts.map((p) => (
          <div
            key={p.labelKey}
            style={{ width: `${(p.value / total) * 100}%`, background: p.color }}
          />
        ))}
      </div>
      {/* direct labels: every segment ≥8% is named right under its block */}
      <div className="flex w-full gap-[2px]">
        {parts.map((p) => {
          const share = p.value / total;
          return (
            <div
              key={p.labelKey}
              style={{ width: `${share * 100}%` }}
              className="min-w-0 overflow-hidden"
            >
              {share >= 0.08 && (
                <p className="mt-1 whitespace-nowrap text-[0.68rem] leading-tight text-ink-soft">
                  {shortLabel(p.labelKey)}{" "}
                  <span className="tnum text-ink">{fmtPct(share, 1)}</span>
                </p>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-[0.75rem] text-ink-soft">
        {parts.map((p) => (
          <span key={p.labelKey} className="inline-flex items-center gap-1.5">
            <i
              className="h-2 w-2 rounded-[2px]"
              style={{ background: p.color }}
              aria-hidden
            />
            {S.tarkib.cat[p.labelKey]}{" "}
            <b className="tnum font-semibold text-ink">
              {fmtInt(p.value)} ({fmtPct(p.value / total, 1)})
            </b>
          </span>
        ))}
      </div>
    </div>
  );
}
