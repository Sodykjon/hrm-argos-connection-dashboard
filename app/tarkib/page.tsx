import {
  TARKIB,
  taminlShare,
  vakShare,
  vrachTaminlShare,
  vrachHidden,
  risk5Share,
  vrachRisk5Share,
  koef,
} from "@/lib/tarkib";
import {
  GEO_REGIONS,
  regionFromSlug,
  regionLabel,
  regionSlug,
} from "@/lib/regions";
import { breaksOf, spreadPp } from "@/lib/scales";
import {
  NBSP,
  fmtDate,
  fmtInt,
  fmtPct,
  fmtPctOf,
  fmtRatio,
  fmtSigned,
  fmtStavka,
} from "@/lib/format";
import {
  cellLink,
  cellNum,
  cellRule,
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
import { RankedList, type RankedItem } from "@/components/ui/RankedList";
import { RegionMap, type MapDatum } from "@/components/ui/RegionMap";
import { Verdict } from "@/components/ui/Verdict";
import { WhereBand } from "@/components/ui/WhereBand";

// The dataset is bundled JSON, but the language cookie decides every string at
// request time, so the page is dynamic like the rest of the site.
export const dynamic = "force-dynamic";

/** A share as a spreadsheet number: 0.538 -> 53,8. Never reaches the DOM. */
function pctCell(v: number): number {
  return Math.round(v * 1000) / 10;
}

export default async function TarkibPage() {
  const S = await getS();
  const lang = await getLang();

  const n = TARKIB.national;
  const R = TARKIB.regions;
  const names = GEO_REGIONS.filter((name) => R[name]);

  // Band 1 — the <h1> metric. Coverage is PEOPLE ÷ штат, not банд ÷ штат: the
  // workbooks' own «таъминланиш» column divides by occupied ставка and is
  // unusable, and the unpainted part of the track has to decompose into the two
  // facts of band 2 — 12 123 declared + 14 279 hidden = 26 402 = 101 654 − 75 252.
  const vrachShare = vrachTaminlShare(n);
  const allShare = taminlShare(n);
  const uncovered = n.vrach.shtat - n.vrach.jismoniy;

  const declared = n.vrach.bosh;
  const hidden = vrachHidden(n);

  const facts: [FactProps, FactProps, FactProps] = [
    {
      label: S.tarkib.factBosh,
      value: fmtStavka(declared),
      basis: S.tarkib.factBoshBasis(fmtPct(declared / n.vrach.shtat, 1)),
      benchmark: {
        label: S.tarkib.factBoshBench(fmtStavka(n.bosh), fmtPct(vakShare(n), 1)),
      },
    },
    {
      label: S.tarkib.factHidden,
      value: fmtStavka(hidden),
      basis: S.tarkib.factHiddenBasis,
      benchmark: {
        label: S.tarkib.factHiddenBench(fmtStavka(hidden - declared)),
      },
    },
    {
      label: S.tarkib.factRisk,
      // A measured percentage: one decimal, here and in the chip below and in
      // the table — precision belongs to the quantity (00 §5, §13 item 27).
      value: fmtPct(vrachRisk5Share(n), 1),
      // «(баҳо)» is inside the basis string because `yaqin` is half the 50–59
      // band, not a count of birthdays.
      basis: S.tarkib.factRiskBasis(
        fmtInt(n.vrach.pens),
        fmtInt(n.vrach.yaqin),
        fmtInt(n.vrach.jismoniy),
      ),
      benchmark: { label: S.tarkib.factRiskBench(fmtPct(risk5Share(n), 1)) },
    },
  ];

  // Band 3 — worst doctor coverage first, always. The list is the decision
  // object; the map illustrates it and is read second by construction.
  const ranked = names
    .map((name) => ({ name, r: R[name], v: vrachTaminlShare(R[name]) }))
    .sort((a, b) => a.v - b.v);

  const items: RankedItem[] = ranked.map(({ name, r, v }, i) => ({
    name,
    label: regionLabel(name, lang),
    href: `/tarkib/${regionSlug(name)}`,
    value: v,
    valueText: fmtPct(v, 1),
    countText: S.tarkib.listCounts(
      fmtInt(r.vrach.jismoniy),
      fmtStavka(r.vrach.shtat),
    ),
    rule: { shtat: r.vrach.shtat, band: r.vrach.jismoniy },
    flag: i < 3,
  }));

  const mapData: MapDatum[] = items.map((it) => ({
    name: it.name,
    value: it.value,
    // Every line also exists in the list row or in table 4.1 — no figure lives
    // only in a hover.
    lines: [
      `${S.tarkib.col.vrachTaminl}: ${it.valueText}`,
      it.countText,
      `${S.tarkib.col.hidden}: ${fmtStavka(vrachHidden(R[it.name]))}`,
    ],
  }));

  const under70Of = (name: string) =>
    R[name].districts.filter((d) => d.vrachTaminl < 70).length;
  const distTotal = names.reduce((s, name) => s + R[name].districts.length, 0);
  const distUnder = names.reduce((s, name) => s + under70Of(name), 0);

  // The one region whose qabul equals its boshagan exactly — a source artefact
  // note 4.5 has to name. Resolved through the slug so no canonical Cyrillic
  // key is written into a route file.
  const toshkentShahri = regionFromSlug("toshkent-shahri", names);

  // ------------------------------------------------------------------ 4.1
  const vrachCols = [
    { key: "region", header: S.tarkib.col.region },
    {
      key: "vrachShtat",
      header: S.tarkib.col.vrachShtat,
      unit: S.tarkib.unit.stavka,
    },
    {
      key: "vrachPeople",
      header: S.tarkib.col.vrachPeople,
      unit: S.tarkib.unit.people,
    },
    {
      key: "vrachTaminl",
      header: S.tarkib.col.vrachTaminl,
      hint: S.tarkib.hint.vrachTaminl,
    },
    { key: "bosh", header: S.tarkib.col.bosh, unit: S.tarkib.unit.stavka },
    { key: "hidden", header: S.tarkib.col.hidden, hint: S.tarkib.hint.hidden },
    {
      key: "vrachRisk5",
      header: S.tarkib.col.vrachRisk5,
      hint: S.tarkib.hint.risk5,
    },
    {
      key: "under70",
      header: S.tarkib.col.under70,
      hint: S.tarkib.hint.under70,
    },
  ];

  const pair = (a: number, b: number) =>
    `${fmtInt(a)}${NBSP}/${NBSP}${fmtInt(b)}`;

  const vrachRows = names.map((name) => {
    const r = R[name];
    const v = vrachTaminlShare(r);
    return {
      key: name,
      cells: [
        cellLink(regionLabel(name, lang), `/tarkib/${regionSlug(name)}`),
        cellNum(r.vrach.shtat, fmtStavka(r.vrach.shtat)),
        cellNum(r.vrach.jismoniy, fmtInt(r.vrach.jismoniy)),
        cellRule({
          sort: v,
          text: fmtPct(v, 1),
          shtat: r.vrach.shtat,
          band: r.vrach.jismoniy,
        }),
        cellNum(r.vrach.bosh, fmtStavka(r.vrach.bosh)),
        cellNum(vrachHidden(r), fmtStavka(vrachHidden(r))),
        cellNum(vrachRisk5Share(r), fmtPct(vrachRisk5Share(r), 1)),
        cellNum(under70Of(name), pair(under70Of(name), r.districts.length)),
      ] as Cell[],
    };
  });

  // Stored national values, never a re-sum — except the last cell, which is a
  // COUNT of district rows below 70 % and says so in its hint (§8 item 9).
  const vrachTotal = {
    label: S.ui.units.republic,
    cells: [
      cellNum(n.vrach.shtat, fmtStavka(n.vrach.shtat)),
      cellNum(n.vrach.jismoniy, fmtInt(n.vrach.jismoniy)),
      cellNum(vrachShare, fmtPct(vrachShare, 1)),
      cellNum(n.vrach.bosh, fmtStavka(n.vrach.bosh)),
      cellNum(hidden, fmtStavka(hidden)),
      cellNum(vrachRisk5Share(n), fmtPct(vrachRisk5Share(n), 1)),
      cellNum(distUnder, pair(distUnder, distTotal)),
    ] as Cell[],
  };

  const vrachExport: ExportSpec = {
    filename: `tarkib_vrach_${TARKIB.date}`,
    sheet: S.tarkib.sheet.vrach,
    columns: vrachCols.map((c) => c.header),
    rows: [
      ...names.map((name) => {
        const r = R[name];
        return [
          regionLabel(name, lang),
          r.vrach.shtat,
          r.vrach.jismoniy,
          pctCell(vrachTaminlShare(r)),
          r.vrach.bosh,
          vrachHidden(r),
          pctCell(vrachRisk5Share(r)),
          under70Of(name),
        ];
      }),
      [
        S.ui.units.republic,
        n.vrach.shtat,
        n.vrach.jismoniy,
        pctCell(vrachShare),
        n.vrach.bosh,
        hidden,
        pctCell(vrachRisk5Share(n)),
        distUnder,
      ],
    ],
  };

  // ------------------------------------------------------------------ 4.2
  const gapsCols = [
    { key: "lavozim", header: S.tarkib.col.lavozim },
    { key: "shtat", header: S.tarkib.col.shtat, unit: S.tarkib.unit.stavka },
    { key: "people", header: S.tarkib.col.people, unit: S.tarkib.unit.people },
    { key: "taminl", header: S.tarkib.col.taminl, hint: S.tarkib.hint.taminl },
    { key: "gap", header: S.tarkib.col.gap, hint: S.tarkib.hint.gap },
    { key: "pens", header: S.tarkib.col.pens, unit: S.tarkib.unit.people },
  ];

  // ------------------------------------------------------------------ 4.3
  const catValue = (key: string) =>
    n.cats.find((c) => c.key === key)?.jismoniy ?? 0;
  // «Бошқа ходимлар» is already a real category of 64 477, so the two leftover
  // groups ship as a NAMED aggregate and never collide with it.
  const rest = catValue("notibbiy") + catValue("provfarm");
  const segments = [
    {
      key: "vrach",
      label: S.tarkib.cat.vrach,
      value: catValue("vrach"),
      cls: 5 as const,
    },
    {
      key: "orta",
      label: S.tarkib.cat.orta,
      value: catValue("orta"),
      cls: 4 as const,
    },
    {
      key: "kichik",
      label: S.tarkib.cat.kichik,
      value: catValue("kichik"),
      cls: 3 as const,
    },
    {
      key: "boshqa",
      label: S.tarkib.cat.boshqa,
      value: catValue("boshqa"),
      cls: 2 as const,
    },
    { key: "rest", label: S.tarkib.cat.rest, value: rest, cls: "other" as const },
  ].map((s) => ({
    ...s,
    valueText: fmtInt(s.value),
    shareText: fmtPctOf(s.value, n.jismoniy, 1),
  }));

  // ------------------------------------------------------------------ 4.4
  const dist = (values: number[], labels: readonly string[]) =>
    values.map((count, i) => ({
      label: labels[i],
      count,
      countText: fmtInt(count),
      shareText: fmtPctOf(count, n.jismoniy, 1),
      cls: 4 as const,
    }));

  // ------------------------------------------------------------------ 4.5
  const allCols = [
    { key: "region", header: S.tarkib.col.region },
    { key: "shtat", header: S.tarkib.col.shtat, unit: S.tarkib.unit.stavka },
    { key: "people", header: S.tarkib.col.people, unit: S.tarkib.unit.people },
    { key: "taminl", header: S.tarkib.col.taminl, hint: S.tarkib.hint.taminl },
    { key: "bosh", header: S.tarkib.col.bosh, unit: S.tarkib.unit.stavka },
    {
      key: "boshRate",
      header: S.tarkib.col.boshRate,
      hint: S.tarkib.hint.boshRate,
    },
    {
      key: "perPerson",
      header: S.tarkib.col.perPerson,
      hint: S.tarkib.hint.perPerson,
    },
    { key: "risk5", header: S.tarkib.col.risk5, hint: S.tarkib.hint.risk5 },
    {
      key: "net",
      header: S.tarkib.col.net,
      unit: S.tarkib.unit.people,
      hint: S.tarkib.hint.net,
    },
  ];

  const allRows = names.map((name) => {
    const r = R[name];
    const net = r.qabul - r.boshagan;
    return {
      key: name,
      cells: [
        cellLink(regionLabel(name, lang), `/tarkib/${regionSlug(name)}`),
        cellNum(r.shtat, fmtStavka(r.shtat)),
        cellNum(r.jismoniy, fmtInt(r.jismoniy)),
        cellNum(taminlShare(r), fmtPct(taminlShare(r), 1)),
        cellNum(r.bosh, fmtStavka(r.bosh)),
        cellNum(vakShare(r), fmtPct(vakShare(r), 1)),
        cellNum(koef(r), fmtRatio(koef(r))),
        cellNum(risk5Share(r), fmtPct(risk5Share(r), 1)),
        // The sign is the direction; no arrow glyph exists on this route.
        cellNum(net, fmtSigned(net, 0)),
      ] as Cell[],
    };
  });

  const natNet = n.qabul - n.boshagan;
  const allTotal = {
    label: S.ui.units.republic,
    cells: [
      cellNum(n.shtat, fmtStavka(n.shtat)),
      cellNum(n.jismoniy, fmtInt(n.jismoniy)),
      cellNum(allShare, fmtPct(allShare, 1)),
      cellNum(n.bosh, fmtStavka(n.bosh)),
      cellNum(vakShare(n), fmtPct(vakShare(n), 1)),
      cellNum(koef(n), fmtRatio(koef(n))),
      cellNum(risk5Share(n), fmtPct(risk5Share(n), 1)),
      cellNum(natNet, fmtSigned(natNet, 0)),
    ] as Cell[],
  };

  const allExport: ExportSpec = {
    filename: `tarkib_umumiy_${TARKIB.date}`,
    sheet: S.tarkib.sheet.umumiy,
    columns: allCols.map((c) => c.header),
    rows: [
      ...names.map((name) => {
        const r = R[name];
        return [
          regionLabel(name, lang),
          r.shtat,
          r.jismoniy,
          pctCell(taminlShare(r)),
          r.bosh,
          pctCell(vakShare(r)),
          Math.round(koef(r) * 100) / 100,
          pctCell(risk5Share(r)),
          r.qabul - r.boshagan,
        ];
      }),
      [
        S.ui.units.republic,
        n.shtat,
        n.jismoniy,
        pctCell(allShare),
        n.bosh,
        pctCell(vakShare(n)),
        Math.round(koef(n) * 100) / 100,
        pctCell(risk5Share(n)),
        natNet,
      ],
    ],
  };

  // ------------------------------------------------------------------ band 5
  const worst3 = ranked.slice(0, 3);
  const orderList = worst3
    .map(
      ({ name, r }) =>
        `${regionLabel(name, lang)} (${fmtStavka(r.vrach.shtat - r.vrach.jismoniy)})`,
    )
    .join(", ");

  return (
    <>
      {/* Band 0 — Сарлавҳа. Both dates in one clause: 01.01.2026 is the
          reporting date, 03.08.2026 the day the workbooks were downloaded. */}
      <PageHead
        title={S.tarkib.h1}
        sources={[
          {
            asOf: S.ui.asOf(fmtDate(TARKIB.date)),
            source: S.tarkib.sourceShort,
            population: S.tarkib.pop(fmtInt(n.jismoniy)),
          },
        ]}
      />

      {/* Band 1 — Хулоса. The only figure-xl on the route. */}
      <Band>
        <Verdict
          sentence={
            allShare >= 1
              ? S.tarkib.finding(
                  fmtPct(vrachShare, 1),
                  fmtStavka(n.vrach.shtat),
                  fmtInt(n.vrach.jismoniy),
                  fmtPct(allShare, 1),
                )
              : S.tarkib.findingUnder(
                  fmtPct(vrachShare, 1),
                  fmtStavka(n.vrach.shtat),
                  fmtInt(n.vrach.jismoniy),
                  fmtPct(allShare, 1),
                )
          }
          // The same grammar as the sentence above and the rule's valueText
          // below: one quantity, one number (00 §5, §13 item 26).
          figure={fmtPct(vrachShare, 1)}
          denominator={S.tarkib.ofStavka(fmtStavka(n.vrach.shtat))}
          rule={{
            shtat: n.vrach.shtat,
            band: n.vrach.jismoniy,
            valueText: fmtPct(vrachShare, 1),
            countsText: S.tarkib.ruleCounts(
              fmtInt(n.vrach.jismoniy),
              fmtStavka(uncovered),
            ),
            // Not S.ui.rule.alt: its wording says «Банд», and 75 252 is a
            // head-count, not банд ставка (89 531).
            alt: S.tarkib.ruleAlt(
              fmtStavka(n.vrach.shtat),
              fmtInt(n.vrach.jismoniy),
              fmtPct(vrachShare, 1),
              fmtStavka(uncovered),
              fmtPct(uncovered / n.vrach.shtat, 1),
            ),
          }}
        />
      </Band>

      {/* Band 2 — Уч далил. */}
      <Band>
        <FactRow facts={facts} />
      </Band>

      {/* Band 3 — Қаерда. Spread is 37,5 pp, so the map sits beside the list. */}
      <WhereBand
        id="tarkib-where-band"
        title={S.tarkib.whereTitle}
        hint={S.tarkib.whereHint}
        mapBelow={spreadPp(items.map((i) => i.value ?? 0)) < 15}
        list={<RankedList id="tarkib-where" items={items} />}
        map={
          <RegionMap
            metric="vrachTaminot"
            data={mapData}
            hrefBase="/tarkib/"
            metricLabel={S.tarkib.col.vrachTaminl}
            // Digits 0 and it stays 0: a class break is a SCALE LABEL, not a
            // measurement — it is the graduation a measurement is read
            // against, and 60,0 % would be noise (00 §5, §13 item 27).
            breakLabels={breaksOf("vrachTaminot").map((b) => fmtPct(b, 0))}
            ariaLabel={S.tarkib.mapAria}
            describedById="tarkib-where"
          />
        }
      />

      {/* Band 4 — Тафсилот. */}
      <Band className="flex flex-col gap-6">
        <Panel
          title={S.tarkib.tableVrachTitle}
          note={
            <Note
              variant="source"
              title={S.ui.note.source}
              items={[S.tarkib.note.recalc, S.tarkib.note.hidden]}
            />
          }
        >
          <DataTable
            caption={S.tarkib.captionVrach}
            columns={vrachCols}
            rows={vrachRows}
            total={vrachTotal}
            defaultSort={{ column: 3, direction: "asc" }}
            density="regular"
            export={vrachExport}
          />
        </Panel>

        <Panel
          title={S.tarkib.tableGapsTitle}
          note={
            <Note
              variant="source"
              title={S.ui.note.source}
              items={[S.tarkib.note.koefNat]}
            />
          }
        >
          <DataTable
            caption={S.tarkib.captionGaps}
            columns={gapsCols}
            rows={n.gaps.map((g) => ({
              key: g.name,
              cells: [
                cellText(g.name, { title: g.name }),
                cellNum(g.shtat, fmtStavka(g.shtat)),
                cellNum(g.jismoniy, fmtInt(g.jismoniy)),
                cellNum(
                  g.jismoniy / g.shtat,
                  fmtPct(g.jismoniy / g.shtat, 1),
                ),
                cellNum(g.gap, fmtStavka(g.gap)),
                // A real 0 in the source, not missing data — never «—».
                cellNum(g.pens, fmtInt(g.pens)),
              ] as Cell[],
            }))}
            // The panel's subject is the deficit in ставка, which is the
            // quantity an order is written from; the caption states the sort.
            defaultSort={{ column: 4, direction: "desc" }}
            density="regular"
          />
          <DrilldownRow
            className="mt-4"
            links={[
              {
                label: S.tarkib.spec.navBtn,
                href: "/tarkib/mutaxassislik",
                hint: S.tarkib.spec.navHint,
              },
            ]}
          />
        </Panel>

        <Panel title={S.tarkib.compTitle}>
          <CompositionBar
            segments={segments}
            total={n.jismoniy}
            ariaLabel={S.tarkib.compAria}
          />
        </Panel>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Panel title={S.tarkib.bandsYosh}>
            <DistBars
              bands={dist(n.yosh, S.tarkib.yosh)}
              unit={S.tarkib.unit.people}
              ariaLabel={S.tarkib.bandsYosh}
            />
          </Panel>
          <Panel title={S.tarkib.bandsStaj}>
            <DistBars
              bands={dist(n.staj, S.tarkib.staj)}
              unit={S.tarkib.unit.people}
              ariaLabel={S.tarkib.bandsStaj}
            />
          </Panel>
          <Panel title={S.tarkib.bandsToifa}>
            <DistBars
              bands={dist(n.toifa, S.tarkib.toifa)}
              unit={S.tarkib.unit.people}
              ariaLabel={S.tarkib.bandsToifa}
            />
          </Panel>
        </div>

        <Panel
          title={S.tarkib.tableAllTitle}
          note={
            <Note
              variant="source"
              title={S.ui.note.source}
              items={[
                ...(toshkentShahri
                  ? [
                      S.tarkib.note.tashkentFlow(
                        fmtInt(R[toshkentShahri].qabul),
                      ),
                    ]
                  : []),
                S.tarkib.note.dekretInside(fmtInt(n.dekret)),
              ]}
            />
          }
        >
          <DataTable
            caption={S.tarkib.captionAll}
            columns={allCols}
            rows={allRows}
            total={allTotal}
            defaultSort={{ column: 3, direction: "asc" }}
            density="regular"
            export={allExport}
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

      {/* Band 5 — Топшириқ. No deadline: no dated ministry target applies to
          establishment coverage, and inventing one would breach floor 23. */}
      <Band>
        <OrderBand
          title={S.ui.order.title}
          order={S.tarkib.order(
            orderList,
            fmtInt(distUnder),
            fmtInt(distTotal),
          )}
          export={{ ...vrachExport, label: S.tarkib.exportVrachLabel }}
          links={[
            {
              label: S.tarkib.spec.navBtn,
              href: "/tarkib/mutaxassislik",
              hint: S.tarkib.spec.navHint,
            },
          ]}
        />
      </Band>
    </>
  );
}
