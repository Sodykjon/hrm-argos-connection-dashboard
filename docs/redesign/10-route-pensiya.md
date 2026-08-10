# 10 — ROUTE SPEC: `/pensiya` and `/pensiya/[region]`

Branch `redesign/clarity`. Owner: **route-pensiya**.
Governed by `docs/redesign/00-design-system.md` (the constitution) and
`docs/redesign/21-components.md` (the component contract). Where either states a value, that is the
value and this document does not restate it.

Diagnosis: `audit-route-pensiya.md`. Figures: `audit-data.md §4` (every number below is quoted from
it or computed from `data/seed-kadrlar.json`, which is reproduced in §3.0). Copy conventions and the
terminology glossary: `audit-i18n.md §5`.

Files owned: `app/pensiya/page.tsx`, `app/pensiya/[region]/page.tsx`, `components/pension/**`
(all DELETE except `ForecastBars.tsx`, which is written new).

---

## 1. THE JOB

**The one decision:** *where must replacement hiring be ordered, and how many people must it cover.*

A deputy minister opens `/pensiya` before signing a topshiriq. In the first three seconds the screen
must answer: **how many of our people will be at pension age by the end of this year, and is that a
lot?** Everything else on the page exists to size that order, locate it, and stop it being
overstated.

`/pensiya/[region]` answers the follow-up asked in the same meeting: *"how bad is this region
exactly, is it its 60+ cohort or its 50–60 cohort, and how does it sit against the republic?"*

Two things this screen is **not**: it is not a retirement forecast (nobody here is required to
retire — `pensionWorking` counts people who are **past pension age and still working**), and it is
not a vacancy screen (`/vakansiya` reads the same snapshot for `vacant`, `accepted`, `dismissed`).

**Governing figure:** `pensionWorking + reaching` — the **absolute count**, 93 709 — because a count
sizes an order and a percentage does not (`audit-route-pensiya §5.1`). Exactly one `figure-xl` on
the route, and it is this.

---

## 2. WIREFRAME

Reading order is DOM order. Numbers are the reading steps; the note after each says what draws the
eye and why.

### 2.1 Desktop — 1280 px viewport, 1240 px container, 12 cols / 24 px gap

```
╔══════════════════════════════════════════════════════════════════════════════════════╗
║ NAVY CHROME  ⬤ ВАЗИРЛИК · HRM ARGOS                    [ЎЗ|РУ] [Юклаш] [Чиқиш]      ║ 56
║              Уланиш · Тўлдирилиш · Ҳудудлар │ Таркиб · Вакансия · Пенсия             ║ 44
╚══════════════════════════════════════════════════════════════════════════════════════╝

 ┌── Band 0 · Сарлавҳа ─────────────────────────────────────────────────────────────┐
①│ Қанча ходим пенсия ёшига етиб келмоқда?                       (h1, PT Serif 28)  │ 96
 │ 06.08.2026 ҳолатига · АРГОС расмий статистикаси · тизимга юкланмаган [Захира нусха] │
 └──────────────────────────────────────────────────────────────────────────────────┘
   ① The h1 is a question in the only serif on the page, on bare paper. Nothing
      competes with it: no figure, no chart, no control in this band.

 ┌── Band 1 · Хулоса ───────────────────────────────────────────────────────────────┐
②│ Ҳар 7 ходимдан деярли биттаси — 689 089 дан 93 709 нафари —                      │
 │ йил охиригача пенсия ёшида бўлади.                        (PT Serif 28, ≤68ch)   │
 │                                                                                  │200
③│  93 709            ← figure-xl, Plex Mono 44 px, --color-ink                     │
 │  689 089 ходимдан  ← denominator, label step, --color-ink-2                      │
 │  ┆ олдинги ҳисобот 02.07.2026: 13,2%   +0,4 фоиз пункти   (Benchmark, if any)    │
 │                                                                                  │
 │ Манба ва усул: кўрсаткич АРГОСнинг «Амалдаги ходимлар сони» устунидан            │
 │ олинган; тизимнинг бошқа ҳисоботларида ходимлар қамрови фарқ қилиши мумкин.      │
 └──────────────────────────────────────────────────────────────────────────────────┘
   ② The sentence is read before the number because it is above it and it is the
      only 28 px text in the band. ③ The 44 px numeral is the single largest
      object on the whole route — there is no second figure-xl anywhere.

 ┌── Band 2 · Уч далил ─────────────────────────────────────────────────────────────┐
④│ Пенсия ёшида, ишламоқда  │ Шу йили пенсия ёшига  │ Шундан хотин-қизлар           │
 │ 79 596                   │ 14 113                │ 70 112                        │120
 │ 689 089 ходимнинг 11,6%и │ 689 089 ходимнинг 2,0%│ 93 709 нафарнинг 74,8% и      │
 │ ┆ (comparator or none)   │ ┆ (comparator or none)│ ┆ барча ходимларда 79,7%      │
 │                          │                       │ ┆ −4,9 фоиз пункти            │
 └──────────────────────────────────────────────────────────────────────────────────┘
   ④ Three columns, 24 px gap, no cards and no borders — grouped by whitespace.
      Each 24 px figure is a third the height of ③, so the hierarchy is unambiguous.

 ┌── Band 3 · Қаерда ───────────────────────────────────────────────────────────────┐
⑤│ ҚАЕРДА — пенсия ёшига яқинлик, энг юқоридан            (h2, section 18 px)       │
 │ 14 ҳудуд · 1-ўрин = энг юқори хавф                                    (hint)     │
 │                                                                                  │
 │ ┌──── RankedList, 5/12 ────────────┐ ┌──────── RegionMap, 7/12 ────────────────┐ │
 │ │ 1 Сирдарё      ███████  16,2% ›  │ │                                         │ │480
 │ │   1 704 / 10 512 нафар           │ │   [choropleth, 5 classes, edge-stroked] │ │
 │ │ 2 Тошкент ш.   ██████▏  15,8% ›  │ │                                         │ │
 │ │ … all 14 rows, no scroller …     │ │  ▤ 11,4 — 16,2%   ╲ маълумот йўқ        │ │
 │ │14 Навоий       ███      11,4% ›  │ │  Шкала нисбий                           │ │
 │ └──────────────────────────────────┘ └─────────────────────────────────────────┘ │
 │                                                                                  │
 │ Шкала нисбий: 11,4% — 16,2% оралиғи. Абсолют шкала эмас.                         │
 └──────────────────────────────────────────────────────────────────────────────────┘
   ⑤ The list is FIRST in DOM order and is the map's aria-describedby target. The
      map sits BELOW the list whenever the observed spread is under 15 pp — which,
      for this metric, it always is. The layout above is the ≥1024 px / spread ≥15 pp
      case only; see §3.4 for the real, expected layout.

 ┌── Band 4 · Тафсилот ─────────────────────────────────────────────────────────────┐
⑥│ ┌── panel: Ёш таркиби ──────────────┐ ┌── panel: Пенсия ёшига етиш прогнози ──┐ │
 │ │ 30 ёшгача    ███▌      92 763 13,5%│ │ Бугун пенсия ёшида ███▌   79 596 11,6%│ │
 │ │ 30–40 ёш     █████████ 232 933 33,8%│ │ Йил охиригача      ████▏  93 709 13,6%│ │
 │ │ 40–50 ёш     ███████   188 472 27,4%│ │ +5 йил*           ╱╱╱╱╱╱ 134 300  19%│ │
 │ │ 50–60 ёш     █████     135 589 19,7%│ │ +10 йил*          ╱╱╱╱╱╱╱ 174 900 25%│ │
 │ │ 60 ёшдан юқ. █▌         39 332  5,7%│ │ ╱ = тахминий баҳо                     │ │
 │ └───────────────────────────────────┘ └───────────────────────────────────────┘ │var
 │ Манба ва усул: АРГОС ёш гуруҳларини    Манба ва усул: * 50–60 ёш гуруҳида ёшлар │
 │ жинс кесимида бермайди…                текис тақсимланган деб олинди…           │
 │                                                                                  │
⑦│ ┌── panel: Ҳудудлар кесими ───────────────────────────────────────────────────┐ │
 │ │ [қидириш……………]                                    [Excel'га юклаш]         │ │
 │ │ Ҳудуд      Жами ходим  Хотин-қизлар  Пенсия ёшида  Шу йили  Хавфда  Улуши ▼ │ │
 │ │ Сирдарё        10 512         8 342         1 468      236   1 704   16,2% │ │
 │ │ … 15 rows incl. Республика муассасалари …                                   │ │
 │ │ РЕСПУБЛИКА    689 089       549 311        79 596   14 113  93 709   13,6% │ │
 │ └─────────────────────────────────────────────────────────────────────────────┘ │
 │ Манба ва усул: «Республика муассасалари» — вилоятларга бириктирилмаган…         │
 │                                                                                  │
⑧│ ┌── Бу маълумот нимани кўрсатмайди ──────────────────────────────────────────┐  │
 │ │ · Пенсияга чиқиш мажбурий эмас — бу рақам чиқувчилар сони эмас.             │  │
 │ │ · АРГОС ёшни фақат ўн йиллик гуруҳларда беради…                            │  │
 │ │ · Норматив мақсад йўқ…                                                     │  │
 │ │ · Аҳоли сони йўқ…                                                          │  │
 │ └────────────────────────────────────────────────────────────────────────────┘  │
 └──────────────────────────────────────────────────────────────────────────────────┘
   ⑥ Two panels, 6/12 each. ⑦ The table gets the full 12 columns — it is the
      primary data table of the page. ⑧ Closes the band, per D7.

 ┌── Band 5 · Топшириқ ─────────────────────────────────────────────────────────────┐
⑨│ ТОПШИРИҚ                                              (h2, section 18 px)        │
 │ Энг юқори учта ҳудуд — Сирдарё (1 704 нафар), Тошкент шаҳри (…), Жиззах (…) —    │180
 │ ўрин алмаштириш режасини топширсин. Республика бўйича 93 709 нафар.              │
 │ [Ҳудудлар кесимини Excel'га юклаш]                                               │
 │ Бўш иш ўринлари ва кадрлар ҳаракати ›   Врачлар бўйича штат-таҳлил ›             │
 └──────────────────────────────────────────────────────────────────────────────────┘
   ⑨ Last band, recency slot, names units + counts + the export. No deadline is
      drawn: this metric has no documented ministry target (§8).

╔══════════════════════════════════════════════════════════════════════════════════════╗
║ NAVY  Соғлиқни сақлаш вазирлиги · Манба: ARGOS HRM · Харита: geoBoundaries (CC BY 4.0)║ 64
╚══════════════════════════════════════════════════════════════════════════════════════╝
```

**Above the fold at 1366 × 768** (the reference laptop): bands 0, 1 and the top of band 2 —
the question, the finding sentence, 93 709, its denominator, its source note, and the first two
facts. The route answers its own question without scrolling.

### 2.2 Desktop — the actual expected layout (regions not uploaded)

`data/seed-kadrlar.json` ships `regions: []`. In the repo as committed, bands 3, the regional table
and the named-region order therefore render as follows, and this is the layout a reviewer will
actually see:

```
 Band 3 │ ҚАЕРДА — пенсия ёшига яқинлик, энг юқоридан
        │ ┌──────────────────────────────────────────────────────────────────────┐
        │ │                                                                      │
        │ │   Ҳудудлар кесими ҳали юкланмаган                                    │ 420
        │ │   Ҳозирча фақат республика бўйича кўрсаткич мавжуд. АРГОС статистика │ px
        │ │   бўлимидан ҳудудий CSV юклангач, рейтинг ва харита кўринади.        │
        │ │   [Маълумот юклаш ›]                                                 │
        │ └──────────────────────────────────────────────────────────────────────┘
 Band 4 │ Ёш таркиби + Прогноз panels render (both read `overall` only).
        │ The regional table panel DOES NOT RENDER AT ALL.
        │ «Бу маълумот нимани кўрсатмайди» renders, plus a fifth-slot… no: the
        │ regional-cut absence is stated by the EmptyState above, not repeated here.
 Band 5 │ ТОПШИРИҚ = the no-regions order sentence + links. NO export button.
```

### 2.3 Mobile — 390 px

```
╔══════════════════════════════╗
║ ⬤ HRM ARGOS      [ЎЗ|РУ] [⏻]║  shell: the nav WRAPS to 2–3
╟──────────────────────────────╢  rows of 32 px. It never scrolls
║ ▉Уланиш▉ Уланмаганлар        ║  sideways, never collapses to a
║ Динамика  Тўлдирилиш         ║  hamburger, and is NOT sticky
║ ──────────────────────────   ║  below 1024 px. Chrome here is
║ Кадрлар алмашинуви           ║  ≈ 168 px, not 100 px — every
║ Бўш ўринлар  Штат ва кадрлар ║  fold budget below counts it.
╚══════════════════════════════╝  Owner: 10-route-shell.md §2.2
 ┌────────────────────────────┐
①│ Қанча ходим пенсия ёшига   │  h1 wraps to 3 lines, stays 28 px
 │ етиб келмоқда?             │
 │ 06.08.2026 ҳолатига        │  stamp wraps, each part on its own line
 │ АРГОС расмий статистикаси  │
 │ [Захира нусха]             │
 ├────────────────────────────┤
②│ Ҳар 7 ходимдан деярли      │
 │ биттаси — 689 089 дан      │
 │ 93 709 нафари — йил        │
 │ охиригача пенсия ёшида     │
 │ бўлади.                    │
 │                            │
③│ 93 709          (44 px)    │  figure-xl does NOT shrink: it is the
 │ 689 089 ходимдан           │  one thing the phone must carry
 │ Манба ва усул: …           │
 ├────────────────────────────┤
④│ Пенсия ёшида,   79 596     │  facts stack, hairline between,
 │ ишламоқда                  │  each keeps its basis and comparator
 │ 689 089 ходимнинг 11,6% и  │
 │ ──────────────────────     │
 │ Шу йили етади   14 113     │
 │ ──────────────────────     │
 │ Хотин-қизлар    70 112     │
 ├────────────────────────────┤
⑤│ ҚАЕРДА                     │  RankedList first, ALWAYS.
 │ 1 Сирдарё ████  16,2% ›    │  Map below, 320 px, or the
 │ … 14 rows, no scroller …   │  EmptyState at 320 px.
 │ ┌──── map, 320 px ───────┐ │
 │ └────────────────────────┘ │
 ├────────────────────────────┤
⑥│ Ёш таркиби (panel)         │  panels stack, 16 px padding
 │ Прогноз (panel)            │
⑦│ Ҳудудлар кесими  ┌──────┐→ │  table scrolls sideways inside its
 │                  │Ҳудуд │  │  own container, «Ҳудуд» frozen,
 │                  └──────┘  │  NO column dropped
⑧│ Бу маълумот нимани…        │
 ├────────────────────────────┤
⑨│ ТОПШИРИҚ                   │
 │ [Excel'га юклаш]           │
 └────────────────────────────┘
```

