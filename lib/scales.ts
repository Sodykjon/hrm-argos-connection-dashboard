// The single definition of every scale in the product (00-design-system.md §4).
//
// Two things live here and nowhere else: the hexes, because ECharts cannot
// resolve a CSS custom property and a second copy of a colour is how the same
// value came to be painted two measurably different colours 40 px apart; and
// the class breaks, which are FROZEN per metric — never quantile, never Jenks,
// never re-fitted per snapshot, because a classifier that re-fits produces a
// unique solution per dataset and makes two dates incomparable [enc-18].
//
// tests/scales.test.ts asserts the hexes equal the @theme block in
// app/globals.css, so the two can never drift.

export type MetricId =
  | "ulanish"
  | "toldirilish"
  | "vrachTaminot"
  | "pensiya5"
  | "vakansiya"
  | "pensiyaEhtiyoj";

export type RampClass = 1 | 2 | 3 | 4 | 5;

/** Sequential ramp: tints of --color-blue at equal CIE L* steps of 14. */
export const RAMP: readonly [string, string, string, string, string] = [
  "#E1E9F2", // L* 92 — ink label
  "#AEC3DD", // L* 78 — ink label
  "#7B9EC8", // L* 64 — ink label
  "#4979B4", // L* 50 — panel label
  "#15539E", // L* 36 — panel label (= --color-blue)
];

export const INK = "#0E1B2A";
export const INK_2 = "#4C5D72";
export const EDGE = "#7E8C9C";
export const PANEL = "#FFFFFF";
export const BLUE = "#15539E";
export const ALARM = "#B3261E";
export const TARGET = "#17643B";

export interface RelativeRamp {
  min: number;
  max: number;
}

export type MetricScale =
  | { regime: "absolute"; breaks: [number, number, number, number] } // fractions 0..1
  | { regime: "relative" };

/**
 * Absolute wherever the metric is a 0–100 % share with a defined meaning AND
 * the observed national spread is >= 15 pp; relative below that, where the key
 * must print both observed endpoints and «Шкала нисбий» and the map goes below
 * the list.
 *
 * `Умумий таъминланиш` deliberately has no id: it has a meaningful midpoint at
 * 100 % and would need a diverging scheme, i.e. a second hue, which D4 forbids.
 * The Штат чизғичи already shows overfill natively.
 */
export const METRIC_SCALE: Record<MetricId, MetricScale> = {
  ulanish: { regime: "absolute", breaks: [0.2, 0.4, 0.6, 0.8] },
  toldirilish: { regime: "absolute", breaks: [0.2, 0.4, 0.6, 0.8] },
  vrachTaminot: { regime: "absolute", breaks: [0.6, 0.7, 0.8, 0.9] },
  pensiya5: { regime: "absolute", breaks: [0.15, 0.2, 0.25, 0.3] },
  vakansiya: { regime: "relative" },
  // Kadrlar pension exposure is a different measurement from tarkib's 5-year
  // risk: national 13,60 % against 20,4 %, so pensiya5's absolute breaks would
  // put every region in the palest class on the screen whose job is to alarm
  // (10-route-pensiya.md §11 request 1).
  pensiyaEhtiyoj: { regime: "relative" },
};

/**
 * Observed spread for a relative metric, over the values that will be drawn —
 * geographic rows only, since a central group is not on the map. Ignored for an
 * absolute metric.
 */
export function relativeRamp(values: number[]): RelativeRamp {
  const finite = values.filter((v) => Number.isFinite(v));
  if (finite.length === 0) return { min: 0, max: 0 };
  return { min: Math.min(...finite), max: Math.max(...finite) };
}

/**
 * Monotonic in value, ALWAYS: dark = more of the named quantity, never "good".
 * Where more is worse (pension exposure, vacancy) the panel title says so in
 * words and the colour does not — this is what kills the defect where one green
 * meant «уланган», «low completion», «low pension risk» and «high vacancy» on
 * four screens.
 *
 * Total by construction: a value below the first break clamps to class 1, a
 * value at or above the last break clamps to class 5, and a break value itself
 * belongs to the class above it (>= 0.20 is class 2), so no real number falls
 * through. `null` never arrives here — no data is a hatch, drawn by the caller,
 * and a non-finite number is an upstream bug that must not paint a dark
 * polygon, so it takes the lowest class.
 */
export function classOf(
  metric: MetricId,
  value: number,
  ramp?: RelativeRamp,
): RampClass {
  if (!Number.isFinite(value)) return 1;
  const scale = METRIC_SCALE[metric];

  if (scale.regime === "absolute") {
    const b = scale.breaks;
    if (value < b[0]) return 1;
    if (value < b[1]) return 2;
    if (value < b[2]) return 3;
    if (value < b[3]) return 4;
    return 5;
  }

  // Relative: five equal intervals over the observed spread. Without a ramp, or
  // on a flat spread, every unit is in the same class — which is the truth, and
  // the middle class says it without implying an order that is not there.
  if (!ramp) return 3;
  const span = ramp.max - ramp.min;
  if (span <= 0) return 3;
  const t = (value - ramp.min) / span;
  if (t <= 0) return 1;
  if (t >= 1) return 5;
  return (Math.floor(t * 5) + 1) as RampClass;
}

export function fillOf(cls: RampClass): string {
  return RAMP[cls - 1];
}

/** Classes 1–3 carry ink at >= 6.26:1; 4–5 carry panel at >= 4.49:1. */
export function labelInkOf(cls: RampClass): string {
  return cls <= 3 ? INK : PANEL;
}

/**
 * Class-break values for the key, as fractions; [] when relative — the key
 * prints the two observed endpoints instead, which only the route can format.
 */
export function breaksOf(metric: MetricId): number[] {
  const scale = METRIC_SCALE[metric];
  return scale.regime === "absolute" ? [...scale.breaks] : [];
}

/**
 * Observed spread in percentage points, from fractions: 0.206..0.988 -> 78.2.
 * Feeds WhereBand's `mapBelow` (D8) — below 15 pp the map goes under the list.
 */
export function spreadPp(values: number[]): number {
  const { min, max } = relativeRamp(values);
  return (max - min) * 100;
}
