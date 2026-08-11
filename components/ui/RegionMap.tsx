"use client";

// The unified choropleth (21-components §1.19). Replaces UzMap, CompletionMap,
// PensionMap, TarkibMap and VakansiyaMap — 1 256 lines of copy-paste that had
// already diverged, one clone reversing the ramp with only a comment to warn
// you [audit-shell §4.10].
//
// Three things are structural here rather than conventional:
//   · no `visualMap` — fills are set per datum, so no draggable handle exists
//     that could silently blank a region out of the picture with no undo;
//   · no `onSelect` — a function cannot cross the RSC boundary (§0.3), so the
//     click target is built from `hrefBase` and the canonical region key;
//   · the ramp direction never flips: `classOf()` is monotonic in value and
//     dark always means MORE of the named quantity, never "good".
//
// The map is never the sole evidence. `describedById` points at the ranked
// list, which is the accessible text alternative and the keyboard route (D8).

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { echarts, type EChartsType, HATCH_EDGE } from "@/lib/echarts";
import {
  METRIC_SCALE,
  classOf,
  fillOf,
  relativeRamp,
  EDGE,
  INK,
  PANEL,
  type MetricId,
  type RelativeRamp,
} from "@/lib/scales";
import { regionLabel, regionSlug } from "@/lib/regions";
import { useS, useLang } from "@/lib/i18n/client";
import { RampKey } from "@/components/ui/RampKey";
import { useRegionHover } from "@/components/ui/region-hover";

export interface MapDatum {
  /** Canonical region key. Geographic regions ONLY — never a central group. */
  name: string;
  /** 0..1, or null for «Маълумот йўқ» (hatched polygon). Never 0 for missing. */
  value: number | null;
  /**
   * Tooltip body, already formatted, ≤ 3 lines of «Label: value». Every figure
   * here must also exist in the ranked list — a tooltip may not be the only
   * place a number appears.
   */
  lines: string[];
}

export interface RegionMapProps {
  /** Selects the frozen breaks and the regime from lib/scales.ts. */
  metric: MetricId;
  data: MapDatum[];
  /** Click target: `${hrefBase}${regionSlug(name)}` — e.g. "/tarkib/". */
  hrefBase: string;
  /** The metric name printed in the key, translated. */
  metricLabel: string;
  /** Class-break labels, already formatted, low→high (4 for 5 classes). */
  breakLabels: string[];
  /**
   * The two observed endpoints of a relative ramp, already formatted, low→high.
   * REQUIRED whenever the metric's regime is "relative", forbidden otherwise:
   * `breakLabels` is `[]` in that regime and §0.5 forbids a primitive from
   * formatting a number, so the key can obtain them no other way — and without
   * them a relative ramp prints five swatches and no scale, which is a picture
   * that lies about its own spread.
   */
  endpoints?: [string, string];
  ariaLabel: string;
  /** The RankedList id. Required — the map is never the sole evidence. */
  describedById: string;
  height?: number;
  className?: string;
}

/**
 * Enclave city-regions too small to click on the choropleth, shown as a
 * labelled marker on top. [lng, lat] of the city centre. The marker is filled
 * by the SAME class function as the polygons, so the city is never a different
 * colour from the value it carries.
 */
const ENCLAVE: Record<string, [number, number]> = {
  "Тошкент шаҳри": [69.28, 41.31],
};
const LAYOUT = { center: ["52%", "52%"] as [string, string], size: "118%" };

