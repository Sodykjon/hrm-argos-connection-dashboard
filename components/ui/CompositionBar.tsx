// The 100 % composition bar (00-design-system.md §9 chart 5). Replaces
// tarkib/CompositionPanel + tarkib/CompositionStack — which declared the same
// SEGMENTS array twice, each with a comment promising they agreed — and
// pension/PensionDonut, because part-to-whole on an arc is a forbidden
// encoding [enc-2].
//
// Plain DOM, so it is correct with JavaScript disabled (floor 18).
//
// Segments are direct-labelled beneath the bar with their count and share, so
// the colour carries nothing: the ramp runs 5→2 in fixed order and the reader
// never has to decode it [enc-21, ds-33].

import { pctWidth } from "@/lib/format";

export interface CompositionSegment {
  key: string;
  label: string;
  value: number;
  valueText: string;
  shareText: string;
  /** Ramp classes 5,4,3,2 in fixed order; "other" = --color-edge/45. */
  cls: 5 | 4 | 3 | 2 | "other";
}

export interface CompositionBarProps {
  /** At most FOUR named segments plus at most one "other" [enc-4]. */
  segments: CompositionSegment[];
  /** Stored total; the bar never re-sums. */
  total: number;
  /** 12 px bar and two-column labels instead of 20 px and one row. */
  dense?: boolean;
  ariaLabel: string;
  className?: string;
}

/** Static class names — Tailwind cannot see a class built at runtime. */
const SEGMENT_BG = {
  5: "bg-ramp-5",
  4: "bg-ramp-4",
  3: "bg-ramp-3",
  2: "bg-ramp-2",
  other: "bg-edge/45",
} as const;

export function CompositionBar({
  segments,
  total,
  dense,
  ariaLabel,
  className,
}: CompositionBarProps): React.ReactElement {
  if (process.env.NODE_ENV !== "production") {
    const named = segments.filter((s) => s.cls !== "other").length;
    if (named > 4 || segments.length - named > 1) {
      console.warn(
        "CompositionBar: at most four named segments plus one «other» [enc-4]; got " +
          `${named} named and ${segments.length - named} aggregated.`,
      );
    }
  }

  // The stored total, never a re-sum: a bar that re-added its own parts would
  // silently redefine 100 % whenever a segment was left out.
  const denom = total > 0 ? total : 1;

  return (
    <div className={className}>
      <div
        aria-hidden="true"
        className={`flex w-full overflow-hidden border border-edge/45 bg-panel ${
          dense ? "h-3" : "h-5"
        }`}
      >
        {segments.map((s) => (
          <span
            key={s.key}
            // A 1 px --color-panel separator, not a gap: a gap would take width
            // away from the quantity the segment is supposed to encode.
            className={`block border-panel [&:not(:last-child)]:border-r ${SEGMENT_BG[s.cls]}`}
            style={{ width: pctWidth(s.value / denom) }}
          />
        ))}
      </div>
      <ul
        aria-label={ariaLabel}
        className={
          dense
            ? "mt-3 grid grid-cols-1 gap-x-6 gap-y-1 text-micro sm:grid-cols-2"
            : "mt-3 flex flex-wrap gap-x-6 gap-y-1 text-micro"
        }
      >
        {segments.map((s) => (
          <li key={s.key} className="flex items-center gap-2">
            <i
              aria-hidden="true"
              className={`h-2 w-2 shrink-0 border border-edge ${SEGMENT_BG[s.cls]}`}
            />
            <span className="text-ink-2">{s.label}</span>
            <span className="num text-ink">{s.valueText}</span>
            <span className="num text-ink-2">{s.shareText}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
