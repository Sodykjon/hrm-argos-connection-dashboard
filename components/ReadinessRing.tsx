"use client";

import { Chart } from "./Chart";
import { toPct, fmtPct } from "@/lib/format";
import { FONT_MONO, CHART_INK, type EChartsOption } from "@/lib/echarts";
import { useS } from "@/lib/i18n/client";

// The programme goal is 100% — the arc turns ul (green) only when reached;
// until then it stays in the brand blue.
const GOAL = 1;
const ARC_SOV = "#3987e5"; // = --color-sov
const ARC_UL = "#199e70"; // = --color-ul

/** Flat ring gauge: line-soft track, sov value arc (ul at goal), .tnum-style
 *  center value. No glow, no shadows. */
export function ReadinessRing({
  percent,
  size = 186,
  showLabel = true,
}: {
  percent: number;
  size?: number;
  showLabel?: boolean;
}) {
  const S = useS();
  const pct = toPct(percent);
  const color = percent >= GOAL ? ARC_UL : ARC_SOV;

  const option: EChartsOption = {
    animationDuration: 600,
    animationEasing: "cubicOut",
    ...(showLabel
      ? {
          title: {
            text: fmtPct(percent, 1),
            left: "center",
            top: "center",
            textStyle: {
              fontFamily: FONT_MONO,
              fontSize: Math.max(13, Math.round(size * 0.18)),
              fontWeight: 600,
              color: "#e8effa",
            },
          },
        }
      : {}),
    series: [
      {
        type: "pie",
        radius: ["78%", "94%"],
        center: ["50%", "50%"],
        silent: true,
        startAngle: 90,
        label: { show: false },
        labelLine: { show: false },
        data: [
          { value: pct, itemStyle: { color, borderRadius: 3 } },
          { value: 100 - pct, itemStyle: { color: CHART_INK.grid } },
        ],
      },
    ],
  };

  return (
    <Chart
      option={option}
      style={{ width: size, height: size }}
      ariaLabel={`${S.kpi.rate} ${fmtPct(percent, 1)}`}
    />
  );
}
