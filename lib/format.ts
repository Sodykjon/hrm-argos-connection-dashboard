import type { Status } from "./types";
import { getStrings, type Lang } from "./i18n/index.ts";

const NBSP = " "; // narrow no-break space — thousands separator

/** 3886 -> "3 886" (deterministic on server & client) */
export function fmtInt(n: number): string {
  const s = Math.round(n).toString();
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
}

/** 0.6688 -> "66,9%"  (Uzbek decimal comma) */
export function fmtPct(value: number, digits = 1): string {
  const pct = (value * 100).toFixed(digits).replace(".", ",");
  return `${pct}%`;
}

/** 0.6688 -> 66.9 (number, for chart values) */
export function toPct(value: number, digits = 1): number {
  return Number((value * 100).toFixed(digits));
}

export interface StatusMeta {
  key: Status;
  label: string;
  color: string; // css var
  text: string; // tailwind text color class
  bg: string; // tailwind bg class
  softBg: string; // tailwind soft bg class
  dot: string; // tailwind bg class for dot
}

/** Status colours are fixed; only the labels follow the language. */
export function statusMeta(lang: Lang): Record<Status, StatusMeta> {
  const S = getStrings(lang);
  return {
    ulangan: {
      key: "ulangan",
      label: S.status.ulangan,
      color: "var(--color-ul)",
      text: "text-ul",
      bg: "bg-ul",
      softBg: "bg-ul-soft",
      dot: "bg-ul",
    },
    ulanmagan: {
      key: "ulanmagan",
      label: S.status.ulanmagan,
      color: "var(--color-un)",
      text: "text-un",
      bg: "bg-un",
      softBg: "bg-un-soft",
      dot: "bg-un",
    },
    ochirilgan: {
      key: "ochirilgan",
      label: S.status.ochirilganShort,
      color: "var(--color-och)",
      text: "text-och",
      bg: "bg-och",
      softBg: "bg-och-soft",
      dot: "bg-och",
    },
  };
}

/**
 * rampColor over a narrowed domain [lo, 1]: values at or below `lo` are red.
 * Used where every region sits in the top band (90–100%) and a 0–100 ramp
 * paints them all the same green.
 */
export function rampColorIn(pct: number, lo: number): string {
  return rampColor(lo >= 1 ? pct : (pct - lo) / (1 - lo));
}

/** color ramp for the map / ranking: red (low) -> amber -> green (high) */
export function rampColor(pct: number): string {
  // pct in [0,1]
  const stops: Array<[number, [number, number, number]]> = [
    [0.0, [0xc4, 0x55, 0x3f]], // red (muted)
    [0.5, [0xd4, 0xa0, 0x3a]], // amber (muted)
    [0.75, [0x9b, 0xbf, 0x5a]], // yellow-green (muted)
    [1.0, [0x2e, 0x8a, 0x5f]], // green (muted)
  ];
  const p = Math.max(0, Math.min(1, pct));
  for (let i = 0; i < stops.length - 1; i++) {
    const [a, ca] = stops[i];
    const [b, cb] = stops[i + 1];
    if (p >= a && p <= b) {
      const t = (p - a) / (b - a);
      const c = ca.map((v, k) => Math.round(v + (cb[k] - v) * t));
      return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
    }
  }
  return "rgb(16,160,109)";
}

/**
 * Piecewise-linear sample of a hex-stop ramp at t ∈ [0,1]. Used by the
 * single-hue sequential ramps on the analytics pages (pensiya amber,
 * vakansiya coral, tarkib blue): one hue for magnitude, so lightness — not a
 * rainbow — carries the value.
 */
export function lerpRamp(stops: readonly string[], t: number): string {
  const x = Math.max(0, Math.min(1, t)) * (stops.length - 1);
  const i = Math.min(stops.length - 2, Math.floor(x));
  const f = x - i;
  const hex = (c: string) => [1, 3, 5].map((p) => parseInt(c.slice(p, p + 2), 16));
  const [a, b] = [hex(stops[i]), hex(stops[i + 1])];
  const mix = a.map((v, k) => Math.round(v + (b[k] - v) * f));
  return `#${mix.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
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
