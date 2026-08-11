import { test } from "node:test";
import assert from "node:assert/strict";
import {
  NBSP,
  RULE_SCALE,
  fmtInt,
  fmtStavka,
  fmtPct,
  fmtPctOf,
  fmtSigned,
  fmtPp,
  fmtRatio,
  isNearlyUnchanged,
  toPct,
  pctWidth,
  fmtDate,
} from "../lib/format.ts";

// Every assertion below is a row of 00-design-system.md §5. This file is the
// one place a number becomes a string, so a regression here is invisible in
// review and visible on fourteen screens.

// --- the separator ----------------------------------------------------------

test("the thousands separator is U+00A0, pinned by codepoint", () => {
  // The pre-redesign file emitted U+202F (NARROW no-break space) while calling
  // the constant NBSP. CLDR/ICU gives U+00A0 for uz-Cyrl-UZ, uz-UZ and ru-RU
  // alike, and the two characters are indistinguishable in a diff — hence the
  // codepoint rather than a string comparison.
  assert.equal(NBSP.codePointAt(0), 0x00a0);
  assert.notEqual(NBSP.codePointAt(0), 0x202f, "U+202F is the old defect");
  assert.equal(NBSP.length, 1);
});

test("grouped output carries that exact character", () => {
  const s = fmtInt(3886);
  assert.equal(s, `3${NBSP}886`);
  assert.equal(s.codePointAt(1), 0x00a0);
  assert.equal(fmtInt(1234567).split("").filter((c) => c === NBSP).length, 2);
});

test("no formatter emits a plain space or a narrow one", () => {
  const samples = [
    fmtInt(101654),
    fmtStavka(101654.25),
    fmtPctOf(3, 14),
    fmtSigned(-1234.5),
    fmtRatio(1234.5),
  ];
  for (const s of samples) {
    assert.ok(!s.includes("\u0020"), `plain space in «${s}»`);
    assert.ok(!s.includes("\u202F"), `U+202F in «${s}»`);
  }
});

// --- rounding by context ----------------------------------------------------

test("head-counts, organisations and posts are whole numbers", () => {
  assert.equal(fmtInt(3886), `3${NBSP}886`);
  assert.equal(fmtInt(75252), `75${NBSP}252`);
  assert.equal(fmtInt(689089.4), `689${NBSP}089`);
  assert.equal(fmtInt(0), "0");
});

test("a negative count carries a real minus sign, not a hyphen", () => {
  assert.equal(fmtInt(-212), "−212");
  assert.equal(fmtInt(-0.2), "0", "a value that rounds to zero has no sign");
});

test("ставка is whole at >= 1 000 and one decimal below — never two", () => {
  assert.equal(fmtStavka(476029.55), `476${NBSP}030`);
  assert.equal(fmtStavka(101654.25), `101${NBSP}654`);
  assert.equal(fmtStavka(12123.25), `12${NBSP}123`);
  assert.equal(fmtStavka(860.75), "860,8");
  assert.equal(fmtStavka(3126.5), `3${NBSP}127`);
  for (const n of [476029.55, 860.75, 12123.25]) {
    assert.ok(!/,\d\d/.test(fmtStavka(n)), "two decimals on a ставка");
  }
});

test("the ставка identity /tarkib prints still reconciles after formatting", () => {
  // 12 123 declared vacant + 14 279 hidden = 26 402 = 101 654 − 75 252. The
  // adversarial review found this identity broken by one, because 12 123,25
  // had been rounded by hand to «12 124» in five specs.
  assert.equal(fmtStavka(12123.25), `12${NBSP}123`);
  assert.equal(fmtStavka(101654.25 - 75252), `26${NBSP}402`);
});

test("percentages: 0 decimals in a figure or a chip, 1 everywhere else", () => {
  assert.equal(fmtPct(0.6688, 0), "67%");
  assert.equal(fmtPct(0.6688, 1), "66,9%");
  assert.equal(fmtPct(0.74027, 0), "74%");
  assert.equal(fmtPct(0.74027, 1), "74,0%", "the trailing zero is kept");
  assert.equal(fmtPct(0.6688), "66,9%", "the default is the table grammar");
});

test("percentages use a decimal comma and bind % tight to the numeral", () => {
  // A deliberate deviation from CLDR's ru-RU form, taken so one formatter
  // serves both builds.
  assert.equal(fmtPct(0.538, 1), "53,8%");
  assert.ok(!fmtPct(0.538, 1).includes(" "));
  assert.ok(!fmtPct(0.538, 1).includes(NBSP));
});

