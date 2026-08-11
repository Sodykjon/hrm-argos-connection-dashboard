import type { ReactElement, ReactNode } from "react";

// The only justified surface (00-design-system.md §6). A panel exists for a
// chart, a table, a map, or a link target — nothing else. Facts, figures and
// prose are grouped by whitespace, because a border around three numbers tells
// the reader they belong together and nothing more, at the cost of a rectangle
// competing with the data inside it [att-21].
//
// White fill, one 1 px --color-edge/45 border, 6 px radius, 24 px padding, and
// no shadow: no data surface has elevation [att-24].

export interface PanelProps {
  /** Panel title. A panel without a title is legal only for a bare link target. */
  title?: string;
  titleAs?: "h2" | "h3";
  hint?: string;
  /**
   * Rendered directly BENEATH the panel, OUTSIDE its border — the «Манба ва
   * усул» note that qualifies exactly this panel (D7). Pass a <Note/>. It sits
   * outside because a caveat inside the frame reads as part of the chart's
   * furniture; beneath it, it reads as a statement about the panel.
   */
  note?: ReactNode;
  children: ReactNode;
  id?: string;
  className?: string;
}

export function Panel({
  title,
  titleAs = "h3",
  hint,
  note,
  children,
  id,
  className,
}: PanelProps): ReactElement {
  const Heading = titleAs;
  return (
    <div className={className}>
      <section id={id} className="panel">
        {title && (
          <Heading className="text-section">
            {title}
          </Heading>
        )}
        {hint && <p className="mt-1 text-micro text-ink-2">{hint}</p>}
        {/* A titled panel puts 16 px between its heading and its content; an
            untitled one starts at the padding edge. */}
        <div className={title || hint ? "mt-4" : undefined}>{children}</div>
      </section>
      {note}
    </div>
  );
}
