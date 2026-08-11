import type { ReactElement, ReactNode } from "react";

// The <h2> that names a band, plus the one clause that says how to read what is
// under it — what the rows are sorted by, what the unit is. The hint is real DOM
// text at `micro`, not a tooltip: nothing needed to answer the page's question
// may live in a hover (the Q-floor).
//
// `Band` re-exported below because the two are always written together and the
// component contract lists them in one section (§1.9); the canonical import path
// for either is still its own file.

export { Band } from "./Band";
export type { BandProps } from "./Band";

export interface SectionHeadProps {
  /** Must match the Band's id + "-h", or be referenced by aria-labelledby. */
  id: string;
  title: string;
  /** One short clause: what the rows are sorted by, what the unit is. */
  hint?: string;
  /** Right-aligned slot for an ExportButton or a DrilldownRow. Optional. */
  aside?: ReactNode;
}

export function SectionHead({
  id,
  title,
  hint,
  aside,
}: SectionHeadProps): ReactElement {
  return (
    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4">
      <div>
        <h2 id={id} className="text-section">
          {title}
        </h2>
        {hint && <p className="mt-1 text-micro text-ink-2">{hint}</p>}
      </div>
      {aside}
    </div>
  );
}
