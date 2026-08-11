"use client";

// Band 4.2 of /tarkib/mutaxassislik — the district cut of ONE lavozim inside
// ONE region. Route-local and the only JavaScript-dependent content on the
// three tarkib routes: the district files are 14 static assets of ~40 kB each
// and shipping all of them into the server render of every lavozim would be
// 560 kB for a panel most readers never open.
//
// It therefore asserts no figure that band 3, band 4.1 or the region page does
// not otherwise make available, and its server HTML is a complete, height-
// reserved EmptyState with a working link to the region page — never a blank
// box, never a spinner, never a false figure.
//
// The open region comes from `?t=` in the URL, so it survives a lavozim switch
// and the state is shareable (must-survive #21, #22).

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { fmtInt, fmtPct, fmtStavka } from "@/lib/format";
import { cellNone, cellNum, cellRule, cellText, type Cell } from "@/lib/table";
import { useS } from "@/lib/i18n/client";
import { DataTable } from "@/components/ui/DataTable";
import { EmptyState } from "@/components/ui/EmptyState";

/** [distIdx, shtat, band, jismoniy, bosh, pens, yaqin] */
type DistRow = [
  number,
  number,
  number,
  number,
  number,
  number | null,
  number | null,
];

interface SpecDistFile {
  date: string;
  region: string;
  dists: string[];
  cats: Record<string, DistRow[]>;
}

/** One fetch per region per session; the files are static assets. */
const distCache = new Map<string, Promise<SpecDistFile>>();

function loadDist(slug: string): Promise<SpecDistFile> {
  let p = distCache.get(slug);
  if (!p) {
    p = fetch(`/spec-dist/${slug}.json`).then((res) => {
      if (!res.ok) throw new Error(`spec-dist ${slug}: ${res.status}`);
      return res.json() as Promise<SpecDistFile>;
    });
    // A rejected promise must not be cached, or one flaky response makes the
    // panel permanently broken for the rest of the session.
    p.catch(() => distCache.delete(slug));
    distCache.set(slug, p);
  }
  return p;
}

export interface SpecDistrictRegion {
  /** Canonical Uzbek-Cyrillic key — the slug and the file name come from it. */
  name: string;
  label: string;
  slug: string;
}

const PANEL_HEIGHT = 320;

