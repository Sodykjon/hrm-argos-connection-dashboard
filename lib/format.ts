// The only place in the product where a number becomes a string
// (00-design-system.md §5, floor 30/34). A component that calls .toFixed(),
// .toLocaleString() or String(n) on a value that reaches the DOM is a defect —
// the rounding rules below are the reason, and they are contextual, so they
// cannot survive being re-derived at a call site.

import type { Lang } from "./i18n/index.ts";

/**
 * U+00A0 NO-BREAK SPACE — the thousands separator in both builds. CLDR/ICU
 * gives U+00A0 for uz-Cyrl-UZ, uz-UZ and ru-RU alike. The pre-redesign file
 * emitted U+202F (NARROW no-break space) while calling the constant NBSP;
 * tests/format.test.ts pins the codepoint so the two can never diverge again.
 */
export const NBSP = " ";

/**
 * U+2212 MINUS SIGN. A hyphen-minus is a hyphen at every type size and reads as
 * one beside tabular figures; the real minus is the same width as the plus it
 * has to align with in a delta column.
 */
const MINUS = "−";

/** The xl rule's scale labels. Literals, so no component builds them. */
export const RULE_SCALE: readonly [string, string, string, string, string] = [
  "0",
  "25%",
  "50%",
  "75%",
  "100%",
];

/** Groups the integer part: "476030" -> "476 030". */
function group(intPart: string): string {
  return intPart.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
}

/**
 * |n| at a fixed number of decimals, grouped, with the Uzbek decimal comma.
 * The sign is the caller's business — every signed formatter below decides it
 * from the ROUNDED value, so a −0,04 pp movement prints «0,0» and not «−0,0».
 */
function fixed(n: number, digits: number): string {
  const [i, d] = Math.abs(n).toFixed(digits).split(".");
  return d ? `${group(i)},${d}` : group(i);
}

/** Whole numbers: head-counts, organisations, posts. 3886 -> "3 886". */
export function fmtInt(n: number): string {
  const rounded = Math.round(n);
  // −0.2 rounds to -0, and -0 < 0 is false, so it prints «0» and not «−0».
  const sign = rounded < 0 ? MINUS : "";
  return sign + group(Math.abs(rounded).toString());
}

/**
 * Ставка is fractional by nature. Whole at >= 1 000, one decimal below,
 * NEVER two: 476029.55 -> "476 030" [enc-24]. The threshold is on the value,
 * not on the rounded output, so 999,96 prints "1 000,0" rather than silently
 * gaining a resolution the neighbouring rows do not have.
 */
export function fmtStavka(n: number): string {
  const sign = n < 0 ? MINUS : "";
  return sign + (Math.abs(n) >= 1000 ? fixed(n, 0) : fixed(n, 1));
}

/**
 * 0.6688 -> "66,9%". `digits` is decided by WHAT THE NUMBER IS, never by the
 * slot it lands in (00 §5, §13 item 27):
 *
 *   MEASUREMENT  -> 1. A figure, a sentence, a table cell, a ranked row, a
 *                   rule's value block, a benchmark marker label, a chip, a
 *                   fact basis — all the same, because a reader perceives
 *                   precision per quantity and two slots naming one quantity
 *                   at two precisions read as two different numbers. The
 *                   ministry's printed reports quote the one-decimal form.
 *   SCALE LABEL  -> 0. A map class break, a chart axis tick, the ruler's
 *                   0/25/50/75/100 % marks. These measure nothing; they are
 *                   the graduations a measurement is read against.
 *
 * The only other zero is `fmtPctOf`'s denominator floor below, which is a
 * statement about the measurement's own resolution, not about its slot.
 * `%` binds tight to the numeral in both languages — a deliberate deviation
 * from CLDR's ru-RU form, taken so one formatter serves both builds.
 */
export function fmtPct(value: number, digits: 0 | 1 = 1): string {
  const pct = value * 100;
  // A value that rounds to zero from below must not print «−0,0%».
  const sign = Number(pct.toFixed(digits)) < 0 ? MINUS : "";
  return `${sign}${fixed(pct, digits)}%`;
}

/**
 * A share with §5's denominator rules already applied:
 *   total < 20  -> "3 / 14"  — the percentage is suppressed [num-12]
 *   total < 100 -> "27%"     — whole percent only [num-13]
 *   otherwise   -> fmtPct(n / total, digits)
 *
 * The `total < 100` zero is NOT the slot rule §13 item 27 abolished: below 100
 * units one unit moves the share by more than a point, so the decimal would be
 * precision the measurement does not have. It is a property of the number, like
 * the one-decimal rule itself, and it survives.
 * The pair is joined with no-break spaces: «3 / 14» is one token to a reader
 * and must not break across a line. A total of 0 lands in the first branch, so
 * nothing here can divide by zero.
 */
