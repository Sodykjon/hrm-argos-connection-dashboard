"use client";

import { useMemo, useState } from "react";
import { Chart } from "../Chart";
import type { CompletionManifestEntry } from "@/lib/types";
import { fmtDate, fmtPct, fmtInt, toPct } from "@/lib/format";
import { FONT_MONO, FONT_SANS, CHART_SERIES, CHART_INK, type EChartsOption } from "@/lib/echarts";
import { regionLabel } from "@/lib/regions";
import { useS, useLang } from "@/lib/i18n/client";

const TOTAL = "__total__";

export function CompletionTrend({
  history,
}: {
  history: CompletionManifestEntry[];
}) {
  const S = useS();
  const lang = useLang();
  const [scope, setScope] = useState(TOTAL);

  // Union of region names across ALL snapshots (a region can appear/disappear
  // between days), first-seen order preserved.
  const regionNames = useMemo(() => {
    const seen = new Set<string>();
    const names: string[] = [];
    for (const h of history) {
      for (const r of h.regions ?? []) {
        if (!seen.has(r.name)) {
          seen.add(r.name);
          names.push(r.name);
        }
      }
    }
    return names;
  }, [history]);

  const points = useMemo(() => {
    return history.map((h) => {
      if (scope === TOTAL) {
        return {
          date: h.date,
          avg: h.overall.avg as number | null,
          orgCount: h.overall.orgCount,
        };
      }
      const r = h.regions.find((x) => x.name === scope);
      // A region absent from this snapshot is a gap, not a real 0%.
      return { date: h.date, avg: r ? r.avg : null, orgCount: r?.orgCount ?? 0 };
    });
  }, [history, scope]);

  const option: EChartsOption = useMemo(() => {
    // Index of the last measured point — it carries the direct value label so
    // the reader never has to leave the line for a legend.
    let lastIdx = -1;
    for (let i = points.length - 1; i >= 0; i--) {
      if (points[i].avg != null) {
        lastIdx = i;
        break;
      }
    }

    return {
      grid: { left: 44, right: 52, top: 20, bottom: 34 },
      tooltip: {
        trigger: "axis",
        backgroundColor: CHART_INK.tooltipBg,
        borderColor: CHART_INK.tooltipBorder,
        borderWidth: 1,
        extraCssText: "box-shadow: none;",
        textStyle: { color: "#e8effa", fontFamily: FONT_SANS, fontSize: 12 },
        formatter: (params: unknown) => {
          const arr = params as Array<{ dataIndex: number }>;
          const p = points[arr[0].dataIndex];
          const val = p.avg == null ? "—" : fmtPct(p.avg);
          return `${fmtDate(p.date)}<br/>${S.map.completion}: <b>${val}</b><br/>${
            S.map.orgs
          }: ${fmtInt(p.orgCount)}`;
        },
      },
      xAxis: {
        type: "category",
        data: points.map((p) => fmtDate(p.date)),
        axisLine: { lineStyle: { color: CHART_INK.axis } },
        axisTick: { show: false },
        axisLabel: { color: CHART_INK.text, fontFamily: FONT_MONO, fontSize: 11 },
      },
      yAxis: {
        type: "value",
        min: 0,
        max: 100,
        splitLine: { lineStyle: { color: CHART_INK.grid, type: "solid", width: 1 } },
        axisLabel: {
          color: CHART_INK.text,
          fontFamily: FONT_MONO,
          fontSize: 11,
          formatter: "{value}%",
        },
      },
      series: [
        {
          type: "line",
          smooth: true,
          symbol: "circle",
          symbolSize: 7,
          data: points.map((p) => (p.avg == null ? null : toPct(p.avg))),
          lineStyle: { color: CHART_SERIES[0], width: 2 },
          itemStyle: { color: CHART_SERIES[0], borderColor: "#0b1220", borderWidth: 2 },
          // Direct value label at the end of the line — ink, not series color.
          label: {
            show: true,
            position: "right",
            color: "#e8effa",
            fontFamily: FONT_MONO,
            fontSize: 11,
            fontWeight: "bold",
            formatter: (p: { dataIndex: number; value: number | null }) =>
              p.dataIndex === lastIdx && p.value != null
                ? fmtPct(p.value / 100, 1)
                : "",
          },
          markLine: {
            silent: true,
            symbol: "none",
            lineStyle: { color: "#c98500", type: "dashed", width: 1 },
            label: {
              formatter: S.goal.target100,
              position: "insideEndTop",
              color: "#c98500",
              fontFamily: FONT_MONO,
              fontSize: 10,
            },
            data: [{ yAxis: 100 }],
          },
        },
      ],
    };
  }, [points, S]);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="eyebrow">{S.completion.trendLine}</span>
        <select
          value={scope}
          onChange={(e) => setScope(e.target.value)}
          className="rounded-lg border border-line bg-surface px-3 py-1.5 text-[0.8rem] font-medium text-ink outline-none focus:border-sov"
        >
          <option value={TOTAL}>{S.completion.totalOption}</option>
          {regionNames.map((n) => (
            <option key={n} value={n}>
              {regionLabel(n, lang)}
            </option>
          ))}
        </select>
      </div>
      <Chart option={option} className="h-[300px] w-full sm:h-[340px]" />
    </div>
  );
}
