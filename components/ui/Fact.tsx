import type { ReactElement } from "react";
import { Benchmark, type BenchmarkProps } from "./Benchmark";
import { Figure } from "./Figure";

// Band 2 — Уч далил. At most three supporting facts, each carrying its OWN
// comparator (D2). This replaces the 4-up StatTile row, which gave a denominator
// that never changes the same card, the same size and the same glow as the one
// number that implies an action [audit-shell §4.12], and had no comparator slot
// at all.
//
// Where the data holds no target, no prior snapshot, no national average and no
// rank, the fact ships WITHOUT a comparator rather than with an invented one
// [num-tradeoff-6].

export interface FactProps {
  label: string;
  /**
   * figure-md, already formatted. A measured share carries ONE decimal — the
   * same as its `basis` line, its `benchmark` chip and the table it comes from,
   * because precision belongs to the quantity and not to the slot
   * (00 §5, §13 item 27).
   */
  value: string;
  /** The denominator/basis line. Required when `value` is a share (floor 21). */
  basis?: string;
  /** Its OWN comparator. Ship without one rather than invent one. */
  benchmark?: BenchmarkProps;
}

export interface FactRowProps {
  /** Tuple type: the compiler refuses a fourth fact. */
  facts: [FactProps] | [FactProps, FactProps] | [FactProps, FactProps, FactProps];
  className?: string;
}

/** Static strings so Tailwind's scanner can see all three. */
const COLS = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
} as const;

export function Fact({ label, value, basis, benchmark }: FactProps): ReactElement {
  return (
    <div>
      <Figure size="md" value={value} label={label} denominator={basis} />
      {benchmark && (
        <div className="mt-2">
          <Benchmark {...benchmark} />
        </div>
      )}
    </div>
  );
}

export function FactRow({ facts, className }: FactRowProps): ReactElement {
  const cols = COLS[facts.length as 1 | 2 | 3];
  return (
    // Stacked below `sm` with an --color-edge/30 hairline between, because at one
    // column the 24 px gap alone stops reading as a separation between facts and
    // starts reading as a line break inside one.
    // Every class token ends on whitespace before an interpolation: Tailwind's
    // scanner drops a candidate glued to `${`, and the utility silently never
    // reaches the stylesheet.
    <div
      className={`grid grid-cols-1 gap-6 divide-y divide-edge/30 sm:divide-y-0 ${cols} ${className ?? ""}`}
    >
      {facts.map((f) => (
        <Fact key={f.label} {...f} />
      ))}
    </div>
  );
}
