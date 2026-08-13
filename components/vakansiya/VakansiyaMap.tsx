"use client";

import { useEffect, useRef, useState } from "react";
import {
  echarts,
  type EChartsType,
  FONT_SANS,
  FONT_MONO,
  CHART_SEQ,
  CHART_INK,
} from "@/lib/echarts";
import type { KadrlarStat } from "@/lib/types";
import { riskRamp, riskT } from "@/lib/pension-metrics";
import { vacancyMetrics } from "@/lib/vakansiya-metrics";
import { toPct, fmtInt, fmtPct } from "@/lib/format";
import { regionLabel, regionLabelShort } from "@/lib/regions";
import { useS, useLang } from "@/lib/i18n/client";

interface VakansiyaMapProps {
  regions: KadrlarStat[]; // geographic regions only
  activeRegion: string | null;
  onHover?: (name: string | null) => void;
  onSelect?: (name: string) => void;
}

// Single-hue sequential ramp (low = dark, high = light). The scale is
// relative and neutral; the printed endpoints under the map say what the
// extremes are, the color itself carries no good/bad judgement.
const seqColor = (t: number) =>
  CHART_SEQ[Math.round(t * (CHART_SEQ.length - 1))];

const ENCLAVE_MARKERS: Record<string, [number, number]> = {
  "Тошкент шаҳри": [69.28, 41.31],
};
const MAP_LAYOUT = { center: ["52%", "52%"] as [string, string], size: "118%" };