### 2.4 `/pensiya/[region]` — desktop

> **Ҳудудий рақамлар — шартли.** `seed-kadrlar.json` ships `regions: []` (§2.2, §8 admission 8), so
> every regional figure below — 10 512 / 1 704 / 1 468 / 236 / 8 342 / 16,2 % and the 11,4–16,2 %
> ramp — is an **illustrative placeholder**, not a measurement. It exists to fix the layout and the
> sentence shape. Nothing here may be quoted as data; with the committed seed this route renders the
> `EmptyState`. The same caption governs §2.1's regional strip.

```
 Band 0 │ Сирдарё вилоятида қанча ходим пенсия ёшига етиб келмоқда?     (h1)
        │ 06.08.2026 ҳолатига · АРГОС расмий статистикаси · 10 512 ходим
 Band 1 │ Сирдарёда ҳар 6 ходимдан деярли биттаси — 10 512 дан 1 704
        │ нафари — йил охиригача пенсия ёшида бўлади.
        │   1 704            ┆ республика 13,6%   +2,6 фоиз пункти
        │   10 512 ходимдан
        │   Манба ва усул: …
 Band 2 │ Пенсия ёшида 1 468 │ Шу йили етади 236 │ Шундан хотин-қизлар …
 Band 3 │ РЕСПУБЛИКА ИЧИДАГИ ЎРНИ — 14 дан 1-ўрин, энг юқоридан
        │ ┌──── RankedList, all 14 regions, full width, no map ─────────┐
        │ │ 1 Сирдарё ███████ 16,2% ›  ← this region                    │
        │ │ 2 …                                                          │
        │ └──────────────────────────────────────────────────────────────┘
 Band 4 │ Ёш таркиби (region) + Прогноз (region) + Бу маълумот нимани…
 Band 5 │ ТОПШИРИҚ: Сирдарёда 1 704 нафар … [links: барча ҳудудлар ›,
        │           штат-таҳлил ›]
```

**«деярли» is not optional in that sentence.** 1 704 ÷ 10 512 = 16,21 %, and 1 ÷ 6 = 16,67 %, so
`pensionMetrics` sets `nearly = true` (`exposedShare < 1 / oneIn`) and §4.3 makes the qualifier
mandatory: without it the wireframe paints the exact overstatement §4.2's template exists to prevent.
Any replacement figures chosen for this wireframe must be re-checked against the same inequality.

Band 3 on the region page carries no map — kadrlar holds no district rows, so there is no
sub-geography to draw. The ranked list of all 14 regions with this one in it *is* the "where"
answer at region scale, and it is what stops the region page being the dead end the audit found
(defect 18).

---

## 3. BAND-BY-BAND SPEC

### 3.0 The data the route loads

```tsx
// app/pensiya/page.tsx — Server Component. No "use client" anywhere in app/.
export const dynamic = "force-dynamic";

import { getLatestKadrlar, getKadrlarHistory } from "@/lib/data";
import { pensionMetrics, pensionForecast, ageBands } from "@/lib/pension-metrics";
import { relativeRamp, spreadPp } from "@/lib/scales";
import { regionLabel, regionSlug, isGeographicRegion } from "@/lib/regions";
import { fmtInt, fmtPct, fmtPp, fmtSigned, fmtDate, isNearlyUnchanged } from "@/lib/format";
import { getLang, getS } from "@/lib/i18n/server";

const S      = await getS();
const lang   = await getLang();
const { snapshot, isSeed } = await getLatestKadrlar();
const n      = snapshot.overall;             // KadrlarStat, national row
const m      = pensionMetrics(n);            // test-pinned, unchanged
const geo    = snapshot.regions.filter((r) => isGeographicRegion(r.name));
const history = await getKadrlarHistory();   // >= 1 entry, always
```

Committed seed (`data/seed-kadrlar.json`, `date: "2026-08-06"`), which is what every figure in this
document is computed from:

| Field | Value | Field | Value |
|---|---|---|---|
| `stavka` | 715 137 | `u30` | 92 763 |
| `total` | 689 089 | `a3040` | 232 933 |
| `totalWomen` | 549 311 | `a4050` | 188 472 |
| `vacant` | 26 048 | `a5060` | 135 589 |
| `accepted` | 64 467 | `a60p` | 39 332 |
| `dismissed` | 8 140 | `pensionWorking` | 79 596 |
| `regions` | **`[]`** | `pensionWorkingWomen` | 58 956 |
| | | `reaching` | 14 113 |
| | | `reachingWomen` | 11 156 |

Derived, all reproducible: `exposed` 93 709 · `exposedShare` 13,60 % · `oneIn` 7 · `nearly` **true**
(13,60 % < 14,29 %) · `workingShare` 11,55 % · `reachingShare` 2,05 % ·
exposed women 58 956 + 11 156 = **70 112** = 74,8 % of 93 709 · workforce women share 79,7 %.

**The three national head-counts are never mixed.** This route reads the kadrlar dataset only
(689 089 people, 06.08.2026). The tarkib figure (544 674, 01.01.2026) and the organisation counts
(3 886 / 1 721) do not appear on it, in any band, in any note, in any tooltip.

---

### 3.1 Band 0 — Сарлавҳа

**Primitive:** `PageHead` (`components/ui/PageHead.tsx`, dual).

```tsx
<PageHead
  title={S.pension.h1}
  sources={[{
    asOf: S.ui.asOf(fmtDate(snapshot.date)),          // «06.08.2026 ҳолатига»
    source: S.pension.source,                          // «АРГОС расмий статистикаси»
    population: `${fmtInt(n.total)} ${S.ui.units.people}`,  // «689 089 ходим»
    seed: isSeed,
    seedLabel: S.ui.seed,                              // «Захира нусха»
    seedHint:  S.ui.seedHint,                          // «тизимга юкланмаган»
  }]}
/>
```

| Slot | Value | Source |
|---|---|---|
| `title` | «Қанча ходим пенсия ёшига етиб келмоқда?» | `S.pension.h1` — a question, unique across all seven routes |
| `asOf` | «06.08.2026 ҳолатига» | `snapshot.date` → `fmtDate` → `S.ui.asOf` |
| `source` | «АРГОС расмий статистикаси» | `S.pension.source`. Replaces «статистика конструктори» (audit-i18n §3.6: an ARGOS screen name, meaningless to the reader) |
| `population` | «689 089 ходим» | `n.total` + `S.ui.units.people` |
| `seed` | `true` in the repo as committed | `getLatestKadrlar().isSeed` — fixes blocking defect 19 |

**One stamp only.** The route reads one dataset; a second stamp would be a lie.
**Missing data:** `snapshot.date` is always present (the parser refuses a snapshot without one), so
there is no empty branch here. `population` is omitted if `n.total === 0`.

Region page: `title = S.pension.regionH1(regionLabel(name, lang))`, `population` = the region's own
`total`. Same single stamp.

---

### 3.2 Band 1 — Хулоса

**Primitives:** `Verdict` + `Note variant="source"`.

```tsx
<Band id="xulosa">
  <Verdict
    id="xulosa-v"
    sentence={
      m.oneIn >= 2
        ? S.pension.finding(fmtInt(m.oneIn), m.nearly, fmtInt(m.exposed), fmtInt(n.total))
        : S.pension.findingPlain(fmtInt(m.exposed), fmtInt(n.total))
    }
    figure={fmtInt(m.exposed)}                       // «93 709»
    denominator={S.pension.ofPeople(fmtInt(n.total))} // «689 089 ходимдан»
    benchmark={prevBenchmark}                        // see below; may be undefined
  />
  <Note variant="source" items={[S.pension.sourceMethod]} />
</Band>
```

**No `rule` prop is passed.** `ShtatRule` is the establishment instrument: its track is a штат, its
fill is *occupied posts* and its unpainted remainder is *vacancy*. Pension exposure is people ÷
people. Drawing 93 709 as blue fill against a 689 089 track would state that 595 380 posts are
vacant. The design system anticipates this case exactly — Band 1 carries "one `xl` Штат чизғичи
**or**, where the metric is not an establishment ratio, the figure with its benchmark printed beside
it" (§7). This route is the second branch. `ShtatRule` appears nowhere on `/pensiya`.

**Values:**

| Slot | Value in the seed | Derivation |
|---|---|---|
| `figure` | **93 709** | `pensionMetrics(n).exposed` = `pensionWorking + reaching` = 79 596 + 14 113. `fmtInt`. The single `figure-xl` on the route. |
| `denominator` | «689 089 ходимдан» | `n.total` → `fmtInt` → `S.pension.ofPeople` |
| `sentence` | see §4 | `S.pension.finding(...)`, computed |
| `benchmark` | see below | `getKadrlarHistory()` |

**The benchmark, and the rule for when there is none.** `pensiya` has **no normative target**
(`audit-data §5.3`: no WHO norm, no pension-replacement target, no dated ministry deadline). The
only honest comparator is the previous snapshot:

```tsx
const prev = history.length >= 2 ? history[history.length - 2] : null;
const prevBenchmark = prev
  ? (() => {
      const pm = pensionMetrics(prev.overall);
      const pp = (m.exposedShare - pm.exposedShare) * 100;
      return {
        label: S.pension.prevSnapshot(fmtDate(prev.date), fmtPct(pm.exposedShare, 1)),
        delta: isNearlyUnchanged(pp)
          ? S.pension.unchanged                       // «деярли ўзгармаган (±0,5 фоиз пунктидан кам)»
          : `${fmtSigned(pp, 1)} ${S.ui.units.pp}`,   // «+0,4 фоиз пункти»
        state: "neutral" as const,
      };
    })()
  : undefined;
```

**In the repo as committed `history.length === 1`, so `benchmark` is `undefined` and Band 1 carries
no comparator.** That is required, not a gap: floor 22 says *exactly one labelled comparator, or
none — never an invented one*. No arrow glyph is drawn in either direction (`fmtSigned` already
carries the sign; `isNearlyUnchanged` suppresses direction inside ±0,5 pp).

**The source note.** `S.pension.sourceMethod` renders in `body` / `--color-ink-2` directly beneath
the figure, inside band 1. This is `audit-route-pensiya §5.5` — ARGOS publishes several staff totals
differing by more than 100 000, and the answer to "whose number is that?" must be adjacent to the
number, not in a footer (floor 28). Band 1's "must not contain" list forbids a second figure, a
second comparison, a control and a link; a source note is none of those.

**Empty / missing data:** if `n.total === 0` or `m.exposed === 0`, `pensionMetrics` returns
`oneIn: 0` and the route renders `S.pension.findingPlain`, `figure = fmtInt(0)`, and **no**
benchmark. If the whole snapshot fails to load, `getLatestKadrlar()` returns the seed — it never
throws — so the "failed" state cannot occur on this band.

Region page: identical, with `S.pension.findingRegion(...)` / `findingRegionPlain(...)` and the
benchmark **always** present, because the national share always exists:
`label = S.pension.vsNational(fmtPct(m.exposedShare_national, 1))`,
`delta = fmtSigned((regionShare − nationalShare) * 100, 1) + " " + S.ui.units.pp`.

---

### 3.3 Band 2 — Уч далил

**Primitive:** `FactRow` with a 3-tuple. No cards, no borders, no accent dots, no fourth fact (the
tuple type refuses one).

```tsx
const exposedWomen = Math.max(0, n.pensionWorkingWomen) + Math.max(0, n.reachingWomen);
const womenOfExposed = m.exposed > 0 ? exposedWomen / m.exposed : 0;
const womenOfStaff   = n.total > 0 ? n.totalWomen / n.total : 0;
const womenPp = (womenOfExposed - womenOfStaff) * 100;

<FactRow facts={[
  { label: S.pension.working,                       // «Пенсия ёшида, ишламоқда»
    value: fmtInt(n.pensionWorking),                // 79 596
    basis: S.pension.ofStaffShare(fmtInt(n.total), fmtPct(m.workingShare, 1)) },
  { label: S.pension.reaching,                      // «Шу йили пенсия ёшига етади»
    value: fmtInt(n.reaching),                      // 14 113
    basis: S.pension.ofStaffShare(fmtInt(n.total), fmtPct(m.reachingShare, 1)) },
  { label: S.pension.women,                         // «Шундан хотин-қизлар»
    value: fmtInt(exposedWomen),                    // 70 112
    basis: S.pension.ofExposedShare(fmtInt(m.exposed), fmtPct(womenOfExposed, 1)),
    benchmark: { label: S.pension.womenBaseRate(fmtPct(womenOfStaff, 0)),   // chip ⇒ 0 dec
                 delta: isNearlyUnchanged(womenPp)
                   ? S.pension.unchanged
                   : `${fmtSigned(womenPp, 1)} ${S.ui.units.pp}`,
                 state: "neutral" } },
]} />
```

