"use client";

// The unified ranked board (21-components §1.18). Replaces NationalBoard,
// CompletionBoard, TarkibBoard, VakansiyaBoard and PensionBoard — the same
// object built five times.
//
// It is client because it holds one half of the two-way hover linkage with the
// map, which is state. Everything else about it is server-rendered markup: the
// rows, the lengths, the numbers and the links all exist with JavaScript off,
// because this list — not the map — is the decision object and the map's
// formal text alternative (D8).

import Link from "next/link";
import { pctWidth } from "@/lib/format";
import { useS } from "@/lib/i18n/client";
import { ShtatRule } from "@/components/ui/ShtatRule";
import { useRegionHover } from "@/components/ui/region-hover";

export interface RankedItem {
  /** Canonical Uzbek-Cyrillic region key — matches the map and lib/regions. */
  name: string;
  /** Display label: regionLabel(name, lang), computed by the route. */
  label: string;
  /**
   * Where the row goes. Optional only for an `offMap` group that has no page
   * of its own (99-readiness §3 open question 3, default taken): an absent
   * href renders a non-interactive row rather than a broken slug.
   */
  href?: string;
  /** 0..1 for geometry; null renders «маълумот йўқ» with a hatched bar. */
  value: number | null;
  /** Already formatted: «53,8%» or «—». */
  valueText: string;
  /** The absolute count behind the share, already formatted. Required. */
  countText: string;
  /**
   * Establishment geometry. When present the row draws an `md` ShtatRule
   * instead of a plain bar. Use it wherever the metric IS band ÷ shtat.
   */
  rule?: { shtat: number; band: number | null; benchmark?: number } | null;
  /** The ≤3 worst rows. Draws a 2 px --color-alarm left rule + sr-only word. */
  flag?: boolean;
  /** Non-geographic group: excluded from the map, gets the offMapHint. */
  offMap?: boolean;
}

export interface RankedListProps {
  /** The map's aria-describedby target. Required. */
  id: string;
  /** ALREADY SORTED worst-first by the route. The list never re-sorts. */
  items: RankedItem[];
  /**
   * Bar denominator for non-rule rows. 1 = a share metric on a 0–100 axis, so a
   * full bar means full.
   */
  axisMax?: number;
  /**
   * Bar origin. Negative ONLY where the ranked quantity is a signed change
   * (a Δpp): the track then draws a zero baseline inside itself and negative
   * bars run left of it.
   */
  axisMin?: number;
  /** «Шкала нисбий …» — required whenever axisMax !== 1 or axisMin !== 0. */
  axisNote?: string;
  /**
   * Why the `flag` rows are flagged, when it is NOT "the worst three rows".
   * Required whenever a flagged row is not among the first three, because a red
   * rule on row 4 otherwise contradicts what the same mark means elsewhere.
   */
  flagNote?: string;
  /** S.overview.republicHint — shown on offMap rows. */
  offMapHint?: string;
  className?: string;
}

