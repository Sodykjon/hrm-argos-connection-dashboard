"use client";

import { Chart } from "../Chart";
import { AnimatedNumber } from "../motion/AnimatedNumber";
import { fmtInt } from "@/lib/format";
import { CHART_INK, FONT_MONO, FONT_SANS, type EChartsOption } from "@/lib/echarts";
import { useS } from "@/lib/i18n/client";

// Status colors, not CHART_SERIES: the split encodes state (already at pension
// age / reaching it this year / the rest of the workforce), and every segment
// ships with a text label + value, so color never stands alone.
const WORKING = "#e66767"; // un — already at pension age
const REACHING = "#c98500"; // warn — reaches it this year
const REST = "#7488a6"; // och — the rest of the workforce

/**
 * The hero's composition ring: pension-age and reaching-this-year as slices of
 * the whole workforce, with the exposure share in the centre. Direct outside
 * labels (name + count) carry the numbers, so there is no legend to run to and
 * nothing depends on a tooltip.
 */
export function PensionDonut({
  working,
  reaching,
  rest,
  sharePct,
}: {
  working: number;
  reaching: number;
  rest: number;
  sharePct: number;
}) {
  const S = useS();

  const seg = (name: string, value: number, color: string) => ({
    name,
    value,
    // 2px paper-colored gaps between segments — hairlines, not glow.
    itemStyle: { color, borderColor: "#0b1220", borderWidth: 2 },
  });

  const option: EChartsOption = {
    animationDuration: 900,
    animationEasing: "cubicOut",
    series: [
      {
        type: "pie",
        radius: ["62%", "78%"],
        center: ["50%", "50%"],
        silent: true,
        startAngle: 90,
        label: {
          show: true,
          formatter: (p: { name: string; value: number | number[] }) =>
            `{n|${p.name}}\n{v|${fmtInt(Number(p.value))}}`,
          rich: {
            n: {
              color: CHART_INK.text,
              fontFamily: FONT_SANS,
              fontSize: 10,
              lineHeight: 14,
            },
            v: {
              color: "#e8effa",
              fontFamily: FONT_MONO,
              fontSize: 11,
              fontWeight: "bold" as const,
              lineHeight: 14,
            },
          },
        },
        labelLine: {
          show: true,
          length: 10,
          length2: 8,
          lineStyle: { color: CHART_INK.faint, width: 1 },
        },
        data: [
          seg(S.pension.working, working, WORKING),
          seg(S.pension.reaching, reaching, REACHING),
          seg(S.pension.donutRest, rest, REST),
        ],
      },
    ],
  };

  return (
    <div className="relative grid place-items-center">
      <Chart
        option={option}
        style={{ width: 280, height: 224 }}
        ariaLabel={`${S.pension.col.share} ${sharePct.toFixed(1).replace(".", ",")}%`}
      />
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="text-center">
          <AnimatedNumber
            value={sharePct}
            kind="pct"
            className="tnum block text-[1.5rem] font-bold leading-none text-ink"
          />
          <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.14em] text-ink-faint">
            {S.pension.col.share}
          </span>
        </div>
      </div>
    </div>
  );
}