| # | Label | Value | Basis (denominator, same component) | Comparator |
|---|---|---|---|---|
| 1 | Пенсия ёшида, ишламоқда | **79 596** | «689 089 ходимнинг 11,6% и» | none in the repo; the prior snapshot's own count when `history.length ≥ 2`, as `fmtSigned` + `S.ui.units.people` |
| 2 | Шу йили пенсия ёшига етади | **14 113** | «689 089 ходимнинг 2,0% и» | same rule as 1 |
| 3 | Шундан хотин-қизлар | **70 112** | «93 709 нафарнинг 74,8% и» | «барча ходимларда 79,7%» · «−4,9 фоиз пункти» |

**Why these three, and why in this order.** Facts 1 and 2 are the two components of the governing
figure and `audit-route-pensiya §5.2` requires they stay adjacent to it so the compound is never
quotable without its parts. Fact 3 uses `reachingWomen`, which `audit §7.4` records as present in
the data and shown nowhere; and its comparator is load-bearing rather than decorative: 74,8 % is
**below** the 79,7 % workforce base rate, so the female share of the exposed group is not a finding
and the chip is what prevents it being read as one. The `state` is `"neutral"`, never `"met"` —
there is no target here for anything to meet.

**Empty / missing data:** where `n.total === 0` every `basis` is omitted (`fmtPctOf` suppression
rules do not apply — the denominator is 689 089, far above 100). Where `exposedWomen === 0` and
`m.exposed === 0`, fact 3 renders `value = fmtInt(0)` with no basis and no benchmark. A fact never
disappears: three facts, always, or the layout shifts between snapshots.

---

### 3.4 Band 3 — Қаерда

**Primitives:** `WhereBand` wrapping `RankedList` (+ `RegionMap` when a map is possible), or
`EmptyState kind="not-yet"`.

```tsx
const ranked = geo
  .map((r) => ({ r, pm: pensionMetrics(r) }))
  .sort((a, b) => b.pm.exposedShare - a.pm.exposedShare);   // WORST (highest) FIRST

const shares = ranked.map((x) => x.pm.exposedShare);
const ramp   = relativeRamp(shares);         // { min, max } over GEOGRAPHIC rows only
const spread = spreadPp(shares);

const items: RankedItem[] = ranked.map(({ r, pm }, i) => ({
  name: r.name,
  label: regionLabel(r.name, lang),
  href: `/pensiya/${regionSlug(r.name)}`,
  value: pm.exposedShare,
  valueText: fmtPct(pm.exposedShare, 1),
  countText: S.pension.countOf(fmtInt(pm.exposed), fmtInt(r.total)),  // «1 704 / 10 512 нафар»
  rule: null,                                   // NOT an establishment ratio
  flag: i < 3,
}));
```

| Slot | Value | Notes |
|---|---|---|
| `title` | «ҚАЕРДА — пенсия ёшига яқинлик, энг юқоридан» | `S.pension.whereTitle`. Names the metric **and** the sort direction, fixing audit-i18n §3.2 |
| `hint` | «14 ҳудуд · 1-ўрин = энг юқори хавф» | **`S.pension.whereHint(fmtInt(geo.length))`** — it is `(n: string) => string`, and `WhereBand` is a `"use client"` primitive whose `hint` is a plain `string`. Passing the bare function is the RSC crash `21-components §0.2` names. Rank 1 = worst is stated in words (survive-item 16) |
| `items` | 14 rows, pre-sorted | **Geographic regions only** — survive-item 7. «Республика муассасалари» and the ARGOS level rows are excluded from both the list and the map, because one misclassified republican eye hospital once topped the ranking of "regions". They survive in full in the Band-4 table with `S.kadrlar.republicNote`. |
| `axisMax` | `ramp.max` | Regional pension shares cluster in a narrow band; on a 0–1 axis all 14 bars would be identical stubs. |
| `axisNote` | «Шкала нисбий: 11,4% — 16,2% оралиғи. Абсолют шкала эмас.» | **Mandatory** whenever `axisMax !== 1`. `S.pension.axisNote(fmtPct(ramp.min,1), fmtPct(ramp.max,1))`. This is survive-item 6 promoted from 0,7 rem grey dust to `micro` ink-2 beneath the list. |
| `flag` | worst 3 | Alarm left-rule **plus** an `sr-only` word — never colour alone |
| `mapBelow` | `spread < 15` | D8. For this metric it is expected to be `true` at every real snapshot, so the map sits below the list at every width. |

**The map, and the honest blocker.** `RegionMap` requires a `MetricId` from `lib/scales.ts`. The
five that exist are `ulanish`, `toldirilish`, `vrachTaminot`, `pensiya5`, `vakansiya`. **`pensiya5`
must not be reused here.** It is the *tarkib* five-year risk — `(pens + yaqin) / jismoniy`, national
20,4 %, observed 15,3 %–30,6 % — with frozen absolute breaks at 15 / 20 / 25 / 30. The kadrlar
metric on this page is 13,60 % nationally, so every region would fall in ramp class 1, the palest
class, on a scale calibrated for a different population and a different date. The page whose job is
to alarm would paint the whole country in the reassuring end of the ramp. That is the exact defect
class D4 exists to kill.

Therefore:

- **Until `foundation-ui` lands the new `MetricId` (see §11), `WhereBand` renders with `map`
  omitted.** `WhereBandProps.map` is optional; the list is primary by D8 and is sufficient. Nothing
  is lost, because the seed has no regional data to map in any case.
- **Once it lands:**

```tsx
map={<RegionMap
  metric="pensiyaEhtiyoj"                       // relative regime — see §11
  data={ranked.map(({ r, pm }) => ({
    name: r.name,
    value: pm.exposedShare,
    lines: [
      `${S.pension.exposed}: ${fmtInt(pm.exposed)} (${fmtPct(pm.exposedShare, 1)})`,
      `${S.pension.working}: ${fmtInt(r.pensionWorking)}`,
      `${S.pension.reaching}: ${fmtInt(r.reaching)}`,
    ],
  }))}
  hrefBase="/pensiya/"
  metricLabel={S.pension.exposedShareLabel}
  breakLabels={[]}                              // relative regime ⇒ breaksOf() is []
  endpoints={[fmtPct(ramp.min, 1), fmtPct(ramp.max, 1)]}   // REQUIRED when relative — the same
                                                // two numbers the list prints in axisNote
  ariaLabel={S.map.ariaPension}
  describedById="qaerda-list"
/>}
```

Every figure in a map tooltip also exists in the ranked list or the Band-4 table. Nothing needed to
answer the page's question lives in a hover.

**Empty / missing data — the state the repo is actually in:**

```tsx
{geo.length === 0
  ? <EmptyState kind="not-yet" message={S.pension.noRegionsHint} minHeight={420}
      action={{ label: S.pension.uploadAction, href: "/admin" }} />
  : <WhereBand id="qaerda" title={S.pension.whereTitle}
      hint={S.pension.whereHint(fmtInt(geo.length))}   // CALL IT — WhereBand is "use client"
      mapBelow={spread < 15}
      list={<RankedList id="qaerda-list" items={items} axisMax={ramp.max}
              axisNote={S.pension.axisNote(fmtPct(ramp.min,1), fmtPct(ramp.max,1))} />} />}
```

`kind="not-yet"` — the data has not been uploaded. It is **not** `"zero"` (nothing matched a filter)
and **not** `"failed"` (could not be read); the three states never stand in for one another.
`minHeight={420}` reserves the height the map and list would have taken, so the page does not jump
between a seeded and an uploaded deployment. A single region that is not geographic (only
`Республика муассасалари` uploaded) still yields `geo.length === 0` → the same empty state, and the
table in Band 4 still renders that row.

Region page Band 3: `WhereBand` with `title = S.pension.regionRankTitle`,
`hint = S.pension.rankOf(fmtInt(rank), fmtInt(geo.length))`, the **same 14 items**, `map` omitted, `mapBelow` true.
`rank` is computed over the identical `ranked` array — geographic rows only — which is the fix for
blocking defect 4 (rank 3 in the list becoming "4 / 16" after one click). If the region is not
geographic, no rank is shown and `S.kadrlar.republicNote` is rendered instead.

---

### 3.5 Band 4 — Тафсилот

Three panels and a closing limits block. Each panel carries its own «Манба ва усул» note beneath it,
outside its border, via `PanelProps.note`.

#### 4a. Panel «Ёш таркиби» — `DistBars`

```tsx
const bands = ageBands(n);                        // clamped >= 0, natural order
const LABEL = { u30: S.pension.band.u30, a3040: S.pension.band.a3040,
                a4050: S.pension.band.a4050, a5060: S.pension.band.a5060,
                a60p: S.pension.band.a60p };

<Panel title={S.pension.ageTitle} hint={S.pension.ageHint}
       note={<Note variant="source" items={[S.pension.ageNote]} />}>
  <DistBars
    bands={bands.map((b) => ({
      label: LABEL[b.key],
      count: b.total,
      countText: fmtInt(b.total),
      shareText: fmtPctOf(b.total, n.total, 1),
      cls: 4,
    }))}
    unit={S.ui.units.people}
    ariaLabel={S.pension.ageAria}
  />
</Panel>
```

| Band | Count | Share of 689 089 |
|---|---|---|
| 30 ёшгача | 92 763 | 13,5 % |
| 30–40 ёш | 232 933 | 33,8 % |
| 40–50 ёш | 188 472 | 27,4 % |
| 50–60 ёш | 135 589 | 19,7 % |
| 60 ёшдан юқори | 39 332 | 5,7 % |

Natural age order, never re-sorted by size. **All five bars use ramp class 4 — one colour.** The
bars encode head-count; ramping them by age would be a second encoding of the axis position, and
D4's rule is that where the direction matters the *words* say so, not the colour. The direction is
carried by `hint` («ёшдан катталикка») and by the forecast panel beside it, which is what the two
oldest bands feed. No band is dropped: none is structurally empty in this dataset.

**Source note (survive-item 12, the gender disclosure):** «АРГОС ходимларнинг ёш гуруҳларини жинс
кесимида бермайди — шунинг учун ёш бўйича эркак/аёл тақсимоти кўрсатилмайди.» The `GenderSplit`
*chart* is cut (§7); the disclosure it carried is not.

**Empty:** if `n.total === 0` all five bars render at zero length with `countText = "0"` and
`shareText = "—"`. `DistBars` draws what it is given; the route does not substitute an empty state
for a genuine zero.

#### 4b. Panel «Пенсия ёшига етиш прогнози» — `components/pension/ForecastBars.tsx`

The one route-local component that survives, rewritten. Built **on** the primitives; it does not
re-implement a table, a map or a bar library. Plain DOM + SVG, dual runtime, correct with JavaScript
disabled.

```tsx
export interface ForecastRow {
  label: string;        // «Бугун пенсия ёшида», «+5 йил*»
  countText: string;    // already formatted
  shareText: string;    // already formatted
  share: number;        // 0..1, geometry only
  estimate: boolean;    // drives all three distinction channels
}
export interface ForecastBarsProps {
  rows: ForecastRow[];        // exactly 4
  axisMax: number;            // fixed 0.30 — see below
  estimateLabel: string;      // «тахминий баҳо» — the direct label on the hatch
  ariaLabel: string;
}
```

| Row | Count | Share | Kind |
|---|---|---|---|
| Бугун пенсия ёшида | 79 596 | 11,6 % | measured |
| Йил охиригача | 93 709 | 13,6 % | measured |
| +5 йил* | **134 300** | **19 %** | estimate |
| +10 йил* | **174 900** | **25 %** | estimate |

Values from `pensionForecast(n)`, test-pinned in `tests/pension-metrics.test.ts` as 79 596 / 93 709 /
134 315 / 174 921. **Estimates are rounded coarser than measurements** [num-5]: head-count to the
nearest 100 (`Math.round(c / 100) * 100` before `fmtInt`), share to a whole percent
(`fmtPct(share, 0)`); measurements keep one decimal. The differing precision is itself part of the
signal.

**Three channels of distinction, all surviving a greyscale screenshot** (survive-item 9):

1. **Fill** — measured = solid `--color-blue`; estimate = panel ground with `url(#hatch-blue)` and a
   1 px blue border. Never a second hue, never opacity.
2. **Label** — the `*` in the row label, plus the direct label «тахминий баҳо» printed once beside
   the first hatched bar (not in a legend, not on hover).
3. **Method note** beneath the panel, in `body`, not `micro`.

`axisMax = 0.30` fixed, so the four bars share one scale and two snapshots stay comparable. Zero
baseline. Values direct-labelled at the bar end.

**Method note (survive-item 10, re-styled, never removed):** it must state the assumption **in the
same sentence as the projected number** [num-22]:

> «+5 ва +10 йил — тахминий баҳо: 50–60 ёш гуруҳи ичида ёшлар текис тақсимланган деб олинди (пенсия
> ёши: аёллар 55, эркаклар 60). Ҳозир 40–50 ёшдаги аёллар ҳисобга олинмаган, ходимлар алмашинуви
> инобатга олинмайди — баҳо консерватив. Дастлабки икки устун — АРГОСнинг ўлчанган рақамлари.»

**The definition fix (blocking defect 3):** the first row is labelled «Бугун **пенсия ёшида**», not
«Бугун», and the second «Йил охиригача», so the reader can see that the first bar counts
`pensionWorking` alone while the second is the Band-1 figure. The panel `hint` states the
denominator explicitly: «бугунги 689 089 ходимга нисбатан; ишга қабул ва ишдан бўшаш ҳисобга
олинмаган» — replacing the old «жами штатга нисбатан», which named the wrong denominator (штат,
715 137) for a numerator counting people.

**This panel renders on the region page too** (`audit §7.6`: `pensionForecast` is region-capable and
was simply never rendered there).