export function fmtPctOf(n: number, total: number, digits: 0 | 1 = 1): string {
  if (total < 20) return `${fmtInt(n)}${NBSP}/${NBSP}${fmtInt(total)}`;
  if (total < 100) return fmtPct(n / total, 0);
  return fmtPct(n / total, digits);
}

/**
 * Explicit sign in both directions, computed from the value — never a "+"
 * hardcoded in a format string [num-18]. 1.4 -> "+1,4". A value that rounds to
 * zero carries no sign at all, because "+0,0" asserts a direction the rounding
 * has just destroyed.
 */
export function fmtSigned(n: number, digits: 0 | 1 = 1): string {
  const rounded = Number(n.toFixed(digits));
  const sign = rounded > 0 ? "+" : rounded < 0 ? MINUS : "";
  return sign + fixed(n, digits);
}

/**
 * A percentage-POINT delta. `pp` is already in points (1.4 = 1,4 пункт), and
 * the unit word — «фоиз пункти» / «п.п.», from `S.ui.units.pp` — is appended by
 * the caller, because a change between two percentages is never written with
 * «%» [num-19]. Signed like every other delta: this feeds `Benchmark.delta`,
 * where §5 requires the direction to be explicit. Where the caller wants a
 * magnitude ("100% гача X қолди") it passes Math.abs(pp).
 */
export function fmtPp(pp: number, digits: 0 | 1 = 1): string {
  return fmtSigned(pp, digits);
}

/**
 * A movement within ±0,5 pp is not a movement [num-20]. True here obliges the
 * caller to print «деярли ўзгармаган» with the threshold and to draw no arrow.
 */
export function isNearlyUnchanged(pp: number): boolean {
  return Math.abs(pp) <= 0.5;
}

/**
 * A ratio is neither a percentage nor a ставка: «1 ходимга ўртача ставка» is
 * 0,87 / 1,19 / 2,25. One decimal at every magnitude, grouped above 999, and a
 * measured 0 prints «0,0» — "no data at this level" is `cellNone()`, which is
 * the route's decision and not this function's (readiness §3, open question 1).
 */
export function fmtRatio(n: number): string {
  return (n < 0 ? MINUS : "") + fixed(n, 1);
}

/** 0.6688 -> 66.9. Numeric, for chart values only — never for the DOM. */
export function toPct(value: number, digits = 1): number {
  return Number((value * 100).toFixed(digits));
}

/**
 * CSS width for a bar: 0.74 -> "74%". A style value, never rendered as text —
 * hence the full stop: a CSS length with a decimal comma is invalid and would
 * collapse the bar to nothing. Negatives clamp to 0 (a negative width is not a
 * length); the upper end does not clamp, because the rule's overfill zone is
 * geometry past 100 % and clipping it is `ShtatRule`'s job, not the formatter's.
 */
export function pctWidth(fraction: number): string {
  if (!Number.isFinite(fraction)) return "0%";
  const pct = Math.max(0, fraction) * 100;
  return `${Math.round(pct * 100) / 100}%`;
}

/** "2026-07-02" -> "02.07.2026" */
export function fmtDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return iso;
  return `${m[3]}.${m[2]}.${m[1]}`;
}

/**
 * Relative time: "5 сония олдин" / "5 сек. назад".
 * Russian units are abbreviated on purpose — that sidesteps the 1 / 2-4 / 5+
 * plural forms without pulling in a plural library.
 */
export function fmtAgo(iso: string, nowMs: number, lang: Lang): string {
  const then = new Date(iso).getTime();
  if (isNaN(then)) return "";
  const s = Math.max(0, Math.floor((nowMs - then) / 1000));
  const ru = lang === "ru";
  if (s < 45) return ru ? `${s} сек. назад` : `${s} сония олдин`;
  const m = Math.floor(s / 60);
  if (m < 60) return ru ? `${m} мин. назад` : `${m} дақиқа олдин`;
  const h = Math.floor(m / 60);
  if (h < 24) return ru ? `${h} ч. назад` : `${h} соат олдин`;
  const d = Math.floor(h / 24);
  return ru ? `${d} дн. назад` : `${d} кун олдин`;
}

/** ISO timestamp -> "02.07.2026, 14:30" */
export function fmtDateTime(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return fmtDate(iso);
  const p = (n: number) => n.toString().padStart(2, "0");
  return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()}, ${p(
    d.getHours(),
  )}:${p(d.getMinutes())}`;
}

// DELETED: rampColor()  — colour comes from lib/scales.ts and nowhere else (D4).
// DELETED: statusMeta() — categorical colour does not exist in this product.
