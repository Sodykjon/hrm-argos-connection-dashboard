// ---------------------------------------------------------------------------
// «Терминал» (light) chart palette — server-safe: NO echarts import, so server
// components (CompositionStack etc.) can read the same constants without
// pulling the echarts bundle into the server graph. lib/echarts.ts re-exports
// everything here for client chart code.
//
// Validated with the dataviz palette validator on the #ffffff surface:
// categorical 5-slot passes (aqua/yellow/magenta sit under 3:1 contrast →
// relief rule: every chart ships direct labels or a table). Series colors are
// assigned in fixed order, never cycled. Status colors (ul/un/och) are
// reserved for connection state and always ship with a text label.
// ---------------------------------------------------------------------------
export const CHART_SERIES = [
  "#2a78d6", // 1 blue (= brand)
  "#eb6834", // 2 orange
  "#1baf7a", // 3 aqua-green
  "#eda100", // 4 yellow
  "#e87ba4", // 5 magenta
] as const;

// Sequential single-hue blue ramp on the LIGHT surface: LOW = light (recedes
// into the page), HIGH = dark (comes forward) — the reverse of the dark theme.
export const CHART_SEQ = [
  "#cde2fb", "#b7d3f6", "#9ec5f4", "#86b6ef", "#6da7ec",
  "#5598e7", "#3987e5", "#2a78d6", "#256abf", "#1c5cab",
  "#184f95", "#104281",
] as const;

// Chart chrome inks — text wears text tokens, never the series color.
export const CHART_INK = {
  text: "#4e6076",     // axis/legend labels (= ink-soft)
  strong: "#16233a",   // tooltip/value text (= ink)
  faint: "#7d8ca3",    // secondary labels (= ink-faint)
  grid: "#e3eaf3",     // gridlines (= line-soft)
  axis: "#cfd9e6",     // axis lines (= line)
  paper: "#f2f5f9",    // page background (segment gaps, enclave rings)
  tooltipBg: "#ffffff",
  tooltipBorder: "#cfd9e6",
  mapBorder: "#ffffff",   // region borders read as white hairlines on light ramps
  mapBase: "#e8edf4",     // regions with no data
  mapEmphasis: "#16233a", // hovered region outline
} as const;

// Status trio (light steps) for chart code that can't use CSS tokens.
export const STATUS = {
  ul: "#178a55",
  un: "#d64550",
  och: "#64748b",
  warn: "#b26f00",
} as const;