/** Hydration probe: nothing to subscribe to, false on the server, true after. */
const subscribeNever = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function SpecDistricts({
  regions,
  catSlug,
  catName,
  openSlug,
  openLabel,
}: {
  regions: SpecDistrictRegion[];
  catSlug: string;
  /** A lavozim name is data and is never translated. */
  catName: string;
  openSlug?: string;
  openLabel?: string;
}): React.ReactElement {
  const S = useS();
  // False in the server render and in the first client render, so the markup a
  // reader without JavaScript keeps is the complete EmptyState below. Read
  // through useSyncExternalStore rather than an effect: an effect that sets
  // state on mount is a cascading render, and this value never changes again.
  const mounted = useSyncExternalStore(
    subscribeNever,
    clientSnapshot,
    serverSnapshot,
  );

  // One state object carrying WHICH region it belongs to: with the slug inside
  // the state there is nothing to reset when the reader switches regions, and
  // the effect touches state only in its async callbacks.
  const [loaded, setLoaded] = useState<{
    slug: string;
    data: SpecDistFile | null;
    failed: boolean;
  } | null>(null);

  useEffect(() => {
    if (!openSlug) return;
    let alive = true;
    loadDist(openSlug).then(
      (d) => {
        if (alive) setLoaded({ slug: openSlug, data: d, failed: false });
      },
      () => {
        if (alive) setLoaded({ slug: openSlug, data: null, failed: true });
      },
    );
    return () => {
      alive = false;
    };
  }, [openSlug]);

  const current = loaded && loaded.slug === openSlug ? loaded : null;

  const hrefOf = (slug: string) =>
    `/tarkib/mutaxassislik?m=${catSlug}&t=${slug}`;

  return (
    <div>
      <ul className="scroll-x flex gap-2 pb-1">
        {regions.map((r) => {
          const current = r.slug === openSlug;
          return (
            <li key={r.name}>
              <Link
                href={hrefOf(r.slug)}
                scroll={false}
                aria-current={current ? "true" : undefined}
                className={`inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-chip border px-3 text-label transition-colors duration-[120ms] ease-out ${
                  current
                    ? "border-ink bg-ink text-panel"
                    : "border-edge/45 bg-panel text-ink hover:bg-paper"
                }`}
              >
                {r.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-4">
        <Body
          rowsFor={current?.data ?? null}
          failed={current?.failed ?? false}
          mounted={mounted}
          openSlug={openSlug}
          openLabel={openLabel}
          catSlug={catSlug}
          catName={catName}
          S={S}
        />
      </div>
    </div>
  );
}

function Body({
  rowsFor,
  failed,
  mounted,
  openSlug,
  openLabel,
  catSlug,
  catName,
  S,
}: {
  rowsFor: SpecDistFile | null;
  failed: boolean;
  mounted: boolean;
  openSlug?: string;
  openLabel?: string;
  catSlug: string;
  catName: string;
  S: ReturnType<typeof useS>;
}): React.ReactElement {
  // The server HTML and the no-JavaScript rendering. The escape hatch is the
  // region's own page, which carries the same districts with every category.
  if (!openSlug) {
    return (
      <EmptyState
        kind="not-yet"
        message={S.tarkib.spec.distServer}
        minHeight={PANEL_HEIGHT}
      />
    );
  }

  if (!mounted) {
    return (
      <EmptyState
        kind="not-yet"
        message={S.tarkib.spec.distServer}
        action={{
          label: S.tarkib.spec.distRegionLink,
          href: `/tarkib/${openSlug}`,
        }}
        minHeight={PANEL_HEIGHT}
      />
    );
  }

  if (failed) {
    return (
      <EmptyState
        kind="failed"
        message={S.tarkib.spec.distError}
        action={{ label: S.tarkib.spec.distRegionLink, href: `/tarkib/${openSlug}` }}
        minHeight={PANEL_HEIGHT}
      />
    );
  }

  if (!rowsFor) {
    // Three distinct states, three messages: "in flight" is not "empty" and
    // neither of them is "could not be read".
    return (
      <div
        style={{ minHeight: PANEL_HEIGHT }}
        className="flex items-center text-body text-ink-2"
      >
        <p aria-live="polite">{S.tarkib.spec.distLoading}</p>
      </div>
    );
  }

  const raw = rowsFor.cats[catSlug] ?? [];
  if (raw.length === 0) {
    return (
      <EmptyState
        kind="zero"
        message={S.tarkib.spec.distEmpty}
        action={{ label: S.tarkib.spec.distRegionLink, href: `/tarkib/${openSlug}` }}
        minHeight={PANEL_HEIGHT}
      />
    );
  }

  const rows = raw.map((d) => ({
    name: rowsFor.dists[d[0]] ?? "",
    shtat: d[1],
    jismoniy: d[3],
    bosh: d[4],
    pens: d[5],
  }));

  const columns = [
    { key: "district", header: S.tarkib.col.district },
    { key: "shtat", header: S.tarkib.col.shtat, unit: S.tarkib.unit.stavka },
    { key: "people", header: S.tarkib.col.people, unit: S.tarkib.unit.people },
    { key: "taminl", header: S.tarkib.col.taminl, hint: S.tarkib.hint.taminl },
    { key: "bosh", header: S.tarkib.col.bosh, unit: S.tarkib.unit.stavka },
    { key: "pens", header: S.tarkib.col.pens, unit: S.tarkib.unit.people },
  ];

  return (
    <DataTable
      caption={S.tarkib.spec.captionDistricts(openLabel ?? "", catName)}
      columns={columns}
      rows={rows.map((d) => ({
        key: d.name,
        cells: [
          cellText(d.name, { title: d.name }),
          cellNum(d.shtat, fmtStavka(d.shtat)),
          cellNum(d.jismoniy, fmtInt(d.jismoniy)),
          d.shtat > 0
            ? cellRule({
                sort: d.jismoniy / d.shtat,
                text: fmtPct(d.jismoniy / d.shtat, 1),
                shtat: d.shtat,
                band: d.jismoniy,
              })
            : cellNone(),
          cellNum(d.bosh, fmtStavka(d.bosh)),
          d.pens === null ? cellNone() : cellNum(d.pens, fmtInt(d.pens)),
        ] as Cell[],
      }))}
      defaultSort={{ column: 3, direction: "asc" }}
      density="regular"
      // The route's one `sm` rule column: these rows are districts, which no
      // ranked list on this page ranks, and the shtat/jismoniy pair is real.
      ruleColumn={3}
      export={{
        filename: `lavozim_${catSlug}_${openSlug}_tumanlar_${rowsFor.date}`,
        sheet: S.tarkib.spec.sheet,
        columns: columns.map((c) => c.header),
        rows: rows.map((d) => [
          d.name,
          d.shtat,
          d.jismoniy,
          d.shtat > 0 ? Math.round((d.jismoniy / d.shtat) * 1000) / 10 : "",
          d.bosh,
          d.pens ?? "",
        ]),
      }}
    />
  );
}