**Empty:** if `n.a5060 === 0` and `n.pensionWorking === 0`, all four rows are zero-length; the panel
still renders with its method note, because the note explains why the last two bars would be zero.

#### 4c. Panel «Ҳудудлар кесими» — `DataTable`

Renders **only when `snapshot.regions.length > 0`**. Rows = *all* region rows, geographic and not,
one list (survive-item 8: «Республика муассасалари» is 65 810 people in a real pull, larger than
nine viloyats, and must stay visible in full).

```tsx
<Panel title={S.pension.tableTitle}
       note={<Note variant="source" items={hasNonGeographic ? [S.kadrlar.republicNote] : []} />}>
  <DataTable
    caption={S.pension.tableCaption}
    columns={[
      { key: "region",   header: S.pension.col.region },
      { key: "total",    header: S.pension.col.total,    unit: S.ui.units.people },
      { key: "women",    header: S.pension.col.women,    unit: S.ui.units.people },
      { key: "working",  header: S.pension.col.working,  unit: S.ui.units.people,
        hint: S.pension.colHint.working },
      { key: "reaching", header: S.pension.col.reaching, unit: S.ui.units.people,
        hint: S.pension.colHint.reaching },
      { key: "exposed",  header: S.pension.col.exposed,  unit: S.ui.units.people,
        hint: S.pension.colHint.exposed },
      { key: "share",    header: S.pension.col.share,    unit: "%",
        hint: S.pension.colHint.share },
    ]}
    rows={rows}
    total={totalRow}
    defaultSort={{ column: 6, direction: "desc" }}   // worst-first on the h1 metric
    density="regular"
    filter={{ placeholder: S.pension.search, empty: S.pension.empty }}
    export={exportSpec}
    id="hududlar-kesimi"
  />
</Panel>
```

Cells, built with `lib/table.ts` constructors on the server:

```tsx
const rows: DataRow[] = ordered.map(({ r, pm }, i) => ({
  key: r.name,
  flag: i < 3 && isGeographicRegion(r.name),
  cells: [
    cellLink(regionLabel(r.name, lang), `/pensiya/${regionSlug(r.name)}`),
    cellNum(r.total,          fmtInt(r.total)),
    cellNum(r.totalWomen,     fmtInt(r.totalWomen)),
    cellNum(r.pensionWorking, fmtInt(r.pensionWorking)),
    cellNum(r.reaching,       fmtInt(r.reaching)),
    cellNum(pm.exposed,       fmtInt(pm.exposed)),
    cellNum(pm.exposedShare,  fmtPct(pm.exposedShare, 1)),
  ],
}));

// STORED national totals — never a client re-sum of the region rows, which do not
// sum to the national row (republican institutes are counted once, regions once).
// SIX cells for SEVEN columns: `label` IS column 0 (21-components §1.22 — TotalRow.cells
// is columns.length - 1). A leading cellText("") would push every figure one column
// left of its header.
const totalRow: TotalRow = {
  label: S.ui.units.republic,                        // «РЕСПУБЛИКА», column 0
  cells: [
    cellNum(n.total, fmtInt(n.total)),              // 689 089
    cellNum(n.totalWomen, fmtInt(n.totalWomen)),    // 549 311
    cellNum(n.pensionWorking, fmtInt(n.pensionWorking)),  // 79 596
    cellNum(n.reaching, fmtInt(n.reaching)),        // 14 113
    cellNum(m.exposed, fmtInt(m.exposed)),          // 93 709
    cellNum(m.exposedShare, fmtPct(m.exposedShare, 1)),   // 13,6%
  ],
};
```

Rules this table obeys, each of which fixes a named defect:

- **No `ruleColumn`.** Same reason as Band 1: the `sm` Штат чизғичи means filled-versus-vacant over
  an establishment, and this table has no establishment. The share column is a number. This also
  removes the third encoding of one variable that the audit found (defect 5): the ranked list has a
  bar, the table has a number, and — once it exists — the map has a class. One bar, one number, one
  class, not three bars.
- **Seven columns at every width.** No `hidden sm:table-cell`. The table scrolls sideways inside its
  own container with «Ҳудуд» frozen (defect 13: three viewports were showing three different tables
  while the export always wrote seven columns).
- **`density="regular"`, 40 px rows, 15–16 rows, no pagination, no inner scroller, no `max-h`.**
  `collapse` is illegal below 26 rows.
- **Sorted worst-first on the `<h1>` metric by default**, column 6 descending (survive-item 15).
  Sortable headers are real buttons; `aria-sort` on the sorted column only.
- **`<caption>`** «Ҳудудлар бўйича пенсия ёшига яқинлик» — `DataTable` appends the row count and the
  applied sort itself; the route does not write them.
- **Export contains every on-screen column**, in the on-screen order, with `regionLabel(...)` for
  display and the canonical key never exported (survive-item 14).

```tsx
const exportSpec: ExportSpec = {
  filename: `HRM_pensiya_${snapshot.date}`,
  sheet: S.pension.sheet,
  columns: [S.pension.col.region, S.pension.col.total, S.pension.col.women,
            S.pension.col.working, S.pension.col.reaching, S.pension.col.exposed,
            S.pension.col.share],
  rows: ordered.map(({ r, pm }) => [
    regionLabel(r.name, lang), r.total, r.totalWomen, r.pensionWorking,
    r.reaching, pm.exposed, toPct(pm.exposedShare, 1),
  ]),
  widths: [34, 14, 14, 18, 16, 16, 12],
};
```

**Empty / missing data:** the whole panel — heading, table, note, export — is absent when
`regions.length === 0`. It is not replaced by a second empty state; Band 3 has already said the
regional cut is not uploaded, and saying it twice on one screen is noise. The `filter` finding
nothing renders `S.pension.empty` via `DataTable`'s own empty row. A region row whose `total` is 0
renders `cellNone()` in the share column — «—» with an `sr-only` «маълумот йўқ», sorting last in
both directions, **never 0**.

#### 4d. «Бу маълумот нимани кўрсатмайди» — `Note variant="limits"`

Closes Band 4 (D7). Four items, each naming the consequence for the reading, in `body`:

1. «Пенсияга чиқиш мажбурий эмас: 79 596 нафар аллақачон пенсия ёшида бўлса-да ишлаб турибди — бу
   рақам кетадиганлар сони эмас, ўрин алмаштиришга тайёр туриш керак бўлганлар сони.»
2. «АРГОС ёшни фақат ўн йиллик гуруҳларда беради, шунинг учун +5 ва +10 йиллик рақамлар ўлчов эмас,
   баҳо; улар доим бутун фоизгача яхлитланади.»
3. «Бу кўрсаткич учун норматив мақсад йўқ — тизимда пенсия ўрнини қоплаш бўйича тасдиқланган
   меъёр мавжуд эмас, шунинг учун экранда мақсад чизиғи чизилмаган.»
4. «Аҳоли сони йўқ, шунинг учун 10 000 аҳолига нисбатан ҳисоб-китоб қилинмайди.»

---

### 3.6 Band 5 — Топшириқ

**Primitive:** `OrderBand`. Last band on the route.

```tsx
<OrderBand
  id="topshiriq"
  title={S.pension.orderTitle}
  order={geo.length >= 3
    ? S.pension.order(
        regionLabel(ranked[0].r.name, lang), fmtInt(ranked[0].pm.exposed),
        regionLabel(ranked[1].r.name, lang), fmtInt(ranked[1].pm.exposed),
        regionLabel(ranked[2].r.name, lang), fmtInt(ranked[2].pm.exposed),
        fmtInt(m.exposed))
    : S.pension.orderNoRegions(fmtInt(m.exposed))}
  export={geo.length > 0 ? exportSpec : undefined}
  links={[
    { label: S.pension.linkVakansiya, href: "/vakansiya", hint: S.pension.linkVakansiyaHint },
    { label: S.pension.linkTarkib,    href: "/tarkib",    hint: S.pension.linkTarkibHint },
  ]}
/>
```