export function RegionMap({
  metric,
  data,
  hrefBase,
  metricLabel,
  breakLabels,
  endpoints,
  ariaLabel,
  describedById,
  height = 420,
  className,
}: RegionMapProps): React.ReactElement {
  const S = useS();
  const lang = useLang();
  const router = useRouter();
  const { active, setActive } = useRegionHover();

  const elRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<EChartsType | null>(null);
  const [ready, setReady] = useState(false);

  const regime = METRIC_SCALE[metric].regime;

  if (process.env.NODE_ENV !== "production") {
    if (regime === "relative" && !endpoints) {
      console.warn(
        `RegionMap(${metric}): a relative ramp must be passed «endpoints» (floor 41).`,
      );
    }
    if (regime === "absolute" && endpoints) {
      console.warn(
        `RegionMap(${metric}): «endpoints» belongs to a relative ramp only; this metric has frozen breaks.`,
      );
    }
  }

  // The click and hover handlers live behind a ref so the chart is wired once:
  // re-running the init effect on every render would refetch the GeoJSON and
  // reset the view. The ref is written in an effect, never during render.
  const navRef = useRef({ hrefBase, setActive, router });
  useEffect(() => {
    navRef.current = { hrefBase, setActive, router };
  }, [hrefBase, setActive, router]);

  useEffect(() => {
    let disposed = false;
    let ro: ResizeObserver | null = null;

    (async () => {
      const res = await fetch("/uzbekistan.geo.json", { cache: "force-cache" });
      const geo = await res.json();
      if (disposed || !elRef.current) return;

      echarts.registerMap("uzbekistan", geo);
      // SVG, not canvas: DOM nodes, selectable text, correct print, and a
      // surface for aria — all of which the paste-into-Word workflow needs.
      const chart = echarts.init(elRef.current, undefined, {
        renderer: "svg",
      });
      chartRef.current = chart;

      chart.on("mouseover", (p: { name?: string }) => {
        if (p.name) navRef.current.setActive(p.name);
      });
      chart.on("mouseout", () => navRef.current.setActive(null));
      chart.on("click", (p: { name?: string }) => {
        if (!p.name) return;
        navRef.current.router.push(
          `${navRef.current.hrefBase}${regionSlug(p.name)}`,
        );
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
  }, []);

  // A tooltip must be dismissible without a pointer [a11y-16].
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") chartRef.current?.dispatchAction({ type: "hideTip" });
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || !ready) return;

    // The observed spread, computed here and not by the call site, so a
    // relative ramp cannot be fitted to one set of values and labelled with
    // another. Ignored entirely for an absolute metric.
    const ramp: RelativeRamp | undefined =
      regime === "relative"
        ? relativeRamp(
            data.map((d) => d.value).filter((v): v is number => v !== null),
          )
        : undefined;

    const styleFor = (value: number | null) =>
      value === null
        ? // No data is a hatch. Never a flat grey, never zero, never the
          // bottom of the ramp [enc-28, num-15].
          { areaColor: PANEL, decal: HATCH_EDGE, borderColor: EDGE, borderWidth: 1 }
        : {
            areaColor: fillOf(classOf(metric, value, ramp)),
            borderColor: EDGE,
            borderWidth: 1,
          };

    const mapData = data.map((d) => ({
      name: d.name,
      // A polygon's `value` is only what ECharts sorts and reports; the fill is
      // set per datum above, so this never reaches a visualMap.
      value: d.value ?? 0,
      lines: d.lines,
      itemStyle: styleFor(d.value),
    }));

    const enclaveData = data
      .filter((d) => ENCLAVE[d.name])
      .map((d) => {
        const [lng, lat] = ENCLAVE[d.name];
        const style = styleFor(d.value);
        return {
          name: d.name,
          value: [lng, lat],
          lines: d.lines,
          // `color`, not `areaColor`: a scatter symbol takes the same class
          // fill the polygon would have taken, so the enclave and the map can
          // never disagree about one value.
          itemStyle: {
            color: style.areaColor,
            decal: "decal" in style ? style.decal : undefined,
            borderColor: INK,
            borderWidth: 1,
          },
        };
      });

    chart.setOption(
      {
        tooltip: {
          trigger: "item",
          formatter: (p: { name: string; data?: { lines?: string[] } }) => {
            const label = regionLabel(p.name, lang);
            const lines = p.data?.lines ?? [];
            // Escaped nowhere because every string here came from the
            // dictionary or lib/format, never from user input.
            return [`<b>${label}</b>`, ...lines].join("<br/>");
          },
        },
        geo: {
          map: "uzbekistan",
          roam: false,
          silent: true,
          layoutCenter: LAYOUT.center,
          layoutSize: LAYOUT.size,
          itemStyle: { areaColor: "transparent", borderColor: "transparent" },
          emphasis: { disabled: true },
        },
        series: [
          {
            type: "map",
            map: "uzbekistan",
            roam: false,
            selectedMode: false,
            layoutCenter: LAYOUT.center,
            layoutSize: LAYOUT.size,
            label: { show: false },
            emphasis: {
              // The linkage mark is an ink outline, not a second fill: a fill
              // would change the class the reader is decoding (motion §8 #2).
              label: { show: false },
              itemStyle: { borderColor: INK, borderWidth: 2 },
            },
            data: mapData,
          },
          {
            type: "scatter",
            coordinateSystem: "geo",
            geoIndex: 0,
            z: 12,
            symbolSize: 14,
            data: enclaveData,
            label: { show: false },
            emphasis: { scale: 1.2 },
          },
        ],
      },
      { notMerge: true },
    );
  }, [data, metric, regime, ready, lang]);

  // The other half of the two-way linkage: hovering a ranked row highlights
  // its polygon.
  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || !ready) return;
    chart.dispatchAction({ type: "downplay", seriesIndex: 0 });
    if (active) {
      chart.dispatchAction({ type: "highlight", seriesIndex: 0, name: active });
    }
  }, [active, ready]);

  return (
    <div className={className}>
      <div
        // The exact final height is reserved in the server HTML: no spinner, no
        // collapsed box, no layout shift (D11, floor 18). 320 px below `sm`.
        style={{ "--map-h": `${height}px` } as React.CSSProperties}
        className="relative h-[320px] w-full border border-edge/45 bg-panel sm:h-[var(--map-h)]"
        role="img"
        aria-label={ariaLabel}
        aria-describedby={describedById}
      >
        <div ref={elRef} className="h-full w-full" />
        {!ready ? (
          <p className="absolute inset-0 grid place-items-center text-micro text-ink-2">
            {S.ui.map.loading}
          </p>
        ) : null}
      </div>
      <RampKey
        className="mt-3"
        metricLabel={metricLabel}
        breaks={breakLabels}
        endpoints={endpoints}
        regime={regime}
        noData={data.some((d) => d.value === null)}
        labels={{ relative: S.ui.map.relativeScale, noData: S.ui.map.noData }}
      />
      <p className="mt-2 text-micro text-ink-2">{S.ui.map.hint}</p>
    </div>
  );
}
