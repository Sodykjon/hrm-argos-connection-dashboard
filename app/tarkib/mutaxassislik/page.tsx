import {
  SPEC,
  SV,
  specGap,
  specKoef,
  specR5Share,
  specTaminl,
  type SpecVals,
} from "@/lib/spec";
import { regionLabel, regionSlug } from "@/lib/regions";
import { breaksOf, spreadPp } from "@/lib/scales";
import {
  fmtDate,
  fmtInt,
  fmtPct,
  fmtRatio,
  fmtStavka,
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
import { DataTable } from "@/components/ui/DataTable";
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
import { SpecPicker, type SpecPick } from "@/components/tarkib/SpecPicker";
import { SpecDistricts } from "@/components/tarkib/SpecDistricts";

export const dynamic = "force-dynamic";

/**
 * A gap below half a ставка is a rounding residue, not a shortage: `shtat` is
 * fractional (0,25 and 0,5 posts are normal), and «1 ставка етишмайди» would be
 * a false claim after fmtStavka rounds it to «0».
 */
const GAP_FLOOR = 0.5;

function pctCell(v: number): number {
  return Math.round(v * 1000) / 10;
}

function one(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" ? value : undefined;
}

export default async function SpecPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const S = await getS();
  const lang = await getLang();
  const sp = await searchParams;
  const m = one(sp.m);
  const t = one(sp.t);

  // `agg` rows are group totals — «Врачлар», «Ўрта тиббиёт ходимлари». They are
  // never selectable and never ranked beside their own members; they surface as
  // the band-1 benchmark, which is the only honest use of a group total.
  const pickable = SPEC.cats.filter((c) => !c.agg);
  const fallback = [...pickable]
    .filter((c) => c.grp === "vrach")
    .sort((a, b) => specGap(b.nat) - specGap(a.nat))[0];
  const cat = pickable.find((c) => c.slug === m) ?? fallback;

  const openName = t
    ? SPEC.regionOrder.find((name) => regionSlug(name) === t)
    : undefined;
  const openSlug = openName ? regionSlug(openName) : undefined;

  const v: SpecVals = cat.nat;
  const cov = specTaminl(v);
  const gap = specGap(v);
  const shtat = v[SV.shtat];
  const people = v[SV.jismoniy];

  const grpAgg = SPEC.cats.find((c) => c.agg && c.grp === cat.grp);
  const grpCov = grpAgg ? specTaminl(grpAgg.nat) : null;
  // Only two groups carry an agg row, and only their labels exist in the
  // dictionary; the other four ship with no comparator rather than an invented
  // one.
  const grpLabel =
    cat.grp === "vrach"
      ? S.tarkib.cat.vrach
      : cat.grp === "orta"
        ? S.tarkib.cat.orta
        : null;
  // A marker at exactly 100 % would be a second ink vertical on the 100 % rule.
  const markerAt = grpCov !== null && grpCov < 1 ? grpCov : undefined;

  const r5 = specR5Share(v);
  const grpR5 = grpAgg ? specR5Share(grpAgg.nat) : null;

  // ------------------------------------------------------------------ band P
  const picks: SpecPick[] = [...pickable]
    .sort((a, b) => specGap(b.nat) - specGap(a.nat))
    .map((c) => {
      const cv = c.nat[SV.shtat] > 0 ? specTaminl(c.nat) : null;
      const g = specGap(c.nat);
      return {
        slug: c.slug,
        name: c.name,
        src: c.src,
        grp: c.grp,
        pct: cv,
        pctText: cv === null ? "—" : fmtPct(cv, 1),
        countsText: S.tarkib.listCounts(
          fmtInt(c.nat[SV.jismoniy]),
          fmtStavka(c.nat[SV.shtat]),
        ),
        gapText: g > GAP_FLOOR ? fmtStavka(-g) : null,
      };
    });

  // ------------------------------------------------------------------ band 2
  const facts: [FactProps, FactProps, FactProps] = [
    {
      label: S.tarkib.factBosh,
      value: fmtStavka(v[SV.bosh]),
      basis:
        shtat > 0
          ? S.tarkib.spec.factBoshBasis(fmtPct(v[SV.bosh] / shtat, 1))
          : undefined,
      // Only a fifth of this lavozim's shortage is declared as vacant — the
      // specialty-level version of the national hidden-vacancy finding.
      benchmark:
        gap > GAP_FLOOR
          ? {
              label: S.tarkib.spec.factBoshBench(
                fmtPct(v[SV.bosh] / gap, 1),
                fmtStavka(gap),
              ),
            }
          : undefined,
    },
    {
      label: S.tarkib.col.perPerson,
      value: people > 0 ? fmtRatio(specKoef(v)) : "—",
      basis:
        people > 0
          ? S.tarkib.spec.factKoefBasis(
              fmtStavka(v[SV.band]),
              fmtInt(people),
            )
          : undefined,
      benchmark:
        grpLabel && grpAgg
          ? {
              label: S.tarkib.spec.benchKoef(
                grpLabel,
                fmtRatio(specKoef(grpAgg.nat)),
              ),
            }
          : undefined,
    },
    {
      label: S.tarkib.spec.factRisk,
      // figure-md ⇒ one decimal, like its basis line (00 §5, §13 item 26).
      value: r5 === null ? "—" : fmtPct(r5, 1),
      basis:
        r5 === null
          ? S.tarkib.spec.brokenShort
          : S.tarkib.spec.factRiskBasis(
              fmtInt(v[SV.pens] ?? 0),
              fmtInt(v[SV.yaqin] ?? 0),
              fmtInt(people),
            ),
      // The comparator stays even where this row's own value is missing: it is
      // still true, and dropping it would leave the reader with nothing.
      benchmark:
        grpLabel && grpR5 !== null
          ? { label: S.tarkib.spec.benchRisk(grpLabel, fmtPct(grpR5, 1)) }
          : undefined,
    },
  ];

  // ------------------------------------------------------------------ band 3
  const ranked = SPEC.regionOrder.map((name, i) => ({
    name,
    rv: cat.r[i],
    v: cat.r[i][SV.shtat] > 0 ? specTaminl(cat.r[i]) : null,
  }))
    // Nulls last: a region with no establishment for this lavozim is not the
    // worst-covered region, it is an unmeasured one.
    .sort((a, b) => (a.v ?? 2) - (b.v ?? 2));

  const items: RankedItem[] = ranked.map(({ name, rv, v: rvShare }, i) => ({
    name,
    label: regionLabel(name, lang),
    href: `/tarkib/mutaxassislik?m=${cat.slug}&t=${regionSlug(name)}`,
    value: rvShare,
    valueText: rvShare === null ? "—" : fmtPct(rvShare, 1),
    countText: S.tarkib.listCounts(
      fmtInt(rv[SV.jismoniy]),
      fmtStavka(rv[SV.shtat]),
    ),
    rule:
      rv[SV.shtat] > 0
        ? { shtat: rv[SV.shtat], band: rv[SV.jismoniy] }
        : { shtat: 0, band: null },
    flag: i < 3 && rvShare !== null,
  }));

  const mapData: MapDatum[] = ranked.map(({ name, rv, v: rvShare }) => ({
    name,
    value: rvShare,
    lines: [
      `${S.tarkib.col.taminl}: ${rvShare === null ? "—" : fmtPct(rvShare, 1)}`,
      S.tarkib.listCounts(fmtInt(rv[SV.jismoniy]), fmtStavka(rv[SV.shtat])),
      `${S.tarkib.col.gap}: ${fmtStavka(Math.max(0, specGap(rv)))}`,
    ],
  }));

  // ------------------------------------------------------------------ 4.1
  const cols = [
    { key: "region", header: S.tarkib.col.region },
    { key: "shtat", header: S.tarkib.col.shtat, unit: S.tarkib.unit.stavka },
    { key: "people", header: S.tarkib.col.people, unit: S.tarkib.unit.people },
    { key: "taminl", header: S.tarkib.col.taminl, hint: S.tarkib.hint.taminl },
    { key: "bosh", header: S.tarkib.col.bosh, unit: S.tarkib.unit.stavka },
    { key: "gap", header: S.tarkib.col.gap, hint: S.tarkib.hint.gap },
    {
      key: "perPerson",
      header: S.tarkib.col.perPerson,
      hint: S.tarkib.hint.perPerson,
    },
    { key: "pens", header: S.tarkib.col.pens, unit: S.tarkib.unit.people },
    { key: "risk5", header: S.tarkib.col.risk5, hint: S.tarkib.hint.risk5 },
  ];

  const rows = SPEC.regionOrder.map((name, i) => {
    const rv = cat.r[i];
    const has = rv[SV.shtat] > 0;
    const rr5 = specR5Share(rv);
    const pens = rv[SV.pens];
    return {
      key: name,
      cells: [
        cellText(regionLabel(name, lang), { title: regionLabel(name, lang) }),
        cellNum(rv[SV.shtat], fmtStavka(rv[SV.shtat])),
        cellNum(rv[SV.jismoniy], fmtInt(rv[SV.jismoniy])),
        has
          ? cellNum(specTaminl(rv), fmtPct(specTaminl(rv), 1))
          : cellNone(),
        cellNum(rv[SV.bosh], fmtStavka(rv[SV.bosh])),
        has ? cellNum(specGap(rv), fmtStavka(specGap(rv))) : cellNone(),
        has && rv[SV.jismoniy] > 0
          ? cellNum(specKoef(rv), fmtRatio(specKoef(rv)))
          : cellNone(),
        // 48 of 3 318 regional rows failed source validation: «—», never 0.
        pens === null ? cellNone() : cellNum(pens, fmtInt(pens)),
        rr5 === null ? cellNone() : cellNum(rr5, fmtPct(rr5, 1)),
      ] as Cell[],
    };
  });

  const natR5 = specR5Share(v);
  const natPens = v[SV.pens];
  const total = {
    label: S.ui.units.totalRow,
    cells: [
      cellNum(shtat, fmtStavka(shtat)),
      cellNum(people, fmtInt(people)),
      shtat > 0 ? cellNum(cov, fmtPct(cov, 1)) : cellNone(),
      cellNum(v[SV.bosh], fmtStavka(v[SV.bosh])),
      shtat > 0 ? cellNum(gap, fmtStavka(gap)) : cellNone(),
      people > 0 ? cellNum(specKoef(v), fmtRatio(specKoef(v))) : cellNone(),
      natPens === null ? cellNone() : cellNum(natPens, fmtInt(natPens)),
      natR5 === null ? cellNone() : cellNum(natR5, fmtPct(natR5, 1)),
    ] as Cell[],
  };

  const specExport: ExportSpec = {
    filename: `lavozim_${cat.slug}_${SPEC.date}`,
    sheet: S.tarkib.spec.sheet,
    columns: cols.map((c) => c.header),
    rows: [
      ...SPEC.regionOrder.map((name, i) => {
        const rv = cat.r[i];
        const has = rv[SV.shtat] > 0;
        const rr5 = specR5Share(rv);
        return [
          regionLabel(name, lang),
          rv[SV.shtat],
          rv[SV.jismoniy],
          has ? pctCell(specTaminl(rv)) : "",
          rv[SV.bosh],
          has ? specGap(rv) : "",
          has && rv[SV.jismoniy] > 0
            ? Math.round(specKoef(rv) * 100) / 100
            : "",
          rv[SV.pens] ?? "",
          rr5 === null ? "" : pctCell(rr5),
        ];
      }),
      [
        S.ui.units.totalRow,
        shtat,
        people,
        shtat > 0 ? pctCell(cov) : "",
        v[SV.bosh],
        shtat > 0 ? gap : "",
        people > 0 ? Math.round(specKoef(v) * 100) / 100 : "",
        natPens ?? "",
        natR5 === null ? "" : pctCell(natR5),
      ],
    ],
  };

  // The broken-row note is shown only when such a row is actually on screen.
  const hasBroken = cat.r.some(
    (rv) => rv[SV.pens] === null && rv[SV.jismoniy] > 0,
  );

  // ------------------------------------------------------------------ band 5
  const worst = items.filter((i) => i.value !== null).slice(0, 3);
  const worstList = worst.map((w) => `${w.label} (${w.valueText})`).join(", ");

  return (
    <>
      <DrilldownRow
        className="mb-3"
        links={[{ label: S.tarkib.backToNational, href: "/tarkib" }]}
      />
      <PageHead
        title={S.tarkib.h1Spec}
        sources={[
          {
            // SPEC.date and TARKIB.date are the same day, from the same
            // workbooks, so one stamp is correct.
            asOf: S.ui.asOf(fmtDate(SPEC.date)),
            source: S.tarkib.sourceShort,
            population: S.tarkib.spec.pop(
              fmtInt(pickable.length),
              fmtInt(SPEC.regionOrder.length),
            ),
          },
        ]}
      />

      {/* Band P — the picker. A navigation control, not an analytical band: it
          carries no figure band 1 or band 3 does not also carry. */}
      <Band>
        <Panel title={S.tarkib.spec.pickTitle} titleAs="h2">
          <SpecPicker items={picks} selected={cat.slug} openRegion={openSlug} />
        </Panel>
      </Band>

      {/* Band 1 — Хулоса. */}
      <Band>
        <Verdict
          sentence={
            people === 0
              ? S.tarkib.spec.findingNone(cat.name, fmtStavka(shtat))
              : gap > GAP_FLOOR
                ? S.tarkib.spec.finding(
                    cat.name,
                    fmtPct(cov, 1),
                    fmtStavka(shtat),
                    fmtInt(people),
                    fmtStavka(gap),
                  )
                : S.tarkib.spec.findingFull(
                    cat.name,
                    fmtPct(cov, 1),
                    fmtStavka(shtat),
                    fmtInt(people),
                  )
          }
          // One decimal, matching the sentence above and the rule below
          // (00 §5, §13 item 26).
          figure={shtat > 0 ? fmtPct(cov, 1) : "—"}
          denominator={S.tarkib.ofStavka(fmtStavka(shtat))}
          rule={{
            shtat,
            band: shtat > 0 ? people : null,
            benchmark: markerAt,
            benchmarkLabel:
              markerAt !== undefined && grpLabel
                ? S.tarkib.spec.benchGroupShort(grpLabel, fmtPct(markerAt, 1))
                : undefined,
            valueText: shtat > 0 ? fmtPct(cov, 1) : "—",
            countsText: S.tarkib.spec.ruleCounts(
              fmtInt(people),
              fmtStavka(Math.max(0, gap)),
            ),
            alt:
              markerAt !== undefined
                ? S.tarkib.ruleAltBench(
                    fmtStavka(shtat),
                    fmtInt(people),
                    fmtPct(cov, 1),
                    fmtStavka(Math.max(0, gap)),
                    fmtPct(shtat > 0 ? Math.max(0, gap) / shtat : 0, 1),
                    fmtPct(markerAt, 1),
                  )
                : S.tarkib.ruleAlt(
                    fmtStavka(shtat),
                    fmtInt(people),
                    fmtPct(cov, 1),
                    fmtStavka(Math.max(0, gap)),
                    fmtPct(shtat > 0 ? Math.max(0, gap) / shtat : 0, 1),
                  ),
          }}
          // A group figure past the 100 % rule cannot be a marker inside the
          // track, so it is stated as a chip instead.
          benchmark={
            grpCov !== null && grpCov >= 1 && grpLabel
              ? // The same value the rule's benchmarkLabel prints — one
                // measurement, one grammar (00 §5, §13 item 27).
                { label: S.tarkib.spec.benchGroup(grpLabel, fmtPct(grpCov, 1)) }
              : undefined
          }
        />
      </Band>

      <Band>
        <FactRow facts={facts} />
      </Band>

      {/* Band 3 — the same frozen 60/70/80/90 breaks as /tarkib, deliberately,
          so two lavozims are comparable at a glance. */}
      <WhereBand
        id="spec-where-band"
        title={S.tarkib.spec.whereTitle(cat.name)}
        hint={S.tarkib.spec.whereHint}
        mapBelow={
          spreadPp(
            items
              .map((i) => i.value)
              .filter((x): x is number => x !== null),
          ) < 15
        }
        list={<RankedList id="spec-where" items={items} />}
        map={
          <RegionMap
            metric="vrachTaminot"
            data={mapData}
            hrefBase={`/tarkib/mutaxassislik?m=${cat.slug}&t=`}
            metricLabel={S.tarkib.col.taminl}
            // A class break is a SCALE LABEL, not a measurement — digits 0 is
            // correct here and only here (00 §5, §13 item 27).
            breakLabels={breaksOf("vrachTaminot").map((b) => fmtPct(b, 0))}
            ariaLabel={S.tarkib.spec.mapAria(cat.name)}
            describedById="spec-where"
          />
        }
      />

      {/* Band 4 — Тафсилот. */}
      <Band className="flex flex-col gap-6">
        <Panel
          title={S.tarkib.spec.tableTitle}
          note={
            <Note
              variant="source"
              title={S.ui.note.source}
              items={
                hasBroken
                  ? [S.tarkib.spec.brokenNote, S.tarkib.note.recalc]
                  : [S.tarkib.note.recalc]
              }
            />
          }
        >
          <DataTable
            caption={S.tarkib.spec.captionRegions(cat.name)}
            columns={cols}
            rows={rows}
            total={total}
            defaultSort={{ column: 3, direction: "asc" }}
            density="regular"
            export={specExport}
          />
        </Panel>

        <Panel title={S.tarkib.spec.distTitle}>
          <SpecDistricts
            regions={SPEC.regionOrder.map((name) => ({
              name,
              label: regionLabel(name, lang),
              slug: regionSlug(name),
            }))}
            catSlug={cat.slug}
            catName={cat.name}
            openSlug={openSlug}
            openLabel={openName ? regionLabel(openName, lang) : undefined}
          />
        </Panel>

        <Note
          variant="limits"
          title={S.ui.note.limits}
          items={[
            S.tarkib.limits["1"],
            S.tarkib.limits["2"],
            S.tarkib.limits["3"](fmtDate(SPEC.date)),
            S.tarkib.limits["4"],
          ]}
        />
      </Band>

      <Band>
        <OrderBand
          title={S.ui.order.title}
          order={
            gap > GAP_FLOOR
              ? S.tarkib.spec.order(cat.name, fmtStavka(gap), worstList)
              : // A nationally covered lavozim can still be empty in three
                // regions, so the worst three are named either way.
                S.tarkib.spec.orderFull(cat.name, worstList)
          }
          export={{ ...specExport, label: S.tarkib.spec.exportLabel }}
          links={[
            {
              label: S.tarkib.spec.allLavozims,
              href: "/tarkib/mutaxassislik",
              hint: S.tarkib.spec.allLavozimsHint,
            },
            {
              label: S.tarkib.backToNational,
              href: "/tarkib",
              hint: S.tarkib.allRegionsHint,
            },
          ]}
        />
      </Band>
    </>
  );
}