| Slot | Behaviour |
|---|---|
| `order`, ≥3 regions | Names the three worst regions **and their absolute counts**, then the national count. Never a rate without a count. |
| `order`, no regions | «Республика бўйича 93 709 нафар ходим йил охиригача пенсия ёшида бўлади. Ҳудудий тақсимот АРГОСдан юкланмаган — топшириқни манзилли қилиш учун ҳудудий кесим юкланиши керак.» The missing upload *is* the order. |
| `deadline` | **Omitted, always.** The two documented dated ministry targets are 100 % уланиш by 15.08.2026 and 100 % тўлдирилиш by 15.09.2026; neither is this metric's, and there is no third (floor 23). Drawing one here would be a fabricated target. |
| `export` | The Band-4 `ExportSpec`, only when regions exist. |
| `links` | Two, both real destinations: `/vakansiya` (the same snapshot's `vacant` 26 048, `accepted` 64 467, `dismissed` 8 140 — audit §7.2/§7.3) and `/tarkib` (doctor-level exposure, a **different** dataset at a **different** date; the hint says so and no figure crosses over). |

Region page Band 5: `order = S.pension.orderRegion(label, fmtInt(regionExposed), fmtInt(working),
fmtInt(reaching))`, links = `[ {барча ҳудудлар → /pensiya}, {штат-таҳлил → /tarkib/{slug}} ]`, no
export (the export is the national table).

---

## 4. THE CONCLUSION LINE

The sentence is **computed by a function in `lib/i18n/uz.ts`**, never hand-written, because a static
claim becomes a fabricated one the day the snapshot moves (D5).

### 4.1 What it renders against the committed data

**Uzbek Cyrillic (default):**

> **Ҳар 7 ходимдан деярли биттаси — 689 089 дан 93 709 нафари — йил охиригача пенсия ёшида бўлади.**

**Russian:**

> **Почти каждый 7-й сотрудник — 93 709 из 689 089 — к концу года будет в пенсионном возрасте.**

14 Uzbek words, 13 Russian. It is a finding, not a label: it states the level (93 709), its
normalisation (one in 7) and its horizon (end of year), and the word «деярли» is what stops it
overstating. The Russian opens with a noun phrase rather than the dash that `heroTailPlain`
currently produces, fixing RU-parity defect 6 in `audit-i18n §4`.

### 4.2 The template and its branches

```ts
// lib/i18n/uz.ts — pension namespace
finding: (oneIn: string, nearly: boolean, exposed: string, total: string) =>
  `Ҳар ${oneIn} ходимдан ${nearly ? "деярли " : ""}биттаси — ${total} дан ${exposed} нафари — ` +
  `йил охиригача пенсия ёшида бўлади.`,

findingPlain: (exposed: string, total: string) =>
  `${total} ходимдан ${exposed} нафари йил охиригача пенсия ёшида бўлади.`,

findingRegion: (where: string, oneIn: string, nearly: boolean, exposed: string, total: string) =>
  `${where}да ҳар ${oneIn} ходимдан ${nearly ? "деярли " : ""}биттаси — ${total} дан ${exposed} ` +
  `нафари — йил охиригача пенсия ёшида бўлади.`,

findingRegionPlain: (where: string, exposed: string, total: string) =>
  `${where}да ${total} ходимдан ${exposed} нафари йил охиригача пенсия ёшида бўлади.`,
```

```ts
// lib/i18n/ru.ts
finding: (oneIn, nearly, exposed, total) =>
  `${nearly ? "Почти к" : "К"}аждый ${oneIn}-й сотрудник — ${exposed} из ${total} — ` +
  `к концу года будет в пенсионном возрасте.`,
findingPlain: (exposed, total) =>
  `${exposed} сотрудников из ${total} к концу года будут в пенсионном возрасте.`,
findingRegion: (where, oneIn, nearly, exposed, total) =>
  `${where}: ${nearly ? "почти к" : "к"}аждый ${oneIn}-й сотрудник — ${exposed} из ${total} — ` +
  `к концу года будет в пенсионном возрасте.`,
findingRegionPlain: (where, exposed, total) =>
  `${where}: ${exposed} сотрудников из ${total} к концу года будут в пенсионном возрасте.`,
```

The Russian region form uses `«{Регион}: …»` rather than a case ending, because `regionLabel` returns
a nominative Russian name and the route may not decline data strings.

### 4.3 Branching thresholds — exact

| Condition | Renders |
|---|---|
| `m.oneIn >= 2` | `finding(...)` / `findingRegion(...)` — the "one in N" form |
| `m.oneIn < 2` (i.e. `exposedShare > 66,7 %`, or `exposed === 0` → `oneIn === 0`) | `findingPlain(...)` / `findingRegionPlain(...)` — no ratio, because "one in 1" and "one in 0" are not sentences |
| `m.nearly === true` | the word «деярли» / «почти» is inserted |
| `m.nearly === false` | it is not |

`nearly` is **not** recomputed by the route: it comes from `pensionMetrics()`, which sets it when
`exposedShare < 1 / oneIn` — i.e. when the rounded claim would overstate the real share. With the
committed data `1/7 = 14,29 %` and the real share is `13,60 %`, so `nearly` is `true` and the
qualifier is required. This logic is survive-item 4 and it must not be reimplemented at the call
site. Above the rounding point the claim already understates, which is the safe direction, and the
qualifier is dropped.

---

## 5. COPY TABLE

Namespace `pension.*` unless stated. This table is implemented **verbatim** by `foundation-i18n`;
`ru.ts` must have the identical shape or `tsc` fails. Terminology follows `audit-i18n §5`:
one word per concept, «фоиз пункти» not «фоиз банди», «АРГОС расмий статистикаси» not
«статистика конструктори», Latin **HRM ARGOS** for the brand, «ходим» for a person in prose.

### 5.1 Band 0 — Сарлавҳа

| Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|
| `pension.h1` | Қанча ходим пенсия ёшига етиб келмоқда? | Сколько сотрудников подходит к пенсионному возрасту? | `<h1>`, `/pensiya`. Unique across all routes. |
| `pension.regionH1` (where) | {where}да қанча ходим пенсия ёшига етиб келмоқда? | {where}: сколько сотрудников подходит к пенсионному возрасту? | `<h1>`, `/pensiya/[region]` |
| `pension.source` | АРГОС расмий статистикаси | Официальная статистика АРГОС | `PageHead` source stamp, both routes |
| `pension.navTitle` | Пенсия ёши ва кадрлар алмашинуви | Пенсионный возраст и замещение кадров | Nav label (key lives here, rendered by `shell`) |

### 5.2 Band 1 — Хулоса

| Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|
| `pension.finding` (oneIn, nearly, exposed, total) | Ҳар {oneIn} ходимдан {деярли }биттаси — {total} дан {exposed} нафари — йил охиригача пенсия ёшида бўлади. | {Почти }каждый {oneIn}-й сотрудник — {exposed} из {total} — к концу года будет в пенсионном возрасте. | `Verdict.sentence`, `/pensiya` |
| `pension.findingPlain` (exposed, total) | {total} ходимдан {exposed} нафари йил охиригача пенсия ёшида бўлади. | {exposed} сотрудников из {total} к концу года будут в пенсионном возрасте. | `Verdict.sentence` when `oneIn < 2` |
| `pension.findingRegion` (where, oneIn, nearly, exposed, total) | {where}да ҳар {oneIn} ходимдан {деярли }биттаси — {total} дан {exposed} нафари — йил охиригача пенсия ёшида бўлади. | {where}: {почти }каждый {oneIn}-й сотрудник — {exposed} из {total} — к концу года будет в пенсионном возрасте. | `Verdict.sentence`, region page |
| `pension.findingRegionPlain` (where, exposed, total) | {where}да {total} ходимдан {exposed} нафари йил охиригача пенсия ёшида бўлади. | {where}: {exposed} сотрудников из {total} к концу года будут в пенсионном возрасте. | region page fallback |
| `pension.ofPeople` (total) | {total} ходимдан | из {total} сотрудников | `Verdict.denominator`, both routes |
| `pension.sourceMethod` | Кўрсаткич АРГОСнинг «Амалдаги ходимлар сони» устунидан олинган; тизимнинг бошқа ҳисоботларида ходимлар қамрови фарқ қилиши мумкин. | Показатель взят из столбца АРГОС «Фактическая численность сотрудников»; в других отчётах системы охват может отличаться. | `Note variant="source"` under the figure, both routes |
| `pension.prevSnapshot` (date, pct) | олдинги ҳисобот {date}: {pct} | предыдущий отчёт {date}: {pct} | `Benchmark.label`, Band 1, only when ≥2 snapshots |
| `pension.vsNational` (pct) | республика бўйича {pct} | по республике {pct} | `Benchmark.label`, region Band 1 |
| `pension.unchanged` | деярли ўзгармаган (±0,5 фоиз пунктидан кам) | практически без изменений (менее ±0,5 процентного пункта) | `Benchmark.delta` when `isNearlyUnchanged` |

### 5.3 Band 2 — Уч далил

| Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|
| `pension.working` | Пенсия ёшида, ишламоқда | В пенсионном возрасте, работает | Fact 1 label; table column; map tooltip |
| `pension.reaching` | Шу йили пенсия ёшига етади | Достигнет пенсионного возраста в этом году | Fact 2 label; table column; map tooltip |
| `pension.women` | Шундан хотин-қизлар | Из них женщины | Fact 3 label |
| `pension.ofStaffShare` (total, pct) | {total} ходимнинг {pct} и | {pct} от {total} сотрудников | `Fact.basis`, facts 1 and 2 |
| `pension.ofExposedShare` (exposed, pct) | {exposed} нафарнинг {pct} и | {pct} от {exposed} человек | `Fact.basis`, fact 3 |
| `pension.womenBaseRate` (pct) | барча ходимларда {pct} | среди всех сотрудников {pct} | `Benchmark.label`, fact 3 |
| `pension.prevCount` (date, count) | олдинги ҳисобот {date}: {count} | предыдущий отчёт {date}: {count} | `Benchmark.label`, facts 1–2, only when ≥2 snapshots |

### 5.4 Band 3 — Қаерда

| Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|
| `pension.whereTitle` | ҚАЕРДА — пенсия ёшига яқинлик, энг юқоридан | ГДЕ — близость к пенсионному возрасту, сверху вниз | `WhereBand` `<h2>` |
| `pension.whereHint` (n) | {n} ҳудуд · 1-ўрин = энг юқори хавф | {n} регионов · 1-е место = самый высокий риск | `WhereBand.hint` |
| `pension.countOf` (exposed, total) | {exposed} / {total} нафар | {exposed} / {total} чел. | `RankedItem.countText` |
| `pension.axisNote` (lo, hi) | Шкала нисбий: {lo} — {hi} оралиғи. Абсолют шкала эмас. | Шкала относительная: диапазон {lo} — {hi}. Не абсолютная шкала. | `RankedList.axisNote`; the map key's endpoints |
| `pension.exposedShareLabel` | Пенсия ёшида ва шу йили етадиганлар улуши | Доля в пенсионном возрасте и достигающих в этом году | `RegionMap.metricLabel` (printed in the ramp key) |
| `pension.exposed` | Пенсия ёшида ёки шу йили етади | В пенсионном возрасте или достигнет в этом году | Map tooltip line 1; table column |
| `pension.noRegions` | Ҳудудлар кесими ҳали юкланмаган | Разрез по регионам ещё не загружен | `EmptyState` heading (first clause of `message`) |
| `pension.noRegionsHint` | Ҳозирча фақат республика бўйича кўрсаткич мавжуд. АРГОС статистикасидан ҳудудий CSV юклангач, рейтинг ва харита кўринади. | Пока доступен только показатель по республике. После загрузки регионального CSV из статистики АРГОС появятся рейтинг и карта. | `EmptyState.message`, Band 3 |
| `pension.uploadAction` | Маълумот юклаш | Загрузить данные | `EmptyState.action.label` → `/admin` |
| `pension.regionRankTitle` | РЕСПУБЛИКА ИЧИДАГИ ЎРНИ | МЕСТО СРЕДИ РЕГИОНОВ | `WhereBand` `<h2>`, region page |
| `pension.rankOf` (n, total) | Пенсия ёшига яқинлик бўйича: {n} / {total} · 1-ўрин — энг юқори | По близости к пенсионному возрасту: {n} / {total} · 1-е место — самое высокое | `WhereBand.hint`, region page. Names the metric AND the direction — rank 1 means worst here, unlike the connection routes |

### 5.5 Band 4 — Тафсилот

| Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|
| `pension.ageTitle` | Ёш таркиби | Возрастной состав | Panel 4a title |
| `pension.ageHint` | Ходимларнинг ёш гуруҳлари, ёшдан катталикка | Возрастные группы сотрудников, от младших к старшим | Panel 4a hint |
| `pension.ageAria` | Ходимларнинг ёш гуруҳлари бўйича тақсимоти | Распределение сотрудников по возрастным группам | `DistBars.ariaLabel` |
| `pension.ageNote` | АРГОС ходимларнинг ёш гуруҳларини жинс кесимида бермайди — шунинг учун ёш бўйича эркак/аёл тақсимоти кўрсатилмайди. | АРГОС не публикует возрастные группы в разрезе пола — поэтому распределение мужчин и женщин по возрасту не показано. | Panel 4a `note` (survive-item 12) |
| `pension.band.u30` | 30 ёшгача | До 30 лет | `DistBars` label |
| `pension.band.a3040` | 30–40 ёш | 30–40 лет | `DistBars` label |
| `pension.band.a4050` | 40–50 ёш | 40–50 лет | `DistBars` label |
| `pension.band.a5060` | 50–60 ёш | 50–60 лет | `DistBars` label |
| `pension.band.a60p` | 60 ёшдан юқори | Старше 60 лет | `DistBars` label |
| `pension.forecastTitle` | Пенсия ёшига етиш прогнози | Прогноз достижения пенсионного возраста | Panel 4b title |
| `pension.forecastHint` (total) | бугунги {total} ходимга нисбатан; ишга қабул ва ишдан бўшаш ҳисобга олинмаган | по отношению к сегодняшним {total} сотрудникам; приём и увольнение не учитываются | Panel 4b hint. Replaces «жами штатга нисбатан», which named the wrong denominator |
| `pension.forecastNow` | Бугун пенсия ёшида | Сегодня в пенсионном возрасте | `ForecastBars` row 1. The explicit definition kills blocking defect 3 |
| `pension.forecastEoy` | Йил охиригача | К концу года | `ForecastBars` row 2 |
| `pension.forecastY5` | +5 йил* | +5 лет* | `ForecastBars` row 3 |
| `pension.forecastY10` | +10 йил* | +10 лет* | `ForecastBars` row 4 |
| `pension.forecastEstimate` | тахминий баҳо | оценка | Direct label beside the hatched bars; `sr-only` on each estimate row |
| `pension.forecastAria` | Пенсия ёшидагилар сонининг тўрт даврдаги прогнози | Прогноз численности в пенсионном возрасте на четыре горизонта | `ForecastBars.ariaLabel` |
| `pension.forecastMethod` | +5 ва +10 йил — тахминий баҳо: 50–60 ёш гуруҳи ичида ёшлар текис тақсимланган деб олинди (пенсия ёши: аёллар 55, эркаклар 60). Ҳозир 40–50 ёшдаги аёллар ҳисобга олинмаган, ходимлар алмашинуви инобатга олинмайди — баҳо консерватив. Дастлабки икки устун — АРГОСнинг ўлчанган рақамлари. | +5 и +10 лет — оценка: принято, что внутри группы 50–60 лет возраст распределён равномерно (пенсионный возраст: женщины 55, мужчины 60). Женщины, которым сейчас 40–50 лет, не учтены, движение кадров не учитывается — оценка консервативна. Первые два столбца — измеренные данные АРГОС. | Panel 4b `note` (survive-item 10) |
| `pension.tableTitle` | Ҳудудлар кесими | Разрез по регионам | Panel 4c title |
| `pension.tableCaption` | Ҳудудлар бўйича пенсия ёшига яқинлик | Близость к пенсионному возрасту по регионам | `DataTable.caption`; the component appends row count and sort |
| `pension.totalRow` **→ `ui.units.republic`** (manifest §3.4) | РЕСПУБЛИКА | РЕСПУБЛИКА | `TotalRow.label` — stored national row, never a re-sum |
| `pension.col.region` | Ҳудуд | Регион | Table header |
| `pension.col.total` | Жами ходим | Всего сотрудников | Table header |
| `pension.col.women` | Хотин-қизлар | Женщины | Table header |
| `pension.col.working` | Пенсия ёшида | В пенсионном возрасте | Table header |
| `pension.col.reaching` | Шу йили етади | Достигнет в этом году | Table header |
| `pension.col.exposed` | Хавф остида | В зоне замещения | Table header |
| `pension.col.share` | Улуши | Доля | Table header, unit `%` |
| `pension.colHint.working` | Пенсия ёшига етган, аммо ишлаб турган ходимлар | Сотрудники, достигшие пенсионного возраста и продолжающие работать | Column definition on the header button |
| `pension.colHint.reaching` | Жорий йил ичида пенсия ёшига етадиганлар | Достигающие пенсионного возраста в текущем году | Column definition |
| `pension.colHint.exposed` | Пенсия ёшидагилар ва шу йили етадиганлар йиғиндиси | Сумма находящихся в пенсионном возрасте и достигающих его в этом году | Column definition |
| `pension.colHint.share` | Хавф остидагиларнинг жами ходимларга нисбати | Отношение находящихся в зоне замещения к общей численности | Column definition. Replaces «Алмашинув улуши», a coined name nothing on screen defined |
| `pension.search` | Ҳудуд номи бўйича қидириш… (мас. Сирдарё) | Поиск по названию региона… (напр. Сырдарья) | `DataTable.filter.placeholder` |
| `pension.empty` | Мос ҳудуд топилмади. Қидирувни тозаланг. | Регион не найден. Очистите поиск. | `DataTable.filter.empty` — names the next action |
| `pension.sheet` | Пенсия ёши | Пенсионный возраст | Excel sheet name |
| `pension.limitsTitle` | Бу маълумот нимани кўрсатмайди | Что эти данные не показывают | `Note variant="limits"` title |
| `pension.limits.notRetiring` | Пенсияга чиқиш мажбурий эмас: пенсия ёшидагиларнинг кўпчилиги ишлаб турибди — бу рақам кетадиганлар сони эмас, ўрин алмаштиришга тайёр туриш керак бўлганлар сони. | Выход на пенсию не обязателен: большинство достигших пенсионного возраста продолжают работать — это не число уходящих, а число тех, для кого нужна готовая замена. | Limits item 1 |
| `pension.limits.decades` | АРГОС ёшни фақат ўн йиллик гуруҳларда беради, шунинг учун +5 ва +10 йиллик рақамлар ўлчов эмас, баҳо; улар бутун фоизгача яхлитланади. | АРГОС публикует возраст только десятилетними группами, поэтому цифры на +5 и +10 лет — оценка, а не измерение; они округлены до целого процента. | Limits item 2 |
| `pension.limits.noTarget` | Бу кўрсаткич учун норматив мақсад йўқ — тизимда пенсия ўрнини қоплаш бўйича тасдиқланган меъёр мавжуд эмас, шунинг учун экранда мақсад чизиғи чизилмаган. | Для этого показателя нет нормативной цели — утверждённого норматива замещения в системе нет, поэтому целевая линия на экране не рисуется. | Limits item 3 |
| `pension.limits.noPopulation` | Аҳоли сони йўқ, шунинг учун 10 000 аҳолига нисбатан ҳисоб-китоб қилинмайди. | Численности населения нет, поэтому расчёт на 10 000 населения не выполняется. | Limits item 4 |

### 5.6 Band 5 — Топшириқ

| Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|
| `pension.orderTitle` | ТОПШИРИҚ | ПОРУЧЕНИЕ | `OrderBand` `<h2>` |
| `pension.order` (r1, c1, r2, c2, r3, c3, natCount) | Энг юқори учта ҳудуд — {r1} ({c1} нафар), {r2} ({c2} нафар), {r3} ({c3} нафар) — ўрин алмаштириш режасини топширсин. Республика бўйича {natCount} нафар. | Три региона с наибольшим показателем — {r1} ({c1} чел.), {r2} ({c2} чел.), {r3} ({c3} чел.) — должны представить план замещения. По республике {natCount} чел. | `OrderBand.order`, `/pensiya` |
| `pension.orderNoRegions` (natCount) | Республика бўйича {natCount} нафар ходим йил охиригача пенсия ёшида бўлади. Ҳудудий тақсимот АРГОСдан юкланмаган — топшириқни манзилли қилиш учун ҳудудий кесим юкланиши керак. | По республике {natCount} сотрудников к концу года будут в пенсионном возрасте. Разрез по регионам из АРГОС не загружен — чтобы адресовать поручение, нужно загрузить региональный разрез. | `OrderBand.order` when `regions` is empty |
| `pension.orderRegion` (where, exposed, working, reaching) | {where}да {exposed} нафар — {working} нафар аллақачон пенсия ёшида, {reaching} нафар шу йили етади — ўрин алмаштириш режаси талаб қилинади. | В {where} {exposed} чел. — {working} уже в пенсионном возрасте, {reaching} достигнут его в этом году — требуется план замещения. | `OrderBand.order`, region page |
| `pension.linkVakansiya` | Бўш иш ўринлари ва кадрлар ҳаракати | Вакансии и движение кадров | `DrilldownLink.label` → `/vakansiya` |
| `pension.linkVakansiyaHint` | Шу ҳисоботдаги вакансия, қабул ва бўшаш рақамлари | Вакансии, приём и увольнение из этого же отчёта | `DrilldownLink.hint` |
| `pension.linkTarkib` | Врачлар бўйича штат-таҳлил | Штатный анализ по врачам | `DrilldownLink.label` → `/tarkib` |
| `pension.linkTarkibHint` | Бошқа манба ва бошқа сана — 01.01.2026 ҳолатидаги ҳудудий «Кадр» дафтарлари | Другой источник и другая дата — региональные кадровые книги на 01.01.2026 | `DrilldownLink.hint`. States the seam; no figure crosses between datasets |
| `pension.backToNational` | Барча ҳудудлар | Все регионы | `DrilldownLink.label` → `/pensiya`, region page |

### 5.7 Keys reused from other namespaces (no new work)

| Key | Used for |
|---|---|
| `ui.asOf(date)` | «06.08.2026 ҳолатига» in `PageHead` |
| `ui.seed` | «Захира нусха» badge |
| `ui.units.people` | the unit under head-count column headers and in `population` |
| `ui.units.pp` | «фоиз пункти» in every delta — **never** «фоиз банди» |
| `ui.export.label` | the Band-5 button, unless `ExportSpec.label` overrides |
| `ui.table.*` | row count, sort words, worst marker, no-data word, search label |
| `ui.note.source` / `ui.note.limits` | the two `Note` headings |
| `ui.empty.notYet` | `EmptyState` kind heading |
| `ui.rule.*` | **not used** — this route draws no `ShtatRule` |
| `kadrlar.republicNote` | the Band-4c table note (survive-item 8) — existing, keep verbatim |
| `map.ariaPension` | `RegionMap.ariaLabel` — existing |
| `regionLabel(name, lang)` | every region name on both routes. Display only; the canonical Cyrillic key is never translated and never used as a label |

### 5.8 Keys deleted from `pension.*`

`title`, `subtitle`, `asOf`, `heroEyebrow`, `heroTail`, `heroTailPlain`, `total`, `totalHint`,
`womenHint`, `mapTitle`, `mapHint`, `mapKey`, `rankingTitle`, `rankingHint`, `donutRest`,
`genderTitle`, `genderNote` (its sentence moves verbatim into `ageNote`), `men`,
`forecastFootnote` (moves into `forecastMethod`), `count`, `export`, `col.n`, `peopleUnit`,
`regionsUnit`, `sourceNote` (moves into `sourceMethod`).
`pension.overviewCard` is **retained** — `app/page.tsx` renders it and route-overview owns that
call site.

RU length budget: 1.5× the Uzbek. The slots at risk are `col.exposed` («Хавф остида» 11 →
«В зоне замещения» 16) and `col.reaching` («Шу йили етади» 13 → «Достигнет в этом году» 21). Both
fit because the *definitions* live in `colHint.*`, not in the header — which is the audit's
recommended fix (promote `terms` into column hints) applied here.

---

## 6. INTERACTION

Nothing on this route requires interaction to be understood. Every figure that answers the page's
question is in the DOM at first paint, at its true value, at full opacity. Interaction adds
navigation and sorting; it never adds a number.

### 6.1 Focus order — `/pensiya`

Tab order equals DOM order equals visual order. There are no `tabindex` values other than the
implicit ones.

1. Skip link → `#xulosa` (shell-owned)
2. Chrome: language toggle, `Юклаш`, `Чиқиш`, then the seven nav items (shell-owned)
3. **Band 0–2 contain no focusable element.** The h1, the finding, the figure, the source note and
   the three facts are text. A benchmark chip is text.
4. Band 3, `EmptyState` case: the `Маълумот юклаш ›` action link.
   Band 3, populated case: the 14 `RankedList` rows in rank order, worst first — each row is one
   `next/link` covering the whole row (≥ 24 px target, never a small in-row control). Then, if the
   map is present, the map is **skipped**: it is `role="img"`, not focusable; its keyboard route is
   the list, which is mandatory beside it.
5. Band 4: the search input → the export button in the table toolbar → each sortable `<th>` button
   left to right (`Жами ходим`, `Хотин-қизлар`, `Пенсия ёшида`, `Шу йили етади`, `Хавф остида`,
   `Улуши`) → each region link in `<th scope="row">`, in the current sort order.
   The two chart panels contain no focusable element (`DistBars` and `ForecastBars` are plain DOM).
6. Band 5: the export button, then `Бўш иш ўринлари ва кадрлар ҳаракати ›`, then
   `Врачлар бўйича штат-таҳлил ›`.
7. Footer links (shell-owned).

Focus ring: 2 px `--color-blue`, 2 px offset, instant (0 ms). `scroll-margin-top: 7rem` is global, so
no focused element ever lands under the sticky chrome.

### 6.2 Hover and focus behaviour

| Target | Change | Duration |
|---|---|---|
| `RankedList` row | background → `--color-paper`; sets the shared active region through `useRegionHover()` | 120 ms `ease-out` |
| Map polygon | the paired list row gains a 2 px `--color-ink` outline, and vice versa — the two-way linkage is an existing behaviour that must survive (survive-item 13) | 120 ms |
| `DataTable` row | background → `--color-paper` | 120 ms |
| Sortable `<th>` button | text → `--color-ink`; the ▲/▼ arrow is always visible on the sorted column, never revealed on hover | 120 ms |
| `DrilldownRow` / export button | standard link/button states from the shell | 120 ms |
| Page scrolled > 0 | sticky header gains `--shadow-pop` | 150 ms |

Nothing else moves. No entrance choreography, no count-up, no `whileInView`, no spinning border, no
pulsing dot — all four were on this route and all four are deleted (§7). Six seconds after load with
no input, nothing on the screen is moving. `prefers-reduced-motion: reduce` therefore has nothing to
suppress but transitions.

### 6.3 Click and drilldown targets

| From | To | Notes |
|---|---|---|
| `RankedList` row (Band 3) | `/pensiya/{regionSlug(name)}` | e.g. `/pensiya/sirdaryo`, `/pensiya/toshkent-shahri` |
| Map polygon | the same URL, via `router.push()` | `hrefBase="/pensiya/"` |
| Tashkent-city enclave marker | `/pensiya/toshkent-shahri` | the city is otherwise unclickable; coloured by the same class function as the polygons |
| Table region cell (Band 4c) | the same URL | the identifying `<th scope="row">` is a `cellLink` |
| `EmptyState` action | `/admin` | the upload console — the action that makes Band 3 appear |
| Band 5 link 1 | `/vakansiya` | same snapshot, different question |
| Band 5 link 2 | `/tarkib` | different dataset, different date — the hint says so |
| Region page Band 3 rows | `/pensiya/{slug}` of each of the 14 | the current region's row links to itself, which is how the reader sees the neighbours |
| Region page Band 5 links | `/pensiya`, `/tarkib/{slug}` | |

A region present in `snapshot.regions` but absent from `SLUG_MAP` cannot occur — the kadrlar parser
throws on an unknown region name rather than guess.

### 6.4 Sorting

Only `DataTable` sorts. Default: **column 6 (`Улуши`), descending — worst first**, which is the
metric named in the `<h1>` (survive-item 15). Every numeric column is sortable; `Ҳудуд` is not.
Sortable headers are real `<button>`s inside `<th>`; `aria-sort` appears on the sorted column only;
the arrow is visible, not hover-revealed. `cellNone()` cells sort last in **both** directions.
`RankedList` never sorts — it receives an already-sorted array and the route is the only thing that
decides order, so the chart, the list, the map and the table can never disagree about which region
is worst.

### 6.5 Filtering

`DataTable.filter` over the first column only (region name, matched against both the canonical
Cyrillic key and `regionLabel(name, lang)`, so a Russian-language reader typing «Сырдарья» matches).
No hits → `S.pension.empty`, which names the next action («Қидирувни тозаланг»). The filter never
changes the total row: `РЕСПУБЛИКА` is the stored national row and is always shown.

### 6.6 Expansion

None. 15–16 rows never paginate, never collapse and never sit in an inner scroller; `collapse` is
legal only above 25 rows. The old `max-h-[70vh]` on the table and `max-h-[420px]` on the ranking are
both deleted — they guaranteed an incomplete paste into the minister's report.

### 6.7 Export

One export on the route, offered twice (table toolbar `variant="quiet"`, Band 5 `variant="primary"`)
from **one** `ExportSpec`, so on-screen truth and exported truth cannot diverge. Filename
`HRM_pensiya_2026-08-06.xlsx`, sheet «Пенсия ёши». Seven columns, matching the seven on screen, in
screen order, with region names via `regionLabel(name, lang)` and the canonical key never written.
Numbers stay numbers so Excel can sum them; the share is exported as a number in percent
(`toPct(share, 1)`), not as a formatted string. When `regions.length === 0` there is no export at
all — an empty workbook is worse than no button.

### 6.8 Tooltips

Only the map has one. `confine: true`, `enterable: true`, dismissible with `Escape` (which
dispatches `hideTip`). Three lines maximum, every one of which also appears in the ranked list or
the Band-4 table. Nothing needed to answer the page's question lives in a hover — which is the fix
for defect 15, where per-region working/reaching/total existed **only** in the map tooltip and the
age-band shares **only** on chart hover.

### 6.9 Keyboard

Every clickable element is an `<a href>` or a `<button>`. The map's polygons are not keyboard
targets and are not expected to be: the ranked list beside it is focusable, in the same order, with
the same values, and activating an entry does exactly what clicking the polygon does. Sorting is
reachable and announced. The route has no modal, no menu, no disclosure widget and no focus trap.

---

## 7. WHAT WAS CUT AND WHY

### 7.1 Reconciliation against `audit-route-pensiya §5` — "what must survive"

| # | Must survive | Where it now lives | Lost? |
|---|---|---|---|
| 1 | The absolute count `pensionWorking + reaching`, headlined **as a count** | Band 1 `Verdict.figure` = **93 709**, `figure-xl`, the only one on the route | no |
| 2 | Its two components kept adjacent to it | Band 2, facts 1 and 2, immediately below the figure, each with its own basis | no |
| 3 | The compound's honest name — not "pension-age share" | `pension.exposed` = «Пенсия ёшида ёки шу йили етади», and `colHint.exposed` spells out the sum. «Алмашинув улуши» is **replaced**, not restored: it was an invented metric name nothing on screen defined (audit-i18n §3.6) | no — improved |
| 4 | The «деярли» qualifier logic | `pensionMetrics().nearly` drives the `finding()` template; §4.3 pins the thresholds. Never recomputed at a call site | no |
| 5 | The source note naming the exact ARGOS report and column | `pension.sourceMethod`, in `body`, directly beneath the governing figure — promoted from 0,72 rem grey | no — improved |
| 6 | The relative-scale key with printed endpoints | `RankedList.axisNote` («Шкала нисбий: 11,4% — 16,2% оралиғи») **and** `RampKey` with `regime: "relative"` and both endpoints, at `micro` ink-2, not 0,7 rem faint | no — improved |
| 7 | Geographic-only ranking and map | `geo = regions.filter(isGeographicRegion)` feeds both the `RankedList` and the map, and the same array computes the region page's rank | no |
| 8 | «Республика муассасалари» visible in full with its note | Band 4c table row + `S.kadrlar.republicNote` as the panel's source note | no |
| 9 | The estimate/measurement distinction surviving a screenshot | `ForecastBars`: `HATCH_BLUE` fill, `*` in the label, coarser rounding, plus the direct label «тахминий баҳо» — four channels where the audit asked for two | no — improved |
| 10 | The forecast method statement | `pension.forecastMethod`, in `body` beneath the panel, and it now renders on the region page too | no — improved |
| 11 | The 5-band age composition from real columns, `u30` measured, young→old | `ageBands()` unchanged; `DistBars` in natural order, young first | no |
| 12 | The gender disclosure (ARGOS has no gender per age band) | `pension.ageNote`, the age panel's source note | no |
| 13 | Region drilldown from both map and list, with hover cross-highlighting | `RankedList` + `RegionMap` share `useRegionHover()`; both link to `/pensiya/{slug}` | no |
| 14 | Search + Excel export with language-correct headers, canonical keys never exported | `DataTable.filter` + one `ExportSpec` (§6.7) | no |
| 15 | Sortable worst-first default | `defaultSort: { column: 6, direction: "desc" }` | no |
| 16 | The rank statement with its metric named and rank 1 = worst | `pension.rankOf` now carries **both** the metric and «1-ўрин — энг юқори» | no — improved |
| 17 | The "regional cut not uploaded" empty state; both charts read `overall` only | `EmptyState kind="not-yet"` with `minHeight={420}`; Bands 1, 2, 4a, 4b, 5 all render from `overall` | no |
| 18 | Negative-value clamping before anything reaches a chart | `ageBands()` clamps; `pensionForecast()` clamps; the route clamps `pensionWorkingWomen` and `reachingWomen` with `Math.max(0, …)` before summing | no |
| 19 | Reduced-motion respect | Satisfied by construction: nothing animates, so there is nothing to suppress | no |
| 20 | `regionLabel(name, lang)` for display, canonical key preserved | Every list item, table cell, map datum and export row; `name` stays canonical everywhere it is a key | no |

**Twenty of twenty survive. Three are strictly stronger than before.** Nothing on the protection
list is lost.

### 7.2 What was cut, and the justification for each

| Cut | Why |
|---|---|
| `PensionDonut` — the 208 px donut and its 3-row legend | Part-to-whole on angle/arc is forbidden (§9, enc-2). Every number it carried is stated in Band 1 and Band 2 in larger type: its centre share was the hero share, its legend counts were the hero components. Defect 2. |
| The 4 × `StatTile` row on `/pensiya` and on `/pensiya/[region]` | `total` was the donut's whole, `pensionWorking`/`reaching` its two segments, `pensionWorkingWomen` a fourth restatement. The row added no fact and cost 150–310 px. `total` survives as the Band-1 denominator and the table's first numeric column; the women figure survives as Band-2 fact 3, now with a comparator it never had. Defect 2. |
| `PensionHero` as a component | Replaced by `Verdict` + `FactRow`. Its «one in N» sentence, its two Components and its clamping all survive; its `.border-live` spinning conic border, its `AnimatedNumber` count-up and its `.text-grad-ul` green gradient do not. The green gradient was blocking defect 1: the most alarming number on the route was painted in the token that means *connected / success* everywhere else. |
| `GenderSplit` as a chart | Off-topic where it sat (inside the *age* card) and it introduced two decorative hues — `#ff7eb6` pink and `#3fb6ff` blue — as gender stereotype coding. Categorical colour does not exist in this product. The women figure survives in Band 2 with the base-rate comparator; the honesty note survives as `ageNote`. Defect 16 called the placement the defect, and this is the fix. |
| `PensionMap`'s green→red risk ramp, and `riskColor()` | Ramp direction never flips: one hue, five classes, dark = more of the named quantity, never "good"/"bad". `riskRamp`/`riskT` survive as class-index inputs; `riskColor` is deleted by `foundation-ui`. Defect 7. |
| The bar in the table's share column | Three encodings of one variable (map class, list bar, table bar) became two. The table prints the number; the ranked list draws the bar. Defect 5. |
| `hidden sm:table-cell` / `md:table-cell` on three table columns | Three viewports were showing three different tables while the export always wrote seven columns. All seven columns exist at all widths; the table scrolls sideways with the first column frozen. Defect 13. |
| `max-h-[420px]` on the ranking and `max-h-[70vh]` on the table | Both hid rows behind a low-contrast scrollbar, so the worst and best regions could not be seen together and a screenshot was always partial. Defect 14. |
| `AnimatedNumber` on six figures, `Reveal`/`RevealGroup` on four blocks | For ~1,2 s every figure on screen was wrong, and `whileInView` rendered the board and both charts at `opacity: 0` in a print or an unscrolled screenshot. This route is used to make slides. Defects 11 and 12. |
| The separate `S.pension.tableTitle` heading above a card with its own toolbar | Merged into the `Panel` title. Audit §6.11. |
| The duplicated source note on the region page, and the date printed twice within 60 px | One `PageHead` stamp, one `sourceMethod` note. Audit §6.12. |
| `pension.subtitle` and «статистика конструктори» (7 occurrences repo-wide) | An ARGOS UI screen name. Replaced by «АРГОС расмий статистикаси» per the glossary. |
| The whole `/pensiya/[region]` duplication of the parent | The region page now carries what the parent has *and* what it was missing: the national comparison in pp (audit §7.8), its own forecast (§7.6), its position among all 14 regions, and onward links. It is no longer a dead end. Defect 18. |

### 7.3 Data the audit listed as available-but-unused: what this spec now uses, and what it does not

| `audit §7` item | Status |
|---|---|
| 1. Historical snapshots (`getKadrlarHistory`) | **Used** — Band 1 and Band 2 benchmarks, when ≥2 snapshots exist. In the repo there is one, so no benchmark renders. |
| 4. `reachingWomen` | **Used** — Band 2 fact 3 sums it with `pensionWorkingWomen`. |
| 6. Per-region forecast | **Used** — the region page now renders `ForecastBars`. |
| 8. The region's gap against the national share in pp | **Used** — the region page's Band-1 benchmark. |
| 9. `isSeed` | **Used** — the `SeedBadge` in Band 0. |
| 2. `stavka` / `vacant` beside exposure | **Not used here.** «14 % exposure with 20 % vacancy is a different problem from 14 % with 2 %» is true and worth a screen, but vacancy is `/vakansiya`'s `<h1>` metric and putting it in this route's Band 2 would give the screen two questions. The Band-5 link carries the reader there. |
| 3. `accepted` / `dismissed` as a replacement-flow ratio | **Not used.** `audit-data §6.5`: the reporting window is not stated in the data, so «93 709 exposed against a year of hiring» would assert a period the dataset does not define. The counts are on `/vakansiya`, where the window can be named. |
| 5. `u30` ÷ `a60p` as a "bench to promote from" | **Not used.** It is a coined index with no benchmark and no definition on screen; both bands are drawn in Band 4a where a reader can see the ratio directly. |
| 7. Per-region gender split | **Not used.** It answers a different question and would re-import the placement defect the audit named. |
| 10. `snapshot.uploadedAt` | **Not used.** `PageHead` carries the report date, which is the date the figures describe. The upload timestamp is an operator concern and belongs on `/admin`. |

---

## 8. DATA-QUALITY DISCLOSURE

Nine things this screen must admit, each with the exact element that admits it and the exact place
it sits. None of them is in a footer, a tooltip, an image or a hover.

| # | What must be admitted | Element | Where it sits |
|---|---|---|---|
| 1 | **Which of ARGOS's several staff totals this is.** ARGOS publishes staff counts differing by more than 100 000 depending on the report; this route uses «Амалдаги ходимлар сони» = 689 089. | `Note variant="source"` with `pension.sourceMethod`, `body` / `--color-ink-2` | Band 1, immediately beneath the governing figure |
| 2 | **The snapshot date, 06.08.2026.** | `PageHead` → `AsOf` | Band 0, line 2 |
| 3 | **That the data is the bundled fallback, not an operator upload.** `getLatestKadrlar()` returns `isSeed: true` in the repo as committed. | `SeedBadge` «Захира нусха» in `--color-alarm`, real text with a 1 px border | Band 0, on the same line as the stamp |
| 4 | **That nobody in this number is required to retire.** `pensionWorking` counts people *past* pension age and still working. Reading 93 709 as "departures" over-orders by the whole 79 596. | `Note variant="limits"` item 1 | closes Band 4 |
| 5 | **That +5 and +10 are estimates, not measurements**, and what the estimate assumes. | Four channels: `HATCH_BLUE` fill · `*` in the label · the direct label «тахминий баҳо» · `pension.forecastMethod` in `body`, plus coarser rounding (nearest 100, whole percent) | inside and beneath the forecast panel; the method note is `PanelProps.note`, outside the border, directly under it |
| 6 | **That the regional ramp is relative, and its two endpoints.** The least-exposed region gets the palest class and the worst the darkest even if the spread is 2 pp. | `RankedList.axisNote` at `micro` ink-2 + `RampKey` with `regime: "relative"`, `endpoints: [lo, hi]` and the words «Шкала нисбий» | beneath the list, and inside the map key — both legible at screenshot size |
| 7 | **That there is no target for this metric.** | `Note variant="limits"` item 3, and the *absence* of any `deadline` in `OrderBand` and of any benchmark marker anywhere on the route | Band 4 close; Band 5 has no target chip |
| 8 | **That the regional cut is not loaded** (the repo state). | `EmptyState kind="not-yet"` with `minHeight={420}` and an action link to `/admin` | Band 3, in place of the list and map |
| 9 | **What «Республика муассасалари» is and why it is not on the map.** | `S.kadrlar.republicNote` as the table panel's source note | beneath the Band-4c table, and only when such a row is present |

### 8.1 Numbers this screen would like and does not have — stated, not invented

- **No previous snapshot.** `KadrlarManifest` carries every past snapshot inline and
  `getKadrlarHistory()` reads it, but the repo as committed holds exactly one point. Band 1 and
  Band 2 therefore render **no comparator at all** rather than an invented one. The moment a second
  CSV is uploaded the benchmarks appear with no code change. This is why the screen cannot today
  answer "is it getting worse", which is the first question after "how bad" — and it is a data gap,
  not a design choice.
- **No normative target.** `audit-data §5.3` is explicit: no WHO norm, no per-10 000 norm, no
  pension-replacement standard exists in this repo, and the two dated ministry targets (уланиш
  15.08.2026, тўлдирилиш 15.09.2026) belong to other metrics. This route draws no target line, no
  green benchmark marker and no deadline. `--color-target` does not appear on it.
- **No population denominator.** There is no way to compute "per 10 000 population" from these
  files. Limits item 4 says so.
- **No gender split by age band.** Checked against every ARGOS surface on 07.08.2026. Limits: the
  age panel's source note says so.
- **No per-year ages.** ARGOS publishes decade bands only, which is exactly why the 5- and 10-year
  points are estimates from the 50–60 band.
- **No district cut.** `KadrlarStat` has no sub-region rows, so `/pensiya/[region]` has no "where"
  below itself and does not pretend to.
- **The regional rows do not sum to the national row.** The national row covers everything
  registered in HRM ARGOS; the regional rows are what the operator uploaded. The total row therefore
  prints the **stored** national figures and is never a client re-sum — and the table's caption does
  not claim the rows add up.
- **A nuance the `isSeed` badge overstates.** The bundled `seed-kadrlar.json` contains genuine ARGOS
  national figures for 06.08.2026; `isSeed` means "this came from the bundle, not from an upload",
  not "these numbers are fictional". The badge wording is `ui.seed`, owned by `foundation-i18n`; a
  request to sharpen it is recorded in §11. Until then the badge renders as specified — over-warning
  is the safe direction.

### 8.2 One number this spec deliberately does not put on this screen

Doctors' five-year pension exposure is **39,4 %** against 20,4 % for all staff — the sharpest figure
in the whole dataset (`audit-data §7.9`). It is not on `/pensiya`, because it comes from the tarkib
dataset (544 674 people, **01.01.2026**), and placing it beside 689 089 / 06.08.2026 would put two
national head-counts in one row and read as a contradiction. The Band-5 link to `/tarkib` carries the
reader there, and its hint names the different source and the different date without quoting a
figure across the seam.

---

## 9. RESPONSIVE AND PRINT

### 9.1 What changes with width

| Breakpoint | Band 2 | Band 3 | Band 4a/4b | Band 4c table | Panel padding |
|---|---|---|---|---|---|
| ≥ 1024 px (`lg`) | 3 columns, 24 px gap | list 5/12 + map 7/12 **unless** `mapBelow`, which for this metric is expected always → list full width, map below at 420 px | side by side, 6/12 each | 7 columns, all visible without scrolling at 1240 px | 24 px |
| 640–1023 px (`sm`–`md`) | 3 columns if they fit, else 2 + 1 | list, then map below at 420 px | stacked, full width | scrolls sideways, «Ҳудуд» frozen | 24 px |
| < 640 px | stacked, `--color-edge/30` hairline between each fact | list, then map below, clamped to 320 px | stacked, full width | scrolls sideways, «Ҳудуд» frozen | 16 px |
| 320 px | as above; the page body still does not scroll horizontally | as above | as above | the table container scrolls; the page does not | 16 px |

Fixed at every width:

- **`figure-xl` stays 44 px.** The governing figure is the one thing a phone must carry; shrinking it
  is shrinking the answer.
- **No data column is dropped, at any width.** If a column could be dropped at 640 px it was never
  load-bearing and would have been cut at every width.
- **All 14 ranked rows are visible.** No `max-h`, no inner scroller, no "show more".
- **Type never falls below 13 px** — `micro` is the floor, including chart labels and the ramp key.
- **Three facts stay three facts.** They stack; none is hidden behind a disclosure.
- At **200 % zoom** nothing is lost: the layout is the < 640 px layout, and the table keeps its own
  scroller.

### 9.2 What a screenshot must look like in a ministry report

This is the workflow the route is actually used for: a panel is cropped and pasted into a Word
document in the minister's folder, or the whole page is printed to PDF for a meeting.

**The four crops that must each be self-sufficient:**

1. **Bands 0+1 (the headline crop).** Contains: the question, the finding sentence, 93 709, «689 089
   ходимдан», the source note naming the ARGOS column, the date 06.08.2026, and the seed badge if
   set. Anyone reading only this crop knows what the number counts, from what population, on what
   date, from which report. This is the crop that goes on a slide.
2. **Band 3 (the "where" crop).** Contains the 14 ranked regions with values *and* absolute counts,
   the worst three marked, and «Шкала нисбий: 11,4% — 16,2% оралиғи» in legible `micro` ink-2 — not
   the 0,7 rem faint text the audit found, which was illegible exactly when it mattered most.
3. **Band 4b (the forecast crop).** The hatched estimate bars, the asterisked labels, the direct
   label «тахминий баҳо», and the method note in `body` are all inside the crop. A projection cannot
   escape its assumption by being screenshotted.
4. **Band 4c (the table crop).** Seven columns, the caption with its row count and applied sort, the
   `РЕСПУБЛИКА` total row, and the republic note beneath.

**Print rules that apply to this route:**

- The page prints on a white ground with black text; `header` and `footer` **stay** — they carry the
  ministry attribution, `Манба: ARGOS HRM` and the geoBoundaries CC BY 4.0 credit, which is a licence
  obligation. Only `nav` and `.no-print` are hidden.
- `.panel { break-inside: avoid }` — no panel is split across a page. The four panels of Band 4 land
  whole.
- No `background-clip: text`, no `text-shadow`, no gradient on any mark, so nothing prints as a
  transparent hole. The old hero's `.text-grad-ul` figure risked exactly that.
- **Greyscale safe.** Convert the page to greyscale and no fact is lost: the ramp is monotonic in
  luminance, the estimate bars are distinguished by hatch and by an asterisk, the worst-three
  marking carries an `sr-only` word beside its rule, and nothing is encoded by hue alone.
- **JavaScript disabled: the printed page is complete.** Bands 0, 1, 2, 4a, 4b, 5 are server-rendered
  plain DOM. Band 3's `RankedList` renders its rows server-side; only the hover linkage needs
  hydration. Band 4c's table renders fully server-side in its default sort; only sorting, filtering
  and the export button need hydration. The map is the one element that requires JS — which is why
  the design forbids it being the sole evidence for anything, and why it sits below the list.
- **Zero entrance animation** means a print of an unscrolled page is a print of the whole page. The
  old route printed the board and both charts at `opacity: 0`.

---

## 10. ACCEPTANCE CHECKS

Each check is decidable from a screenshot, a keyboard, a greyscale filter, a grep, or `npm test`.
None requires asking the implementer what they meant. A reviewer runs them in order.

**Structure and grammar**

1. The route renders exactly six bands in this DOM order: Сарлавҳа → Хулоса → Уч далил → Қаерда →
   Тафсилот → Топшириқ. Band gaps are 48 px, group gaps 24 px, item gaps 8 px.
2. Exactly **one** element on the page is `figure-xl` (44 px), it reads **93 709**, and it is the
   answer to the `<h1>`. Grep the route for a second `size="xl"`.
3. `<h1>` is «Қанча ходим пенсия ёшига етиб келмоқда?» — a question, not a metric name, and not the
   string the active nav item shows.
4. Band 5 is the last band and it names units, counts and an export. Nothing follows it but the
   footer.
5. `components/pension/` contains exactly one file: `ForecastBars.tsx`. `PensionHero`,
   `PensionDonut`, `PensionBoard`, `PensionMap`, `PensionTable`, `PensionAgeChart`,
   `PensionOverviewCard`, `GenderSplit`, `PensionForecast` are gone, and nothing in `app/pensiya/`
   imports `StatTile`, `Reveal`, `RevealGroup`, `RevealItem` or `AnimatedNumber`.
6. Neither `app/pensiya/page.tsx` nor `app/pensiya/[region]/page.tsx` contains `"use client"`.

**Figures and honesty**

7. Every number on screen traces to `data/seed-kadrlar.json` or to `pension-metrics.ts`:
   93 709 · 689 089 · 79 596 · 14 113 · 70 112 · 549 311 · 92 763 · 232 933 · 188 472 · 135 589 ·
   39 332 · 134 300 · 174 900. No other head-count appears anywhere on the route — in particular
   **not** 544 674, **not** 3 886, **not** 1 721.
8. Every percentage on screen has its denominator in the same component: 11,6 % beside «689 089
   ходимнинг», 74,8 % beside «93 709 нафарнинг», 13,5 %/33,8 %/27,4 %/19,7 %/5,7 % beside their
   counts in `DistBars`.
9. The finding sentence contains «деярли» and «7», and both come from `pensionMetrics()` — grep
   `lib/i18n/uz.ts` for a hand-written pension claim; there must be none.
10. Band 1 shows **exactly one** benchmark chip, or none. With the committed seed
    (`history.length === 1`) it shows **none**. There is no arrow glyph anywhere on the route.
11. No target line, no target marker, no deadline and no `--color-target` pixel appears on either
    route. Grep for `--color-target` in the route's files: zero hits.
12. `--color-alarm` appears at most three times per viewport: the seed badge, and the worst-three
    left rules in the ranked list. Never as a bar fill, never as a map class.
13. The snapshot date «06.08.2026 ҳолатига» is on screen, once, in Band 0. `isSeed` renders as the
    visible badge «Захира нусха».
14. `pension.sourceMethod` renders in `body` size (16 px), in `--color-ink-2`, inside Band 1 — not in
    the footer, not in a tooltip, not below 13 px.
15. Estimated values are rounder than measured ones: the forecast prints `134 300` / `19%` and
    `174 900` / `25%` against `79 596` / `11,6%` and `93 709` / `13,6%`.
16. No `ShtatRule` is rendered anywhere on `/pensiya` or `/pensiya/[region]`.

**Colour, type, contrast**

17. Convert the rendered page to greyscale: the estimate bars are still distinguishable (hatch +
    asterisk + direct label), the worst three regions are still identifiable (rule + `sr-only`
    word), and no fact is lost.
18. Every string below 18,66 px measures ≥ 4,5:1 against the colour actually painted behind it; every
    track border, tick, axis and polygon boundary measures ≥ 3:1. No green gradient, no glow, no
    `text-shadow`, no `background-clip: text`.
19. At most four distinct type sizes are rendered in one viewport, every one of them resolving to one
    of the seven tokens. Grep the route for `text-[`: zero hits.
20. No uppercase Cyrillic micro-label and no `letter-spacing` on body text or numerals.

**Tables and lists**

21. The Band-4c table has a real `<caption>` carrying the row count and the applied sort, `<th
    scope="col">` on every header and `<th scope="row">` on every region cell.
22. Default sort is `Улуши` descending — the worst region is row 1 — and it matches the ranked list's
    order exactly.
23. All seven columns are present at 320 px, 640 px, 1024 px and 1366 px. Grep the route for
    `hidden sm:`, `hidden md:`, `hidden lg:`: zero hits.
24. No `max-h`, no pagination and no inner scroller on any list or table of ≤ 25 rows. All 14 ranked
    rows are visible at once.
25. The `РЕСПУБЛИКА` total row prints the stored national figures (689 089 / 549 311 / 79 596 /
    14 113 / 93 709 / 13,6 %), not a sum of the visible rows — verify by filtering the table and
    confirming the total row does not change.
26. The Excel export contains all seven on-screen columns in on-screen order, region names in the
    current language, and no canonical Cyrillic key.

**Empty and edge states**

27. With the repo's committed data (`regions: []`), Band 3 renders `EmptyState kind="not-yet"` at
    420 px with a working `/admin` action link; the Band-4c table panel and the Band-5 export button
    are absent; Bands 0, 1, 2, 4a, 4b, 5 render fully.
28. `EmptyState` uses `kind="not-yet"` — not `"zero"`, not `"failed"`. Filtering the table to no
    matches renders `pension.empty` and names the next action.
29. A region row with `total === 0` renders `—` with an `sr-only` «маълумот йўқ» in the share column,
    never `0`, and sorts last in both directions.
30. On `/pensiya/[region]`, the rank shown equals the row index the reader clicked from on
    `/pensiya`: open the list, note the position, click, and confirm the region page says the same
    `n` out of the same `total`. Both are computed over geographic rows only.

**Keyboard, focus, motion**

31. Tab order matches §6.1 exactly, and no focused element lands under the sticky chrome.
32. Every clickable element is an `<a href>` or a `<button>`; every ranked-list row is a single link
    covering the whole row; every pointer target is ≥ 24 × 24 px.
33. Sortable headers are `<button>`s inside `<th>` with `aria-sort` on the sorted column only and a
    visible arrow. The map tooltip dismisses with `Escape`.
34. The map carries `role="img"`, a real `aria-label`, and `aria-describedby` pointing at the ranked
    list's `id`.
35. Six seconds after load with no input, nothing on the screen is moving. `prefers-reduced-motion:
    reduce` changes nothing but transition durations.

**Build and first paint**

36. Screenshot the route with **JavaScript disabled**: every figure is at its true value, no region
    is blank, no chart box is collapsed, the ranked list and the table are fully rendered in their
    default order.
37. Cumulative layout shift for the route is 0.0; the Band-3 container reserves 420 px (320 px below
    `sm`) whether it holds the map, the list or the empty state.
38. Above the fold at **1366 × 768** the reader sees the question, the finding, 93 709, its
    denominator and its source note.
39. `npm test` and `next build` are green; `lib/i18n/ru.ts` compiles against `type Strings = typeof
    UZ`; no string in either dictionary exceeds 25 words.
40. Grep the route's files for `.toFixed(`, `.toLocaleString(`, `String(` on a rendered value: zero
    hits. Every rendered number came through `lib/format.ts`.

---

## 11. ФУНДАМЕНТГА СЎРОВ / FOUNDATION REQUESTS

Per §6.7 of the component contract. Each row states the primitive, what is needed, why a local
adaptation is not enough, and the exact TypeScript.

| # | Target | Need | Why local adaptation fails | Proposed change |
|---|---|---|---|---|
| 1 | `lib/scales.ts` | A `MetricId` for the kadrlar pension-exposure metric, in the **relative** regime | The five existing ids are frozen per metric and `RegionMap.metric` accepts nothing else. Reusing `pensiya5` applies absolute breaks 15/20/25/30, calibrated on the *tarkib* metric (national 20,4 %, range 15,3–30,6 %), to a metric whose national value is 13,60 % — every region would land in the palest class on the screen whose job is to alarm. A route may not add a scale, and a local ramp would be a second definition of colour, which D13 exists to prevent. | Add `"pensiyaEhtiyoj"` to `MetricId`; `METRIC_SCALE.pensiyaEhtiyoj = { regime: "relative" }`; `breaksOf("pensiyaEhtiyoj")` returns `[]`. **Blocking for the map only** — until it lands, `WhereBand` renders with `map` omitted and nothing else changes. |
| 2 | `RankedList` / `RankedItem` | A way to mark "this is the region you are looking at" on the region page's Band 3 | The list of 14 with the current region inside it is what stops `/pensiya/[region]` being a dead end (defect 18). Without a marker the reader must match the label against the `<h1>` by eye. Forking the primitive is forbidden. | `RankedItem.current?: boolean` → renders a 2 px `--color-ink` left rule and an `sr-only` word, and sets `aria-current="page"` on that row's link. Non-blocking: without it the row is still identifiable by its label, and the region page ships. |
| 3 | `lib/i18n/uz.ts` — `ui.seed` | **CLOSED by `20-i18n-manifest.md §3.6`.** The request was for wording that means "bundled fallback, not an operator upload" rather than "sample data": `seed-kadrlar.json` holds genuine ARGOS national figures for 06.08.2026, and the old «НАМУНА МАЪЛУМОТИ» claimed they were specimens. | Granted, but **shorter than this route proposed**: `ui.seed` = «Захира нусха» / «Резервная копия» (sentence case — `00 §5` bans an uppercase Cyrillic `micro` label, and a badge is not exempt), with the full claim carried beside it on the `AsOf` line by the new `ui.seedHint` = «тизимга юкланмаган». |
| 4 | `lib/i18n/uz.ts` — `nav.pension` | «Пенсия ёши» names the input variable, not the decision (audit-i18n §3.1) | `nav.*` is shell/i18n territory. | Use `pension.navTitle` = «Пенсия ёши ва кадрлар алмашинуви» (already in §5.1) as the nav label. Non-blocking. |

## 12. ЯНГИ САТРЛАР / NEW STRINGS

All of them are in §5. The complete set this route adds to `pension.*` is: `h1`, `regionH1`,
`source`, `navTitle`, `finding`, `findingPlain`, `findingRegion`, `findingRegionPlain`, `ofPeople`,
`sourceMethod`, `prevSnapshot`, `vsNational`, `unchanged`, `ofStaffShare`, `ofExposedShare`,
`womenBaseRate`, `prevCount`, `whereTitle`, `whereHint`, `countOf`, `axisNote`, `exposedShareLabel`,
`exposed`, `noRegionsHint`, `uploadAction`, `regionRankTitle`, `ageHint`, `ageAria`, `ageNote`,
`forecastHint`, `forecastNow`, `forecastEoy`, `forecastEstimate`, `forecastAria`, `forecastMethod`,
`tableCaption`, `col.exposed`, `colHint.working`, `colHint.reaching`, `colHint.exposed`,
`colHint.share`, `limitsTitle`, `limits.notRetiring`, `limits.decades`, `limits.noTarget`,
`limits.noPopulation`, `orderTitle`, `order`, `orderNoRegions`, `orderRegion`, `linkVakansiya`,
`linkVakansiyaHint`, `linkTarkib`, `linkTarkibHint`, `backToNational`.

Retained with their existing text: `working`, `workingHint`, `reaching`, `reachingHint`, `women`,
`band.*`, `ageTitle`, `forecastTitle`, `forecastY5`, `forecastY10`, `tableTitle`, `search`, `empty`,
`sheet`, `rankOf` (extended with the direction clause), `noRegions`, `overviewCard`.

Deleted: the list in §5.8.
