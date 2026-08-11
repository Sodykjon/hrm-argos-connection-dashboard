// Cell constructors for DataTable. A plain module with no JSX, no hooks and no
// imports, so a Server Component can build a whole table's worth of cells and
// hand them to the client primitive: everything below is plain data and
// therefore serializable across the RSC boundary (21-components §0.3).
//
// `DataTable` takes pre-formatted cells rather than a `render` callback for the
// same reason — a function prop is a runtime crash, not a type error.

export type Tone = "ink" | "ink-2" | "alarm" | "target";

export type Cell =
  | { kind: "text"; text: string; title?: string; sort?: string; tone?: Tone }
  | { kind: "link"; text: string; href: string; title?: string; sort?: string }
  | { kind: "num"; text: string; sort: number; tone?: Tone }
  | {
      kind: "rule";
      text: string;
      sort: number;
      shtat: number;
      band: number | null;
      benchmark?: number;
      targetMet?: boolean;
    }
  /** «—» plus an sr-only «маълумот йўқ»; always sorts last, in both directions. */
  | { kind: "none" };

export function cellText(
  text: string,
  o?: { title?: string; sort?: string; tone?: Tone },
): Cell {
  return { kind: "text", text, ...o };
}

export function cellLink(
  text: string,
  href: string,
  o?: { title?: string; sort?: string },
): Cell {
  return { kind: "link", text, href, ...o };
}

/**
 * The raw number AND its formatted string, on purpose: the number is what
 * sorting compares, the string is what the reader sees, and keeping them apart
 * makes it impossible to sort on «1 012» as text.
 */
export function cellNum(sort: number, text: string, o?: { tone?: Tone }): Cell {
  return { kind: "num", text, sort, ...o };
}

export function cellRule(a: {
  sort: number;
  text: string;
  shtat: number;
  band: number | null;
  benchmark?: number;
  targetMet?: boolean;
}): Cell {
  return { kind: "rule", ...a };
}

export function cellNone(): Cell {
  return { kind: "none" };
}

export interface ExportSpec {
  /** Without extension. */
  filename: string;
  sheet: string;
  columns: string[];
  /** Numbers stay numbers so Excel can sum them. */
  rows: (string | number)[][];
  widths?: number[];
  label?: string;
}
