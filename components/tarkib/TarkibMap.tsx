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
import type { TarkibRegion } from "@/lib/tarkib";
import { vrachTaminlShare } from "@/lib/tarkib";
import { toPct, fmtInt, fmtPct } from "@/lib/format";
import { regionLabel, regionLabelShort } from "@/lib/regions";
import { useS, useLang } from "@/lib/i18n/client";

export interface TarkibMapRow {
  name: string;
  region: TarkibRegion;
}

interface TarkibMapProps {
  rows: TarkibMapRow[]; // geographic regions only
  activeRegion: string | null;
  onHover?: (name: string | null) => void;
  onSelect?: (name: string) => void;
}

// Single-hue sequential ramp (CHART_SEQ): low coverage = dark, recedes into
// the page; high coverage = light, comes forward. Same grammar as every other
// choropleth on the site.

const ENCLAVE_MARKERS: Record<string, [number, number]> = {
  "Тошкент шаҳри": [69.28, 41.31],
};
const MAP_LAYOUT = { center: ["52%", "52%"] as [string, string], size: "118%" };

export interface CoverageRamp {
  min: number;
  max: number;
}

export function coverageRamp(shares: number[]): CoverageRamp {
  if (shares.length === 0) return { min: 0, max: 0 };
  return { min: Math.min(...shares), max: Math.max(...shares) };
}

/** Position within the ramp: 0 = worst (lowest coverage), 1 = best. */
export function coverageT(share: number, ramp: CoverageRamp): number {
  const span = ramp.max - ramp.min;
  if (span <= 0) return 0.5;
  const t = (share - ramp.min) / span;
  return t < 0 ? 0 : t > 1 ? 1 : t;
}

/** Sample the shared sequential ramp: t=0 darkest, t=1 lightest. */
export function coverageColor(t: number): string {
  const i = Math.round(Math.max(0, Math.min(1, t)) * (CHART_SEQ.length - 1));
  return CHART_SEQ[i];
}

export function TarkibMap({ rows, activeRegion, onHover, onSelect }: TarkibMapProps) {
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

    const enriched = rows.map((r) => ({ ...r, share: vrachTaminlShare(r.region) }));
    const ramp = coverageRamp(enriched.map((r) => r.share));

    const mapData = enriched.map((r) => ({
      name: r.name,
      value: toPct(r.share),
      share: r.share,
      vrach: r.region.vrach.jismoniy,
      vrachShtat: r.region.vrach.shtat,
      total: r.region.jismoniy,
    }));

    const enclaveData = enriched
      .filter((r) => ENCLAVE_MARKERS[r.name])
      .map((r) => {
        const [lng, lat] = ENCLAVE_MARKERS[r.name];
        return {
          name: r.name,
          value: [lng, lat, toPct(r.share)],
          share: r.share,
          vrach: r.region.vrach.jismoniy,
          vrachShtat: r.region.vrach.shtat,
          total: r.region.jismoniy,
          itemStyle: { color: coverageColor(coverageT(r.share, ramp)) },
        };
      });

    const tooltipFormatter = (p: {
      name: string;
      data?: { share: number; vrach: number; vrachShtat: number; total: number };
    }) => {
      const label = regionLabel(p.name, lang);
      const d = p.data;
      if (!d || d.share === undefined) return label;
      return `<b>${label}</b><br/>${S.tarkib.col.vrach}: <b>${fmtPct(
        d.share,
      )}</b><br/>${S.tarkib.cat.vrach}: ${fmtInt(d.vrach)} / ${fmtInt(
        d.vrachShtat,
      )}<br/>${S.map.people}: ${fmtInt(d.total)}`;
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
          // Relative scale over the observed spread; its endpoints are printed
          // beside the map so the compression cannot mislead.
          min: toPct(ramp.min),
          max: toPct(ramp.max),
          left: "left",
          bottom: 8,
          itemWidth: 10,
          itemHeight: 90,
          calculable: false,
          text: [fmtPct(ramp.max, 1), fmtPct(ramp.min, 1)],
          inRange: { color: [...CHART_SEQ] },
          textStyle: { color: CHART_INK.text, fontFamily: FONT_MONO, fontSize: 10 },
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
              borderColor: "#ffffff",
              borderWidth: 2,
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
                borderRadius: 5,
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
  }, [rows, ready, lang, S]);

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
        aria-label={S.map.ariaTarkib}
      />
      {!ready && (
        <div className="absolute inset-0 grid place-items-center text-[0.8rem] text-ink-faint">
          {S.map.loading}
        </div>
      )}
    </div>
  );
}