export function RankedList({
  id,
  items,
  axisMax = 1,
  axisMin = 0,
  axisNote,
  flagNote,
  offMapHint,
  className,
}: RankedListProps): React.ReactElement {
  const S = useS();
  const { active, setActive } = useRegionHover();

  if (process.env.NODE_ENV !== "production") {
    if ((axisMax !== 1 || axisMin !== 0) && !axisNote) {
      console.warn(
        `RankedList "${id}": a relative scale (axisMin ${axisMin}, axisMax ${axisMax}) must carry axisNote (floor 42's sibling rule, 21-components §1.18).`,
      );
    }
    if (items.some((it, i) => it.flag && i > 2) && !flagNote) {
      console.warn(
        `RankedList "${id}": a flagged row outside the first three requires flagNote (floor 42).`,
      );
    }
  }

  const span = axisMax - axisMin;
  /** Where 0 falls inside the track. 0 for the ordinary 0..1 case. */
  const originT = span > 0 ? (0 - axisMin) / span : 0;

  return (
    <div className={className}>
      <ol id={id} className="flex flex-col">
        {items.map((it, i) => {
          const isActive = active === it.name;
          const inner = (
            <>
              <span className="num w-5 shrink-0 text-right text-micro text-ink-2">
                {/* The rank is the row's position, which the route has already
                    decided by sorting; it is an index, not a measurement. */}
                {i + 1}
              </span>
              {/* The identifying zone: the only flexible column on the row, so
                  every fixed column beside it is sized to its own content and the
                  remainder belongs to the name. */}
              <span className="min-w-0 flex-1">
                {/* The label is the row's primary key and is NEVER end-truncated
                    — «Тош…» is ambiguous between Тошкент вилояти and Тошкент
                    шаҳри, and both are rows on this very list. It wraps to a
                    second line instead, with the full string on `title`, which is
                    §6's identifying-column rule applied to the board. These are
                    official names: there is no abbreviation scheme. */}
                <span className="block text-label text-ink" title={it.label}>
                  {it.label}
                </span>
                {it.offMap && offMapHint ? (
                  <span className="block text-micro text-ink-2">
                    {offMapHint}
                  </span>
                ) : null}
                {/* The denominator sits under the label, not in a column of its
                    own: «1 682 нафар · 3 127 ставка» needs ~195 px of mono and
                    the whole 5/12 list column is ~390 px at `lg`, so as a column
                    it starved the name. Here it is also visible below `md`, where
                    a `md:block` used to drop it — and floor 21 wants the
                    denominator at every width, not at some of them. */}
                <span className="num block text-micro text-ink-2">
                  {it.countText}
                </span>
              </span>
              {/* 112 px: comfortably over the 96 px floor below which the rule
                  refuses to draw (00 §3), and no wider, because every pixel here
                  is a pixel the region name does not get. */}
              <span className="hidden w-28 shrink-0 sm:block">
                {it.rule ? (
                  <ShtatRule
                    size="md"
                    shtat={it.rule.shtat}
                    band={it.rule.band}
                    benchmark={it.rule.benchmark}
                    valueText={it.valueText}
                    // The row prints the share in the next column. Without this
                    // the rule paints it too, and «53,8%» appears twice per row
                    // about 40 px apart (00 §3, §13 item 24).
                    valueBlock={false}
                  />
                ) : (
                  <Bar
                    value={it.value}
                    axisMin={axisMin}
                    span={span}
                    originT={originT}
                    unknown={S.ui.table.noData}
                  />
                )}
              </span>
              {/* 64 px holds «100,0%» in Plex Mono at the label step with room to
                  spare; the old 72 px held nothing more. */}
              <span className="num w-16 shrink-0 text-right text-label text-ink">
                {it.valueText}
              </span>
              <span aria-hidden="true" className="shrink-0 text-ink-2">
                {it.href ? "›" : ""}
              </span>
            </>
          );

          // Hover and focus both set the shared region, so the linkage works
          // from the keyboard and not only from a mouse (floor 8).
          const linkage = {
            onMouseEnter: () => setActive(it.name),
            onMouseLeave: () => setActive(null),
            onFocus: () => setActive(it.name),
            onBlur: () => setActive(null),
          };

          return (
            <li
              key={it.name}
              className={`border-b border-edge/30 ${
                it.flag ? "border-l-2 border-l-alarm" : "border-l-2 border-l-transparent"
              } ${isActive ? "outline-2 -outline-offset-2 outline-ink" : ""}`}
            >
              {it.flag ? (
                <span className="sr-only">{S.ui.table.worst}</span>
              ) : null}
              {it.href ? (
                <Link
                  href={it.href}
                  {...linkage}
                  className="flex min-h-6 items-center gap-3 px-2 py-2 transition-colors duration-[120ms] ease-out hover:bg-paper focus-visible:bg-paper"
                >
                  {inner}
                </Link>
              ) : (
                <span
                  {...linkage}
                  className="flex min-h-6 items-center gap-3 px-2 py-2"
                >
                  {inner}
                </span>
              )}
            </li>
          );
        })}
      </ol>

      {axisNote || flagNote ? (
        <p className="mt-2 flex flex-wrap gap-x-4 text-micro text-ink-2">
          {axisNote ? <span>{axisNote}</span> : null}
          {flagNote ? <span>{flagNote}</span> : null}
        </p>
      ) : null}
    </div>
  );
}

/**
 * The plain bar, for a metric that is not band ÷ штат. Same 20 px track as the
 * `md` rule so the two never read as different instruments, but without the
 * ticks and the 100 % rule, which belong to the establishment and would be a
 * lie on a Δpp axis.
 */
function Bar({
  value,
  axisMin,
  span,
  originT,
  unknown,
}: {
  value: number | null;
  axisMin: number;
  span: number;
  originT: number;
  unknown: string;
}): React.ReactElement {
  if (value === null) {
    // No data is a pattern, never a zero-length bar and never the bottom of a
    // ramp [enc-28, num-15].
    return (
      <span className="flex h-5 w-full items-center border border-edge/45 bg-panel">
        <svg
          aria-hidden="true"
          focusable="false"
          className="h-full w-full"
          preserveAspectRatio="none"
        >
          <rect width="100%" height="100%" fill="url(#hatch-edge)" />
        </svg>
        <span className="sr-only">{unknown}</span>
      </span>
    );
  }

  const t = span > 0 ? (value - axisMin) / span : 0;
  const from = Math.min(originT, t);
  const to = Math.max(originT, t);

  return (
    <span
      aria-hidden="true"
      className="relative block h-5 w-full border border-edge/45 bg-panel"
    >
      {/* The zero baseline, drawn inside the track — only visible when the axis
          origin is not the left edge, i.e. on a signed measure. */}
      {originT > 0 ? (
        <span
          className="absolute inset-y-0 w-px bg-edge"
          style={{ left: pctWidth(originT) }}
        />
      ) : null}
      <span
        className="absolute inset-y-0 bg-blue"
        style={{ left: pctWidth(from), width: pctWidth(to - from) }}
      />
    </span>
  );
}
