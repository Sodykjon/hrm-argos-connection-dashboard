import { notFound } from "next/navigation";
import {
  TARKIB,
  taminlShare,
  vakShare,
  vrachTaminlShare,
  vrachHidden,
  risk5Share,
  vrachRisk5Share,
  koef,
  type TarkibCat,
} from "@/lib/tarkib";
import { regionFromSlug, regionLabel, regionSlug } from "@/lib/regions";
import {
  fmtDate,
  fmtInt,
  fmtPct,
  fmtPctOf,
  fmtPp,
  fmtRatio,
  fmtSigned,
  fmtStavka,
  isNearlyUnchanged,
} from "@/lib/format";
import {
  cellNone,
  cellNum,
  cellText,
  type Cell,
  type ExportSpec,
} from "@/lib/table";
import { getLang, getS } from "@/lib/i18n/server";
import { Band } from "@/components/ui/Band";
import { CompositionBar } from "@/components/ui/CompositionBar";
import { DataTable } from "@/components/ui/DataTable";
import { DistBars } from "@/components/ui/DistBars";
import { DrilldownRow } from "@/components/ui/DrilldownRow";
import { FactRow, type FactProps } from "@/components/ui/Fact";
import { Note } from "@/components/ui/Note";
import { OrderBand } from "@/components/ui/OrderBand";
import { PageHead } from "@/components/ui/PageHead";
import { Panel } from "@/components/ui/Panel";
import { SectionHead } from "@/components/ui/SectionHead";
import { Verdict } from "@/components/ui/Verdict";

export const dynamic = "force-dynamic";

/** A share as a spreadsheet number: 0.538 -> 53,8. Never reaches the DOM. */
function pctCell(v: number): number {
  return Math.round(v * 1000) / 10;
}

