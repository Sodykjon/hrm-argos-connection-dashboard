"use client";

// The only line chart in the product (21-components §1.25), used by /trend and
// /toldirilish. Built on `Chart`, so the §9 contract is enforced once.
//
// One series. No area fill — a filled line implies an integral of a percentage
// over time, which nobody asked for and which does not mean anything here. No
// second series and no second y-axis [enc-11]. Gaps break the line rather than
// being joined across, and both ends stay visible [enc-29].
//
// The truncated y-axis is permitted HERE AND ONLY HERE, on §9's three
// conditions: the mark is a line, the axis minimum is printed as a tick label
// (it is — `yMin` becomes the axis min and ECharts labels it), and the
// truncation is justified in a comment. The justification: connection and
// completion rates move within a few points between weekly snapshots, and a
// 0–100 axis renders that as a flat line, which is a picture that says
// "nothing is happening" about data whose whole purpose is to show movement.

import { useMemo } from "react";
import { fmtPct } from "@/lib/format";
import { BLUE, EDGE, INK, INK_2 } from "@/lib/scales";
import { FONT_MONO, type EChartsOption } from "@/lib/echarts";
import { Chart } from "@/components/ui/Chart";

export interface TrendPoint {
  /** ISO date — the x category. */
  date: string;
  /** Formatted axis label, «02.07». */
  label: string;
  /** 0..1, or null for a gap. Gaps break the line — connectNulls: false. */
  value: number | null;
  /** Direct label at the point, already formatted. Optional. */
  valueText?: string;
}

export interface TrendLineProps {
  /** ONE series. No second series, no second y-axis. */
  points: TrendPoint[];
  seriesLabel: string;
  /** Truncated y-axis is permitted only here, with the minimum printed. */
  yMin?: number;
  yMax?: number;
  /** The dated ministry target, drawn as a labelled markLine with its value. */
  target?: { value: number; label: string };
  height: number;
  ariaLabel: string;
  describedById: string;
  /** Rendered INSTEAD of the chart when points.length < 2 (S.trend.single). */
  singleNote?: string;
}

export function TrendLine({
  points,
  seriesLabel,
  yMin = 0,
  yMax = 1,
  target,
  height,
  ariaLabel,
  describedById,
  singleNote,
}: TrendLineProps): React.ReactElement {
  const option = useMemo<EChartsOption>(() => {
    return {
      grid: { left: 56, right: 24, top: 16, bottom: 32, containLabel: false },
      tooltip: { trigger: "axis" },
      xAxis: {
        type: "category",
        data: points.map((p) => p.label),
        boundaryGap: false,
        // No gridlines on the category axis [enc-13].
        splitLine: { show: false },
      },
      yAxis: {
        type: "value",
        min: yMin,
        max: yMax,
        // Constant tick increments, <= 5 gridlines [ds-32, enc-13].
        splitNumber: 4,
        splitLine: { show: true, lineStyle: { color: EDGE, opacity: 0.3 } },
        axisLabel: {
          // A chart axis cannot take pre-formatted ticks, so it calls the one
          // formatter the product has. This is lib/format doing the work, not
          // a component re-deriving a rounding rule (floor 30/34).
          // Digits 0 because an axis tick is a SCALE LABEL, not a measurement:
          // it is the graduation the line is read against, and it is one of the
          // three places in the product where 0 is right (00 §5, §13 item 27).
          formatter: (v: number) => fmtPct(v, 0),
          fontFamily: FONT_MONO,
          color: INK_2,
        },
      },
      series: [
        {
          type: "line",
          name: seriesLabel,
          // A gap is a gap: never joined across [enc-29, ds-31].
          connectNulls: false,
          showSymbol: true,
          symbolSize: 6,
          lineStyle: { color: BLUE, width: 2 },
          itemStyle: { color: BLUE },
          // No areaStyle. See the header comment.
          label: {
            show: points.some((p) => p.valueText),
            position: "top",
            formatter: (p: { dataIndex: number }) =>
              points[p.dataIndex]?.valueText ?? "",
            fontFamily: FONT_MONO,
            color: INK,
          },
          data: points.map((p) => p.value),
          markLine: target
            ? {
                silent: true,
                symbol: "none",
                lineStyle: { color: INK, width: 2, type: "dashed" },
                label: {
                  formatter: target.label,
                  position: "insideEndTop",
                  color: INK,
                },
                data: [{ yAxis: target.value }],
              }
            : undefined,
        },
      ],
    };
  }, [points, seriesLabel, yMin, yMax, target]);

  // One snapshot is not a trend. The note replaces the chart and reserves the
  // same height, so nothing shifts when a second snapshot lands (99 §3 q10).
  if (points.length < 2) {
    return (
      <p
        id={`${describedById}-single`}
        style={{ minHeight: height }}
        className="grid place-items-center border border-edge/45 bg-panel p-6 text-body text-ink-2"
      >
        {singleNote ?? ""}
      </p>
    );
  }

  return (
    <Chart
      option={option}
      ariaLabel={ariaLabel}
      describedById={describedById}
      height={height}
    />
  );
}
