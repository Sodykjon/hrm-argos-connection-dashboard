"use client";

import { useEffect, useRef } from "react";
import {
  echarts,
  CHART_SERIES,
  CHART_INK,
  FONT_SANS,
  type EChartsOption,
  type EChartsType,
} from "@/lib/echarts";

interface ChartProps {
  option: EChartsOption;
  className?: string;
  style?: React.CSSProperties;
  onReady?: (chart: EChartsType) => void;
  ariaLabel?: string;
}

/** Minimal React wrapper around an ECharts instance. Instance-level theme
 *  bakes in the «Терминал» defaults (series palette + ink text), so options
 *  that forget to set them still land on-system. */
export function Chart({ option, className, style, onReady, ariaLabel }: ChartProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<EChartsType | null>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    const chart = echarts.init(
      el,
      {
        color: [...CHART_SERIES],
        textStyle: { color: CHART_INK.text, fontFamily: FONT_SANS },
      },
      { renderer: "canvas" },
    );
    chartRef.current = chart;
    onReady?.(chart);

    const ro = new ResizeObserver(() => {
      chartRef.current?.resize();
    });
    ro.observe(el);

    return () => {
      ro.disconnect();
      chart.dispose();
      chartRef.current = null;
    };
    // Instance lifecycle only — option changes handled below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    chartRef.current?.setOption(option, { notMerge: true });
  }, [option]);

  return (
    <div
      ref={elRef}
      className={className}
      style={style}
      role="img"
      aria-label={ariaLabel}
    />
  );
}