export default async function TarkibRegionPage({
  params,
}: {
  params: Promise<{ region: string }>;
}) {
  const S = await getS();
  const lang = await getLang();
  const { region: slug } = await params;

  const known = Object.keys(TARKIB.regions);
  const name = regionFromSlug(slug, known);
  if (!name) notFound();

  const r = TARKIB.regions[name];
  if (!r) notFound();

  const n = TARKIB.national;
  const label = regionLabel(name, lang);

  // Rank 1 = the worst doctor coverage, the same direction the parent page's
  // list runs in — and the sentence says which end it counts from.
  const rank =
    known
      .map((k) => ({ k, v: vrachTaminlShare(TARKIB.regions[k]) }))
      .sort((a, b) => a.v - b.v)
      .findIndex((x) => x.k === name) + 1;

  const v = vrachTaminlShare(r);
  const nat = vrachTaminlShare(n);
  const deltaPp = (v - nat) * 100;
  const gap = r.vrach.shtat - r.vrach.jismoniy;
  const hidden = vrachHidden(r);
  const natHiddenShare = vrachHidden(n) / n.vrach.shtat;

  const facts: [FactProps, FactProps, FactProps] = [
    {
      label: S.tarkib.factBosh,
      value: fmtStavka(r.vrach.bosh),
      basis: S.tarkib.factBoshBasis(fmtPct(r.vrach.bosh / r.vrach.shtat, 1)),
      benchmark: {
        label: S.tarkib.benchInRepublic(
          fmtPct(n.vrach.bosh / n.vrach.shtat, 1),
        ),
      },
    },
    {
      label: S.tarkib.factHidden,
      value: fmtStavka(hidden),
      // The chip compares SHARES, so the fact prints its own share first —
      // otherwise the comparator is an unlike quantity.
      basis: S.tarkib.factHiddenBasisPct(fmtPct(hidden / r.vrach.shtat, 1)),
      benchmark: {
        label: S.tarkib.benchInRepublic(fmtPct(natHiddenShare, 1)),
      },
    },
    {
      label: S.tarkib.factRisk,
      // figure-md ⇒ one decimal, like its basis line (00 §5, §13 item 26).
      value: fmtPct(vrachRisk5Share(r), 1),
      basis: S.tarkib.factRiskBasis(
        fmtInt(r.vrach.pens),
        fmtInt(r.vrach.yaqin),
        fmtInt(r.vrach.jismoniy),
      ),
      benchmark: {
        label: S.tarkib.benchInRepublic(fmtPct(vrachRisk5Share(n), 1)),
      },
    },
  ];

  // ------------------------------------------------------ band 3, districts
  const distCols = [
    { key: "district", header: S.tarkib.col.district },
    { key: "shtat", header: S.tarkib.col.shtat, unit: S.tarkib.unit.stavka },
    { key: "people", header: S.tarkib.col.people, unit: S.tarkib.unit.people },
    { key: "taminl", header: S.tarkib.col.taminl, hint: S.tarkib.hint.taminl },
    { key: "bosh", header: S.tarkib.col.bosh, unit: S.tarkib.unit.stavka },
    { key: "pens", header: S.tarkib.col.pens, unit: S.tarkib.unit.people },
    { key: "risk5", header: S.tarkib.col.risk5, hint: S.tarkib.hint.risk5 },
    {
      key: "vrachTaminl",
      header: S.tarkib.col.vrachTaminl,
      hint: S.tarkib.hint.vrachTaminl,
    },
    {
      key: "net",
      header: S.tarkib.col.net,
      unit: S.tarkib.unit.people,
      hint: S.tarkib.hint.net,
    },
  ];

  const distRows = r.districts.map((d) => {
    const cover = d.shtat > 0 ? d.jismoniy / d.shtat : 0;
    return {
      key: d.name,
      cells: [
        cellText(d.name, { title: d.name }),
        cellNum(d.shtat, fmtStavka(d.shtat)),
        cellNum(d.jismoniy, fmtInt(d.jismoniy)),
        d.shtat > 0 ? cellNum(cover, fmtPct(cover, 1)) : cellNone(),
        cellNum(d.bosh, fmtStavka(d.bosh)),
        cellNum(d.pens, fmtInt(d.pens)),
        // `.r5` and `.vrachTaminl` arrive from the source ALREADY in percent —
        // divided by 100 exactly once, here and nowhere else.
        cellNum(d.r5 / 100, fmtPct(d.r5 / 100, 1)),
        d.shtat > 0
          ? cellNum(d.vrachTaminl / 100, fmtPct(d.vrachTaminl / 100, 1))
          : cellNone(),
        cellNum(d.sof, fmtSigned(d.sof, 0)),
      ] as Cell[],
    };
  });

  const distTotal = {
    label: S.ui.units.totalRow,
    cells: [
      cellNum(r.shtat, fmtStavka(r.shtat)),
      cellNum(r.jismoniy, fmtInt(r.jismoniy)),
      cellNum(taminlShare(r), fmtPct(taminlShare(r), 1)),
      cellNum(r.bosh, fmtStavka(r.bosh)),
      cellNum(r.pens, fmtInt(r.pens)),
      cellNum(risk5Share(r), fmtPct(risk5Share(r), 1)),
      cellNum(v, fmtPct(v, 1)),
      cellNum(r.qabul - r.boshagan, fmtSigned(r.qabul - r.boshagan, 0)),
    ] as Cell[],
  };

  const distExport: ExportSpec = {
    filename: `tarkib_${regionSlug(name)}_tumanlar_${TARKIB.date}`,
    sheet: S.tarkib.sheet.tumanlar,
    columns: distCols.map((c) => c.header),
    rows: [
      ...r.districts.map((d) => [
        d.name,
        d.shtat,
        d.jismoniy,
        d.shtat > 0 ? pctCell(d.jismoniy / d.shtat) : "",
        d.bosh,
        d.pens,
        d.r5,
        d.vrachTaminl,
        d.sof,
      ]),
      [
        S.ui.units.totalRow,
        r.shtat,
        r.jismoniy,
        pctCell(taminlShare(r)),
        r.bosh,
        r.pens,
        pctCell(risk5Share(r)),
        pctCell(v),
        r.qabul - r.boshagan,
      ],
    ],
  };

  // ------------------------------------------------------------- 4.1 cats
  // «Олий маълумотли нотиббий» and «Провизор ва фармацевт» ship as the single
  // named aggregate the dictionary carries (cat.rest), which is also what the
  // composition bar below draws — the two panels never disagree.
  const catOf = (key: string) => r.cats.find((c) => c.key === key);
  const sum = (keys: string[], pick: (c: TarkibCat) => number) =>
    keys.reduce((s, k) => {
      const c = catOf(k);
      return s + (c ? pick(c) : 0);
    }, 0);

  const catRowsData = [
    { key: "vrach", label: S.tarkib.cat.vrach, keys: ["vrach"] },
    { key: "orta", label: S.tarkib.cat.orta, keys: ["orta"] },
    { key: "kichik", label: S.tarkib.cat.kichik, keys: ["kichik"] },
    { key: "boshqa", label: S.tarkib.cat.boshqa, keys: ["boshqa"] },
    { key: "rest", label: S.tarkib.cat.rest, keys: ["notibbiy", "provfarm"] },
  ].map((c) => ({
    ...c,
    shtat: sum(c.keys, (x) => x.shtat),
    bosh: sum(c.keys, (x) => x.bosh),
    jismoniy: sum(c.keys, (x) => x.jismoniy),
    band: sum(c.keys, (x) => x.band),
    dekret: sum(c.keys, (x) => x.dekret),
  }));

  const catCols = [
    { key: "cat", header: S.tarkib.col.cat },
    { key: "shtat", header: S.tarkib.col.shtat, unit: S.tarkib.unit.stavka },
    { key: "bosh", header: S.tarkib.col.bosh, unit: S.tarkib.unit.stavka },
    {
      key: "boshRate",
      header: S.tarkib.col.boshRate,
      hint: S.tarkib.hint.boshRate,
    },
    { key: "people", header: S.tarkib.col.people, unit: S.tarkib.unit.people },
    { key: "taminl", header: S.tarkib.col.taminl, hint: S.tarkib.hint.taminl },
    {
      key: "perPerson",
      header: S.tarkib.col.perPerson,
      hint: S.tarkib.hint.perPerson,
    },
    { key: "dekret", header: S.tarkib.col.dekret, unit: S.tarkib.unit.people },
  ];

  const catRows = catRowsData.map((c) => ({
    key: c.key,
    cells: [
      cellText(c.label),
      cellNum(c.shtat, fmtStavka(c.shtat)),
      cellNum(c.bosh, fmtStavka(c.bosh)),
      cellNum(vakShare(c), fmtPct(vakShare(c), 1)),
      cellNum(c.jismoniy, fmtInt(c.jismoniy)),
      c.jismoniy > 0
        ? cellNum(taminlShare(c), fmtPct(taminlShare(c), 1))
        : cellNone(),
      c.jismoniy > 0 ? cellNum(koef(c), fmtRatio(koef(c))) : cellNone(),
      cellNum(c.dekret, fmtInt(c.dekret)),
    ] as Cell[],
  }));

  const catTotal = {
    label: S.ui.units.totalRow,
    cells: [
      cellNum(r.shtat, fmtStavka(r.shtat)),
      cellNum(r.bosh, fmtStavka(r.bosh)),
      cellNum(vakShare(r), fmtPct(vakShare(r), 1)),
      cellNum(r.jismoniy, fmtInt(r.jismoniy)),
      cellNum(taminlShare(r), fmtPct(taminlShare(r), 1)),
      cellNum(koef(r), fmtRatio(koef(r))),
      cellNum(r.dekret, fmtInt(r.dekret)),
    ] as Cell[],
  };

  // -------------------------------------------------------- 4.2 / 4.3 / 4.4
  const segments = catRowsData.map((c, i) => ({
    key: c.key,
    label: c.label,
    value: c.jismoniy,
    valueText: fmtInt(c.jismoniy),
    shareText: fmtPctOf(c.jismoniy, r.jismoniy, 1),
    cls: (i === 4 ? "other" : ((5 - i) as 5 | 4 | 3 | 2)) as
      | 5
      | 4
      | 3
      | 2
      | "other",
  }));

  const dist = (values: number[], labels: readonly string[]) =>
    values.map((count, i) => ({
      label: labels[i],
      count,
      countText: fmtInt(count),
      shareText: fmtPctOf(count, r.jismoniy, 1),
      cls: 4 as const,
    }));

  const gapsCols = [
    { key: "lavozim", header: S.tarkib.col.lavozim },
    { key: "shtat", header: S.tarkib.col.shtat, unit: S.tarkib.unit.stavka },
    { key: "people", header: S.tarkib.col.people, unit: S.tarkib.unit.people },
    { key: "taminl", header: S.tarkib.col.taminl, hint: S.tarkib.hint.taminl },
    { key: "gap", header: S.tarkib.col.gap, hint: S.tarkib.hint.gap },
    {
      key: "perPerson",
      header: S.tarkib.col.perPerson,
      hint: S.tarkib.hint.perPerson,
    },
    { key: "pens", header: S.tarkib.col.pens, unit: S.tarkib.unit.people },
  ];

  // ------------------------------------------------------------ 4.5 movement
  // The sort keys are the reading order, spelled out: these seven rows are a
  // narrative, not a ranking, and the table must never reorder them.
  const ORDER_KEYS = ["1", "2", "3", "4", "5", "6", "7"];
  const movement = [
    { key: "qabul", label: S.tarkib.mv.qabul, count: r.qabul, signed: false },
    {
      key: "boshagan",
      label: S.tarkib.mv.boshagan,
      count: r.boshagan,
      signed: false,
    },
    {
      key: "net",
      label: S.tarkib.mv.net,
      count: r.qabul - r.boshagan,
      signed: true,
    },
    { key: "dekret", label: S.tarkib.mv.dekret, count: r.dekret, signed: false },
    { key: "ayol", label: S.tarkib.mv.ayol, count: r.ayol, signed: false },
    { key: "erkak", label: S.tarkib.mv.erkak, count: r.erkak, signed: false },
    {
      key: "fan",
      label: S.tarkib.mv.fan,
      count: r.fanD + r.fanN,
      signed: false,
    },
  ];

  const shareCell = (count: number): Cell => {
    const share = r.jismoniy > 0 ? count / r.jismoniy : 0;
    // A printed «0,0%» beside a non-zero count is a lie by rounding; the value
    // is known and small, so it is named rather than blanked.
    if (count > 0 && Math.round(Math.abs(share) * 1000) === 0) {
      return cellText(S.tarkib.lessThanTenth);
    }
    return cellNum(share, fmtPct(share, 1));
  };

  // ------------------------------------------------------------- band 5
  const under = r.districts
    .filter((d) => d.vrachTaminl < 70)
    .sort((a, b) => a.vrachTaminl - b.vrachTaminl);
  const top = r.gaps[0];

  const orderSentence =
    (under.length > 0
      ? S.tarkib.regionOrder(
          label,
          fmtInt(under.length),
          fmtInt(r.districts.length),
          under
            .slice(0, 3)
            .map((d) => `${d.name} (${fmtPct(d.vrachTaminl / 100, 1)})`)
            .join(", "),
        )
      : S.tarkib.regionOrderNone(fmtInt(r.districts.length))) +
    (top
      ? " " +
        S.tarkib.regionOrderSpec(
          top.name,
          fmtStavka(top.shtat),
          fmtInt(top.jismoniy),
          fmtPct(top.shtat > 0 ? top.jismoniy / top.shtat : 0, 1),
        )
      : "");

  return (
    <>
      <DrilldownRow
        className="mb-3"
        links={[{ label: S.tarkib.backToNational, href: "/tarkib" }]}
      />
      <PageHead
        title={S.tarkib.h1Region(label)}
        sources={[
          {
            asOf: S.ui.asOf(fmtDate(TARKIB.date)),
            source: S.tarkib.sourceShort,
            // This region's own head-count, never the national one.
            population: S.tarkib.pop(fmtInt(r.jismoniy)),
          },
        ]}
      />

      {/* Band 1 — the republic is drawn INSIDE this region's own track, which
          is the only way a comparator is drawn. It is never targetMet: an
          average is a comparison, not a stated target. */}
      <Band>
        <Verdict
          sentence={
            r.vrach.shtat > 0
              ? S.tarkib.regionFinding(
                  label,
                  fmtPct(v, 1),
                  fmtInt(rank),
                  fmtInt(known.length),
                  fmtPct(nat, 1),
                )
              : S.tarkib.regionFindingNone(label, fmtStavka(r.vrach.shtat))
          }
          // One decimal: the sentence above, the rule's valueText and the
          // district table below all say the same thing (00 §5, §13 item 26).
          figure={r.vrach.shtat > 0 ? fmtPct(v, 1) : "—"}
          denominator={S.tarkib.ofStavka(fmtStavka(r.vrach.shtat))}
          rule={{
            shtat: r.vrach.shtat,
            band: r.vrach.shtat > 0 ? r.vrach.jismoniy : null,
            benchmark: nat,
            benchmarkLabel: S.tarkib.benchRepublicShort(fmtPct(nat, 1)),
            valueText: r.vrach.shtat > 0 ? fmtPct(v, 1) : "—",
            countsText: S.tarkib.ruleCounts(
              fmtInt(r.vrach.jismoniy),
              fmtStavka(gap),
            ),
            alt: S.tarkib.ruleAltBench(
              fmtStavka(r.vrach.shtat),
              fmtInt(r.vrach.jismoniy),
              fmtPct(v, 1),
              fmtStavka(gap),
              fmtPct(r.vrach.shtat > 0 ? gap / r.vrach.shtat : 0, 1),
              fmtPct(nat, 1),
            ),
          }}
          benchmark={
            r.vrach.shtat > 0
              ? {
                  // One decimal, and the SAME one decimal as the rule's
                  // benchmarkLabel eight lines above: both are `nat`, and a
                  // measurement is printed identically wherever it appears
                  // (00 §5, §13 item 27).
                  label: S.tarkib.benchRepublic(fmtPct(nat, 1)),
                  // Within ±0,5 pp there is no movement to sign, and no arrow
                  // is drawn in either branch.
                  delta: isNearlyUnchanged(deltaPp)
                    ? S.tarkib.benchNearly
                    : `${fmtPp(deltaPp, 1)} ${S.ui.units.pp}`,
                }
              : undefined
          }
        />
      </Band>

      <Band>
        <FactRow facts={facts} />
      </Band>

      {/* Band 3 — the district table IS this page's «Қаерда»: districts have no
          page to link to and are not in the bundled GeoJSON, so the worst-first
          sort does the ranking work. */}
      <Band>
        <SectionHead
          id="tarkib-districts-h"
          title={S.tarkib.districtsTitle}
          hint={S.tarkib.districtsHint}
        />
        <Panel
          note={
            <Note
              variant="source"
              title={S.ui.note.source}
              items={[S.tarkib.note.districtPct, S.tarkib.note.recalc]}
            />
          }
        >
          <DataTable
            caption={S.tarkib.captionDistricts(label)}
            columns={distCols}
            rows={distRows}
            total={distTotal}
            defaultSort={{ column: 7, direction: "asc" }}
            density="regular"
            export={distExport}
          />
        </Panel>
      </Band>

      {/* Band 4 — Тафсилот. */}
      <Band className="flex flex-col gap-6">
        <Panel title={S.tarkib.catsTitle}>
          <DataTable
            caption={S.tarkib.captionCats}
            columns={catCols}
            rows={catRows}
            total={catTotal}
            defaultSort={{ column: 5, direction: "asc" }}
            density="regular"
          />
        </Panel>

        <Panel title={S.tarkib.compTitle}>
          <CompositionBar
            segments={segments}
            total={r.jismoniy}
            dense
            ariaLabel={S.tarkib.compAria}
          />
        </Panel>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Panel title={S.tarkib.bandsYosh}>
            <DistBars
              bands={dist(r.yosh, S.tarkib.yosh)}
              unit={S.tarkib.unit.people}
              ariaLabel={S.tarkib.bandsYosh}
            />
          </Panel>
          <Panel title={S.tarkib.bandsStaj}>
            <DistBars
              bands={dist(r.staj, S.tarkib.staj)}
              unit={S.tarkib.unit.people}
              ariaLabel={S.tarkib.bandsStaj}
            />
          </Panel>
          <Panel title={S.tarkib.bandsToifa}>
            <DistBars
              bands={dist(r.toifa, S.tarkib.toifa)}
              unit={S.tarkib.unit.people}
              ariaLabel={S.tarkib.bandsToifa}
            />
          </Panel>
        </div>

        <Panel title={S.tarkib.regionGapsTitle}>
          <DataTable
            caption={S.tarkib.captionRegionGaps}
            columns={gapsCols}
            rows={r.gaps.map((g) => ({
              key: g.name,
              cells: [
                cellText(g.name, { title: g.name }),
                cellNum(g.shtat, fmtStavka(g.shtat)),
                cellNum(g.jismoniy, fmtInt(g.jismoniy)),
                g.shtat > 0
                  ? cellNum(
                      g.jismoniy / g.shtat,
                      fmtPct(g.jismoniy / g.shtat, 1),
                    )
                  : cellNone(),
                cellNum(g.gap, fmtStavka(g.gap)),
                // 0 here means «not computed at this level», which is «—»,
                // not a ratio of zero.
                g.koef > 0 ? cellNum(g.koef, fmtRatio(g.koef)) : cellNone(),
                cellNum(g.pens, fmtInt(g.pens)),
              ] as Cell[],
            }))}
            defaultSort={{ column: 4, direction: "desc" }}
            density="regular"
          />
        </Panel>

        <Panel
          title={S.tarkib.movementTitle}
          note={
            <Note
              variant="source"
              title={S.ui.note.source}
              items={[S.tarkib.note.dekretInside(fmtInt(r.dekret))]}
            />
          }
        >
          <DataTable
            caption={S.tarkib.captionMovement(fmtInt(r.jismoniy))}
            columns={[
              {
                key: "indicator",
                header: S.tarkib.col.indicator,
                sortable: false,
              },
              {
                key: "count",
                header: S.tarkib.col.count,
                unit: S.tarkib.unit.people,
                sortable: false,
                align: "end" as const,
              },
              {
                key: "share",
                header: S.tarkib.col.share,
                sortable: false,
                align: "end" as const,
              },
            ]}
            // Seven rows in a fixed narrative order, not a ranking: the sort key
            // is the row's position, so the order cannot be shuffled.
            rows={movement.map((m, i) => ({
              key: m.key,
              cells: [
                cellText(m.label, { sort: ORDER_KEYS[i] }),
                cellNum(
                  m.count,
                  m.signed ? fmtSigned(m.count, 0) : fmtInt(m.count),
                ),
                shareCell(m.count),
              ] as Cell[],
            }))}
            defaultSort={{ column: 0, direction: "asc" }}
            density="regular"
          />
        </Panel>

        <Note
          variant="limits"
          title={S.ui.note.limits}
          items={[
            S.tarkib.limits["1"],
            S.tarkib.limits["2"],
            S.tarkib.limits["3"](fmtDate(TARKIB.date)),
            S.tarkib.limits["4"],
          ]}
        />
      </Band>

      <Band>
        <OrderBand
          title={S.ui.order.title}
          order={orderSentence}
          export={{ ...distExport, label: S.tarkib.exportDistrictsLabel }}
          links={[
            {
              label: S.tarkib.spec.navBtn,
              href: "/tarkib/mutaxassislik",
              hint: S.tarkib.spec.navHint,
            },
            {
              label: S.tarkib.allRegions,
              href: "/tarkib",
              hint: S.tarkib.allRegionsHint,
            },
          ]}
        />
      </Band>
    </>
  );
}
