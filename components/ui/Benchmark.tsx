import type { ReactElement } from "react";

// The comparison chip (00-design-system.md §7 band 1/2). A figure carries
// exactly one labelled comparator, or none — never an invented one (floor 22).
//
// It is a line of text with a rule beside it, not a pill: a filled status chip
// would be a second colour meaning "good" or "bad", which D4 spends its whole
// argument refusing. `met` tints the TEXT --color-target; nothing here ever
// gains a background.
//
// --color-alarm is deliberately unavailable: an alarm requires a numeric
// threshold printed on the same screen, and a chip has no room to print one.

export type BenchmarkState = "met" | "below" | "neutral";

export interface BenchmarkProps {
  /**
   * What it compares against: «мақсад 100%», «республика 74,0%», «14 дан
   * 12-ўрин». A **measured** percentage in here carries ONE decimal, exactly
   * like the figure it sits under — a chip is not a coarser register, and the
   * two rounds this rule was got wrong were both a chip printing «74%» beside
   * the same quantity's «74,0%» (00 §5, §13 items 26–27). A stated *target*
   * («мақсад 100%») is not a measurement and keeps its own form.
   */
  label: string;
  /** The signed difference, already formatted with its unit word. Omit when none. */
  delta?: string;
  /** "met" tints the text --color-target; "below" is plain ink. Never a fill. */
  state?: BenchmarkState;
}

export function Benchmark({
  label,
  delta,
  state = "neutral",
}: BenchmarkProps): ReactElement {
  return (
    <p
      className={`border-l border-edge/45 pl-3 text-label ${
        state === "met" ? "text-target" : "text-ink-2"
      }`}
    >
      {label}
      {/* The delta is built by the caller with fmtPp() and the unit word, so the
          sign is computed from the value and «фоиз пункти» is never «%»
          [num-18, num-19]. Where the movement is within ±0,5 pp the caller
          passes «деярли ўзгармаган» with the threshold printed — and in no case
          is an arrow drawn, because a glyph asserts a direction the rounding may
          have already destroyed. */}
      {delta && <span className="num ml-2">{delta}</span>}
    </p>
  );
}
