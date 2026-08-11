"use client";

// The ECharts wrapper (21-components §1.24). It ENFORCES the §9 contract
// rather than merely mounting a chart, because a rule that lives at fourteen
// call sites is a rule fourteen people can forget:
//
//   · SVGRenderer, animation off, aria + decals on, tooltip confined,
//     enterable and Escape-dismissible — all from baseOption(), merged under
//     the caller's option by withBase();
//   · `option.title` is STRIPPED and warned about in dev: a title inside the
//     canvas cannot be selected, translated, zoomed to 200 %, read aloud or
//     pasted into Word [ex-29];
//   · `visualMap` is stripped too — the component is not even imported into
//     lib/echarts.ts, so leaving one in an option is a silent no-op that looks
//     like a missing legend;
//   · the container reserves its exact final height in the server HTML, so the
//     CLS budget of 0.0 survives hydration (D11, floor 18).

import { useEffect, useRef } from "react";
import {
  echarts,
  withBase,
  type EChartsType,
  type EChartsOption,
} from "@/lib/echarts";

export interface ChartProps {
  /** Merged over baseOption(); animation, aria, fonts and tooltip are forced. */
  option: EChartsOption;
  /** Required. An unlabelled role="img" is worse than no role. */
  ariaLabel: string;
  /** The id of the table or list that is this chart's text alternative. */
  describedById?: string;
  /** Reserved in the server HTML. Required. */
  height: number;
  className?: string;
}

export function Chart({
  option,
  ariaLabel,
  describedById,
  height,
  className,
}: ChartProps): React.ReactElement {
  const elRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<EChartsType | null>(null);

  useEffect(() => {
    if (!elRef.current) return;
    const chart = echarts.init(elRef.current, undefined, { renderer: "svg" });
    chartRef.current = chart;

    const ro = new ResizeObserver(() => chart.resize());
    ro.observe(elRef.current);

    return () => {
      ro.disconnect();
      chart.dispose();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;

    const { title, visualMap, ...rest } = option as EChartsOption & {
      title?: unknown;
      visualMap?: unknown;
    };
    if (process.env.NODE_ENV !== "production") {
      if (title !== undefined) {
        console.warn(
          "Chart: option.title was dropped. A chart title is a DOM sibling — a <h3> in the Panel — never text baked into the canvas (00 §9).",
        );
      }
      if (visualMap !== undefined) {
        console.warn(
          "Chart: option.visualMap was dropped. Fills are set per datum; VisualMapComponent is not registered (00 §9).",
        );
      }
    }

    chart.setOption(withBase(rest as EChartsOption), { notMerge: true });
  }, [option]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape")
        chartRef.current?.dispatchAction({ type: "hideTip" });
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div
      ref={elRef}
      role="img"
      aria-label={ariaLabel}
      aria-describedby={describedById}
      style={{ height }}
      className={`w-full ${className ?? ""}`}
    />
  );
}
