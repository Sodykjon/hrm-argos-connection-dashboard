import type { ReactElement } from "react";
import { RULE_SCALE, pctWidth } from "@/lib/format";

// «Штат чизғичи» — the product's one instrument (00-design-system.md §3).
// It shows an establishment, how much of it is occupied, and the hole. It is the
// only bar in the product that means "filled versus vacant", and it appears at
// national, regional, district, specialty and table-cell scale without changing
// a single rule.
//
// Dual on purpose: it renders inside a server page (Band 1), inside a client
// DataTable cell and inside a client RankedList row. It has no state and no
// strings of its own, so a client directive here would drag every route's Band 1
// into the client bundle for nothing.
//
// Plain SVG rather than ECharts (§9): cheap enough for a 1 721-row table, and —
// the reason that matters — identical on the server, so the JavaScript-disabled
// screenshot that is floor 18 shows the real geometry rather than a collapsed
// box. Colours are Tailwind fill-/stroke- utilities rather than presentation
// attributes carrying var(), so every mark resolves through the same token
// pipeline as the rest of the product and no hex can enter this file (D4).

export type RuleSize = "xl" | "md" | "sm";

export interface ShtatRuleProps {
  /** The establishment = the track = 100 % of the allotted width. */
  shtat: number;
  /**
   * Occupied. May exceed `shtat` — that is ўриндошлик and draws the hatched
   * overflow zone past the ink 100 % rule. `null` = «Маълумот йўқ»: the whole
   * track is hatched in --color-edge and the value block shows «—».
   */
  band: number | null;
  size?: RuleSize;
  /**
   * Benchmark position as a share of `shtat`. **MUST NOT be 1** (floor 38): at 1
   * the marker is a second 2 px ink vertical on top of the 100 % rule at the
   * same x — one line drawn twice. Where the target is 100 %, the 100 % rule IS
   * the marker: pass `targetMet` instead and carry the target's words and date
   * in the finding sentence and `OrderBand.deadline`.
   */
  benchmark?: number;
  /** Printed above the marker at `micro`, already formatted. Requires `benchmark`. */
  benchmarkLabel?: string;
  /**
   * true => the target is met. The benchmark marker turns --color-target; when
   * there is no marker (the target was 100 %) the 100 % rule itself turns.
   * Never fills the bar — green is not a quantity.
   */
  targetMet?: boolean;
  /**
   * The share, already formatted: «74,0%» or «—». Required at every size.
   * ONE decimal — this is a value block, not a figure (00 §5). At `xl` it is not
   * painted: `Verdict`'s <Figure size="xl"> is the value block, and `valueText`
   * feeds the `title` attribute and the sr-only sentence. At `sm` it feeds the
   * `title` only.
   */
  valueText: string;
  /**
   * `md` only, default true. Pass `false` where the rule sits inside a container
   * that prints the share itself — a `RankedList` row or a `DataTable` cell —
   * so the same percentage is not painted twice 40 px apart. This is the `xl`
   * principle applied one size down (00 §3, §13 item 24): the rule draws its own
   * value block only when nothing else on the row does. `valueText` stays required
   * either way — it feeds the `title` attribute and the sr-only sentence.
   */
  valueBlock?: boolean;
  /** «врачлар 75 252 нафар · қопланмаган 26 402 ставка» — xl and md only. */
  countsText?: string;
  /**
   * sr-only sentence from S.ui.rule.alt(...). OMIT inside a DataTable: the
   * adjacent numeric columns already say it and every row would read twice.
   */
  alt?: string;
  className?: string;
}

/** Track height and tick rises, by size (00 §3). */
const GEOM = {
  xl: { h: 40, post: 5, quarter: 3, ticks: true, scale: true },
  md: { h: 20, post: 5, quarter: 3, ticks: true, scale: false },
  // A table cell draws the 100 % rule and the marker only: at 8 px a tick is
  // noise, and the cell's neighbours already carry the counts.
  sm: { h: 8, post: 0, quarter: 0, ticks: false, scale: false },
} as const;

