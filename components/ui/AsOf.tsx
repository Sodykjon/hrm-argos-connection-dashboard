import type { ReactElement } from "react";

// Honesty furniture (D12). The snapshot date, the source and the population the
// dataset covers are chrome, not a footnote: the overview currently stacks three
// datasets 35 days apart with no seam and no date anywhere [audit-overview §4.2],
// and the cure is a component in a fixed slot rather than a habit.
//
// Used by PageHead, and directly by any panel whose dataset differs from the
// page's primary one (floor 19).

export interface AsOfProps {
  /** «01.01.2026 ҳолатига» — build with S.ui.asOf(fmtDate(iso)). */
  asOf: string;
  /** Where the numbers come from: «14 ҳудудий «Кадр» дафтари». */
  source?: string;
  /** The population this dataset covers: «544 674 ходим», «3 886 ташкилот». */
  population?: string;
  className?: string;
}

export function AsOf({
  asOf,
  source,
  population,
  className,
}: AsOfProps): ReactElement {
  // Joined rather than laid out: the three parts are one sentence about one
  // dataset and must wrap as one, not distribute across a row.
  const parts = [asOf, source, population].filter(Boolean) as string[];
  return (
    <span className={`text-micro text-ink-2 ${className ?? ""}`}>
      {parts.join(" · ")}
    </span>
  );
}

export interface SeedBadgeProps {
  label: string;
}

/**
 * Rendered whenever `isSeed` is true (floor 20). Real text in --color-alarm with
 * a 1 px border and no fill — a filled pill would be a second use of the alarm
 * colour, and the badge must be legible in a greyscale print.
 *
 * Sentence case, not caps: an uppercase Cyrillic micro label is exactly the
 * pattern D9 deleted `.eyebrow` for, and a badge is not exempt (00 §13 item 22).
 * The claim the badge abbreviates — «тизимга юкланмаган» — is carried beside it
 * on the AsOf line by PageHead, not crammed in here.
 */
export function SeedBadge({ label }: SeedBadgeProps): ReactElement {
  return (
    <span className="inline-block rounded-chip border border-alarm px-2 py-1 text-micro text-alarm">
      {label}
    </span>
  );
}
