"use client";

import { useMemo } from "react";
import { Chart } from "../Chart";
import type { KadrlarStat } from "@/lib/types";
import { ageBands, type AgeBandKey } from "@/lib/pension-metrics";
import { fmtInt, fmtPct } from "@/lib/format";
import {
  CHART_SERIES,
  CHART_INK,
  FONT_MONO,
  FONT_SANS,
  type EChartsOption,
} from "@/lib/echarts";
import { useS } from "@/lib/i18n/client";

export function PensionAgeChart({ stat }: { stat: KadrlarStat }) {
  const S = useS();

  const bands = useMemo(() => ageBands(stat), [stat]);

  const option: EChartsOption = useMemo(() => {
    const labels = bands.map((b) => S.pension.band[b.key as AgeBandKey]);
    const totalAll = bands.reduce((a, b) => a + b.total, 0);

    return {
      // Extra right padding so the direct value labels never clip.
      grid: { left: 92, right: 64, top: 10, bottom: 24 },
      legend: { show: false },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        backgroundColor: CHART_INK.tooltipBg,
        borderColor: CHART_INK.tooltipBorder,
        borderWidth: 1,
        textStyle: { color: "#e8effa", fontFamily: FONT_SANS, fontSize: 12 },
        extraCssText: "box-shadow:none;",
        formatter: (params: unknown) => {
          const arr = params as Array<{ dataIndex: number }>;
          const b = bands[arr[0].dataIndex];
          const share = totalAll > 0 ? b.total / totalAll : 0;
          return `<b>${S.pension.band[b.key as AgeBandKey]}</b><br/>${fmtInt(
            b.total,
          )} (${fmtPct(share, 1)})`;
        },
      },
      xAxis: {
        type: "value",
        splitLine: { lineStyle: { color: CHART_INK.grid, width: 1, type: "solid" as const } },
        axisLabel: {
          color: CHART_INK.text,
          fontFamily: FONT_MONO,
          fontSize: 11,
          // Head-counts run to six digits; thousands keep the axis readable.
          formatter: (v: number) => (v >= 1000 ? `${Math.round(v / 1000)}K` : `${v}`),
        },
      },
      yAxis: {
        type: "category",
        data: labels,
        inverse: true, // youngest at the top, reading downward into old age
        axisLine: { lineStyle: { color: CHART_INK.axis } },
        axisTick: { show: false },
        axisLabel: { color: CHART_INK.text, fontFamily: FONT_SANS, fontSize: 11 },
      },
      series: [
        {
          type: "bar",
          barMaxWidth: 16,
          // Radius on the data end only.
          itemStyle: { color: CHART_SERIES[0], borderRadius: [0, 3, 3, 0] },
          // Direct value labels at the bar ends — no running to a tooltip.
          // Text wears ink, never the series color.
          label: {
            show: true,
            position: "right" as const,
            distance: 6,
            color: CHART_INK.text,
            fontFamily: FONT_MONO,
            fontSize: 11,
            formatter: (p: unknown) => fmtInt((p as { value: number }).value ?? 0),
          },
          data: bands.map((b) => b.total),
        },
      ],
    };
    // `S` is a dependency: without it the chart keeps the old language.
  }, [bands, S]);

  return <Chart option={option} className="h-[300px] w-full sm:h-[340px]" />;
}