/** The overflow zone never exceeds a quarter of the track (00 §3). */
const MAX_OVERFLOW = 0.25;

interface Tick {
  at: number;
  /** false = a quarter-ставка tick, which rises 3 px instead of 5. */
  post: boolean;
}

/**
 * The resolution rule. A post is divisible into quarter-ставка, so at small N
 * the vacancy is literally countable and the ticks say so; at large N it is not,
 * and the instrument does not pretend otherwise by drawing posts nobody can
 * count. Tenths above 40 posts, integer posts at or below 40, quarter-posts as
 * well at or below 12.
 */
function ticksOf(shtat: number): Tick[] {
  const out: Tick[] = [];
  if (!Number.isFinite(shtat) || shtat <= 0) return out;

  if (shtat <= 12) {
    for (let k = 1; k < Math.ceil(shtat) * 4; k++) {
      const at = k / 4 / shtat;
      if (at >= 1) break;
      out.push({ at, post: k % 4 === 0 });
    }
    return out;
  }

  if (shtat <= 40) {
    for (let i = 1; i < Math.ceil(shtat); i++) {
      const at = i / shtat;
      if (at >= 1) break;
      out.push({ at, post: true });
    }
    return out;
  }

  for (let i = 1; i < 10; i++) out.push({ at: i / 10, post: true });
  return out;
}