export function VakansiyaMap({
  regions,
  activeRegion,
  onHover,
  onSelect,
}: VakansiyaMapProps) {
  const S = useS();
  const lang = useLang();
  const elRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<EChartsType | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let disposed = false;
    let ro: ResizeObserver | null = null;

    (async () => {
      const res = await fetch("/uzbekistan.geo.json", { cache: "force-cache" });
      const geo = await res.json();
      if (disposed || !elRef.current) return;

      echarts.registerMap("uzbekistan", geo);
      const chart = echarts.init(elRef.current, undefined, { renderer: "canvas" });
      chartRef.current = chart;

      chart.on("mouseover", (p: { name?: string }) => {
        if (p.name) onHover?.(p.name);
      });
      chart.on("mouseout", () => onHover?.(null));
      chart.on("click", (p: { name?: string }) => {
        if (p.name) onSelect?.(p.name);
      });

      ro = new ResizeObserver(() => chart.resize());
      ro.observe(elRef.current);
      setReady(true);
    })();

    return () => {
      disposed = true;
      ro?.disconnect();
      chartRef.current?.dispose();
      chartRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || !ready) return;

    const rows = regions.map((r) => ({ stat: r, m: vacancyMetrics(r) }));
    const ramp = riskRamp(rows.map((r) => r.m.rate));

    const mapData = rows.map(({ stat, m }) => ({
      name: stat.name,
      value: toPct(m.rate),
      share: m.rate,
      vacant: stat.vacant,
      filled: stat.total,
      stavka: stat.stavka,
    }));

    const enclaveData = rows
      .filter(({ stat }) => ENCLAVE_MARKERS[stat.name])
      .map(({ stat, m }) => {
        const [lng, lat] = ENCLAVE_MARKERS[stat.name];
        return {
          name: stat.name,
          value: [lng, lat, toPct(m.rate)],
          share: m.rate,
          vacant: stat.vacant,
          filled: stat.total,
          stavka: stat.stavka,
          itemStyle: { color: seqColor(riskT(m.rate, ramp)) },
        };
      });

    const tooltipFormatter = (p: {
      name: string;
      data?: { share: number; vacant: number; filled: number; stavka: number };
    }) => {
      const label = regionLabel(p.name, lang);
      const d = p.data;
      if (!d || d.share === undefined) return label;
      return `<b>${label}</b><br/>${S.vakansiya.col.rate}: <b>${fmtPct(
        d.share,
      )}</b><br/>${S.vakansiya.col.vacant}: ${fmtInt(d.vacant)}<br/>${
        S.vakansiya.col.filled
      }: ${fmtInt(d.filled)}<br/>${S.vakansiya.col.stavka}: ${fmtInt(d.stavka)}`;
    };

    chart.setOption(
      {
        tooltip: {
          trigger: "item",
          backgroundColor: CHART_INK.tooltipBg,
          borderColor: CHART_INK.tooltipBorder,
          borderWidth: 1,
          padding: [10, 12],
          extraCssText: "box-shadow:none;",
          textStyle: { color: "#16233a", fontFamily: FONT_SANS, fontSize: 12 },
          formatter: tooltipFormatter,
        },
        visualMap: {
          seriesIndex: 0,
          // The scale spans only the observed spread, so its endpoints are
          // printed. An absolute 0-100% scale would render 14 identical squares.
          min: toPct(ramp.min),
          max: toPct(ramp.max),
          left: "left",
          bottom: 8,
          itemWidth: 10,
          itemHeight: 90,
          calculable: false,
          text: [fmtPct(ramp.max, 1), fmtPct(ramp.min, 1)],
          inRange: { color: [...CHART_SEQ] },
          textStyle: {
            color: CHART_INK.text,
            fontFamily: FONT_MONO,
            fontSize: 10,
          },
        },
        geo: {
          map: "uzbekistan",
          roam: false,
          silent: true,
          layoutCenter: MAP_LAYOUT.center,
          layoutSize: MAP_LAYOUT.size,
          itemStyle: { areaColor: "transparent", borderColor: "transparent" },
          emphasis: { disabled: true },
        },
        series: [
          {
            type: "map",
            map: "uzbekistan",
            roam: false,
            selectedMode: false,
            layoutCenter: MAP_LAYOUT.center,
            layoutSize: MAP_LAYOUT.size,
            itemStyle: {
              borderColor: "#ffffff",
              borderWidth: 1,
              areaColor: "#e8edf4",
            },
            emphasis: {
              label: {
                show: true,
                color: "#16233a",
                fontFamily: FONT_SANS,
                fontWeight: 600,
                fontSize: 11,
              },
              itemStyle: {
                borderColor: "#16233a",
                borderWidth: 1.5,
              },
            },
            label: { show: false },
            data: mapData,
          },
          {
            type: "scatter",
            coordinateSystem: "geo",
            geoIndex: 0,
            z: 12,
            symbolSize: 16,
            data: enclaveData,
            itemStyle: {
              borderColor: "#16233a",
              borderWidth: 1.5,
            },
            label: { show: false },
            emphasis: {
              scale: 1.4,
              label: {
                show: true,
                position: "right",
                distance: 6,
                formatter: (p: { name: string }) => regionLabelShort(p.name, lang),
                color: "#16233a",
                fontFamily: FONT_SANS,
                fontWeight: 600,
                fontSize: 10.5,
                backgroundColor: CHART_INK.tooltipBg,
                padding: [3, 6],
                borderRadius: 4,
                borderColor: CHART_INK.tooltipBorder,
                borderWidth: 1,
              },
            },
          },
        ],
      },
      { notMerge: true },
    );
    // `lang` and `S` are dependencies: a language switch must redraw the
    // labels and the tooltip, not just the surrounding React tree.
  }, [regions, ready, lang, S]);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || !ready) return;
    chart.dispatchAction({ type: "downplay", seriesIndex: 0 });
    if (activeRegion) {
      chart.dispatchAction({ type: "highlight", seriesIndex: 0, name: activeRegion });
    }
  }, [activeRegion, ready]);

  return (
    <div className="relative">
      <div
        ref={elRef}
        className="h-[320px] w-full sm:h-[420px]"
        role="img"
        aria-label={S.map.ariaVacancy}
      />
      {!ready && (
        <div className="absolute inset-0 grid place-items-center text-[0.8rem] text-ink-faint">
          {S.map.loading}
        </div>
      )}
    </div>
  );
}
