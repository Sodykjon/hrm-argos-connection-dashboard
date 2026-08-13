"use client";

import { useMemo } from "react";
import { Chart } from "../Chart";
import { fmtInt } from "@/lib/format";
import { FONT_MONO, FONT_SANS, CHART_SERIES, CHART_INK, type EChartsOption } from "@/lib/echarts";
import { useS } from "@/lib/i18n/client";

export interface DistBand {
  label: string;
  count: number;
  frac: number; // representative fraction 0..1 for coloring
}

export function CompletionDistribution({ data }: { data: DistBand[] }) {
  const S = useS();
  const option: EChartsOption = useMemo(
    () => ({
      grid: { left: 44, right: 16, top: 24, bottom: 28 },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        backgroundColor: CHART_INK.tooltipBg,
        borderColor: CHART_INK.tooltipBorder,
        borderWidth: 1,
        extraCssText: "box-shadow: none;",
        textStyle: { color: "#e8effa", fontFamily: FONT_SANS, fontSize: 12 },
        formatter: (params: unknown) => {
          const arr = params as Array<{ dataIndex: number }>;
          const d = data[arr[0].dataIndex];
          return `${d.label}<br/><b>${fmtInt(d.count)}</b> ${S.units.orgs}`;
        },
      },
      xAxis: {
        type: "category",
        data: data.map((d) => d.label),
        axisLine: { lineStyle: { color: CHART_INK.axis } },
        axisTick: { show: false },
        axisLabel: { color: CHART_INK.text, fontFamily: FONT_MONO, fontSize: 11 },
      },
      yAxis: {
        type: "value",
        splitLine: { lineStyle: { color: CHART_INK.grid, type: "solid", width: 1 } },
        axisLabel: { color: CHART_INK.text, fontFamily: FONT_MONO, fontSize: 11 },
      },
      series: [
        {
          type: "bar",
          barWidth: 22,
          data: data.map((d) => ({
            value: d.count,
            // Thin sov bars; the zero bucket wears un — its «0%» axis label is
            // the text that accompanies the status color.
            itemStyle: {
              color: d.frac === 0 ? "#e66767" : CHART_SERIES[0],
              borderRadius: [3, 3, 0, 0],
            },
          })),
          // Direct count labels on top of each bar — no legend hunting.
          label: {
            show: true,
            position: "top",
            color: CHART_INK.text,
            fontFamily: FONT_MONO,
            fontSize: 11,
            formatter: (p: { value: number }) => fmtInt(p.value),
          },
        },
      ],
    }),
    // `S` is a dependency: the tooltip text must follow a language switch.
    [data, S],
  );

  return <Chart option={option} className="h-[300px] w-full sm:h-[340px]" />;
}
