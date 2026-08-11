import Link from "next/link";
import type { ReactElement } from "react";

// One component for what used to be four link-card templates and a duplicated
// Arrow() SVG. The whole row is the target, so it clears the 24 × 24 px pointer
// floor without an in-row control [a11y-14], and the hint says what is on the
// other side — a link whose label is a noun phrase and whose destination is a
// surprise is a decorative grid, which [att-17] spends the last band's attention
// budget on nothing.

export interface DrilldownLink {
  label: string;
  href: string;
  /** One clause saying what is there. Optional but strongly preferred. */
  hint?: string;
}

export interface DrilldownRowProps {
  /** 1–4. Five links is a decorative grid [att-17]. */
  links: DrilldownLink[];
  className?: string;
}

export function DrilldownRow({
  links,
  className,
}: DrilldownRowProps): ReactElement {
  if (
    process.env.NODE_ENV !== "production" &&
    (links.length === 0 || links.length > 4)
  ) {
    console.warn(
      `DrilldownRow: expected 1–4 links, received ${links.length} (21-components §1.13).`,
    );
  }

  return (
    <ul className={`flex flex-col gap-2 ${className ?? ""}`}>
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            className="flex min-h-6 flex-wrap items-baseline gap-2 text-label text-blue"
          >
            <span>{l.label} ›</span>
            {/* The hint is ink-2, not blue: it is not part of the link's name,
                and reading it as one would make every destination sound the
                same length. */}
            {l.hint && <span className="text-micro text-ink-2">{l.hint}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