test("a value below one keeps its leading zero", () => {
  assert.equal(fmtPct(0.008, 1), "0,8%");
  assert.equal(fmtPct(0.0004, 1), "0,0%", "and rounds to zero without a sign");
  assert.equal(fmtPct(-0.0004, 1), "0,0%");
});

test("a share with a denominator under 20 prints n / N, no percentage", () => {
  assert.equal(fmtPctOf(3, 14), `3${NBSP}/${NBSP}14`);
  assert.ok(!fmtPctOf(3, 14).includes("%"));
  assert.equal(fmtPctOf(0, 0), `0${NBSP}/${NBSP}0`, "and nothing divides by zero");
});

test("a share with a denominator under 100 prints whole percent only", () => {
  assert.equal(fmtPctOf(27, 50), "54%");
  assert.equal(fmtPctOf(27, 50, 1), "54%", "the caller cannot ask for a decimal");
  assert.equal(fmtPctOf(1, 99), "1%");
});

test("above 100 the caller's digits decide", () => {
  assert.equal(fmtPctOf(1012, 3886, 1), "26,0%");
  assert.equal(fmtPctOf(1012, 3886, 0), "26%");
});

// --- deltas -----------------------------------------------------------------

test("a delta carries an explicit sign in both directions", () => {
  assert.equal(fmtSigned(1.4), "+1,4");
  assert.equal(fmtSigned(-1.4), "−1,4");
  assert.equal(fmtSigned(-212, 0), "−212");
  assert.equal(fmtSigned(64467, 0), `+64${NBSP}467`);
});

test("a delta that rounds to zero asserts no direction", () => {
  // «+0,0» claims a movement the rounding has just destroyed.
  assert.equal(fmtSigned(0), "0,0");
  assert.equal(fmtSigned(-0.04, 1), "0,0");
  assert.equal(fmtSigned(0.4, 0), "0");
});

test("a percentage-point delta is signed and carries no % sign", () => {
  // The change between two percentages is «фоиз пункти», never «%» — the unit
  // word is the caller's, from S.ui.units.pp.
  assert.equal(fmtPp(1.4, 1), "+1,4");
  assert.equal(fmtPp(-1.4, 1), "−1,4");
  assert.ok(!fmtPp(1.4, 1).includes("%"));
});

test("a movement inside ±0,5 pp is not a movement", () => {
  assert.equal(isNearlyUnchanged(0.5), true, "the threshold itself is inside");
  assert.equal(isNearlyUnchanged(-0.5), true);
  assert.equal(isNearlyUnchanged(0.51), false);
  assert.equal(isNearlyUnchanged(-0.45), true);
  assert.equal(isNearlyUnchanged(33.1), false);
});

// --- ratios, chart numbers, CSS ---------------------------------------------

test("a ratio is one decimal at every magnitude, grouped above 999", () => {
  // readiness §3 open question 1 answers the edges so no route invents them. A
  // measured zero is «0,0»; "no data at this level" is the route's cellNone().
  assert.equal(fmtRatio(0), "0,0");
  assert.equal(fmtRatio(1.19), "1,2");
  assert.equal(fmtRatio(12.34), "12,3");
  assert.equal(fmtRatio(1234.5), `1${NBSP}234,5`);
});

test("toPct is numeric and never reaches the DOM", () => {
  assert.equal(toPct(0.6688), 66.9);
  assert.equal(toPct(0.6688, 0), 67);
  assert.equal(typeof toPct(0.5), "number");
});

test("pctWidth is a CSS length: full stop, never a comma", () => {
  assert.equal(pctWidth(0.74), "74%");
  assert.equal(pctWidth(0.7402), "74.02%");
  assert.ok(!pctWidth(0.7402).includes(","), "a comma makes the length invalid");
  assert.equal(pctWidth(-0.2), "0%", "a negative width is not a length");
  assert.equal(pctWidth(1.075), "107.5%", "overfill geometry is not clipped here");
  assert.equal(pctWidth(NaN), "0%");
});

// --- literals ---------------------------------------------------------------

test("the xl rule's scale labels are literals nobody rebuilds", () => {
  assert.deepEqual([...RULE_SCALE], ["0", "25%", "50%", "75%", "100%"]);
});

test("dates are dd.mm.yyyy and a malformed input is returned untouched", () => {
  assert.equal(fmtDate("2026-07-02"), "02.07.2026");
  assert.equal(fmtDate("2026-01-01T00:00:00Z"), "01.01.2026");
  assert.equal(fmtDate("нет даты"), "нет даты");
});
