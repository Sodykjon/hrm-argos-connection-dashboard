"use client";

import { useMemo } from "react";
import { Chart } from "../Chart";
import { rampColor, fmtInt } from "@/lib/format";
import { FONT_MONO, FONT_SANS, type EChartsOption } from "@/lib/echarts";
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
      grid: { left: 44, right: 16, top: 16, bottom: 28 },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        backgroundColor: "#1f2a37",
        borderWidth: 0,
        textStyle: { color: "#fff", fontFamily: FONT_SANS, fontSize: 12 },
        formatter: (params: unknown) => {
          const arr = params as Array<{ dataIndex: number }>;
          const d = data[arr[0].dataIndex];
          return `${d.label}<br/><b>${fmtInt(d.count)}</b> ${S.units.orgs}`;
        },
      },
      xAxis: {
        type: "category",
        data: data.map((d) => d.label),
        axisLine: { lineStyle: { color: "#e3e1da" } },
        axisTick: { show: false },
        axisLabel: { color: "#6b7480", fontFamily: FONT_MONO, fontSize: 11 },
      },
      yAxis: {
        type: "value",
        splitLine: { lineStyle: { color: "#eeece6" } },
        axisLabel: { color: "#6b7480", fontFamily: FONT_MONO, fontSize: 11 },
      },
      series: [
        {
          type: "bar",
          barWidth: "58%",
          data: data.map((d) => ({
            value: d.count,
            itemStyle: { color: rampColor(d.frac), borderRadius: [4, 4, 0, 0] },
          })),
          label: {
            show: true,
            position: "top",
            color: "#4f5a68",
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
