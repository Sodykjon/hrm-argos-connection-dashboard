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

// Palette lives in lib/palette.ts (server-safe module, no echarts import) and
// is re-exported here so client chart code keeps a single import site.
export { CHART_SERIES, CHART_SEQ, CHART_INK, STATUS } from "./palette";