export function ShtatRule({
  shtat,
  band,
  size = "md",
  benchmark,
  benchmarkLabel,
  targetMet,
  valueText,
  valueBlock = true,
  countsText,
  alt,
  className,
}: ShtatRuleProps): ReactElement {
  const g = GEOM[size];
  // The value block exists at `md` alone, and only when the container is not
  // already printing the share (00 §3): at `xl` Verdict's <Figure> is the value
  // block, at `sm` it is the adjacent numeric column, and inside a ranked row it
  // is the row's own value column.
  const paintsValue = size === "md" && valueBlock;

  if (process.env.NODE_ENV !== "production" && benchmark === 1) {
    // Floor 38. The marker and the 100 % rule would occupy the same x, so the
    // 2 px ink vertical is painted twice and the reader is told once.
    console.warn(
      "ShtatRule: benchmark === 1 draws a second ink vertical on top of the 100 % rule. Pass targetMet instead (00 §3).",
    );
  }

  // A non-positive or non-finite establishment cannot be divided into anything,
  // so it is the same state as an unknown band: hatched, never zero-length.
  const known = band !== null && Number.isFinite(shtat) && shtat > 0;
  const ratio = known ? (band as number) / shtat : 0;

  // Overfill past the 100 % rule, clipped at a quarter of the track. The clip is
  // why the exact value is always printed: past 125 % the geometry stops moving.
  const overflow = known ? Math.min(Math.max(ratio - 1, 0), MAX_OVERFLOW) : 0;
  const clipped = known && ratio - 1 > MAX_OVERFLOW;

  // The whole instrument occupies its allotted width whether or not it overflows
  // — a rule that grew past its column would break a table cell and the fixed
  // 96 px `sm` geometry. So the TRACK shrinks to make room for the zone and the
  // drawn extent stays constant, exactly as 00 §3's ASCII draws it: the filled
  // and the overfilled rule are the same total width.
  const track = 1 / (1 + overflow);
  const fillEnd = Math.min(ratio, 1) * track;

  const ticks = known && g.ticks ? ticksOf(shtat) : [];

  // Vertical budget: 3 px of marker overshoot top and bottom, a micro line above
  // for the marker's value, a micro line below for the xl scale. All of it is
  // reserved in the server HTML, so nothing reflows (CLS budget 0.0).
  const overshoot = benchmark !== undefined ? 3 : 0;
  const labelPad = benchmark !== undefined && benchmarkLabel ? 16 : 0;
  const top = labelPad + overshoot;
  const height = top + g.h + overshoot + (g.scale ? 18 : 0);

  // The 100 % rule is the right-hand track border. It turns --color-target only
  // when the stated target was 100 % and is met, in which case there is no
  // separate marker to turn (00 §3, floor 38).
  const ruleInk =
    targetMet && benchmark === undefined ? "fill-target" : "fill-ink";
  const markerInk = targetMet ? "fill-target" : "fill-ink";

  // A table cell sits on white, so its track needs the paper ground to read as a
  // track at all; everywhere else the track sits on paper and is white (00 §4).
  const trackGround = size === "sm" ? "fill-paper" : "fill-panel";

  const markerAt = benchmark !== undefined ? benchmark * track : 0;
  const markerAnchor =
    markerAt < 0.1 ? "start" : markerAt > 0.9 ? "end" : "middle";

  return (
    <span
      // The trailing space before the interpolation is deliberate: Tailwind's
      // scanner drops a class token glued to `${`, and the utility then silently
      // never reaches the stylesheet.
      className={`@container/rule block ${className ?? ""}`}
      // Wherever the rule does not paint its own value — xl (Verdict's <Figure>),
      // sm (the next column), md inside a row that prints it — the title is where
      // the exact share stays reachable on the instrument itself.
      title={paintsValue ? undefined : valueText}
    >
      <span
        className={
          size === "md"
            ? "flex items-center gap-3"
            : size === "sm"
              ? "block w-24"
              : "block"
        }
      >
        <svg
          aria-hidden="true"
          focusable="false"
          height={height}
          width={size === "sm" ? 96 : undefined}
          shapeRendering="crispEdges"
          // Below 96 px of available width the track is not drawn and the number
          // stands alone (00 §3): a rule squeezed under 96 px encodes a length
          // nobody can compare, which is worse than no rule at all.
          className={
            size === "sm"
              ? "hidden @min-[96px]/rule:block"
              : "hidden w-full min-w-0 flex-1 @min-[96px]/rule:block"
          }
        >
          {/* Track ground. Radius 0 — a ruler is not a pill, and square ends make
              the 100 % edge a readable line. «Маълумот йўқ» hatches the whole
              track: never 0, never the bottom of a ramp [enc-28, num-15]. */}
          <rect
            x="0"
            y={top}
            width={pctWidth(track)}
            height={g.h}
            className={known ? trackGround : undefined}
            fill={known ? undefined : "url(#hatch-edge)"}
          />

          {/* Fill: what exists. Vacancy is the unpainted remainder — never a
              second colour (D4). */}
          {known && fillEnd > 0 && (
            <rect
              x="0"
              y={top + 1}
              width={pctWidth(fillEnd)}
              height={g.h - 2}
              className="fill-blue"
            />
          )}

          {/* Ticks rise from the bottom inner edge; the majors at 25 / 50 / 75 %
              run the full height and survive the resolution rule, because they
              are the scale, not the posts. */}
          {ticks.map((t) => (
            <rect
              key={`t${t.at}`}
              x={pctWidth(t.at * track)}
              y={top + g.h - 1 - (t.post ? g.post : g.quarter)}
              width="1"
              height={t.post ? g.post : g.quarter}
              className="fill-edge"
            />
          ))}
          {g.ticks &&
            known &&
            [0.25, 0.5, 0.75].map((m) => (
              <rect
                key={`m${m}`}
                x={pctWidth(m * track)}
                y={top + 1}
                width="1"
                height={g.h - 2}
                className="fill-edge"
              />
            ))}

          {/* Ўриндошлик: panel ground under a 45° blue hatch with a 1 px blue
              border, past the ink rule. Pattern first, position second, never
              hue — it must survive greyscale and a colour-blind reader
              [enc-22, a11y-7]. It is a warning, not an achievement: one person
              covering more than one post. */}
          {overflow > 0 && (
            <>
              <rect
                x={pctWidth(track)}
                y={top}
                width={pctWidth(1 - track)}
                height={g.h}
                className="fill-panel"
              />
              <rect
                x={pctWidth(track)}
                y={top}
                width={pctWidth(1 - track)}
                height={g.h}
                fill="url(#hatch-blue)"
              />
              <rect
                x={pctWidth(track)}
                y={top}
                width={pctWidth(1 - track)}
                height={g.h}
                fill="none"
                strokeWidth="1"
                className="stroke-blue"
              />
            </>
          )}

          {/* Track border, drawn after the fill and the hatch so the hairline
              stays visible through both. */}
          <rect x="0" y={top} width="1" height={g.h} className="fill-edge" />
          <rect
            x="0"
            y={top}
            width={pctWidth(track)}
            height="1"
            className="fill-edge"
          />
          <rect
            x="0"
            y={top + g.h - 1}
            width={pctWidth(track)}
            height="1"
            className="fill-edge"
          />

          {/* The 100 % rule: 2 px ink, the right-hand track border, and it stays
              visible through the overfill hatch because it is painted after it. */}
          <rect
            x={pctWidth(track)}
            y={top}
            width="2"
            height={g.h}
            transform="translate(-2,0)"
            className={ruleInk}
          />

          {/* The bullet-graph comparative measure [enc-26] — the only way a
              target is drawn — overshooting the track by 3 px each way. */}
          {benchmark !== undefined && (
            <rect
              x={pctWidth(markerAt)}
              y={top - 3}
              width="2"
              height={g.h + 6}
              transform="translate(-1,0)"
              className={markerInk}
            />
          )}
          {benchmark !== undefined && benchmarkLabel && (
            <text
              x={pctWidth(markerAt)}
              y={labelPad - 4}
              textAnchor={markerAnchor}
              className={`num text-micro ${markerInk}`}
            >
              {benchmarkLabel}
            </text>
          )}

          {/* Past 125 % the zone stops growing and says so. The exact value is
              always printed — by Verdict at xl, by the value block at md, by the
              adjacent column at sm. */}
          {clipped && size !== "sm" && (
            <text
              x="100%"
              y={top + g.h / 2}
              transform="translate(-3,0)"
              textAnchor="end"
              dominantBaseline="central"
              className="fill-ink text-micro"
            >
              »
            </text>
          )}

          {/* The xl scale, labelled from RULE_SCALE so no component builds it. */}
          {g.scale &&
            RULE_SCALE.map((s, i) => (
              <text
                key={s}
                x={pctWidth((i / 4) * track)}
                y={top + g.h + overshoot + 13}
                textAnchor={i === 0 ? "start" : i === 4 ? "end" : "middle"}
                className="num fill-ink-2 text-micro"
              >
                {s}
              </text>
            ))}
        </svg>

        {/* At xl the value block is NOT drawn: Verdict renders <Figure size="xl">
            above the track and that numeral is the value block. Painting one here
            would put two 44 px numerals of one quantity on one screen, breaching
            D2 and "exactly one figure-xl per route" (00 §13, consequential 1).
            At sm the value is the adjacent numeric column, not something inside
            the cell. At md the same test applies one size down: `valueBlock`
            is false wherever the row or the cell already prints the share, so it
            is never printed twice a few pixels apart (00 §13 item 24). */}
        {paintsValue && (
          <span className="num shrink-0 text-label">{valueText}</span>
        )}
      </span>

      {countsText && size !== "sm" && (
        <span className="mt-2 block text-micro text-ink-2">{countsText}</span>
      )}

      {/* The formal text alternative. Omitted inside a DataTable, where the
          adjacent numeric columns already carry it and every row would otherwise
          be read twice (00 §3). */}
      {alt && <span className="sr-only">{alt}</span>}
    </span>
  );
}
