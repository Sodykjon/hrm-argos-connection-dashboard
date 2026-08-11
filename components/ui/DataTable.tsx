"use client";

// The unified table (21-components §1.22). Replaces all eleven table
// components, which between them emitted zero `<caption>` elements and zero
// `scope` attributes, ran six independent row heights and three different
// truncation strategies [D13, audit-shell].
//
// The interface is the point: this component CANNOT be constructed without a
// caption and without column headers that become `<th scope="col">`. It takes
// pre-formatted `Cell`s rather than a `render` callback because a function does
// not survive the RSC boundary (§0.3), and because a cell that carries both its
// raw sort value and its rendered string makes it impossible to sort «1 012» as
// text.
//
// Two things it deliberately never does: re-sum a total row (stored totals
// only), and drop a column at a narrow width. The table scrolls sideways inside
// its own container with the identifying column frozen; a dropped column is
// information loss, and on-screen truth and exported truth are the same truth.

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { fmtInt } from "@/lib/format";
import type { Cell, ExportSpec, Tone } from "@/lib/table";
import { useS } from "@/lib/i18n/client";
import { ShtatRule } from "@/components/ui/ShtatRule";
import { ExportButton } from "@/components/ui/ExportButton";

export type Density = "regular" | "compact";

export interface DataColumn {
  key: string;
  header: string;
  /** The unit, shown once under the header. Never repeated in the cells. */
  unit?: string;
  align?: "start" | "end";
  sortable?: boolean;
  /** Fixed width, e.g. "14ch". The identifying column must not set one. */
  width?: string;
  /** The column's definition, surfaced as a title on the header button. */
  hint?: string;
}

export interface DataRow {
  key: string;
  /** Length MUST equal columns.length. Checked at dev time. */
  cells: Cell[];
  /** The ≤3 worst rows — alarm rule + sr-only word. */
  flag?: boolean;
}

export interface TotalRow {
  /** «ЖАМИ» / «РЕСПУБЛИКА». Occupies the identifying column — column 0. */
  label: string;
  /**
   * STORED totals, never a client re-sum. Length MUST equal
   * `columns.length - 1`: `label` fills column 0 and these are columns 1..n-1
   * in order. A column with no meaningful total is `cellNone()`.
   */
  cells: Cell[];
}

export interface DataTableProps {
  /**
   * <caption>: what the rows have in common. The component appends the row
   * count and the applied sort — do not write them yourself.
   */
  caption: string;
  columns: DataColumn[];
  rows: DataRow[];
  total?: TotalRow;
  /** Worst-first on the metric named in the page's <h1>. Required. */
  defaultSort: { column: number; direction: "asc" | "desc" };
  density?: Density;
  /**
   * At most ONE column may draw the `sm` rule, and only the <h1> metric, and
   * only when this table's rows are NOT the units the page's RankedList already
   * ranks on that metric (00 §3 — three conditions, all required).
   */
  ruleColumn?: number;
  /** Client-side filter over the first text/link column. */
  filter?: { placeholder: string; empty: string };
  /** Collapsed «show all» state. Legal ONLY when rows.length > 25. */
  collapse?: { rows: number };
  export?: ExportSpec;
  id?: string;
  className?: string;
}

const TONE: Record<Tone, string> = {
  ink: "text-ink",
  "ink-2": "text-ink-2",
  alarm: "text-alarm",
  target: "text-target",
};

/**
 * The kind a column holds, decided by the first row that actually has a value:
 * a column whose top row happens to be `cellNone()` is still a numeric column,
 * and inferring from row 0 alone would left-align it.
 */
function kindOf(rows: DataRow[], i: number): Cell["kind"] | undefined {
  for (const r of rows) {
    const c = r.cells[i];
    if (c && c.kind !== "none") return c.kind;
  }
  return undefined;
}

/**
 * The sort key of a cell. `kind: "none"` sorts LAST in both directions: a
 * missing measurement is not the smallest measurement, and letting it drift to
 * the top of an ascending "worst first" table would name a region the worst on
 * the strength of an absent number.
 */
function compareCells(a: Cell, b: Cell, dir: 1 | -1): number {
  if (a.kind === "none" && b.kind === "none") return 0;
  if (a.kind === "none") return 1;
  if (b.kind === "none") return -1;

  const an = numKey(a);
  const bn = numKey(b);
  if (an !== null && bn !== null) return (an - bn) * dir;
  return strKey(a).localeCompare(strKey(b), "ru") * dir;
}

function numKey(c: Cell): number | null {
  return c.kind === "num" || c.kind === "rule" ? c.sort : null;
}

/** `sort` wins where the route supplied one — «Тошкент ш.» sorting after
 *  «Тошкент в.» is a display accident, not a fact about the data. */
function strKey(c: Cell): string {
  if (c.kind === "none") return "";
  if (c.kind === "text" || c.kind === "link") return c.sort ?? c.text;
  return c.text;
}

