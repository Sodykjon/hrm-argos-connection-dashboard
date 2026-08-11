import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  RAMP,
  INK,
  INK_2,
  EDGE,
  PANEL,
  BLUE,
  ALARM,
  TARGET,
  METRIC_SCALE,
  type MetricId,
  type RampClass,
  classOf,
  fillOf,
  labelInkOf,
  breaksOf,
  relativeRamp,
  spreadPp,
} from "../lib/scales.ts";

const METRICS: MetricId[] = [
  "ulanish",
  "toldirilish",
  "vrachTaminot",
  "pensiya5",
  "vakansiya",
  "pensiyaEhtiyoj",
];

// --- parity with the @theme block -------------------------------------------

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");

function cssToken(name: string): string | null {
  const m = new RegExp(`--${name}\\s*:\\s*(#[0-9a-fA-F]{3,8})`).exec(css);
  return m ? m[1].toUpperCase() : null;
}

// ECharts cannot resolve a CSS custom property, so the hexes are declared
// twice — which is exactly how the same value came to be painted two
// measurably different colours 40 px apart. Skipped, loudly, until wave 0
// replaces globals.css; it can never silently pass.
const tokensLanded = cssToken("color-ramp-1") !== null;
const skip = tokensLanded
  ? false
  : "app/globals.css still carries the pre-redesign dark theme — foundation-tokens (wave 0) has not landed";

test("the five ramp hexes equal the @theme block", { skip }, () => {
  for (let i = 0; i < RAMP.length; i++) {
    assert.equal(cssToken(`color-ramp-${i + 1}`), RAMP[i].toUpperCase());
  }
});

test("the meaning tokens equal the @theme block", { skip }, () => {
  const pairs: [string, string][] = [
    ["color-ink", INK],
    ["color-ink-2", INK_2],
    ["color-edge", EDGE],
    ["color-panel", PANEL],
    ["color-blue", BLUE],
    ["color-alarm", ALARM],
    ["color-target", TARGET],
  ];
  for (const [token, value] of pairs) {
    assert.equal(cssToken(token), value.toUpperCase(), token);
  }
});

test("the darkest ramp class is the blue itself", () => {
  // Class 5 and --color-blue are one colour by construction (L* 36); if they
  // drift, a bar and the polygon behind it stop agreeing.
  assert.equal(RAMP[4].toUpperCase(), BLUE.toUpperCase());
});

// --- the frozen breaks ------------------------------------------------------

test("the class breaks are the frozen ones, per metric", () => {
  // Never quantile, never Jenks, never re-fitted per snapshot: a classifier
  // that re-fits gives a unique solution per dataset and makes two dates
  // incomparable [enc-18].
  assert.deepEqual(METRIC_SCALE.ulanish, { regime: "absolute", breaks: [0.2, 0.4, 0.6, 0.8] });
  assert.deepEqual(METRIC_SCALE.toldirilish, { regime: "absolute", breaks: [0.2, 0.4, 0.6, 0.8] });
  assert.deepEqual(METRIC_SCALE.vrachTaminot, { regime: "absolute", breaks: [0.6, 0.7, 0.8, 0.9] });
  assert.deepEqual(METRIC_SCALE.pensiya5, { regime: "absolute", breaks: [0.15, 0.2, 0.25, 0.3] });
  assert.deepEqual(METRIC_SCALE.vakansiya, { regime: "relative" });
  assert.deepEqual(METRIC_SCALE.pensiyaEhtiyoj, { regime: "relative" });
});

test("every metric has exactly four breaks or none", () => {
  for (const m of METRICS) {
    const b = breaksOf(m);
    assert.ok(b.length === 4 || b.length === 0, m);
    if (b.length === 4) {
      for (let i = 1; i < b.length; i++) {
        assert.ok(b[i] > b[i - 1], `${m} breaks must ascend`);
      }
    }
  }
});

test("a relative metric has no break labels to print", () => {
  // RampKey prints the two observed endpoints instead — only the route can
  // format those, which is why RegionMap takes `endpoints`.
  assert.deepEqual(breaksOf("vakansiya"), []);
  assert.deepEqual(breaksOf("pensiyaEhtiyoj"), []);
});

test("breaksOf hands out a copy, not the frozen array", () => {
  const b = breaksOf("ulanish");
  b[0] = 0.99;
  assert.equal(breaksOf("ulanish")[0], 0.2);
});

// --- classOf: total, monotonic, never flipped -------------------------------

