// Tree-shaken ECharts build — only the pieces this product is allowed to draw.
//
// PieChart, VisualMapComponent, LegendComponent and CanvasRenderer are gone on
// purpose (00-design-system.md §9, §10):
//   · pie/donut/ring are forbidden encodings, and removing the import makes the
//     prohibition structural rather than a rule somebody has to remember;
//   · visualMap gives a leader draggable handles that silently blank regions out
//     of a choropleth with no undo — RegionMap sets fills per datum instead;
//   · legends are off (series are direct-labelled);
//   · SVG gives DOM nodes, selectable text, correct print and a surface for
//     aria, all of which this product's workflow (screenshot into Word) needs.

import * as echarts from "echarts/core";
import type { EChartsType } from "echarts/core";
import { BarChart, LineChart, MapChart, ScatterChart } from "echarts/charts";
import {
  TooltipComponent,
  GridComponent,
  GraphicComponent,
  MarkLineComponent,
  GeoComponent,
} from "echarts/components";
import { LabelLayout } from "echarts/features";
import { SVGRenderer } from "echarts/renderers";

import { EDGE, INK, INK_2, PANEL, BLUE } from "./scales.ts";

echarts.use([
  BarChart,
  LineChart,
  MapChart,
  ScatterChart,
  TooltipComponent,
  GridComponent,
  GraphicComponent,
  MarkLineComponent,
  GeoComponent,
  LabelLayout,
  SVGRenderer,
]);

export { echarts };
export type { EChartsType };
export type EChartsOption = Parameters<EChartsType["setOption"]>[0];

export const FONT_SANS = "var(--font-golos), ui-sans-serif, system-ui, sans-serif";
export const FONT_MONO = "var(--font-plex-mono), ui-monospace, monospace";

/** Nothing in this product is set below 13 px, and a chart tick is no exception. */
export const MIN_FONT = 13;

/** #7E8C9C at 30 % — the gridline. ECharts cannot resolve a CSS color-mix(). */
const EDGE_30 = "rgba(126, 140, 156, 0.3)";

/**
 * The house theme. `Chart.tsx` merges it under every option, so a call site
 * supplies data and geometry only — the moment a route can set its own fonts,
 * animation or tooltip, the fourteen screens stop being one instrument.
 */
export function baseOption(): EChartsOption {
  const axis = {
    axisLine: { lineStyle: { color: EDGE, width: 1 } },
    axisTick: { lineStyle: { color: EDGE } },
    axisLabel: {
      color: INK_2,
      fontSize: MIN_FONT,
      // Axis values are numerals, and numerals are mono in every slot.
      fontFamily: FONT_MONO,
    },
    // <= 5 gridlines per axis, and only where a label explains them.
    splitNumber: 5,
    splitLine: { show: false, lineStyle: { color: EDGE_30, width: 1 } },
  };

  return {
    // A bar that grows from zero is the same lie as a number that counts from
    // zero (D11): charts appear at their final geometry.
    animation: false,
    aria: { enabled: true, decal: { show: true } },
    // No `title`: titles, sources and footnotes are DOM siblings so they can be
    // selected, translated, zoomed, read aloud and pasted into Word.
    legend: { show: false },
    textStyle: { fontFamily: FONT_SANS, fontSize: MIN_FONT, color: INK },
    tooltip: {
      confine: true,
      enterable: true,
      backgroundColor: PANEL,
      borderColor: EDGE,
      borderWidth: 1,
      padding: 8,
      textStyle: { color: INK, fontSize: MIN_FONT, fontFamily: FONT_SANS },
      extraCssText: "box-shadow:none;",
    },
    xAxis: axis,
    yAxis: axis,
  };
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/**
 * Deep-merges `o` over baseOption(). `Chart.tsx` applies it; do not call it
 * yourself.
 *
 * Two rules worth stating: the caller always wins on a scalar, and where the
 * base holds an object and the caller holds an ARRAY — two y-axes, say — the
 * base object is merged into each element, because otherwise a second axis
 * would silently forfeit the house axis styling and print 12 px labels in the
 * wrong ink.
 */
export function withBase(o: EChartsOption): EChartsOption {
  return merge(baseOption() as Record<string, unknown>, o as Record<string, unknown>) as EChartsOption;
}

function merge(
  base: Record<string, unknown>,
  over: Record<string, unknown>,
): Record<string, unknown> {
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(over)) {
    const b = out[k];
    if (isPlainObject(b) && isPlainObject(v)) {
      out[k] = merge(b, v);
    } else if (isPlainObject(b) && Array.isArray(v)) {
      out[k] = v.map((item) => (isPlainObject(item) ? merge(b, item) : item));
    } else if (v !== undefined) {
      out[k] = v;
    }
  }
  return out;
}

/**
 * The only two textures allowed on a data mark: 45°, 2 px stroke, 6 px pitch —
 * the same geometry the plain-SVG <SvgDefs> patterns use, so a hatched ECharts
 * bar and a hatched Штат чизғичи read as one thing.
 */
export const HATCH_BLUE = {
  symbol: "rect",
  color: BLUE,
  backgroundColor: PANEL,
  dashArrayX: [1, 0],
  dashArrayY: [2, 4],
  rotation: -Math.PI / 4,
  symbolSize: 1,
};

/** No data. Never a flat grey, never zero, never the bottom of the ramp. */
export const HATCH_EDGE = {
  symbol: "rect",
  color: EDGE,
  backgroundColor: PANEL,
  dashArrayX: [1, 0],
  dashArrayY: [2, 4],
  rotation: -Math.PI / 4,
  symbolSize: 1,
};
