// Ordered distribution bars — age bands, tenure, qualification, completion
// bands (00-design-system.md §9 chart 4).
//
// Plain DOM, not ECharts, for two reasons: it has to be correct with
// JavaScript disabled (floor 18), and a chart library is a large price for
// fourteen divs. Natural order is preserved — never re-sorted by size [enc-7];
// the route hands the bands over in the order the reader must meet them.
//
// A structurally empty band is removed by the route before it gets here
// (/toldirilish's 1–25 % band holds 0 organisations in the real data).

import { pctWidth } from "@/lib/format";

export interface DistBand {
  /** Natural-order label. NEVER re-sorted by size [enc-7]. */
  label: string;
  /** Sort/geometry value. */
  count: number;
  /** Already formatted. */
  countText: string;
  /** Already formatted share of the total. */
  shareText: string;
  /** Ramp class. Use 4 for a single-hue series; 5→1 where the band IS the quantity. */
  cls?: 1 | 2 | 3 | 4 | 5;
}

export interface DistBarsProps {
  bands: DistBand[];
  /** Bar denominator. Default = max(count). Zero baseline always. */
  axisMax?: number;
  /** The unit, printed once above the bars — never repeated per bar. */
  unit?: string;
  ariaLabel: string;
  className?: string;
}

/**
 * Static class names, because Tailwind cannot see a string built at runtime.
 * Every bar also carries a 1 px --color-edge outline: class 1 is 1.23:1 on
 * panel and is declared decorative for a MAP polygon only (00 §4), where the
 * boundary stroke is the mandatory mitigation. The same mitigation applies
 * here, so a pale band is still a visible length.
 */
const RAMP_BG = {
  1: "bg-ramp-1",
  2: "bg-ramp-2",
  3: "bg-ramp-3",
  4: "bg-ramp-4",
  5: "bg-ramp-5",
} as const;

export function DistBars({
  bands,
  axisMax,
  unit,
  ariaLabel,
  className,
}: DistBarsProps): React.ReactElement {
  // Zero baseline, always: the denominator is the axis maximum, never the
  // largest band minus the smallest [enc-9, audit-tarkib §4.3].
  const max =
    axisMax ?? bands.reduce((m, b) => (b.count > m ? b.count : m), 0);

  return (
    <div className={className}>
      {unit ? (
        <p className="mb-2 text-micro text-ink-2">{unit}</p>
      ) : null}
      <ul aria-label={ariaLabel} className="flex flex-col gap-2">
        {bands.map((b) => (
          <li
            key={b.label}
            className="grid grid-cols-[minmax(6rem,10rem)_1fr] items-center gap-3 sm:grid-cols-[minmax(6rem,12rem)_1fr_auto]"
          >
            <span className="text-label text-ink">{b.label}</span>
            <span
              aria-hidden="true"
              className="block h-5 w-full border border-edge/45 bg-panel"
            >
              <span
                className={`block h-full border border-edge ${RAMP_BG[b.cls ?? 4]}`}
                style={{ width: pctWidth(max > 0 ? b.count / max : 0) }}
              />
            </span>
            {/* Direct-labelled with count AND share, so the bar carries no
                figure the reader cannot also read as text. */}
            <span className="col-start-2 flex gap-2 text-label sm:col-start-3 sm:justify-end">
              <span className="num text-ink">{b.countText}</span>
              <span className="num text-ink-2">{b.shareText}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
