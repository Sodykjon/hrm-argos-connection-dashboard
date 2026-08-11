"use client";

// Band P of /tarkib/mutaxassislik — the lavozim picker. Route-local, because
// it is a navigation control for one screen and not a primitive: nothing else
// in the product picks a row out of 235 by name.
//
// Two properties make it honest with JavaScript switched off. Every row is a
// real <a href> rendered on the server, so the whole list is readable and
// clickable without hydration; and the selection lives in `?m=`, not in state,
// so a pasted link opens the same lavozim (audit must-survive #21).
//
// There is no inner scroller. The list is as tall as it is and the page
// scrolls — a max-height on a list of names hides rows from a screenshot,
// which is the defect audit §4.24 names.

import { useMemo, useState } from "react";
import Link from "next/link";
import { fmtInt } from "@/lib/format";
import { useS } from "@/lib/i18n/client";
import { EmptyState } from "@/components/ui/EmptyState";
// The types only — importing them from lib/spec would pull the 237-row JSON
// into the client bundle for a union of six strings.
import type { SpecCat } from "@/lib/spec-metrics";

export interface SpecPick {
  slug: string;
  /** Display name — a data string, never translated. */
  name: string;
  /** The Latin workbook spelling. Searched, and shown when it differs. */
  src: string;
  grp: SpecCat["grp"];
  /** Sort/geometry only; null where the establishment is 0. */
  pct: number | null;
  /** «63,3%» or «—». */
  pctText: string;
  /** «7 056 нафар · 11 151 ставка». */
  countsText: string;
  /** «−4 095», or null where the deficit rounds away. */
  gapText: string | null;
}

type GroupKey = "all" | SpecCat["grp"];

/**
 * The workbook writes the same name with four different apostrophes and stray
 * double spaces, so a literal `includes` misses «To'rt» against «Toʻrt»
 * (must-survive #19).
 */
function normQ(s: string): string {
  return s
    .toLowerCase()
    .replace(/[ʻʼ'`’‘]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function SpecPicker({
  items,
  selected,
  openRegion,
}: {
  /** ALREADY sorted by deficit, on the server. The picker never re-sorts. */
  items: SpecPick[];
  selected: string;
  /** Carried into every href so `?t=` survives a lavozim switch. */
  openRegion?: string;
}): React.ReactElement {
  const S = useS();
  const [q, setQ] = useState("");
  const [grp, setGrp] = useState<GroupKey>("all");

  const groups: Array<{ key: GroupKey; label: string }> = [
    { key: "all", label: S.tarkib.spec.all },
    { key: "vrach", label: S.tarkib.spec.grp.vrach },
    { key: "orta", label: S.tarkib.spec.grp.orta },
    { key: "kichik", label: S.tarkib.spec.grp.kichik },
    { key: "boshqa", label: S.tarkib.spec.grp.boshqa },
    { key: "notibbiy", label: S.tarkib.spec.grp.notibbiy },
    { key: "farm", label: S.tarkib.spec.grp.farm },
  ];

  const list = useMemo(() => {
    const needle = normQ(q);
    return items
      .filter((it) => (grp === "all" ? true : it.grp === grp))
      .filter(
        (it) =>
          !needle ||
          normQ(it.name).includes(needle) ||
          normQ(it.src).includes(needle),
      );
  }, [items, q, grp]);

  const hrefOf = (slug: string) =>
    `/tarkib/mutaxassislik?m=${slug}${openRegion ? `&t=${openRegion}` : ""}`;

  return (
    <div>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={S.tarkib.spec.search}
        aria-label={S.tarkib.spec.search}
        className="h-11 w-full max-w-[32rem] rounded-chip border border-edge/45 bg-panel px-3 text-body text-ink"
      />

      {/* Below sm the chip row scrolls sideways rather than wrapping to four
          lines and pushing the list off the fold. */}
      <div className="scroll-x mt-3 flex gap-2 pb-1">
        {groups.map((g) => (
          <button
            key={g.key}
            type="button"
            onClick={() => setGrp(g.key)}
            aria-pressed={grp === g.key}
            className={`h-8 shrink-0 whitespace-nowrap rounded-chip border px-3 text-label transition-colors duration-[120ms] ease-out ${
              grp === g.key
                ? "border-ink bg-ink text-panel"
                : "border-edge/45 bg-panel text-ink hover:bg-paper"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      <p className="mt-3 flex flex-wrap gap-x-4 text-micro text-ink-2">
        <span className="num">{S.tarkib.spec.count(fmtInt(list.length))}</span>
        <span>{S.tarkib.spec.sortedByGap}</span>
      </p>

      {list.length === 0 ? (
        <div className="mt-3">
          <EmptyState
            kind="zero"
            message={S.tarkib.spec.empty}
            action={{
              label: S.tarkib.spec.clearFilter,
              href: "/tarkib/mutaxassislik",
            }}
          />
        </div>
      ) : (
        <ol className="mt-3 flex flex-col">
          {list.map((it) => {
            const current = it.slug === selected;
            return (
              <li key={it.slug} className="border-b border-edge/30">
                <Link
                  href={hrefOf(it.slug)}
                  scroll={false}
                  aria-current={current ? "true" : undefined}
                  className={`flex min-h-11 flex-wrap items-baseline gap-x-3 gap-y-1 border-l-2 px-2 py-2 transition-colors duration-[120ms] ease-out hover:bg-paper focus-visible:bg-paper ${
                    current ? "border-l-blue bg-paper" : "border-l-transparent"
                  }`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-label text-ink">{it.name}</span>
                    {/* The workbook spelling, so an HR officer can verify the
                        match without opening the source file. */}
                    {normQ(it.src) !== normQ(it.name) && (
                      <span className="block text-micro text-ink-2">
                        {it.src}
                      </span>
                    )}
                    <span className="num block text-micro text-ink-2">
                      {it.countsText}
                    </span>
                  </span>
                  <span className="num w-[4.5rem] shrink-0 text-right text-label text-ink">
                    {it.pctText}
                  </span>
                  <span className="num w-[5rem] shrink-0 text-right text-micro text-ink-2">
                    {it.gapText ?? ""}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
