import type { ReactElement } from "react";
import { Benchmark, type BenchmarkProps } from "./Benchmark";
import { Figure } from "./Figure";
import { ShtatRule, type ShtatRuleProps } from "./ShtatRule";

// Band 1 — Хулоса. Every screen opens with its conclusion, and the conclusion is
// COMPUTED, never written (D5): `sentence` comes from a function in the
// dictionary called with the live values, exactly like the existing
// `region.rankOf`. A hand-written «Уланиш даражаси ошди» becomes a fabricated
// claim the day it falls.
//
// No panel: Band 1 is grouped by whitespace, because a border around a sentence
// and a number says they belong together and nothing else [att-21].

export interface VerdictProps {
  /**
   * The computed finding, ≤ 20 words, produced by a dictionary function from
   * live values — never a hand-written claim (D5).
   */
  sentence: string;
  /**
   * The one governing figure, already formatted. A measured percentage carries
   * ONE decimal — the same as `sentence`, the rule's `valueText`, the benchmark
   * chip and the tables below, because a figure that says «74%» over a sentence
   * that says «74,0%» reads as two numbers for one quantity, and precision
   * belongs to the quantity rather than to the slot (00 §5, §13 item 27).
   */
  figure: string;
  /** Its denominator. There is no exception to this (floor 21). */
  denominator: string;
  /** The xl rule. Omit where the metric is not an establishment ratio. */
  rule?: Omit<ShtatRuleProps, "size" | "className">;
  /** Exactly one comparator, or none. Never two [att-12]. */
  benchmark?: BenchmarkProps;
  id?: string;
}

export function Verdict({
  sentence,
  figure,
  denominator,
  rule,
  benchmark,
  id,
}: VerdictProps): ReactElement {
  return (
    <div id={id}>
      {/* PT Serif at the `title` step, measure ≤ 68ch. It is real DOM text —
          selectable, translatable, and the text alternative for the rule beneath
          it, which is why the rule's own SVG is aria-hidden. */}
      <p className="max-w-[68ch] font-serif text-title text-ink">{sentence}</p>

      {/* This numeral is the value block. The xl rule deliberately paints none:
          two 44 px numerals of one quantity on one screen breaches D2 and
          "exactly one figure-xl per route" (00 §13, consequential 1). */}
      <Figure
        size="xl"
        value={figure}
        denominator={denominator}
        className="mt-6"
      />

      {rule && (
        <div className="mt-4">
          <ShtatRule size="xl" {...rule} />
        </div>
      )}

      {benchmark && (
        <div className="mt-4">
          <Benchmark {...benchmark} />
        </div>
      )}
    </div>
  );
}
