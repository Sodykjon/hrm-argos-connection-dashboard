import type { ReactElement } from "react";
import type { ExportSpec } from "@/lib/table";
import type { BenchmarkState } from "./Benchmark";
import { DrilldownRow, type DrilldownLink } from "./DrilldownRow";
import { ExportButton } from "./ExportButton";

// Band 5 — Топшириқ. The LAST band on every analytical route (D7), because
// recency makes the final block disproportionately retained and [att-17] is
// explicit: the last block on every analytical screen must name what to do and
// who must do it.
//
// This is why the caveats do NOT close the page. They sit against the numbers
// they qualify, in each panel's own Note; exiling them here would both re-commit
// the "grey dust at the bottom" defect and burn the recency slot on a
// disclaimer.
//
// Dual, even though it renders the client ExportButton as a child — a server
// component may render a client component; it may not BE one.

export interface OrderBandProps {
  id?: string;
  /** «ТОПШИРИҚ» — the <h2>. */
  title: string;
  /**
   * The order sentence: named units, their counts, computed from live data.
   * Never a rate without an absolute count; never a fabricated target.
   */
  order: string;
  /**
   * One of the two documented dated ministry targets (100 % уланиш by
   * 15.08.2026, 100 % тўлдирилиш by 15.09.2026) or a target the data itself
   * defines (0 уланмаган, 0 вакансия, 0 нол-ташкилот). Nothing else — no WHO
   * norm, no per-10 000 figure, no staffing standard (floor 23).
   */
  deadline?: { label: string; date: string; state?: BenchmarkState };
  export?: ExportSpec;
  links?: DrilldownLink[];
}

export function OrderBand({
  id,
  title,
  order,
  deadline,
  export: exportSpec,
  links,
}: OrderBandProps): ReactElement {
  return (
    <section id={id}>
      <h2 className="text-section">{title}</h2>

      <p className="mt-3 max-w-[68ch] text-body text-ink">{order}</p>

      {/* The dated target, in the same visual grammar as Benchmark — a left rule
          and a tint, never a filled pill. The date is set in Plex Mono because a
          date is a figure (D9); it is not passed through Benchmark's `delta`,
          which means a signed difference and nothing else. */}
      {deadline && (
        <p
          className={`mt-4 border-l border-edge/45 pl-3 text-label ${
            deadline.state === "met" ? "text-target" : "text-ink-2"
          }`}
        >
          {deadline.label} <span className="num ml-1">{deadline.date}</span>
        </p>
      )}

      {(exportSpec || links) && (
        <div className="mt-6 flex flex-wrap items-start gap-6">
          {/* On-screen truth and exported truth are the same truth: the spec the
              route builds carries every column that is on the page. */}
          {exportSpec && <ExportButton spec={exportSpec} variant="primary" />}
          {links && <DrilldownRow links={links} />}
        </div>
      )}
    </section>
  );
}
