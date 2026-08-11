import Link from "next/link";
import type { ReactElement } from "react";

// Three distinct states, three messages; one never stands in for another
// [ds-26]. "Not uploaded yet", "genuinely zero" and "could not be read" are
// three different facts about the world, and collapsing them into one grey box
// is how «0» came to stand for «маълумот йўқ» across five screens.
//
// The differentiation the contract requires is the MESSAGE, which the route
// supplies from S.ui.empty.* — so `kind` carries the distinction into the DOM as
// a data attribute rather than inventing a visual language of borders and tints
// that D4 has no colour left for.

export type EmptyKind =
  | "not-yet" // the data has not been uploaded — /pensiya, /vakansiya regional cut
  | "zero" // genuinely zero rows matched — a filter with no hits
  | "failed"; // could not be read

export interface EmptyStateProps {
  kind: EmptyKind;
  /** One sentence: what is missing and what makes it appear. */
  message: string;
  /** The action that fixes it, when one exists. */
  action?: { label: string; href: string };
  /**
   * Reserve the height the real content would have taken, in px. The page must
   * not reflow when the data lands, and the empty branch must not shrink the
   * route's fold (D11, floor 18).
   */
  minHeight?: number;
}

export function EmptyState({
  kind,
  message,
  action,
  minHeight,
}: EmptyStateProps): ReactElement {
  return (
    <div
      data-kind={kind}
      style={minHeight ? { minHeight } : undefined}
      className="flex flex-col items-start justify-center gap-3 rounded-panel border border-edge/45 p-6"
    >
      <p className="max-w-[68ch] text-body text-ink-2">{message}</p>
      {action && (
        <Link href={action.href} className="text-label text-blue underline">
          {action.label} ›
        </Link>
      )}
    </div>
  );
}