test("an absolute value lands in exactly one class, breaks belong upward", () => {
  assert.equal(classOf("ulanish", 0), 1);
  assert.equal(classOf("ulanish", 0.1999), 1);
  assert.equal(classOf("ulanish", 0.2), 2, "a break value is in the class above");
  assert.equal(classOf("ulanish", 0.4), 3);
  assert.equal(classOf("ulanish", 0.6), 4);
  assert.equal(classOf("ulanish", 0.8), 5);
  assert.equal(classOf("ulanish", 1), 5);
  // The observed connection spread, 20,6 % Самарқанд → 98,8 % Тошкент ш.
  assert.equal(classOf("ulanish", 0.206), 2);
  assert.equal(classOf("ulanish", 0.988), 5);
});

test("the doctor-coverage breaks class the observed range", () => {
  // 53,8 % Сирдарё → 91,3 % Андижон, breaks 60/70/80/90.
  assert.equal(classOf("vrachTaminot", 0.538), 1);
  assert.equal(classOf("vrachTaminot", 0.6), 2);
  assert.equal(classOf("vrachTaminot", 0.74), 3);
  assert.equal(classOf("vrachTaminot", 0.85), 4);
  assert.equal(classOf("vrachTaminot", 0.913), 5);
});

test("out-of-range values clamp instead of falling through", () => {
  for (const m of METRICS) {
    const ramp = { min: 0.02, max: 0.06 };
    assert.equal(classOf(m, -1, ramp), 1, m);
    assert.equal(classOf(m, 2, ramp), 5, m);
    // Overfill (таъминланиш 136,2 %) is never mapped, but a stray value must
    // still land somewhere rather than return undefined.
    assert.ok([1, 2, 3, 4, 5].includes(classOf(m, 1.362, ramp)), m);
  }
});

test("classOf is monotonic for every metric — the ramp never flips", () => {
  // Dark = more of the named quantity, always. Where more is worse (pension
  // exposure, vacancy) the panel title says so and the colour does not.
  const ramp = { min: 0, max: 1 };
  for (const m of METRICS) {
    let prev: RampClass = classOf(m, -0.5, ramp);
    for (let v = -0.5; v <= 1.5; v += 0.01) {
      const cls = classOf(m, v, ramp);
      assert.ok(cls >= prev, `${m} went backwards at ${v.toFixed(2)}`);
      prev = cls;
    }
    assert.equal(prev, 5, `${m} must reach the darkest class`);
  }
});

test("a relative metric spreads five classes over the observed range", () => {
  const ramp = relativeRamp([0.0212, 0.0364, 0.0498]);
  assert.equal(classOf("vakansiya", 0.0212, ramp), 1, "the observed minimum");
  assert.equal(classOf("vakansiya", 0.0498, ramp), 5, "the observed maximum");
  assert.equal(classOf("vakansiya", 0.0355, ramp), 3);
});

test("a relative metric without a ramp, or with a flat one, says so quietly", () => {
  // One class for every unit is the truth when nothing separates them; the
  // middle class states it without implying an order that is not there.
  assert.equal(classOf("vakansiya", 0.03), 3);
  assert.equal(classOf("vakansiya", 0.03, { min: 0.03, max: 0.03 }), 3);
});

test("a non-finite value never paints a dark polygon", () => {
  // No data is a hatch, drawn by the caller. A NaN here is an upstream bug and
  // must not read as «more of the quantity».
  assert.equal(classOf("ulanish", Number.NaN), 1);
  assert.equal(classOf("vakansiya", Number.NaN, { min: 0, max: 1 }), 1);
});

// --- fills and labels -------------------------------------------------------

test("fillOf is the ramp, in order", () => {
  for (let c = 1; c <= 5; c++) {
    assert.equal(fillOf(c as RampClass), RAMP[c - 1]);
  }
});

test("label ink flips where the fill gets dark enough to need it", () => {
  // Classes 1–3 carry ink at >= 6.26:1; 4–5 carry panel at >= 4.49:1.
  assert.equal(labelInkOf(1), INK);
  assert.equal(labelInkOf(3), INK);
  assert.equal(labelInkOf(4), PANEL);
  assert.equal(labelInkOf(5), PANEL);
});

// --- spread -----------------------------------------------------------------

test("relativeRamp is the observed min and max, ignoring holes", () => {
  assert.deepEqual(relativeRamp([0.3, 0.1, 0.2]), { min: 0.1, max: 0.3 });
  assert.deepEqual(relativeRamp([]), { min: 0, max: 0 });
  assert.deepEqual(relativeRamp([0.2, Number.NaN]), { min: 0.2, max: 0.2 });
});

test("spreadPp answers WhereBand's mapBelow question in points", () => {
  // 20,6 % → 98,8 % is 78,2 pp, so the connection map sits beside the list;
  // a vacancy spread of a couple of points puts it below (D8).
  assert.ok(Math.abs(spreadPp([0.206, 0.988]) - 78.2) < 1e-9);
  assert.ok(spreadPp([0.206, 0.988]) >= 15);
  assert.ok(spreadPp([0.0212, 0.0498]) < 15);
  assert.equal(spreadPp([]), 0);
});