function cellPlainText(c: Cell): string {
  return c.kind === "none" ? "" : c.text;
}

export function DataTable({
  caption,
  columns,
  rows,
  total,
  defaultSort,
  density = "regular",
  ruleColumn,
  filter,
  collapse,
  export: exportSpec,
  id,
  className,
}: DataTableProps): React.ReactElement {
  const S = useS();
  const searchId = useId();

  const [sort, setSort] = useState(defaultSort);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);

  if (process.env.NODE_ENV !== "production") {
    for (const r of rows) {
      if (r.cells.length !== columns.length) {
        console.warn(
          `DataTable: row "${r.key}" has ${r.cells.length} cells for ${columns.length} columns (floor 39).`,
        );
      }
    }
    if (total && total.cells.length !== columns.length - 1) {
      console.warn(
        `DataTable: TotalRow.cells is ${total.cells.length}; it must be columns.length - 1 = ${
          columns.length - 1
        } — the label IS column 0. A wrong length shifts every value one column left of its header, silently (floor 39).`,
      );
    }
    if (collapse && rows.length <= 25) {
      console.warn(
        "DataTable: `collapse` is legal only above 25 rows; a shorter table is always rendered in full (ex-tradeoff-5).",
      );
    }
  }

  /** The identifying column is the first text or link column. */
  const idCol = useMemo(() => {
    for (let i = 0; i < columns.length; i++) {
      const k = kindOf(rows, i);
      if (k === "text" || k === "link") return i;
    }
    return 0;
  }, [columns.length, rows]);

  const aligns = useMemo(
    () =>
      columns.map((c, i) => {
        if (c.align) return c.align;
        const k = kindOf(rows, i);
        return k === "num" || k === "rule" ? "end" : "start";
      }),
    [columns, rows],
  );

  const sortables = useMemo(
    () =>
      columns.map((c, i) => {
        if (c.sortable !== undefined) return c.sortable;
        const k = kindOf(rows, i);
        return k === "num" || k === "rule";
      }),
    [columns, rows],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("ru");
    if (!q) return rows;
    return rows.filter((r) =>
      cellPlainText(r.cells[idCol] ?? { kind: "none" })
        .toLocaleLowerCase("ru")
        .includes(q),
    );
  }, [rows, query, idCol]);

  const sorted = useMemo(() => {
    const dir: 1 | -1 = sort.direction === "asc" ? 1 : -1;
    const empty: Cell = { kind: "none" };
    return [...filtered].sort((a, b) =>
      compareCells(a.cells[sort.column] ?? empty, b.cells[sort.column] ?? empty, dir),
    );
  }, [filtered, sort]);

  const collapsible = Boolean(collapse) && rows.length > 25;
  const visible =
    collapsible && !expanded ? sorted.slice(0, collapse!.rows) : sorted;

  const rowH = density === "compact" ? "h-8" : "h-10";
  const cellPad = "px-3";

  const captionText = `${caption} · ${S.ui.table.rows(
    fmtInt(sorted.length),
  )} · ${S.ui.table.sortedBy(
    columns[sort.column]?.header ?? "",
    sort.direction === "asc" ? S.ui.table.asc : S.ui.table.desc,
  )}`;

  return (
    <div className={className}>
      {filter || exportSpec ? (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          {filter ? (
            <span className="flex items-center gap-2">
              <label htmlFor={searchId} className="sr-only">
                {S.ui.table.searchLabel}
              </label>
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={filter.placeholder}
                className="h-8 w-full max-w-[22rem] rounded-chip border border-edge/45 bg-panel px-3 text-label text-ink"
              />
            </span>
          ) : (
            <span />
          )}
          {exportSpec ? <ExportButton spec={exportSpec} variant="quiet" /> : null}
        </div>
      ) : null}

      <div className="scroll-x">
        <table id={id} className="text-label">
          <caption className="pb-3 text-micro text-ink-2">{captionText}</caption>
          <thead>
            <tr className={rowH}>
              {columns.map((c, i) => {
                const isSorted = sort.column === i;
                return (
                  <th
                    key={c.key}
                    scope="col"
                    style={c.width ? { width: c.width } : undefined}
                    aria-sort={
                      isSorted
                        ? sort.direction === "asc"
                          ? "ascending"
                          : "descending"
                        : undefined
                    }
                    className={`${cellPad} align-bottom ${
                      aligns[i] === "end" ? "text-right" : "text-left"
                    } ${
                      i === idCol
                        ? "sticky left-0 z-10 bg-panel"
                        : ""
                    }`}
                  >
                    {sortables[i] ? (
                      <button
                        type="button"
                        title={c.hint}
                        aria-label={S.ui.table.sortBy(c.header)}
                        onClick={() =>
                          setSort((s) =>
                            s.column === i
                              ? {
                                  column: i,
                                  direction: s.direction === "asc" ? "desc" : "asc",
                                }
                              : { column: i, direction: "asc" },
                          )
                        }
                        className={`inline-flex items-center gap-1 ${
                          aligns[i] === "end" ? "flex-row-reverse" : ""
                        }`}
                      >
                        <span>{c.header}</span>
                        <span aria-hidden="true" className="text-ink-2">
                          {isSorted ? (sort.direction === "asc" ? "▲" : "▼") : ""}
                        </span>
                      </button>
                    ) : (
                      <span title={c.hint}>{c.header}</span>
                    )}
                    {c.unit ? (
                      <span className="block text-micro font-normal text-ink-2">
                        {c.unit}
                      </span>
                    ) : null}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody>
            {visible.length === 0 && filter ? (
              <tr className={rowH}>
                <td
                  colSpan={columns.length}
                  className={`${cellPad} text-body text-ink-2`}
                >
                  {filter.empty}
                </td>
              </tr>
            ) : null}

            {visible.map((r) => (
              <tr
                key={r.key}
                className={`${rowH} transition-colors duration-[120ms] ease-out hover:bg-paper ${
                  r.flag ? "border-l-2 border-l-alarm" : ""
                }`}
              >
                {columns.map((c, i) => {
                  const cell = r.cells[i] ?? { kind: "none" as const };
                  const common = `${cellPad} ${
                    aligns[i] === "end" ? "text-right" : "text-left"
                  }`;
                  if (i === idCol) {
                    return (
                      <th
                        key={c.key}
                        scope="row"
                        className={`${common} sticky left-0 z-10 bg-panel font-medium`}
                      >
                        {r.flag ? (
                          <span className="sr-only">{S.ui.table.worst}</span>
                        ) : null}
                        <CellBody
                          cell={cell}
                          isRule={i === ruleColumn}
                          noData={S.ui.table.noData}
                        />
                      </th>
                    );
                  }
                  return (
                    <td key={c.key} className={common}>
                      <CellBody
                        cell={cell}
                        isRule={i === ruleColumn}
                        noData={S.ui.table.noData}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>

          {total ? (
            <tfoot>
              <tr className={`${rowH} border-t border-edge`}>
                <th
                  scope="row"
                  className={`${cellPad} sticky left-0 z-10 bg-panel text-left font-semibold`}
                >
                  {total.label}
                </th>
                {total.cells.map((cell, i) => {
                  const col = columns[i + 1];
                  return (
                    <td
                      key={col?.key ?? i}
                      className={`${cellPad} font-semibold ${
                        aligns[i + 1] === "end" ? "text-right" : "text-left"
                      }`}
                    >
                      <CellBody
                        cell={cell}
                        isRule={i + 1 === ruleColumn}
                        noData={S.ui.table.noData}
                      />
                    </td>
                  );
                })}
              </tr>
            </tfoot>
          ) : null}
        </table>
      </div>

      {collapsible ? (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-3 h-8 rounded-chip border border-edge/45 bg-panel px-3 text-label text-ink hover:bg-paper"
        >
          {expanded
            ? S.ui.table.showLess
            : S.ui.table.showAll(fmtInt(sorted.length))}
        </button>
      ) : null}
    </div>
  );
}

function CellBody({
  cell,
  isRule,
  noData,
}: {
  cell: Cell;
  isRule: boolean;
  noData: string;
}): React.ReactElement {
  switch (cell.kind) {
    case "none":
      // «—» with an sr-only word. Never 0, never a blank, never a dropped row.
      return (
        <>
          <span aria-hidden="true" className="text-ink-2">
            —
          </span>
          <span className="sr-only">{noData}</span>
        </>
      );

    case "link":
      return (
        <Link
          href={cell.href}
          title={cell.title}
          className="line-clamp-2 text-blue"
        >
          {cell.text}
        </Link>
      );

    case "text":
      return (
        <span
          title={cell.title}
          className={`line-clamp-2 ${cell.tone ? TONE[cell.tone] : ""}`}
        >
          {cell.text}
        </span>
      );

    case "num":
      return (
        <span className={`num ${cell.tone ? TONE[cell.tone] : ""}`}>
          {cell.text}
        </span>
      );

    case "rule":
      // Without `ruleColumn` this is a plain measurement: the route built a
      // rule cell so the geometry is available, and 00 §3 decides per table
      // whether the length may be drawn a second time. The number always shows.
      return isRule ? (
        <span className="flex items-center justify-end gap-2">
          <ShtatRule
            size="sm"
            shtat={cell.shtat}
            band={cell.band}
            benchmark={cell.benchmark}
            targetMet={cell.targetMet}
            valueText={cell.text}
          />
          <span className="num">{cell.text}</span>
        </span>
      ) : (
        <span className="num">{cell.text}</span>
      );
  }
}
