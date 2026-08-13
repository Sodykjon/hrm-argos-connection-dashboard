// Tree-shaken ECharts build — only the pieces the dashboard uses.
import * as echarts from "echarts/core";
import type { EChartsType } from "echarts/core";
import { BarChart, LineChart, PieChart, MapChart, ScatterChart } from "echarts/charts";
import {
  TooltipComponent,
  VisualMapComponent,
  GridComponent,
  LegendComponent,
  GraphicComponent,
  MarkLineComponent,
  GeoComponent,
} from "echarts/components";
import { LabelLayout } from "echarts/features";
import { CanvasRenderer } from "echarts/renderers";

echarts.use([
  BarChart,
  LineChart,
  PieChart,
  MapChart,
  ScatterChart,
  TooltipComponent,
  VisualMapComponent,
  GridComponent,
  LegendComponent,
  GraphicComponent,
  MarkLineComponent,
  GeoComponent,
  LabelLayout,
  CanvasRenderer,
]);

export { echarts };
export type { EChartsType };
export type EChartsOption = Parameters<EChartsType["setOption"]>[0];

// shared visual constants
export const FONT_SANS =
  'var(--font-golos), ui-sans-serif, system-ui, sans-serif';
export const FONT_MONO =
  'var(--font-plex-mono), ui-monospace, monospace';

// ---------------------------------------------------------------------------
// «Терминал» chart palette — CVD-validated on the #0B1220 surface.
// Series colors come ONLY from here, assigned in fixed order, never cycled.
// Status colors (ul/un/och) are reserved for connection state and must always
// ship with a text label — never color alone.
// ---------------------------------------------------------------------------
export const CHART_SERIES = [
  "#3987e5", // 1 blue (= brand)
  "#d95926", // 2 orange
  "#199e70", // 3 aqua-green
  "#c98500", // 4 yellow
  "#d55181", // 5 magenta
] as const;

// Sequential single-hue blue ramp for choropleths/heatmaps on the dark
// surface: LOW = dark (recedes into the page), HIGH = light (comes forward).
export const CHART_SEQ = [
  "#0d366b", "#104281", "#184f95", "#1c5cab", "#256abf",
  "#2a78d6", "#3987e5", "#5598e7", "#6da7ec", "#86b6ef",
  "#9ec5f4", "#cde2fb",
] as const;

// Chart chrome inks — text wears text tokens, never the series color.
export const CHART_INK = {
  text: "#9fb2ce",   // axis/legend labels (= ink-soft)
  faint: "#66799a",  // secondary labels (= ink-faint)
  grid: "#1a2b45",   // gridlines (= line-soft)
  axis: "#23395a",   // axis lines (= line)
  tooltipBg: "#16253d",
  tooltipBorder: "#23395a",
} as const;
