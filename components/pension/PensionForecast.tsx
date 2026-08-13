"use client";

import { useMemo } from "react";
import { Chart } from "../Chart";
import type { KadrlarStat } from "@/lib/types";
import { pensionForecast, type ForecastKey } from "@/lib/pension-metrics";
import { fmtInt, fmtPct, toPct } from "@/lib/format";
import {
  CHART_SERIES,
  CHART_INK,
  FONT_MONO,
  FONT_SANS,
  type EChartsOption,
} from "@/lib/echarts";
import { useS } from "@/lib/i18n/client";

const HUE = CHART_SERIES[0];
const AREA = "rgba(57, 135, 229, 0.12)"; // same hue, 12% — a whisper of fill

/**
 * Four horizons of the same share as ONE line. The first two points are
 * measurements: solid line, filled points. The estimates continue as a dashed
 * segment with hollow points, and their axis labels carry the asterisk — the
 * distinction must survive a screenshot, because a guess presented as a fact
 * is the one failure this dashboard cannot afford in front of the Minister.
 */
export function PensionForecast({ stat }: { stat: KadrlarStat }) {
  const S = useS();

  const points = useMemo(() => pensionForecast(stat), [stat]);

  const option: EChartsOption = useMemo(() => {
    const LABEL: Record<ForecastKey, string> = {
      now: S.pension.forecastNow,
      eoy: S.pension.forecastEoy,
      y5: S.pension.forecastY5,
      y10: S.pension.forecastY10,
    };

    const values = points.map((p) => toPct(p.share));
    const splitAt = points.findIndex((p) => p.estimate); // first estimate index

    // Direct point labels — value at the data, not in a legend. The shared
    // joint (last measured point) is labelled once, by the measured series.
    const pointLabel = {
      show: true,
      position: "top" as const,
      distance: 8,
      fontFamily: FONT_MONO,
      fontSize: 12,
      color: "#e8effa",
      formatter: (p: unknown) => {
        const v = (p as { value: number | null }).value;
        return v === null || v === undefined ? "" : fmtPct(v / 100, 1);
      },
    };

    return {
      grid: { left: 44, right: 20, top: 34, bottom: 26 },
      legend: { show: false },
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "line",
          lineStyle: { color: CHART_INK.axis, width: 1 },
        },
        confine: true,
        backgroundColor: CHART_INK.tooltipBg,
        borderColor: CHART_INK.tooltipBorder,
        borderWidth: 1,
        textStyle: { color: "#e8effa", fontFamily: FONT_SANS, fontSize: 12 },
        extraCssText: "box-shadow:none;",
        formatter: (params: unknown) => {
          const arr = params as Array<{ dataIndex: number }>;
          const p = points[arr[0].dataIndex];
          return `<b>${LABEL[p.key]}</b><br/>${fmtInt(p.count)} (${fmtPct(p.share, 1)})`;
        },
      },
      xAxis: {
        // Default boundaryGap: points sit inside the plot, so the first and
        // last category labels (and their value labels) never clip.
        type: "category",
        data: points.map((p) => LABEL[p.key]),
        axisLine: { lineStyle: { color: CHART_INK.axis } },
        axisTick: { show: false },
        axisLabel: { color: CHART_INK.text, fontFamily: FONT_SANS, fontSize: 11 },
      },
      // ONE axis: the share of today's workforce, in percent.
      yAxis: {
        type: "value",
        splitLine: { lineStyle: { color: CHART_INK.grid, width: 1, type: "solid" as const } },
        axisLabel: {
          color: CHART_INK.text,
          fontFamily: FONT_MONO,
          fontSize: 11,
          formatter: (v: number) => `${v}%`,
        },
      },
      series: [
        {
          // Measured: solid 2px line, filled points, quiet area fill.
          type: "line",
          z: 3,
          lineStyle: { color: HUE, width: 2 },
          itemStyle: { color: HUE },
          symbol: "circle",
          symbolSize: 7,
          areaStyle: { color: AREA },
          label: pointLabel,
          data: values.map((v, i) => (splitAt < 0 || i < splitAt ? v : null)),
        },
        {
          // Estimates: dashed continuation, hollow points, no area — a guess
          // does not get painted like a measurement.
          type: "line",
          z: 2,
          lineStyle: { color: HUE, width: 2, type: "dashed" as const },
          itemStyle: { color: "#111d31", borderColor: HUE, borderWidth: 2 },
          symbol: "circle",
          symbolSize: 7,
          label: pointLabel,
          data: values.map((v, i) =>
            // Include the joint so the dashed segment starts at the last
            // measurement; its label is suppressed to avoid a double print.
            splitAt < 0
              ? null
              : i === splitAt - 1
                ? { value: v, label: { show: false }, symbol: "none" }
                : i >= splitAt
                  ? v
                  : null,
          ),
        },
      ],
    };
    // `S` is a dependency: without it the chart keeps the old language.
  }, [points, S]);

  return <Chart option={option} className="h-[260px] w-full sm:h-[300px]" />;
}
