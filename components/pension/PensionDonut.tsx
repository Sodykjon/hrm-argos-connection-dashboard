"use client";

import { Chart } from "../Chart";
import { AnimatedNumber } from "../motion/AnimatedNumber";
import { fmtInt } from "@/lib/format";
import type { EChartsOption } from "@/lib/echarts";
import { useS } from "@/lib/i18n/client";

// Status colors, not CHART_SERIES: the split encodes state (already at pension
// age / reaching it this year / the rest of the workforce), and every segment
// ships with a text label + value, so color never stands alone.
const WORKING = "#d64550"; // un — already at pension age
const REACHING = "#b26f00"; // warn — reaches it this year
const REST = "#64748b"; // och — the rest of the workforce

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
    itemStyle: { color, borderColor: "#ffffff", borderWidth: 2 },
  });

  const option: EChartsOption = {
    animationDuration: 900,
    animationEasing: "cubicOut",
    series: [
      {
        type: "pie",
        // No outside labels: the canvas is too narrow for the full names, and
        // ECharts clips at the edge — a clipped value is a wrong value. The
        // HTML legend below the ring carries name + value instead.
        radius: ["62%", "78%"],
        center: ["50%", "50%"],
        silent: true,
        startAngle: 90,
        label: { show: false },
        labelLine: { show: false },
        data: [
          seg(S.pension.working, working, WORKING),
          seg(S.pension.reaching, reaching, REACHING),
          seg(S.pension.donutRest, rest, REST),
        ],
      },
    ],
  };

  const legend: [string, number, string][] = [
    [S.pension.working, working, WORKING],
    [S.pension.reaching, reaching, REACHING],
    [S.pension.donutRest, rest, REST],
  ];

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative grid place-items-center">
        <Chart
          option={option}
          style={{ width: 224, height: 200 }}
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
      {/* Identity never rides on color alone: name + value for every slice. */}
      <ul className="flex max-w-[280px] flex-wrap justify-center gap-x-3 gap-y-0.5">
        {legend.map(([name, value, color]) => (
          <li key={name} className="flex items-center gap-1.5 text-[0.66rem] text-ink-soft">
            <span
              className="h-2 w-2 shrink-0 rounded-[3px]"
              style={{ background: color }}
              aria-hidden
            />
            {name}
            <span className="tnum font-semibold text-ink">{fmtInt(value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
