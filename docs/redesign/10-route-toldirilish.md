# 10 — ROUTE SPEC: `/toldirilish` and `/toldirilish/[region]`

Owner: **route-toldirilish**. Governed by `docs/redesign/00-design-system.md` (the constitution) and
`docs/redesign/21-components.md` (the component contract). Diagnosis: `audit-route-toldirilish.md`.
Figures: `audit-data.md` §1.3, §4, §5, §6.2, §6.3 — every number below was read out of
`data/seed-completion.json` (24.07.2026, 1 721 organisations) and is reproduced exactly.

Files owned: `app/toldirilish/page.tsx`, `app/toldirilish/[region]/page.tsx`,
`components/completion/**` (all six files DELETE).

---

## 1. THE JOB

**The one decision this screen serves:** *which regional health administrations must be called this
week, and which named organisations must be listed in the letter, so that the 15.09.2026 target of
100 % data completeness is not missed.*

**The question it answers in three seconds:** *how many organisations have entered nothing at all,
and where are they?*

The answer is **343 of 1 721 — and 225 of those 343 sit in three regions.** That is the whole
screen. Everything else on it exists to make that number trustworthy (its denominator, its date, its
method) or actionable (the names, the export, the drill-down).

What this screen is **not**: a progress report. The national mean (48,87 %) is an unweighted mean of
organisations — a 12-person clinic counts the same as a 2 000-bed hospital [audit-data §6.2] — so it
is demoted to one supporting fact with its method printed beside it, and it is never the governing
figure.

---

## 2. WIREFRAME

### 2.1 Desktop — 1280 px viewport, 1240 px container, 12 columns / 24 px gap

```
╔══════════════════════════════════════════════════════════════════════════════════╗
║ NAVY CHROME  ⬤ ВАЗИРЛИК · HRM ARGOS                  [ЎЗ|РУ] [Юклаш] [Чиқиш]     ║ 56
║              Уланиш · Тўлиқлик · Ҳудудлар │ Таркиб · Вакансия · Пенсия            ║ 44
╚══════════════════════════════════════════════════════════════════════════════════╝
    ┌─────────────────────────────────────────────────────────────────────────────┐
 ①  │ Қайси ташкилотлар ҳали маълумот киритмаган?              (h1, PT Serif 28)  │  96
    │ 24.07.2026 ҳолатига · hrm.argos.uz тўлиқлик ҳисоботи · 1 721 ташкилот       │
    │ [Захира нусха]                                  (micro, ink-2 · alarm badge)│
    ├─────────────────────────────────────────────────────────────────────────────┤ 48
 ②  │ 1 721 ташкилотдан 343 таси ҳали бирорта маълумот киритмаган —               │
    │ деярли ҳар 5 тадан бири; мақсад: 15.09.2026 га 0 та.        (PT Serif 28)   │ 200
    │                                                                             │
    │   343                                                       (Plex Mono 44)  │
    │   1 721 ташкилотдан                                          (micro, ink-2) │
    │   │ мақсад: 0 та — 15.09.2026                              (Benchmark chip) │
    ├─────────────────────────────────────────────────────────────────────────────┤ 48
 ③  │ Энг катта тўплам        Ўртача тўлиқлик        50 % дан паст                │ 120
    │ 114                     48,9 %                 907                          │
    │ Самарқанд — 290 та…     1 721 та ташкилотнинг  шундан 343 таси умуман       │
    │ │ 343 танинг 33 % и     оддий ўртачаси         бошламаган                    │
    │                         │ мақсад 100 % — 15.09.2026                          │
    ├─────────────────────────────────────────────────────────────────────────────┤ 48
 ④  │ ҚАЕРДА — ҳудудлар бўйича маълумотлар тўлиқлиги, энг пастдан      (h2, 18px) │
    │ Қизил чизиқ — бошламаган ташкилоти энг кўп уч ҳудуд           (hint, micro) │
    │ ┌──── list 5/12 ───────────────────┐ ┌──────────── map 7/12 ───────────────┐│
    │ │▌1 Жиззах    ███▎  21,0%  71/114 ›│ │                                     ││
    │ │ 2 Сурхондарё███▊  26,5%  40/80  ›│ │   [choropleth · 14 geographic       ││ 480
    │ │ 3 Навоий    ████▎ 29,9%  34/70  ›│ │    polygons · 5 classes ·           ││
    │ │▌4 Самарқанд ████▊ 33,5% 114/290 ›│ │    1px edge stroke · Тошкент ш.     ││
    │ │ 5 Хоразм    █████▎37,1%  19/59  ›│ │    enclave marker]                  ││
    │ │ … all 17 rows, no scroller …     │ │                                     ││
    │ │17 Марказий  ████████ 90,5% 0/1  ›│ │ ▤ 20 ─ 40 ─ 60 ─ 80 %   ╲ маълумот  ││
    │ │   ҳудудий эмас — марказий гуруҳ  │ │                            йўқ      ││
    │ └──────────────────────────────────┘ └─────────────────────────────────────┘│
    │ Манба ва усул: ҳудуд кўрсаткичи — ташкилотлар фоизларининг оддий ўртачаси…  │
    ├─────────────────────────────────────────────────────────────────────────────┤ 48
 ⑤  │ ТАФСИЛОТ                                                         (h2, 18px) │
    │ ┌──── 6/12 ─────────────────────┐ ┌──── 6/12 ──────────────────────────────┐│
    │ │ Тўлиқлик даражаси бўйича      │ │ Тўлиқлик динамикаси                    ││
    │ │ тақсимот   ташкилот           │ │                        мақсад 100 % ─ ─││ 320
    │ │ 0 %      ███████ 343   19,9 % │ │  ●                                      ││
    │ │ 25–50 %  ███████████ 564 32,8%│ │ 48,9 %                                  ││
    │ │ 50–75 %  █████████ 474  27,5 %│ │                                         ││
    │ │ 75–99 %  ██████ 329     19,1 %│ │ Ҳозирча битта кунлик маълумот мавжуд…   ││
    │ │ 100 %    ▏ 11            0,6 %│ │                                         ││
    │ └───────────────────────────────┘ └────────────────────────────────────────┘│
    │ Манба ва усул: 1–25 % оралиғи…  │ Манба ва усул: мақсад — 15.09.2026…       │
    │                                                                             │
    │ ┌──── 12/12 · Ташкилотлар рўйхати ─────────────────── [Excel'га юклаш] ────┐│
    │ │ [Ташкилот номи бўйича қидириш…                                     ]     ││
    │ │ Ташкилот номи              Ҳудуд      АРГОС рақами   Тўлиқлик, % ▲       ││ 900
    │ │ Джизакский областной …     Жиззах ›   31877               0,0            ││
    │ │ … 25 rows, worst-first …                                                 ││
    │ │ [Барчасини кўрсатиш (1 721)]                                             ││
    │ └──────────────────────────────────────────────────────────────────────────┘│
    │ Манба ва усул: ҳудуд ташкилот номидан аниқланади…                           │
    │                                                                             │
    │ ┌── Бу маълумот нимани кўрсатмайди ────────────────────────────────────────┐│
    │ │ · Ташкилот ортидаги ходимлар сони бу маълумотда йўқ…                     ││ 180
    │ │ · Бир кунлик маълумот бор, шунинг учун суръат ҳисобланмайди…             ││
    │ │ · Ташкилот уланганми — бу ердан кўринмайди…                              ││
    │ │ · Ташкилот тури (2/4/6) кодлари изоҳланмаган…                            ││
    │ └──────────────────────────────────────────────────────────────────────────┘│
    ├─────────────────────────────────────────────────────────────────────────────┤ 48
 ⑥  │ ТОПШИРИҚ                                                         (h2, 18px) │
    │ 343 та ташкилот ҳали бирорта маълумот киритмаган; уларнинг 225 таси         │
    │ Самарқанд (114), Жиззах (71) ва Сурхондарё (40) да.                         │ 180
    │ 100 % тўлиқлик — 15.09.2026 (ҳисобот санасидан 53 кун)                      │
    │ [Ҳудудлар кесимини Excel'га юклаш]                                          │
    │ Самарқанд вилояти › · Жиззах вилояти › · Ташкилотлар рўйхати ›              │
    └─────────────────────────────────────────────────────────────────────────────┘
╔══════════════════════════════════════════════════════════════════════════════════╗
║ NAVY  Соғлиқни сақлаш вазирлиги · Манба: ARGOS HRM · Харита: geoBoundaries        ║ 64
║       (CC BY 4.0) · Ҳолат: 24.07.2026                                             ║
╚══════════════════════════════════════════════════════════════════════════════════╝
```

**Reading order and what draws the eye at each step.**

| # | Band | What draws the eye | Why it is next |
|---|---|---|---|
| ① | 0 Сарлавҳа | The `<h1>` is the only PT Serif 28 at the top of an otherwise empty band; it is a question, so it is read as one. | It says what is being asked and how old the answer is. Nothing else competes: no figure, no chart, no control. |
| ② | 1 Хулоса | **`343` at 44 px Plex Mono** — the largest object on the page and the only `figure-xl` on the route. The sentence above it is the only serif paragraph. | The finding arrives before the evidence. The chip beneath fixes the comparison (target 0) so the number cannot be read as neutral. |
| ③ | 2 Уч далил | Three 24 px figures on one baseline, equal weight, separated by 24 px whitespace — no cards, no borders. They are visibly *smaller* than ②. | Three facts ② implies but does not state: where the biggest block is, what the average is (and why it is weak), and that «50 % дан паст» contains the 343. |
| ④ | 3 Қаерда | The **ranked list**, left, 5/12: 17 rows of bar length on one 0–100 axis. The three alarm-red left rules are the only red on the screen. The map, right, is a second reading of the same order. | The reader now needs names. The list is primary and is the map's `aria-describedby` target; the map illustrates it. |
| ⑤ | 4 Тафсилот | Two half-width panels (shape of the problem, movement over time), then the full-width organisation table — the widest object on the page. | This is where a reader who wants the list stops scrolling. The table is directly above the order band. |
| ⑥ | 5 Топшириқ | One sentence naming three regions and their counts, then the export button (the only filled button in `<main>`). | Last block = the retained block [att-17]. It names the units, the counts, the dated target and the export. |

At **1366 × 768** the fold falls inside band ③: the `<h1>`, the finding sentence, `343`, its
denominator and its target chip are all above the fold. The route answers its own question above the
fold (floor 16).

### 2.2 Mobile — 390 px viewport, single column, 16 px gutters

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
①│ Қайси ташкилотлар ҳали     │
 │ маълумот киритмаган?       │
 │ 24.07.2026 ҳолатига        │
 │ hrm.argos.uz · 1 721 ташк. │
 ├────────────────────────────┤
②│ 1 721 ташкилотдан 343 таси │
 │ ҳали бирорта маълумот      │
 │ киритмаган — деярли ҳар    │
 │ 5 тадан бири; мақсад:      │
 │ 15.09.2026 га 0 та.        │
 │                            │
 │ 343           (still 44 px)│
 │ 1 721 ташкилотдан          │
 │ │ мақсад: 0 та — 15.09.2026│
 ├────────────────────────────┤
③│ Энг катта тўплам    114    │  Facts stack, each keeps its
 │ Самарқанд — 290 тадан      │  basis line and its comparator.
 │ │ 343 танинг 33 % и        │  Hairline --color-edge/30 between.
 │ ──────────────────────     │
 │ Ўртача тўлиқлик   48,9 %   │
 │ ──────────────────────     │
 │ 50 % дан паст     907      │
 ├────────────────────────────┤
④│ ҚАЕРДА                     │  List FIRST, all 17 rows, no
 │▌1 Жиззах  ███▎ 21,0% 71/114│  scroller. Bar + value + count
 │ 2 Сурхон. ███▊ 26,5% 40/80 │  wrap to two lines per row if
 │ … 17 rows …                │  needed; nothing is truncated.
 │ ┌───── map, 320 px ──────┐ │
 │ └────────────────────────┘ │
 │ Манба ва усул: …           │
 ├────────────────────────────┤
⑤│ ТАФСИЛОТ                   │  Panels stack: тақсимот, then
 │ ┌── Тақсимот ──────────┐   │  динамика, then the table.
 │ └──────────────────────┘   │
 │ ┌── Динамика ──────────┐   │
 │ └──────────────────────┘   │
 │ ┌── Ташкилотлар ───────┐→  │  Table scrolls horizontally
 │ │Ташкилот│Ҳудуд│…│ %   │   │  inside its own container with
 │ └──────────────────────┘   │  «Ташкилот номи» frozen-left.
 │ [Барчасини кўрсатиш]       │  NO column is dropped.
 │ ┌── Кўрсатмайди ───────┐   │
 │ └──────────────────────┘   │
 ├────────────────────────────┤
⑥│ ТОПШИРИҚ                   │
 │ 343 та ташкилот…           │
 │ [Ҳудудлар кесими Excel]    │
 └────────────────────────────┘
```

---

## 3. BAND-BY-BAND SPEC — `/toldirilish`

### 3.0 Page shell and data loading

```tsx
// app/toldirilish/page.tsx — Server Component. No "use client" anywhere in app/.
export const dynamic = "force-dynamic";      // already true; keep

const S    = await getS();
const lang = await getLang();
const { snapshot, isSeed } = await getLatestCompletion();   // lib/data.ts, unchanged
const history              = await getCompletionHistory();
const { overall, regions, orgs } = snapshot;
```

Derived once, at the top of the component, and reused by every band:

| Local | Expression | Value on the committed seed |
|---|---|---|
| `zero` | `overall.zeroCount` (**stored**, never re-counted) | 343 |
| `total` | `overall.orgCount` (stored) | 1 721 |
| `started` | `total - zero` | 1 378 |
| `zeroShare` | `zero / total` | 0,19930 → «19,9%» |
| `oneIn` | `Math.round(1 / zeroShare)` | 5 |
| `nearly` | `zeroShare < 1 / oneIn` | `true` (0,19930 < 0,2) |
| `byAvg` | `[...regions].sort((a,b) => a.avg - b.avg)` | Жиззах … Марказий аппарат |
| `byZero` | `[...regions].sort((a,b) => b.zeroCount - a.zeroCount \|\| b.orgCount - a.orgCount \|\| a.name.localeCompare(b.name))` | Самарқанд 114, Жиззах 71, Сурхондарё 40 |
| `top3` | `new Set(byZero.slice(0,3).map(r => r.name))` | those three names |
| `top3Sum` | `byZero.slice(0,3).reduce((a,r) => a + r.zeroCount, 0)` | 225 |
| `daysLeft` | whole days from `snapshot.date` to `2026-09-15`, floor 0 | 53 |
| `pastDue` | `snapshot.date > "2026-09-15"` | `false` |

`DEADLINE = "2026-09-15"` is a module constant with a comment citing the ministry letter of
04.08.2026 [audit-data §5.3]. It is the **only** target on this route. `CAUSE_REPORT = "2026-08-12"`
is available for the order sentence and is the only other dated commitment permitted here.

**Empty / missing data at page level.** `getLatestCompletion()` never throws and always returns a
snapshot [audit-data §1.3], so there is no "failed" state for the page. If `regions.length === 0`,
band 3 renders `<EmptyState kind="not-yet" minHeight={480} message={S.completion.noRegions} />` in
place of the `WhereBand`, and band 5 drops its region links. If `orgs.length === 0`, the organisation
panel renders `<EmptyState kind="not-yet" minHeight={420} message={S.completion.noOrgs} />`.

---

### 3.1 Band 0 — Сарлавҳа

```tsx
<PageHead
  title={S.completion.h1}
  sources={[{
    asOf: S.ui.asOf(fmtDate(snapshot.date)),                       // «24.07.2026 ҳолатига»
    source: `${S.completion.sourceShort} · ${S.completion.loadedAt(fmtDate(snapshot.uploadedAt))}`,
    population: `${fmtInt(overall.orgCount)} ${S.ui.units.orgs}`,  // «1 721 ташкилот»
    seed: isSeed,
    seedLabel: S.ui.seed,                                          // «Захира нусха»
    seedHint:  S.ui.seedHint,                                      // «тизимга юкланмаган»
  }]}
/>
```

| Slot | Value | Source |
|---|---|---|
| `<h1>` | «Қайси ташкилотлар ҳали маълумот киритмаган?» | `S.completion.h1` — a question, unique across all routes |
| as-of | «24.07.2026 ҳолатига» | `snapshot.date` → `fmtDate` → `S.ui.asOf` |
| source | «hrm.argos.uz — ташкилотлар бўйича тўлиқлик ҳисоботи · тизимга 24.07.2026 да юкланган» | `S.completion.sourceShort` + `snapshot.uploadedAt`, which no component renders today [audit §7.2] |
| population | «1 721 ташкилот» | `overall.orgCount`, stored |
| seed badge | «Захира нусха» in `--color-alarm` | `isSeed` from `getLatestCompletion()`, which no route reads today [audit defect 3, **blocking**] |

**Exactly one dataset on this route**, so exactly one `SourceStamp`. Nothing from the уланиш,
кадрлар or таркиб datasets appears anywhere on this page — the three national populations are never
placed in one row (floor 27).

**Missing-data behaviour.** `uploadedAt` is required by `CompletionSnapshot`; if it is an empty
string the `loadedAt` clause is omitted rather than rendering an invalid date.

---

### 3.2 Band 1 — Хулоса (the conclusion)

```tsx
<Band id="xulosa">
  <Verdict
    id="xulosa-verdict"
    sentence={finding}                                   // §4 — computed, never hand-written
    figure={fmtInt(zero)}                                // «343» — the ONE figure-xl on this route
    denominator={S.completion.ofOrgs(fmtInt(total))}     // «1 721 ташкилотдан»
    benchmark={{
      label: S.completion.targetZero(fmtDate(DEADLINE)), // «мақсад: 0 та — 15.09.2026»
      state: zero === 0 ? "met" : "below",
    }}
  />
</Band>
```

| Slot | Value | Derivation |
|---|---|---|
| sentence | see §4 | `finding(...)` from the dictionary, given live values |
| figure | «343» | `overall.zeroCount`, stored, `fmtInt` |
| denominator | «1 721 ташкилотдан» | `overall.orgCount`, stored |
| benchmark | «мақсад: 0 та — 15.09.2026» | the documented ministry target [audit-data §5.3]. `state: "met"` only when the count is actually 0 |

**No `rule` prop.** The `xl` Штат чизғичи is deliberately not used here — see §7.4. **No second
comparison, no chart, no control, no link.** `Verdict` has no `tone` prop, so the figure renders in
`--color-ink`; `--color-alarm` on this route is spent entirely on the three flagged rows of band 3,
which keeps the screen at ≤ 3 alarm marks with room to spare.

**Empty behaviour.** `zeroCount === 0` selects the `findingNone` template (§4) and the benchmark
switches to `state: "met"`; the figure still renders («0») with its denominator.

---

### 3.3 Band 2 — Уч далил

```tsx
const worst = byZero[0];   // Самарқанд вилояти

<FactRow facts={[
  { label: S.completion.factBlock,                                  // «Энг катта тўплам»
    value: fmtInt(worst.zeroCount),                                 // «114»
    basis: S.completion.factBlockBasis(regionLabel(worst.name, lang),
                                       fmtInt(worst.orgCount)),     // «Самарқанд вилояти — 290 ташкилотдан»
    benchmark: { label: S.completion.factBlockCmp(fmtPct(worst.zeroCount / zero, 0),
                                                  fmtInt(zero)) } },// «республикадаги 343 танинг 33% и»
  { label: S.completion.factAvg,                                    // «Ўртача тўлиқлик»
    value: fmtPct(overall.avg, 0),                                  // «49%» — figure-md, 0 decimals
    basis: S.completion.factAvgBasis(fmtInt(total)),                // «1 721 ташкилот фоизининг оддий ўртачаси»
    benchmark: { label: S.completion.factAvgCmp(fmtDate(DEADLINE)), // «мақсад 100% — 15.09.2026»
                 state: "below" } },
  { label: S.completion.factBelow50,                                // «50% дан паст»
    value: fmtInt(overall.below50),                                 // «907»
    basis: S.completion.factBelow50Basis(fmtInt(zero)) },           // «шундан 343 таси умуман бошламаган»
]} />
```

| Fact | Value on the seed | Where it comes from | Comparator |
|---|---|---|---|
| Энг катта тўплам | **114** | `byZero[0].zeroCount`, stored per region | 114 ÷ 343 = 33 % of the national total |
| Ўртача тўлиқлик | **48,9 %** | `overall.avg`, stored (0,4887240557815225) | target 100 % by 15.09.2026 |
| 50 % дан паст | **907** | `overall.below50`, stored | **none** — see below |

**Fact 3 ships without a comparator** rather than with an invented one [num-tradeoff-6]. Its `basis`
line does the load-bearing work: `below50` is a **superset** of `zeroCount` (907 includes the 343),
which the current screen shows as two same-coloured sibling tiles and never discloses
[audit defect 5]. The basis says it in words.

**Fact 2's `basis` is the honesty disclosure for the mean** — «оддий ўртача» (unweighted) is stated
next to the number, not 400 px below it. The full method note is repeated under band 3.

Nothing here repeats the band-1 figure. No cards, no borders, no accent dots, no fourth fact — the
`FactRowProps.facts` tuple type makes a fourth a compile error.

**Missing-data behaviour.** If `regions.length === 0`, fact 1 is dropped and `FactRow` receives a
2-tuple. If `overall.below50 === 0`, fact 3 renders «0» with basis «бирорта ташкилот 50 % дан паст
эмас».

---

### 3.4 Band 3 — Қаерда

```tsx
const items: RankedItem[] = byAvg.map((r) => ({
  name:  r.name,                                        // canonical key — never translated
  label: regionLabel(r.name, lang),
  href:  `/toldirilish/${regionSlug(r.name)}`,
  value: r.avg,                                         // 0..1, bar geometry
  valueText: fmtPct(r.avg, 1),                          // «21,0%»
  countText: S.completion.zeroOf(fmtInt(r.zeroCount),
                                 fmtInt(r.orgCount)),   // «71 / 114 бошламаган»
  flag:   top3.has(r.name),                             // the three LARGEST zero blocks
  offMap: !isGeographicRegion(r.name),
}));

const mapData: MapDatum[] = byAvg
  .filter((r) => isGeographicRegion(r.name))
  .map((r) => ({
    name: r.name,
    value: r.avg,
    lines: [
      `${S.completion.colRate}: ${fmtPct(r.avg, 1)}`,
      `${S.completion.colZero}: ${fmtInt(r.zeroCount)} / ${fmtInt(r.orgCount)}`,
    ],
  }));

<Band id="qaerda">
  <WhereBand
    id="qaerda"
    title={S.completion.whereTitle}
    hint={S.completion.whereHint}
    mapBelow={spreadPp(mapData.map((d) => d.value ?? 0)) < 15}   // 68,4 pp → false
    list={<RankedList id="qaerda-list" items={items} axisMax={1}
                      flagNote={S.completion.flagNote}
                      offMapHint={S.completion.offMapHint} />}
    map={<RegionMap metric="toldirilish" data={mapData} hrefBase="/toldirilish/"
                    metricLabel={S.completion.mapMetric}
                    breakLabels={breaksOf("toldirilish").map((b) => fmtPct(b, 0))}
                    ariaLabel={S.completion.mapAria} describedById="qaerda-list" />} />
  <Note variant="source" items={[S.completion.noteAvg, S.completion.noteRegionAssign]} />
</Band>
```

**Ordering.** Rows are sorted **worst-first by `avg`** — this is the contract's own worked example
for this dataset [21-components §4.3] and the metric the map is classed on. The list never re-sorts.

**The alarm flag is set on a different quantity, on purpose — so it carries `flagNote`.**
On five other screens a red left rule means "the top of this list": `/`, `/tarkib`, `/pensiya`,
`/vakansiya` and `/ulanmaganlar` all set `flag: i < 3`. Here it lands on rows 1, 2 and **4** of a
list sorted by average, which contradicts what the reader has learned everywhere else — and a `hint`
on the `<h2>`, 400 px above the marked row, is not where that contradiction gets resolved.
`RankedListProps.flagNote` (21-components §1.18, requested in §7.7) renders the reason in `micro` /
`ink-2` **directly beneath the list**, beside `axisNote`, and the primitive requires it whenever a
flagged row is not among the first three. `RankedList` still adds the neutral `sr-only`
«эътибор талаб қилади» (`ui.table.worst`, neutralised for exactly this case — manifest §3.6), so the
marking is never colour-alone and never claims «энг паст».

**Why not simply rank by `zeroCount`, which this route calls the decision-relevant quantity?**
Because floor 8 requires the ranked list beside a map to be "in the same order with the same values"
as the map, and the map is classed on `toldirilish` (the average). Re-ranking the list would break
the map's only text alternative. The flag is the right place to carry the second quantity, and
`flagNote` is what makes it legible.

`flag` marks the three regions holding
the largest absolute blocks of zero-entry organisations (Самарқанд 114, Жиззах 71, Сурхондарё 40),
not the three lowest averages. That is the whole point of the audit's finding 9 in §7: *Samarkand is
4th-worst by average but holds the largest block of untouched organisations, and the average ranking
actively hides it.* `flagNote` states the rule in words **beneath the list, where the marks are** —
«Қизил чизиқ — ҳеч нарса киритмаган ташкилоти энг кўп уч ҳудуд, ўртачаси энг паст учтаси эмас» — and
`RankedList` adds an `sr-only` word to each flagged row, so the encoding is never colour-alone.
`whereHint` on the `<h2>` goes back to naming the sort only («ўртача тўлиқлик бўйича, энг пастдан»),
which is what a band hint does on the other six routes. Tie-break: `zeroCount` desc, then `orgCount`
desc, then name.

**Values, exactly as they render** (seed, worst-first by average):

| # | Row | Bar | valueText | countText | flag |
|---|---|---|---|---|---|
| 1 | Жиззах вилояти | 21,0 % of a 0–100 axis | 21,0% | 71 / 114 бошламаган | ▌ |
| 2 | Сурхондарё вилояти | 26,5 % | 26,5% | 40 / 80 бошламаган | ▌ |
| 3 | Навоий вилояти | 29,9 % | 29,9% | 34 / 70 бошламаган | |
| 4 | Самарқанд вилояти | 33,5 % | 33,5% | 114 / 290 бошламаган | ▌ |
| 5 | Хоразм вилояти | 37,1 % | 37,1% | 19 / 59 бошламаган | |
| 6 | Тошкент вилояти | 39,3 % | 39,3% | 29 / 104 бошламаган | |
| 7 | Сирдарё вилояти | 40,8 % | 40,8% | 16 / 49 бошламаган | |
| 8 | Андижон вилояти | 43,4 % | 43,4% | 10 / 71 бошламаган | |
| 9 | Фарғона вилояти | 47,8 % | 47,8% | 2 / 97 бошламаган | |
| 10 | Наманган вилояти | 48,0 % | 48,0% | 1 / 71 бошламаган | |
| 11 | Қашқадарё вилояти | 48,6 % | 48,6% | 5 / 107 бошламаган | |
| 12 | Бухоро вилояти | 51,1 % | 51,1% | 1 / 53 бошламаган | |
| 13 | Республика марказлари | 52,4 % | 52,4% | 1 / 84 бошламаган | ⊘ offMap |
| 14 | Қорақалпоғистон Республикаси | 55,0 % | 55,0% | 0 / 61 бошламаган | |
| 15 | Санитар-эпидемиология қўмитаси | 73,0 % | 73,0% | 0 / 245 бошламаган | ⊘ offMap |
| 16 | Тошкент шаҳри | 89,4 % | 89,4% | 0 / 165 бошламаган | |
| 17 | Марказий аппарат | 90,5 % | **90,5%** | 0 / 1 бошламаган | ⊘ offMap |

Row 17 is **one organisation** [audit defect 8]. `offMapHint` covers it: the three non-geographic
groups are not places, are excluded from the map, and «Марказий аппарат» is a single organisation, so
its «ўртача» is that organisation's own value. Row 17's `href` is `/toldirilish/markaziy-apparat` —
this **is** the central-apparatus entry point that must survive, now without a fabricated baseline.

**All 17 rows are rendered.** No inner scroller, no `max-h`, no pagination — the whole list pastes
into a Word report in one screenshot.

**The map.** `metric="toldirilish"`, frozen absolute breaks 20 / 40 / 60 / 80 from `lib/scales.ts`,
five classes, dark = more completeness (never "good"). Observed geographic spread is
89,4 − 21,0 = **68,4 pp**, far above 15 pp, so `mapBelow` is `false` and the map sits beside the list
at ≥ 1024 px. Only the 14 geographic regions are passed; the Тошкент шаҳри enclave marker is coloured
by the same class function as the polygons. Tooltip carries two lines, both of which also appear in
the list — a tooltip is never the only place a number lives.

**«Манба ва усул» note, directly beneath the band, `body` / `--color-ink-2`:**

1. «Ҳудуд кўрсаткичи — ўша ҳудуддаги ташкилотлар фоизларининг оддий ўртачаси: 12 кишилик
   амбулатория ҳам, 2 000 ўринли шифохона ҳам бир хил вазн олади. Шунинг учун асосий кўрсаткич —
   бошламаган ташкилотлар сони.»
2. «Ташкилотнинг ҳудуди манбада алоҳида майдон эмас — у бош ташкилот номидан аниқланади; мос
   келмаган ташкилотлар «Республика марказлари» гуруҳига тушади.»

Both are real, load-bearing defects of the source [audit-data §6.2, §6.3] and neither is stated
anywhere on the screen today.

**Empty behaviour.** A region whose `orgCount` is 0 is not emitted by the parser and cannot appear.
A region with `avg === null` is impossible in this shape; if a future snapshot omits `avg`, pass
`value: null` and `valueText: "—"` — `RankedList` draws the hatched bar and the map draws the
`HATCH_EDGE` polygon. Never 0, never a dropped row.

---

### 3.5 Band 4 — Тафсилот

Three panels and one limits block, in this order.

#### 3.5.1 Panel A — «Тўлиқлик даражаси бўйича тақсимот» (6/12)

```tsx
const BANDS = [
  { key: "b0",   test: (c: number) => c === 0,                cls: 1 as const },
  { key: "b25",  test: (c: number) => c >= 0.25 && c < 0.5,   cls: 2 as const },
  { key: "b50",  test: (c: number) => c >= 0.5  && c < 0.75,  cls: 3 as const },
  { key: "b75",  test: (c: number) => c >= 0.75 && c < 1,     cls: 4 as const },
  { key: "b100", test: (c: number) => c === 1,                cls: 5 as const },
];
// The 1–25 % band is NOT in this array. See the note below.
const bands: DistBand[] = BANDS
  .map(b => ({ ...b, count: orgs.filter(o => b.test(o.completion)).length }))
  .filter(b => b.count > 0)                      // a structurally empty band is removed, not drawn
  .map(b => ({ label: S.completion.band[b.key], count: b.count,
               countText: fmtInt(b.count),
               shareText: fmtPctOf(b.count, total, 1), cls: b.cls }));

// The floor is READ from the data, never typed: 0.2785 in this snapshot -> «27,9%».
const started    = orgs.filter(o => o.completion > 0).map(o => o.completion);
const minStarted = started.length > 0 ? Math.min(...started) : null;

<Panel title={S.completion.distTitle} hint={S.completion.distHint}
       note={minStarted === null ? undefined
             : <Note variant="source"
                     items={[S.completion.noteFloor(fmtPct(minStarted, 1))]} />}>
  <DistBars bands={bands} unit={S.ui.units.orgs} ariaLabel={S.completion.distAria} />
</Panel>
```

| Band | count | share | ramp class |
|---|---|---|---|
| 0 % | **343** | 19,9 % | 1 |
| 25–50 % | **564** | 32,8 % | 2 |
| 50–75 % | **474** | 27,5 % | 3 |
| 75–99 % | **329** | 19,1 % | 4 |
| 100 % | **11** | 0,6 % | 5 |

343 + 564 + 474 + 329 + 11 = 1 721 ✓. Natural order preserved (never re-sorted by size); one hue,
monotonic, dark = more completeness. Zero baseline. `axisMax` defaults to `max(count)` = 564.

**The 1–25 % band is removed, not drawn.** In the real snapshot it holds **0** organisations, and the
reason is a genuine property of the source: the lowest non-zero completion anywhere in the file is
**27,85 %**. `completion.noteFloor` is `(min: string) => string` (20-i18n-manifest §3.5 — the CSV is
re-uploaded daily, so the floor cannot be a literal), and `NoteProps.items` is `string[]`; the route
therefore computes `minStarted` and calls the template. That is disclosed rather than hidden, in the
panel's own source note:

> «1–25 % оралиғи кўрсатилмаган: бу снапшотда ундай ташкилот йўқ. Маълумот киритишни бошлаган энг
> паст ташкилот 27,9 % да. Манба нима учун шундай пол ҳосил қилишини биз билмаймиз.»

**Empty behaviour.** Every band with `count === 0` is filtered out before `DistBars` sees it. If all
bands are empty (`orgs.length === 0`) the panel renders `EmptyState kind="not-yet"` at
`minHeight={260}`.

#### 3.5.2 Panel B — «Тўлиқлик динамикаси» (6/12)

```tsx
const points: TrendPoint[] = history.map((h) => ({
  date: h.date,
  label: fmtDate(h.date).slice(0, 5),          // «24.07»
  value: h.overall.avg,
  valueText: fmtPct(h.overall.avg, 1),
}));

// The chart's OWN text alternative — one row per snapshot, the same numbers the line draws.
const trendRows: DataRow[] = history.map((h, i) => ({
  key: h.date,
  cells: [
    cellText(fmtDate(h.date)),
    cellNum(h.overall.avg, fmtPct(h.overall.avg, 1)),
    i === 0 ? cellNone()
            : cellNum(ppOf(h, history[i - 1]), fmtSigned(ppOf(h, history[i - 1]), 1)),
  ],
}));

<Panel title={S.completion.trendTitle} hint={S.completion.trendHint}
       note={<Note variant="source" items={[S.completion.noteTrend]} />}>
  <TrendLine points={points} seriesLabel={S.completion.trendSeries}
             yMin={0} yMax={1} height={280}
             target={{ value: 1, label: S.completion.trendTarget }}  // «мақсад 100% — 15.09.2026»
             ariaLabel={S.completion.trendAria} describedById="trend-jadval"
             singleNote={S.completion.trendSingle} />
  <DataTable
    id="trend-jadval"
    caption={S.completion.trendCaption}
    columns={[
      { key: "date", header: S.completion.colDate },
      { key: "avg",  header: S.completion.colAvg,   unit: "%" },
      { key: "dpp",  header: S.completion.colDelta, unit: S.ui.units.pp },
    ]}
    rows={trendRows}
    defaultSort={{ column: 0, direction: "asc" }}   // chronological, matching the axis (enc-8)
    density="regular"
  />
</Panel>
```

**`describedById` points at the snapshot table, not at `qaerda-list`.** `qaerda-list` is Band 3's
ranking of 17 regions; a time series of the national average is not described by a ranking of
regions, and `TrendLineProps.describedById` is required precisely because the chart is never the sole
evidence [21-components §1.25]. The table above is three columns wide and one row tall today, which
is exactly as much evidence as the chart carries — and it is the reason the sort here is
chronological rather than worst-first: a chart and a table showing the same data on one screen share
a sort direction [enc-8]. When `points.length === 1` the chart is replaced by `singleNote` and the
table still renders its single row with `cellNone()` in Δ; the described-by relationship stays true
at every history length instead of becoming true later.

`getCompletionHistory()` returns **exactly one entry** in the repo as committed [audit-data §5.2], so
`points.length === 1` and `TrendLine` renders `singleNote` instead of a line. That string
(`trendSingle`) exists in `uz.ts` today and **is never rendered by any component** [audit defect 15]
— this is where it finally appears. `yMin = 0` (no truncated axis is needed here). Gaps are `null` and
break the line; `connectNulls: false` is enforced by the primitive.

Source note: «Мақсад — 15.09.2026 га 100 % тўлиқлик (вазирликнинг 04.08.2026 даги хати). Ҳар кун
янги CSV юкланганда нуқта қўшилади.»

**Empty behaviour.** `points.length === 0` → `EmptyState kind="not-yet"` at `minHeight={280}`.
`points.length === 1` → `singleNote`, height still reserved. No spinner, no collapsed box.

#### 3.5.3 Panel C — «Ташкилотлар рўйхати» (12/12, the primary table)

```tsx
const orgRows: DataRow[] = [...orgs]
  .sort((a, b) => a.completion - b.completion)          // worst-first, the default
  .map((o, i) => ({
    key: `${o.id}-${i}`,
    cells: [
      cellText(o.name, { title: o.name, sort: o.name }),
      cellLink(regionLabel(o.region, lang), `/toldirilish/${regionSlug(o.region)}`,
               { sort: o.region }),
      cellText(o.id, { tone: "ink-2", sort: o.id }),
      cellNum(o.completion, fmtPct(o.completion, 1)),
    ],
  }));

<Panel title={S.completion.orgTitle}>
  <DataTable
    id="toldirilish-orglar"
    caption={S.completion.orgCaption}
    density="compact"
    columns={[
      { key: "name",   header: S.completion.colName,   align: "start", sortable: true },
      { key: "region", header: S.completion.colRegion, align: "start", sortable: true, width: "18ch" },
      { key: "id",     header: S.completion.colId,     align: "start", sortable: true,
        width: "12ch", hint: S.completion.colIdHint },
      { key: "rate",   header: S.completion.colRate,   unit: "%", align: "end", sortable: true,
        hint: S.completion.colRateHint },
    ]}
    rows={orgRows}
    defaultSort={{ column: 3, direction: "asc" }}
    filter={{ placeholder: S.completion.orgSearch, empty: S.ui.table.filterEmpty }}
    collapse={{ rows: 25 }}
    export={orgExport}
  />
</Panel>
<Note variant="source" items={[S.completion.noteRegionAssign, S.completion.noteId]} />
```

| Column | Content | Alignment | Notes |
|---|---|---|---|
| Ташкилот номи | `orgs[].name` — **Russian in the source, never translated** | start | identifying column, sticky-left, wraps to ≤ 2 lines, `title` attribute, never end-truncated |
| Ҳудуд | `regionLabel(o.region, lang)`, link to `/toldirilish/{slug}` | start | display label only; `o.region` stays the canonical key |
| АРГОС рақами | `orgs[].id` (`institutionId`) | start | `--color-ink-2`; `hint` = «hrm.argos.uz даги ташкилот рақами — СТИР эмас» |
| Тўлиқлик, % | `orgs[].completion`, `fmtPct(c, 1)` | end | unit `%` in the header only, never repeated in cells |

`density="compact"` (32 px rows) — the organisation-scale table setting. `collapse={{ rows: 25 }}` is
legal because 1 721 > 25; the first 25 rows at the default sort are 25 of the 343 organisations that
have entered nothing, which is exactly the call list. **No `ruleColumn`** — see §7.4. **No row is
flagged**, so the alarm budget stays with band 3. **No column is dropped at any width**; the table
scrolls inside `.scroll-x` with the first column frozen.

Export (`ExportSpec`, `variant="quiet"` inside the table toolbar):

```ts
const orgExport: ExportSpec = {
  filename: `HRM_toliqlik_${snapshot.date}`,
  sheet: S.completion.sheetOrgs,                      // «Ташкилотлар»
  columns: [S.completion.colName, S.completion.colRegion,
            S.completion.colId, S.completion.colRate],
  rows: sortedOrgs.map(o => [o.name, regionLabel(o.region, lang), o.id,
                             toPct(o.completion, 1)]),   // number, so Excel can sum
  widths: [52, 24, 12, 14],
  label: S.ui.export.label,
};
```

The export carries **every column on screen and nothing else**: `orgType` is dropped, because it
leaks a raw ARGOS field name into a ministry spreadsheet and no label dictionary for codes 2/4/6
exists in the repo [audit defect in §2 col list, audit-data §5.4].

**Empty behaviour.** Filter with no hits → `S.ui.table.filterEmpty` inside the table body (the
primitive owns it). `orgs.length === 0` → `EmptyState kind="not-yet"`, `minHeight={420}`.

#### 3.5.4 The closing block — «Бу маълумот нимани кўрсатмайди»

```tsx
<Note variant="limits" title={S.completion.limitsTitle}
      items={[S.completion.limit1, S.completion.limit2,
              S.completion.limit3, S.completion.limit4]} />
```

Four items, each naming the consequence for the reading. Full text in §5 and §8.

---

### 3.6 Band 5 — Топшириқ

```tsx
const [a, b, c] = byZero;                          // Самарқанд, Жиззах, Сурхондарё

<OrderBand
  id="topshiriq"
  title={S.completion.orderTitle}
  order={S.completion.order(
    fmtInt(zero), fmtInt(top3Sum),
    regionLabel(a.name, lang), fmtInt(a.zeroCount),
    regionLabel(b.name, lang), fmtInt(b.zeroCount),
    regionLabel(c.name, lang), fmtInt(c.zeroCount))}
  deadline={{
    label: pastDue ? S.completion.deadlinePast : S.completion.deadlineLabel(fmtInt(daysLeft)),
    date: fmtDate(DEADLINE),
    state: zero === 0 ? "met" : "below",
  }}
  export={regionExport}
  links={[
    { label: regionLabel(a.name, lang), href: `/toldirilish/${regionSlug(a.name)}`,
      hint: S.completion.linkZeroHint(fmtInt(a.zeroCount)) },
    { label: regionLabel(b.name, lang), href: `/toldirilish/${regionSlug(b.name)}`,
      hint: S.completion.linkZeroHint(fmtInt(b.zeroCount)) },
    { label: S.completion.linkOrgList, href: "#toldirilish-orglar",
      hint: S.completion.linkOrgListHint(fmtInt(total)) },
  ]}
/>
```

Rendered on the seed:

> **ТОПШИРИҚ**
> 343 та ташкилот ҳали бирорта маълумот киритмаган; уларнинг 225 таси Самарқанд вилояти (114),
> Жиззах вилояти (71) ва Сурхондарё вилояти (40) да.
> 100 % тўлиқлик — 15.09.2026 · ҳисобот санасидан 53 кун қолди
> [Ҳудудлар кесимини Excel'га юклаш]
> Самарқанд вилояти › 114 та бошламаган ташкилот · Жиззах вилояти › 71 та бошламаган ташкилот ·
> Ташкилотлар рўйхати › 1 721 қатор, энг пастдан

`daysLeft` is counted **from the snapshot date**, not from the viewer's clock — the audit deleted
`LiveStatus` precisely for showing the reader's own clock beside day-old data [audit-shell, delete
list]. The label says so: «ҳисобот санасидан 53 кун қолди».

Region-summary export — the second of the two exports that must survive, `variant="primary"`:

```ts
const regionExport: ExportSpec = {
  filename: `HRM_toliqlik_hududlar_${snapshot.date}`,
  sheet: S.completion.sheetRegions,                       // «Ҳудудлар кесими»
  columns: [S.completion.colRegionName, S.completion.colOrgs, S.completion.colRate,
            S.completion.colZero, S.completion.colBelow50],
  rows: [
    ...byAvg.map(r => [regionLabel(r.name, lang), r.orgCount, toPct(r.avg, 1),
                       r.zeroCount, r.below50]),
    // ЖАМИ from the STORED overall — never a client re-sum. This guarantee exists
    // today (CompletionRegionTable:43) and must stay true.
    [S.ui.units.totalRow, overall.orgCount, toPct(overall.avg, 1),
     overall.zeroCount, overall.below50],
  ],
  widths: [36, 12, 16, 12, 14],
  label: S.completion.exportRegions,
};
```

The two exports are now **visually distinct** — a primary button in band 5 for the 17-row summary, a
quiet button in the table toolbar for the 1 721-row list, each labelled with its scope. That closes
audit defect 18.

**Empty behaviour.** `zero === 0` → `S.completion.orderDone` («Барча 1 721 ташкилот маълумот
киритишни бошлаган; 15.09.2026 гача 100 % тўлиқликка эришиш талаб этилади.»), `state: "met"`, region
links dropped, exports kept.

---

### 3.7 `/toldirilish/[region]` — the region page

Same grammar, same primitives, five bands. **Band 3 does not render — see §7.6 for the reason and
the proof that nothing is lost.**

```tsx
const { region: slug } = await params;
const { snapshot, isSeed } = await getLatestCompletion();
const history = await getCompletionHistory();
const name = regionFromSlug(slug, snapshot.regions.map(r => r.name));
if (!name) notFound();
const stat = snapshot.regions.find(r => r.name === name);
if (!stat) notFound();

const rOrgs   = snapshot.orgs.filter(o => o.region === name);
const rShare  = stat.orgCount ? stat.zeroCount / stat.orgCount : 0;   // 0,6228 for Жиззах
const nShare  = snapshot.overall.zeroCount / snapshot.overall.orgCount;
const rank    = [...snapshot.regions].sort((a,b) => a.avg - b.avg)
                  .findIndex(r => r.name === name) + 1;               // 1 for Жиззах
const single  = stat.orgCount === 1;                                  // Марказий аппарат
```

**Band 0.** `<PageHead title={S.completion.regionH1(regionLabel(name, lang))} sources={[…]} />`.
The title uses a **colon**, not a locative suffix — «Жиззах вилояти: қанча ташкилот ҳали маълумот
киритмаган?» — because region names are data strings that may never be inflected or translated by the
copy layer. Same stamp as the national page plus `population: «114 ташкилот»` for this region.

**Band 1.** `Verdict`, figure `fmtInt(stat.zeroCount)` = «71», denominator
`S.completion.ofOrgs(fmtInt(stat.orgCount))` = «114 ташкилотдан», sentence
`S.completion.regionFinding(...)` (§4), benchmark
`{ label: S.completion.cmpNational(fmtPct(nShare, 1)), delta: fmtPp((rShare − nShare) * 100, 1) + " " + S.ui.units.pp, state: "below" }`
→ «республика бўйича 19,9% · +42,4 фоиз пункти». When `isNearlyUnchanged(pp)` is true, the delta is
replaced by `S.completion.cmpSame` and no arrow is drawn (arrows are forbidden anywhere).

**Band 2 — three facts.**

| Fact | Жиззах | Marked when `single` |
|---|---|---|
| Ўртача тўлиқлик — 21,0 %; basis «114 ташкилот фоизининг оддий ўртачаси»; benchmark «республика 48,9 %», delta «−27,9 фоиз пункти» | ✓ | label becomes `S.completion.factOrgOwn` («Ташкилотнинг тўлиқлиги») and basis becomes `S.completion.factOrgOwnBasis` («битта ташкилот — ўртача эмас») |
| 50 % дан паст — 90; basis «шундан 71 таси умуман бошламаган» | ✓ | unchanged |
| Ҳудудлар орасидаги ўрни — «1 / 17»; basis «энг пастдан саналади; 17 гуруҳ = 14 ҳудуд + 3 марказий гуруҳ» | ✓ | unchanged |

The rank fact discloses that the 17 groups are not all regions — the ambiguity the audit flags in
`region.rankOf` [audit defect 8 and 14, audit-i18n §3.2].

**Denominator discipline.** When `stat.orgCount < 20` every share on this page is printed by
`fmtPctOf`, which prints `n / N` and **suppresses the percentage** [num-12]; when
`stat.orgCount < 100` it prints a whole percent only [num-13]. On «Марказий аппарат» (`orgCount = 1`)
this means the zero-entry fact reads «1 дан 0 таси», and the organisation's own completion (90,5 %)
is labelled as one organisation's value, not a mean.

**Band 4 — Тафсилот.** Three objects and the limits block:

1. **Тақсимот** — `DistBars` over that region's organisations, structurally empty bands filtered out.
   Жиззах renders four bands: 0 % — 71 (62,3 %), 25–50 % — 19 (16,7 %), 50–75 % — 19 (16,7 %),
   75–99 % — 5 (4,4 %). The 100 % band holds 0 and is removed; the note says so.
2. **Динамика** — `TrendLine` scoped to this region:
   `points = history.map(h => { const r = h.regions.find(x => x.name === name);
   return { date: h.date, label: …, value: r ? r.avg : null, … }; })`.
   **A region absent from a snapshot is `null`, never 0 %** — the existing null-gap rule
   (`CompletionTrend.tsx:38-51`) that must survive, now expressed through `connectNulls: false`.
   One point → `singleNote`.
3. **Ташкилотлар рўйхати** — `DataTable`, `density="compact"`, worst-first, `collapse={{rows:25}}`
   when `rOrgs.length > 25`, `filter`, `export`. **Three columns** (Ташкилот номи · АРГОС рақами ·
   Тўлиқлик, %) — the Ҳудуд column is dropped because it is constant on this page, which is not
   information loss.
4. **Limits note** — the same four items as the national page.

**Band 5 — Топшириқ.** `order = S.completion.regionOrder(regionLabel(name, lang), fmtInt(stat.zeroCount), fmtInt(stat.orgCount))`
→ «Жиззах вилояти: 114 ташкилотдан 71 таси ҳали бирорта маълумот киритмаган — рўйхат юқорида ва
Excel файлида.» Deadline identical to the national page. `export` = that region's organisation list
(`HRM_toliqlik_{slug}_{date}`). Links: `[{ label: S.completion.linkAllRegions, href: "/toldirilish",
hint: S.completion.linkAllRegionsHint }]`.

**404 behaviour.** An unknown slug calls `notFound()` (unchanged). A slug that resolves to a name
absent from `snapshot.regions` also calls `notFound()` — never a page of zeros.

---

## 4. THE CONCLUSION LINE

### 4.1 The sentence, as it renders today

**Uzbek Cyrillic (default):**

> **1 721 ташкилотдан 343 таси ҳали бирорта маълумот киритмаган — деярли ҳар 5 тадан бири; мақсад: 15.09.2026 га 0 та.**

**Russian:**

> **Из 1 721 организации 343 не внесли ни одной записи — почти одна из 5; цель: 0 к 15.09.2026.**

18 words in Uzbek, 15 in Russian — both inside the 20-word ceiling [num-28]. Every figure in it is
stored, not recomputed by the page: 343 = `overall.zeroCount`, 1 721 = `overall.orgCount`,
15.09.2026 is the documented ministry target [audit-data §5.3]. It states a **level and a
comparison** in the NHS pattern, and it is a finding — «343 таси ҳали бирорта маълумот киритмаган» —
not a label.

### 4.2 It must be computed, not hard-coded

The share moves every day a new CSV is uploaded, and «деярли ҳар 5 тадан бири» becomes a false claim
the moment `zeroCount` crosses 344 / 1 721 (`oneIn` stays 5 but `nearly` flips to false) or
287 / 1 721 (`oneIn` becomes 6). A static string here is the same failure class as the deleted
«+42 фоиз бандига ўсди» chip. So the sentence is assembled from six dictionary entries and one
branch, exactly like the existing `region.rankOf`.

### 4.3 The exact template

```ts
// lib/i18n/uz.ts — namespace `completion`
finding:     (total, zero, ratio, date) =>
  `${total} ташкилотдан ${zero} таси ҳали бирорта маълумот киритмаган — ${ratio}; мақсад: ${date} га 0 та.`,
findingNone: (total, date) =>
  `Барча ${total} ташкилот маълумот киритишни бошлаган; ${date} гача 100 % тўлиқлик талаб этилади.`,
findingPast: (total, zero) =>
  `${total} ташкилотдан ${zero} таси ҳали бирорта маълумот киритмаган — 15.09.2026 муддати ўтган.`,
ratioNearly: (n) => `деярли ҳар ${n} тадан бири`,
ratioExact:  (n) => `ҳар ${n} тадан бири`,
ratioShare:  (p) => `ташкилотларнинг ${p} и`,
```

```ts
// lib/i18n/ru.ts
finding:     (total, zero, ratio, date) =>
  `Из ${total} организаций ${zero} не внесли ни одной записи — ${ratio}; цель: 0 к ${date}.`,
findingNone: (total, date) =>
  `Все ${total} организаций начали вносить данные; к ${date} требуется полнота 100 %.`,
findingPast: (total, zero) =>
  `Из ${total} организаций ${zero} не внесли ни одной записи — срок 15.09.2026 истёк.`,
ratioNearly: (n) => `почти одна из ${n}`,
ratioExact:  (n) => `одна из ${n}`,
ratioShare:  (p) => `${p} организаций`,
```

### 4.4 The branching, in one place, in `page.tsx`

```ts
const share = total > 0 ? zero / total : 0;
const oneIn = share > 0 ? Math.round(1 / share) : 0;

let finding: string;
if (pastDue)          finding = S.completion.findingPast(fmtInt(total), fmtInt(zero));
else if (zero === 0)  finding = S.completion.findingNone(fmtInt(total), fmtDate(DEADLINE));
else {
  const ratio =
    (share >= 0.5 || share < 0.02 || oneIn < 2)
      ? S.completion.ratioShare(fmtPct(share, 1))
      : (share < 1 / oneIn ? S.completion.ratioNearly(fmtInt(oneIn))
                           : S.completion.ratioExact(fmtInt(oneIn)));
  finding = S.completion.finding(fmtInt(total), fmtInt(zero), ratio, fmtDate(DEADLINE));
}
```

| Threshold | Test | Renders | On the seed |
|---|---|---|---|
| Deadline passed | `snapshot.date > "2026-09-15"` | `findingPast` | no (24.07.2026) |
| Nothing outstanding | `zeroCount === 0` | `findingNone` | no (343) |
| Half or more, or under 2 % | `share >= 0,5` or `share < 0,02` or `oneIn < 2` | `ratioShare` — a plain percentage, because «ҳар 1 тадан бири» and «ҳар 60 тадан бири» are both unreadable | no (19,93 %) |
| Ratio overstates | `share < 1 / oneIn` | `ratioNearly` — «деярли» | **yes**: 0,19930 < 0,2 |
| Ratio exact or understates | otherwise | `ratioExact` | no |

The `nearly` guard is the discipline `pension-metrics.ts` already applies to
«деярли ҳар 7 нафардан бири»: a rounded ratio may never be presented as exact when the real share
sits below it.

### 4.5 The region-page conclusion

**Uzbek:**

> **Жиззах вилояти: 114 ташкилотдан 71 таси ҳали бирорта маълумот киритмаган — 62,3 %, республика бўйича 19,9 %.**

**Russian:**

> **Джизакская область: из 114 организаций 71 не внесла ни одной записи — 62,3 %, по республике 19,9 %.**

```ts
regionFinding: (region, total, zero, share, nat) =>
  `${region}: ${total} ташкилотдан ${zero} таси ҳали бирорта маълумот киритмаган — ${share}, республика бўйича ${nat}.`,
regionFindingNone: (region, total, nat) =>
  `${region}: барча ${total} ташкилот маълумот киритишни бошлаган — республика бўйича ${nat} бошламаган.`,
```

Branches: `zeroCount === 0` selects `regionFindingNone`, which is true today for Қорақалпоғистон,
Тошкент шаҳри, Санитар-эпидемиология қўмитаси and Марказий аппарат. When `orgCount < 20` the share
is produced by `fmtPctOf`, which prints `n / N` and suppresses the percentage, so «Марказий аппарат»
reads «Марказий аппарат: 1 ташкилотдан 0 таси…». The region name is interpolated **before a colon**
and never inflected — it is a data string.

---

## 5. COPY TABLE

Namespace `completion` unless stated. This table is the route's **«Янги сатрлар / New strings»**
submission to `foundation-i18n` [21-components §6.8] and must be implemented verbatim — a missing key
is a TypeScript build failure in `ru.ts`.

Terminology, per the glossary [audit-i18n §5]: **маълумотлар тўлиқлиги** (never «тўлдирилиш» — the
same stem means *post filled* on `/vakansiya`); **ташкилот** (never «муассаса» except for
republic-level bodies); **фоиз пункти** (never «фоиз банди»); **бошламаган** for a zero-entry
organisation; **ЖАМИ** for the export total row. One word per concept, throughout.

### 5.1 Page identity and band 0

| Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|
| `h1` | Қайси ташкилотлар ҳали маълумот киритмаган? | Какие организации ещё не внесли данные? | `<h1>`, band 0, national |
| `regionH1(region)` | `${region}: қанча ташкилот ҳали маълумот киритмаган?` | `${region}: сколько организаций ещё не внесли данные?` | `<h1>`, band 0, region page |
| `sourceShort` | hrm.argos.uz — ташкилотлар бўйича тўлиқлик ҳисоботи | hrm.argos.uz — отчёт о полноте данных по организациям | `PageHead` stamp |
| `loadedAt(date)` | `тизимга ${date} да юкланган` | `загружено в систему ${date}` | `PageHead` stamp, from `uploadedAt` |
| `navTitle` | Маълумотлар тўлиқлиги | Полнота данных | nav label; also the back-link text on the region page. Replaces the four-way drift of `nav.completion` / `navTitle` / `title` / `overviewCard`. Owned by `foundation-i18n`; listed here so the route's word and the nav's word are the same. |

### 5.2 Band 1

| Key | Uzbek Cyrillic | Russian | Where |
|---|---|---|---|
| `finding(total,zero,ratio,date)` | §4.3 | §4.3 | `Verdict.sentence` |
| `findingNone(total,date)` | §4.3 | §4.3 | `Verdict.sentence` when `zeroCount === 0` |
| `findingPast(total,zero)` | §4.3 | §4.3 | `Verdict.sentence` after 15.09.2026 |
| `ratioNearly(n)` | `деярли ҳар ${n} тадан бири` | `почти одна из ${n}` | inside `finding` |
| `ratioExact(n)` | `ҳар ${n} тадан бири` | `одна из ${n}` | inside `finding` |
| `ratioShare(p)` | `ташкилотларнинг ${p} и` | `${p} организаций` | inside `finding` |
| `regionFinding(region,total,zero,share,nat)` | §4.5 | §4.5 | region `Verdict.sentence` |
| `regionFindingNone(region,total,nat)` | §4.5 | §4.5 | region `Verdict.sentence` |
| `ofOrgs(n)` | `${n} ташкилотдан` | `из ${n} организаций` | `Verdict.denominator` |
| `targetZero(date)` | `мақсад: 0 та — ${date}` | `цель: 0 — ${date}` | `Benchmark.label`, band 1 |
| `cmpNational(p)` | `республика бўйича ${p}` | `по республике ${p}` | `Benchmark.label`, region band 1 |
| `cmpSame` | республика даражасидан деярли фарқ қилмайди (±0,5 фоиз пункти) | почти не отличается от республиканского уровня (±0,5 п. п.) | `Benchmark.delta` when `isNearlyUnchanged` |

### 5.3 Band 2

| Key | Uzbek Cyrillic | Russian | Where |
|---|---|---|---|
| `factBlock` | Энг катта тўплам | Самый крупный блок | `Fact.label` 1 |
| `factBlockBasis(region,n)` | `${region} — ${n} ташкилотдан` | `${region} — из ${n} организаций` | `Fact.basis` 1 |
| `factBlockCmp(p,total)` | `республикадаги ${total} танинг ${p} и` | `${p} от ${total} по республике` | `Fact.benchmark` 1 |
| `factAvg` | Ўртача тўлиқлик | Средняя полнота | `Fact.label` 2 |
| `factAvgBasis(n)` | `${n} ташкилот фоизининг оддий ўртачаси` | `простое среднее по ${n} организациям` | `Fact.basis` 2 — the unweighted-mean disclosure |
| `factAvgCmp(date)` | `мақсад 100 % — ${date}` | `цель 100 % — ${date}` | `Fact.benchmark` 2 |
| `factBelow50` | 50 % дан паст | Ниже 50 % | `Fact.label` 3 |
| `factBelow50Basis(zero)` | `шундан ${zero} таси умуман бошламаган` | `из них ${zero} не начинали вовсе` | `Fact.basis` 3 — resolves the nested-set defect |
| `factBelow50None` | бирорта ташкилот 50 % дан паст эмас | ни одна организация не ниже 50 % | `Fact.basis` 3 when the count is 0 |
| `factOrgOwn` | Ташкилотнинг тўлиқлиги | Полнота данных организации | `Fact.label` 2 on a group of one |
| `factOrgOwnBasis` | битта ташкилот — бу ўртача эмас | одна организация — это не среднее | `Fact.basis` 2, same case |
| `factRank` | Ҳудудлар орасидаги ўрни | Место среди регионов | `Fact.label` 3, region page |
| `factRankBasis` | энг пастдан саналади; 17 гуруҳ — 14 ҳудуд ва 3 марказий гуруҳ | считается снизу; 17 групп — 14 регионов и 3 центральные группы | `Fact.basis` 3, region page |

`Fact.value` for the rank is `${rank} / ${total}` built with `fmtInt` at the call site — no key.

### 5.4 Band 3

| Key | Uzbek Cyrillic | Russian | Where |
|---|---|---|---|
| `whereTitle` | ҚАЕРДА — ҳудудлар бўйича маълумотлар тўлиқлиги, энг пастдан | ГДЕ — полнота данных по регионам, снизу вверх | `WhereBand.title` |
| `flagNote` **NEW** | Қизил чизиқ — ҳеч нарса киритмаган ташкилоти энг кўп уч ҳудуд, ўртачаси энг паст учтаси эмас. | Красная линия — три региона с наибольшим числом ничего не внёсших организаций, а не три с самой низкой средней. | `RankedList.flagNote` |
| `whereHint` | ўртача тўлиқлик бўйича, энг пастдан | Красная линия — три региона с наибольшим числом не начавших организаций | `WhereBand.hint`; explains the flag |
| `zeroOf(zero,total)` | `${zero} / ${total} бошламаган` | `${zero} / ${total} не начали` | `RankedItem.countText` |
| `offMapHint` | Ҳудудий эмас — марказий тобе гуруҳ, харитада кўрсатилмайди. «Марказий аппарат» — битта ташкилот. | Не регион — центральная подведомственная группа, на карте не показана. «Центральный аппарат» — одна организация. | `RankedList.offMapHint` |
| `mapMetric` | Маълумотлар тўлиқлиги, % | Полнота данных, % | `RegionMap.metricLabel`, printed in `RampKey` |
| `mapAria` | Ҳудудлар бўйича маълумотлар тўлиқлиги харитаси; аниқ қийматлар ёнидаги рўйхатда | Карта полноты данных по регионам; точные значения в списке рядом | `RegionMap.ariaLabel` |
| `noteAvg` | Ҳудуд кўрсаткичи — ўша ҳудуддаги ташкилотлар фоизларининг оддий ўртачаси: 12 кишилик амбулатория ҳам, 2 000 ўринли шифохона ҳам бир хил вазн олади. | Показатель региона — простое среднее процентов его организаций: небольшая амбулатория и больница на 2 000 коек весят одинаково. | `Note` under band 3 |
| `noteRegionAssign` | Ташкилотнинг ҳудуди манбада алоҳида майдон эмас — у бош ташкилот номидан аниқланади; мос келмаганлари «Республика марказлари» гуруҳига тушади. | Регион организации — не отдельное поле источника; он определяется по названию головной организации, несовпавшие попадают в «Республиканские центры». | `Note` under band 3 and under the org table |
| `noRegions` | Ҳудудлар кесими ҳали юкланмаган. | Разрез по регионам ещё не загружен. | `EmptyState` in place of band 3 |

### 5.5 Band 4

| Key | Uzbek Cyrillic | Russian | Where |
|---|---|---|---|
| `distTitle` | Тўлиқлик даражаси бўйича тақсимот | Распределение по уровню полноты | `Panel.title` A |
| `distHint` | ҳар бир даражадаги ташкилотлар сони | число организаций на каждом уровне | `Panel.hint` A |
| `distAria` | Тўлиқлик даражаси бўйича ташкилотлар тақсимоти | Распределение организаций по уровню полноты | `DistBars.ariaLabel` |
| `band.b0` | 0 % | 0 % | `DistBand.label` |
| `band.b25` | 25–50 % | 25–50 % | `DistBand.label` |
| `band.b50` | 50–75 % | 50–75 % | `DistBand.label` |
| `band.b75` | 75–99 % | 75–99 % | `DistBand.label` |
| `band.b100` | 100 % | 100 % | `DistBand.label` |
| `noteFloor` **(min)** | 1–25 % оралиғи кўрсатилмаган: бу ҳисоботда ундай ташкилот йўқ. Бошлаганлар орасида энг паст кўрсаткич — 27,9 %. Манба нима учун шундай пол ҳосил қилишини биз билмаймиз. | Диапазон 1–25 % не показан: в этом отчёте таких организаций нет. Минимум среди начавших — 27,9 %. Почему источник даёт такой порог, нам неизвестно. | `Note` under panel A |
| `trendTitle` | Тўлиқлик динамикаси | Динамика полноты | `Panel.title` B |
| `trendHint` | ҳисобот кунлари бўйича ўртача тўлиқлик | средняя полнота по датам отчётов | `Panel.hint` B |
| `trendSeries` | Ўртача тўлиқлик | Средняя полнота | `TrendLine.seriesLabel` |
| `trendCaption` **NEW** | Ҳисобот кунлари бўйича ўртача тўлиқлик | Средняя полнота по датам отчётов | trend `DataTable` `<caption>` — the chart's `describedById` target |
| `colDate` **NEW** | Ҳисобот санаси | Дата отчёта | trend table col 0 |
| `colAvg` **NEW** | Ўртача тўлиқлик | Средняя полнота | trend table col 1 (unit `%`) |
| `colDelta` **NEW** | Олдинги ҳисоботдан фарқ | Разница с предыдущим отчётом | trend table col 2 (unit `ui.units.pp`) |
| `trendTarget` | мақсад 100 % — 15.09.2026 | цель 100 % — 15.09.2026 | `TrendLine.target.label` |
| `trendAria` | Ўртача тўлиқликнинг ҳисобот кунлари бўйича ўзгариши | Изменение средней полноты по датам отчётов | `TrendLine.ariaLabel` |
| `trendSingle` *(exists today, rendered by nothing)* | Ҳозирча битта кунлик маълумот мавжуд. Ҳар куни янги CSV юкланган сари динамика тўлдирилиб боради. | Пока есть данные только за один день. С каждым новым CSV динамика будет пополняться. | `TrendLine.singleNote` |
| `noteTrend` | Мақсад — 15.09.2026 га 100 % тўлиқлик (вазирликнинг 04.08.2026 даги хати). | Цель — полнота 100 % к 15.09.2026 (письмо министерства от 04.08.2026). | `Note` under panel B |
| `orgTitle` | Ташкилотлар рўйхати | Список организаций | `Panel.title` C |
| `orgCaption` | Ташкилотлар кесимида маълумотлар тўлиқлиги | Полнота данных в разрезе организаций | `DataTable.caption`; the primitive appends the row count and the applied sort |
| `orgSearch` | Ташкилот номи бўйича қидириш… (мас. Джизакский) | Поиск по названию организации… (напр. Джизакский) | `DataTable.filter.placeholder` |
| `colName` | Ташкилот номи | Название организации | table + export header |
| `colRegion` | Ҳудуд | Регион | table + export header |
| `colId` | АРГОС рақами | Номер в АРГОС | table + export header |
| `colIdHint` | hrm.argos.uz даги ташкилот рақами — СТИР эмас | Номер организации в hrm.argos.uz — не ИНН | `DataColumn.hint` |
| `colRate` | Тўлиқлик | Полнота | table + export header; the unit `%` sits in the header's unit slot |
| `colRateHint` | ходим маълумотларининг тўлдирилган улуши, hrm.argos.uz ҳисоблайди | доля заполненных данных сотрудников, считает hrm.argos.uz | `DataColumn.hint` |
| `noteId` | «АРГОС рақами» — hrm.argos.uz нинг ички рақами. У СТИР эмас, шунинг учун уланиш маълумотлари билан бирлаштириб бўлмайди. | «Номер в АРГОС» — внутренний номер hrm.argos.uz. Это не ИНН, поэтому объединить с данными о подключении нельзя. | `Note` under the org table |
| `noOrgs` | Ташкилотлар рўйхати ҳали юкланмаган. | Список организаций ещё не загружен. | `EmptyState` |
| `limitsTitle` | Бу маълумот нимани кўрсатмайди | Чего эти данные не показывают | `Note variant="limits"` |
| `limit1` | Ташкилот ортида неча ходим борлиги бу маълумотда йўқ, шунинг учун ходимлар бўйича вазнланган тўлиқлик ҳисобланмайди. | В этих данных нет числа сотрудников за организацией, поэтому взвешенную по людям полноту посчитать нельзя. | limits 1 |
| `limit2` | Ҳозирча битта кунлик маълумот бор, шунинг учун «15.09 га улгуриш учун кунига қанча» суръати ҳисобланмайди. | Пока есть данные за один день, поэтому темп «сколько в день, чтобы успеть к 15.09» не рассчитывается. | limits 2 |
| `limit3` | Ташкилот уланганми — бу ердан кўринмайди: уланиш ва тўлиқлик маълумотларида умумий калит йўқ (СТИР ва АРГОС рақами). | Подключена ли организация — отсюда не видно: у данных о подключении и о полноте нет общего ключа (ИНН и номер в АРГОС). | limits 3 |
| `limit4` | Ташкилот тури (манбадаги 2 / 4 / 6 кодлари) изоҳланмаган, шунинг учун турлар кесимида таққослаш берилмайди. | Тип организации (коды 2 / 4 / 6 в источнике) не расшифрован, поэтому сравнение по типам не приводится. | limits 4 |

### 5.6 Band 5 and the two exports

| Key | Uzbek Cyrillic | Russian | Where |
|---|---|---|---|
| `orderTitle` | ТОПШИРИҚ | ПОРУЧЕНИЕ | `OrderBand.title` |
| `order(zero,sum,r1,n1,r2,n2,r3,n3)` | `${zero} та ташкилот ҳали бирорта маълумот киритмаган; уларнинг ${sum} таси ${r1} (${n1}), ${r2} (${n2}) ва ${r3} (${n3}) да.` | `${zero} организаций ещё не внесли ни одной записи; ${sum} из них — ${r1} (${n1}), ${r2} (${n2}) и ${r3} (${n3}).` | `OrderBand.order` |
| `orderDone(total,date)` | `Барча ${total} ташкилот маълумот киритишни бошлаган; ${date} гача 100 % тўлиқликка эришиш талаб этилади.` | `Все ${total} организаций начали вносить данные; к ${date} требуется достичь полноты 100 %.` | `OrderBand.order` when `zeroCount === 0` |
| `regionOrder(region,total,zero)` | `${region}: ${total} ташкилотдан ${zero} таси ҳали бирорта маълумот киритмаган — рўйхат юқорида ва Excel файлида.` | `${region}: из ${total} организаций ${zero} не внесли ни одной записи — список выше и в файле Excel.` | `OrderBand.order`, region page |
| `deadlineLabel(days)` | `100 % тўлиқлик — ҳисобот санасидан ${days} кун қолди` | `Полнота 100 % — от даты отчёта осталось ${days} дн.` | `OrderBand.deadline.label` |
| `deadlinePast` | 100 % тўлиқлик — муддат ўтган | Полнота 100 % — срок истёк | `OrderBand.deadline.label` after 15.09.2026 |
| `linkZeroHint(n)` | `${n} та бошламаган ташкилот` | `${n} не начавших организаций` | `DrilldownLink.hint` |
| `linkOrgList` | Ташкилотлар рўйхати | Список организаций | `DrilldownLink.label` |
| `linkOrgListHint(n)` | `${n} қатор, энг пастдан` | `${n} строк, снизу вверх` | `DrilldownLink.hint` |
| `linkAllRegions` | Барча ҳудудлар кесими | Разрез по всем регионам | `DrilldownLink.label`, region page |
| `linkAllRegionsHint` | 17 гуруҳ, энг пастдан | 17 групп, снизу вверх | `DrilldownLink.hint`, region page |
| `exportRegions` | Ҳудудлар кесимини Excel'га юклаш | Скачать разрез по регионам в Excel | `ExportSpec.label`, band 5 |
| `sheetRegions` | Ҳудудлар кесими | Разрез по регионам | xlsx sheet name |
| `sheetOrgs` | Ташкилотлар | Организации | xlsx sheet name |
| `colRegionName` | Ҳудуд | Регион | region-export header |
| `colOrgs` | Ташкилотлар сони | Число организаций | region-export header |
| `colZero` | Бошламаган | Не начали | region-export header |
| `colBelow50` | 50 % дан паст | Ниже 50 % | region-export header |

### 5.7 `ui.*` keys this route consumes (already in the contract §3.5)

`ui.asOf(date)` · `ui.seed` · `ui.units.orgs` · `ui.units.pp` · `ui.units.totalRow` ·
`ui.export.label` · `ui.table.rows / sortedBy / asc / desc / sortBy / worst / noData / showAll /
showLess / searchLabel / filterEmpty` · `ui.map.hint / noData` · `ui.empty.notYet`.

**One request to `foundation-i18n` about a shared string:** `ui.table.worst` and `RankedList`'s
`sr-only` flag word must be **neutral** — «эътибор талаб қилади» / «требует внимания» — not «энг
паст». On this route the flag marks the three largest zero-entry blocks, and the fourth-ranked row
(Самарқанд) carries it; «энг паст» would be false there.

### 5.8 Keys this route retires

`completion.title` · `subtitle` · `asOf` · `avg` · `avgHint` · `orgs` · `orgsHint` · `zero` ·
`zeroHint` · `below50Hint` · `mapTitle` · `mapHint` · `rankingTitle` · `rankingHint` · `orgsUnit` ·
`distributionTitle` · `distributionHint` · `trendSubtitle` · `trendLine` · `orgList` · `search` ·
`allRegions` · `export` · `count` · `empty` · `col.n` · `col.inReport` · `col.zero` · `sheet` ·
`totalOption` · `ring` · `overviewCard` · `overviewMore` · `central` · `centralHint` ·
`centralMore` · `centralBefore` · `centralNow` · **`centralDelta`** · `regionTableTitle` ·
`regionTableSheet`.

`centralDelta` is deleted together with the `CENTRAL_BASELINE = 0.48` constant: the figure is in no
dataset and its own code comment says so [audit defect 2, **blocking**]. The central-apparatus
**link** survives as row 17 of the ranked list.

### 5.9 Foundation requests (`## Фундаментга сўров`)

| Primitive | Prop needed | Why local adaptation is not enough | Proposed TypeScript |
|---|---|---|---|
| `DataTable` | `filter.columns?: number[]` | The organisation table today filters over name **and** region **and** id (`CompletionTable.tsx:26-34`) and offers a region `<select>`. The contract's `filter` searches only the first text/link column, so filtering by region is lost at national scale. A route-local re-implementation would fork the table, which D13 forbids. | `filter?: { placeholder: string; empty: string; columns?: number[] }` — default `[0]`, matching current behaviour. |
| `RankedList` | *(none)* | The flag-vs-sort split is expressible with the existing `flag` boolean. Recorded here only so a reviewer knows it is deliberate. | — |

Until `filter.columns` lands, the route ships with the name-only filter plus the per-region drill-down
from every row of the table and from band 3, and the region column stays a link. No route-local table
is written, and no English placeholder is used.

---

## 6. INTERACTION

### 6.1 Focus order — `/toldirilish` (Tab from the top of `<main>`)

1. Band 3 — ranked-list rows **1…17** in visual rank order. Each row is one `<a>` covering the
   whole row (≥ 24 px target). **All 17 are links**, including the three `offMap` rows: unlike
   `/tarkib`, every group in `snapshot.regions` has a real page here, because
   `regionFromSlug(slug, snapshot.regions.map(r => r.name))` resolves them. `Марказий аппарат` is
   reachable by keyboard at rank 17 — that is the surviving central-apparatus entry point.
2. Band 4, panel C toolbar — the filter `<input>`, then the table's `ExportButton`
   (`variant="quiet"`). The toolbar is one row, filter left, export right; focus follows what the
   eye sees.
3. Band 4, panel C — the four sortable column-header `<button>`s, left to right.
4. Band 4, panel C — the «Ҳудуд» link in each **rendered** body row, top to bottom in the current
   sort order. Collapsed rows are not in the DOM and therefore not in the tab ring.
5. Band 4, panel C — «Барчасини кўрсатиш (1 721)» / «Камроқ кўрсатиш».
6. Band 5 — `ExportButton` (`variant="primary"`, the region cross-section).
7. Band 5 — the three drilldown links, in DOM order.

Bands 0, 1 and 2 contain **no focusable element**. Panels A and B contain none either: `DistBars`
and `TrendLine` are `role="img"` with their values printed as text beside every bar and in the
`singleNote`. The map is `role="img"` and is **not** a tab stop; the ranked list beside it is the
keyboard path and is its `aria-describedby` target (floor 8, a11y-15). Nothing lands under the
sticky chrome — `scroll-margin-top: 7rem` is global.

### 6.2 Focus order — `/toldirilish/[region]`

1. Band 4 panel C toolbar — filter `<input>`, then `ExportButton` (quiet).
2. The three sortable header `<button>`s (there is no «Ҳудуд» column and therefore no in-row link).
3. «Барчасини кўрсатиш», when `rOrgs.length > 25`.
4. Band 5 — `ExportButton` (primary), then the single link «Барча ҳудудлар кесими».

Band 3 does not render on this page (§7.6), so the region page has **no map and no ranked list** and
its first tab stop is the table filter. The back-link to `/toldirilish` lives in the shell
breadcrumb, before `<main>`.

### 6.3 Pointer and hover

| Trigger | Effect | Duration |
|---|---|---|
| Hover / focus a ranked-list row | row background → `--color-paper`; `useRegionHover().setActive(name)` | 120 ms `ease-out` |
| Hover / focus a ranked-list row | the paired map polygon gains a 2 px `--color-ink` outline | 120 ms |
| Hover a map polygon | the polygon gains the same outline **and** the paired list row highlights | 120 ms |
| Hover a table row | background → `--color-paper` | 120 ms |
| Hover a `DistBars` band | nothing — the count and the share are already printed on the row | — |
| Map tooltip | `confine: true`, `enterable: true`, dismissed with `Escape` (`hideTip`) | — |
| Trend tooltip | same contract; on a one-point series it carries the date and «48,9%», both of which are also printed in the panel | — |
| Column-header hint (`colIdHint`, `colRateHint`) | native `title` on the header button, so it is reachable by keyboard focus, not hover only | — |
| `:focus-visible` | 2 px `--color-blue` ring, 2 px offset | instant |

The three `offMap` rows never participate in the linkage: `setActive` is called with their canonical
name, no polygon matches, and nothing on the map changes. That silence is correct and is explained
in words by `offMapHint`, not by a hover state.

Nothing else moves. No marquee, no count-up, no `Reveal` fade, no pulsing dot — all four existed on
this route (D11, audit defect 12).

### 6.4 Click targets and URLs

| Object | URL | Note |
|---|---|---|
| Ranked-list row, ranks 1–17 | `/toldirilish/<slug>` | `slug = regionSlug(canonicalName)`; the displayed label is never a key |
| Map polygon (14 geographic) | `/toldirilish/<slug>` | `hrefBase="/toldirilish/"`; identical target to the row — the same slugs the current build already publishes, so links pasted into chats keep working [survive-list 5] |
| Тошкент шаҳри enclave marker | `/toldirilish/toshkent-shahri` | the marker is clickable, not decoration |
| Table «Ҳудуд» cell | `/toldirilish/<slug>` | `cellLink`; the only link inside the table |
| Band 5 link 1 | `/toldirilish/samarqand` | hint «114 та бошламаган ташкилот» |
| Band 5 link 2 | `/toldirilish/jizzax` | hint «71 та бошламаган ташкилот» |
| Band 5 link 3 | `#toldirilish-orglar` | in-page anchor to the organisation table; `scroll-margin-top: 7rem`, and focus moves to the table's filter input |
| Region page, band 5 link | `/toldirilish` | hint «17 гуруҳ, энг пастдан» |

The band-5 region links are **computed from `byZero`**, so they follow the data: if Сурхондарё ever
overtakes Жиззах, the link changes with the sentence. They are capped at two regions plus the table
anchor — never a list of 17 links.

An unknown slug, or a slug resolving to a name absent from `snapshot.regions`, calls `notFound()`.
There is no zero-filled region page (§3.7).

### 6.5 Sorting

Default: **column 4 «Тўлиқлик», `asc`** — worst-first, so the first 25 rows are 25 of the 343
organisations that have entered nothing, which is the call list [survive-list 4]. All four columns
are sortable; «Ташкилот номи» and «Ҳудуд» sort by the **displayed** string, «АРГОС рақами» sorts as
text (it is an identifier, not a quantity), «Тўлиқлик» sorts numerically on the stored fraction, not
on the formatted percentage. Sortable headers are `<button>`s inside `<th>`; `aria-sort` is set on
the sorted column only, with a visible ▲/▼. The `<caption>` states the applied sort and the row
count, so a screenshot of a re-sorted table is self-describing — this is what replaces the bare
0,9em arrow the audit flagged as an unexplained affordance (defect 19).

The ranked list of band 3 **never re-sorts**: it is a fixed editorial order (worst average first),
computed on the server. There is no sort control on it.

### 6.6 Filtering and expansion

Client-side filter over the organisation-name column, case-insensitive, matched against the source
string (which is Russian — hence the placeholder's worked example «мас. Джизакский»). No hits →
`ui.table.filterEmpty` inside the table body. Filtering a collapsed table filters the **whole**
1 721 rows, not the visible 25, and the caption's row count follows the filter.

Filtering **by region** is not available in the toolbar until `filter.columns` lands (§5.9). Until
then the region cut is reached by the drill-down that every row and every band-3 entry already
carries, and the region page ships the same table pre-filtered — which is a better artefact for a
letter than a filtered national table, because its export filename carries the region slug.

`collapse={{ rows: 25 }}` — legal because 1 721 > 25. The collapsed state is 25 rows plus
«Барчасини кўрсатиш (1 721)»; expanded renders all 1 721 into the DOM, as today, and offers
«Камроқ кўрсатиш». **No inner scroller, no `max-h`, no pagination** — the 70vh scroller of
`CompletionTable.tsx:135-174` is deleted, because an inner scroller amputates a screenshot
(ex-tradeoff-5). Band 3's 17 rows are never collapsed: 17 < 25.

### 6.7 Export

Two exports, deliberately distinguishable — this closes audit defect 18.

| | Band 5 | Table toolbar |
|---|---|---|
| Button | `variant="primary"`, the only filled button in `<main>` | `variant="quiet"` |
| Label | «Ҳудудлар кесимини Excel'га юклаш» | `ui.export.label` |
| Scope | 17 rows + the **ЖАМИ row from stored `overall`** | 1 721 rows, current sort |
| Filename | `HRM_toliqlik_hududlar_2026-07-24.xlsx` | `HRM_toliqlik_2026-07-24.xlsx` |
| Sheet | «Ҳудудлар кесими» | «Ташкилотлар» |

`ExportButton` dynamically imports `xlsx`. Headers follow the active language; **region names use
`regionLabel(name, lang)`, organisation names are copied verbatim and never translated**
[survive-list 11]. Percentages are written as numbers via `toPct(v, 1)` so Excel can sort and
average them; `%` lives in the header only. The exported columns are exactly the columns on screen,
in the same order — `orgType` is dropped (§3.5.3), and the row order of the org export follows the
table's **current** sort, so what the reader sees is what the file contains.

Exports do **not** depend on the filter: a filtered table exports its filtered rows and the caption
row count says how many. Recorded here so the behaviour is a decision, not a surprise.

### 6.8 Language switch

`LangSwitch` writes the cookie in a Server Function and calls `router.refresh()`; the server tree
re-renders and every string prop of `RankedList`, `RegionMap`, `DistBars`, `TrendLine` and
`DataTable` arrives already translated, so ECharts redraws with the new labels. Canonical keys never
move: `RankedItem.name`, `MapDatum.name`, `regionSlug()` input, and the `o.region` used for the
region filter all stay Uzbek Cyrillic. The URL does not change on a language switch, so a Russian
reader and an Uzbek reader can exchange the same link.

---

## 7. WHAT WAS CUT AND WHY

### 7.1 The audit's «what must survive» list, item by item

| # | Must survive | Where it lives now |
|---|---|---|
| 1 | The count of organisations at exactly 0 %, nationally and per region | Band 1 `Figure size="xl"` = **343**, the route's only 44 px numeral; per region in `RankedItem.countText` («71 / 114 бошламаган»), in the region export column «Бошламаган», and as the region page's own band-1 figure |
| 2 | The named per-organisation list with its ARGOS `id`, searchable | Band 4 panel C `DataTable`: «Ташкилот номи · Ҳудуд · АРГОС рақами · Тўлиқлик», name filter, `colIdHint` and `noteId` now explaining what the id is. **Changed form:** the region `<select>` becomes a drill-down (§6.6) |
| 3 | Both XLSX exports, with language-following headers | §6.7 — region cross-section (primary, band 5) and full list (quiet, table toolbar), now visually and verbally distinct |
| 4 | Worst-first ordering as the default | `byAvg` in band 3, `defaultSort {column: 3, direction: "asc"}` in the table, `[...orgs].sort(a.completion − b.completion)` for the export |
| 5 | Region drill-down from both the map and the ranking, on the same slugs | §6.4 — `hrefBase="/toldirilish/"` and `RankedItem.href`, both through `regionSlug()`; existing deep links keep resolving |
| 6 | The ЖАМИ row from stored `overall`, never a client re-sum | The region cross-section is now an **export**, and its last row is built from `overall.orgCount / avg / zeroCount / below50` with the guarantee restated as a code comment (§3.6). On screen the same stored totals are band 1 (343 / 1 721) and band 2 (48,9 % / 907) |
| 7 | Per-region organisation counts beside every percentage | `countText` on every one of the 17 rows, and the map tooltip's second line — Самарқанд's 290 and Сирдарё's 49 can never read as equals |
| 8 | The trend over snapshot dates with per-region scope and null-gap handling | Panel B nationally; on the region page the same primitive scoped to that region, with an absent region rendered `null` and `connectNulls: false`. **Changed form:** the scope `<select>` is replaced by the region page itself (§7.5) |
| 9 | The map's exclusion of non-geographic groups, and the Тошкент шаҳри enclave marker | `mapData` filtered by `isGeographicRegion`; `RegionMap` draws the enclave marker coloured by the **same** class function as the polygons — which also kills the two-ramp defect (audit defect 6) |
| 10 | The snapshot date in the header | `PageHead` stamp «24.07.2026 ҳолатига», plus the `uploadedAt` clause that no component renders today |
| 11 | Full UZ/RU parity, data strings never translated | §6.8; `regionLabel` for display only; organisation names verbatim in table and export |
| 12 | The central-apparatus entry point to `/toldirilish/markaziy-apparat` | Rank 17 of the ranked list, a keyboard-reachable link with «0 / 1 бошламаган» beside it and `offMapHint` explaining that it is one organisation. The **link** survives; the fabricated 48 % baseline does not |

Nothing on the list was lost. Three items changed **form**, and each change is a net gain:

- **#2** — region filtering moves from a `<select>` inside the table to a drill-down that produces a
  per-region page with its own verdict, its own export filename and its own trend. The
  `<select>` returns automatically the day `filter.columns` lands (§5.9).
- **#6** — the 17-row cross-section table is gone from the screen, but its two unique payloads (the
  0 % column and the ЖАМИ row) are both preserved: the 0 % column is now `countText` on every ranked
  row, and ЖАМИ is in the export and in bands 1–2. See §7.5.
- **#8** — the trend's scope selector is replaced by navigation. One control fewer, one URL more.

### 7.2 Cut, with the reason

| Cut | Reason |
|---|---|
| `LiveFeed` marquee (`page.tsx:69`) | Its ▲/▼ encodes «≥ 75 %», not a change, so 14 of 17 regions showed a red down-arrow for nothing (audit defect 4, **blocking**). It also repeated the ranking 600 px below, never stopped, and was unreachable by keyboard |
| `ReadinessRing` + `AnimatedNumber` hero (`page.tsx:73-86`) | A 230 px donut restating one number that is already the weakest number on the page, painted `text-grad-ul` success-green at 48,9 % while the ring around it rendered amber (audit defect 1, **blocking**). The mean is demoted to fact 2 with its method printed beside it |
| `CENTRAL_BASELINE = 0.48`, the «before» bar and the «+42 фоиз бандига ўсди» chip (`page.tsx:44-183`) | A remembered figure, admitted as such in its own code comment, rendered as the only before/after comparison on the screen (audit defect 2, **blocking**). Deleted with its string `centralDelta` (§5.8). The link it wrapped survives as rank 17 |
| The 3-tile row (`page.tsx:87-97`) | 1 721 is the denominator of band 1 and 343 is band 1 itself; only 907 was new. Replaced by three facts that each add information, with the nested-set disclosure the tiles never carried (audit defect 5) |
| `CompletionBoard` **or** `CompletionRegionTable` | Same 17 rows, same order, ~1 100 px of scroll to deliver two extra columns (audit defect 9). Merged — see §7.5 |
| The rate bar inside every table cell (`CompletionTable.tsx:158-163`) | A fourth encoding of one variable, and it had **zero length on exactly the 343 rows that matter most**. `ruleColumn` is not passed (§7.4) |
| The 1–25 % distribution band (`page.tsx:27`) | Structurally empty — 0 organisations. Removed from the array **and disclosed** by `noteFloor`, because the reason it is empty (a 27,9 % floor in the source) is itself a finding (audit defect 10) |
| The `max-h-[70vh]` scroller on the org table and the unpaginated 1 721-row DOM | Both at once: the scroller hid rows from screenshots, the full DOM made the first screen a wall of identical 0,0 % rows (audit defect 11). Replaced by `collapse={{rows:25}}` + «Барчасини кўрсатиш» |
| `Reveal` / `RevealGroup` on data blocks (`page.tsx:87, 101, 186, 191, 201, 210`) | Scroll-triggered fades delay exactly the content a hurried reader is scrolling toward, and break the JavaScript-disabled screenshot (D11, floor 18) |
| The aurora, the blue grid, `live-dot` | Ambient motion behind a 48,9 % result in a projected meeting room (audit defect 12) |
| `CompletionMap.RAMP` (`#ff5a63…`) and every hardcoded hex (`#0b3663`, `#152c4e`, `#22334f`, `#8ba0bd`, `#3fb6ff`) | Two colour systems for one metric, neither from `@theme` (audit defects 6 and 16). Class assignment is now `classOf("toldirilish", …)` from `lib/scales.ts` alone |
| `CompletionRegionTable.tsx` as a file distinct from `ConnectionRegionTable.tsx` | Line-for-line twins. Both are deleted; `DataTable` is the single table (contract §2) |
| `S.pension.export` and `S.overview.regionTableHint` used inside completion components | Cross-module string borrowing made this route's caption editable only from another route's dictionary (audit defect 13). Every string this route renders is now in namespace `completion` or in `ui` (§5) |
| The `№` rank column of the org export | Row order plus the caption's stated sort carry it; one non-data column leaves the spreadsheet. Recorded as an accepted loss |
| `orgType` in the export (`CompletionTable.tsx:48`) | A raw ARGOS field name in a ministry spreadsheet, with codes 2/4/6 that no dictionary in this repo decodes. Cut from the file and **disclosed** as `limit4` |
| «Ҳисоботда» as a column, «0 % да» as a noun, «ID», «пастдан юқорига» | System terms and sort notes standing where a statement belongs (audit §3.6). Replaced by `colName / colRegion / colId / colRate` plus the caption's own sort sentence |

### 7.3 Data available but unused — reconciled

The audit's §7 lists nine things present in the module and absent from the screen. Six are now on
screen; three are deliberately still absent, and each absence is stated in words.

| # | Available | Status |
|---|---|---|
| 1 | `isSeed` | **Rendered** — band 0 `SeedBadge` «Захира нусха» in `--color-alarm` (§3.1) |
| 2 | `snapshot.uploadedAt` | **Rendered** — the `loadedAt` clause of the band-0 stamp |
| 3 | Day-over-day change per region | **Still absent.** The repo holds exactly one snapshot, so a delta would be a delta against itself. `trendSingle` says so in panel B; the chip appears automatically at the second upload |
| 4 | `zeroCount` / `below50` per region over time | **Still absent**, same reason. When history reaches two points, the campaign metric is «343 → ?», and the trend panel is where it lands — the primitive already accepts the series |
| 5 | `orgType` (4: 1 701 · 2: 5 · 6: 9 · absent: 6) | **Deliberately not shown and not exported.** No label dictionary exists; and with 1 701 of 1 721 organisations in a single code, a type cut would be one bar and three slivers. `limit4` states it |
| 6 | Per-region trend on the region page | **Rendered** — §3.7 item 2, with the null-gap rule preserved |
| 7 | Distance to 15.09 as a rate | **Still absent.** A required daily pace needs two points to measure the current pace against; `limit2` says exactly that. What *is* rendered is the distance in days from the **snapshot** date (53), which needs no second point |
| 8 | The 0 % organisations as their own addressable list | **Rendered** — the table's default sort puts all 343 first and the collapsed view is the first 25 of them, so the call list is the default view rather than a filter the reader must construct |
| 9 | Region rank by 0 % count, not by average | **Rendered** — this is the `flag` rule of band 3 (§3.4): the alarm marks the three largest zero blocks, so Самарқанд is flagged at rank 4, and `whereHint` states the rule in words |

### 7.4 Why there is no «Штат чизғичи» on this route

The signature rule encodes **band ÷ штат** — a filled part of an establishment. Completion is not
that shape: it is a percentage the source computes by an undocumented internal method
(`colRateHint` says so), over an organisation, with no numerator and denominator this repo can
name. Drawing it as a filled establishment track would assert a part-of-whole relationship the data
does not support, and would put a second 44 px value block beside `343` — the exact double-`figure-xl`
defect the vakansiya spec had to raise as a foundation request.

So: `Verdict` gets **no `rule` prop** (§3.2), `DataTable` gets **no `ruleColumn`** (§3.5.3), and bar
geometry on this route appears in exactly two places, both of them plain bars on a stated axis —
`RankedList` with `axisMax={1}` (a full bar means 100 %, so no `axisNote` is needed) and `DistBars`
counting organisations against `max(count) = 564`. Two bar systems, two different quantities, each
labelled with its own unit.

### 7.5 The two 17-row objects merged into one

The audit's defect 9 offers a choice: keep the ranked list **or** the cross-section table. The
resolution is neither-and-both.

- **On screen:** the ranked list, because it carries the map linkage, the flags and the drill-down,
  and because its `countText` can hold the one column the ranking lacked (`zeroCount / orgCount`).
- **In Excel:** the cross-section, all five columns plus ЖАМИ, because that is the artefact that
  gets pasted into a letter and re-sorted.
- **Deleted:** the on-screen 640 px table that duplicated the list's order and the list's values.

What the reader loses on screen is the `below50` column per region and the visible ЖАМИ row. Both
are one click away in the export; `below50` nationally is band-2 fact 3; ЖАМИ nationally is bands 1
and 2. Recorded as the only accepted information loss of this redesign.

### 7.6 Why `/toldirilish/[region]` has no band 3

A region page's band 3 would have to be «ҚАЕРДА» inside one region — and the dataset has **no
sub-region grain**: `CompletionOrg` carries `name`, `id`, `region`, `completion`, `orgType` and
nothing else. There are no districts, no facility levels, no coordinates. A map of one polygon is
not a comparison, and a ranked list of one row is a fact already stated in band 1.

The comparison the region page actually needs is *against the republic*, and that is delivered
three times without a band 3: the band-1 benchmark («республика бўйича 19,9% · +42,4 фоиз пункти»),
fact 2's benchmark («республика 48,9 %») and fact 3, the rank («1 / 17», with `factRankBasis`
disclosing that the 17 are 14 regions plus 3 central groups). The audit's defect 14 — "the region
page has no context whatsoever" — is answered by comparators, not by a second map.

The named organisations of that region, which is what the page is *for*, arrive in band 4 as a
three-column table with its own export. Nothing on the survive-list depends on a region-page map.

### 7.7 Foundation requests

One, already filed in §5.9: `DataTable.filter.columns?: number[]`. Plus the shared-string request in
§5.7 that `ui.table.worst` be neutral («эътибор талаб қилади»), because on this route the flag marks
the largest zero blocks and lands on the fourth-ranked row.

**`RankedListProps.flagNote?: string` — GRANTED** (`21-components.md §1.18`). Neutralising the
screen-reader word was necessary but not sufficient: a sighted reader who has learned on five other
screens that a red left rule marks the top three meets one on row 4 here, with nothing beside it to
say why. `flagNote` renders that reason in `micro` / `ink-2` directly beneath the list, and the
primitive **requires** it whenever a flagged row is not among the first three — so the divergence
can never ship unexplained, on this route or any future one. This route is its only consumer;
everywhere else `flag: i < 3` and no note is needed.

---

## 8. DATA-QUALITY DISCLOSURE

What this screen must admit about its own numbers, and the exact slot for each admission. Every one
of these is rendered **inside the band it qualifies** — no caveat lives only in the footer, a
tooltip or an image (floor 28).

| # | The admission | Exact location | Source |
|---|---|---|---|
| 1 | **The national mean is unweighted.** 48,87 % is the simple average of 1 721 organisation percentages: a 12-person амбулатория weighs the same as a 2 000-bed hospital. | Fact 2 `basis` in band 2 («1 721 ташкилот фоизининг оддий ўртачаси»); `noteAvg` under band 3; and structurally — the mean is a supporting fact, never the `figure-xl` | audit-data §6.2 |
| 2 | **The region of an organisation is derived, not given.** There is no region field; `completionRegion()` is a regex over the parent-organisation name, it tests the sanitary-epidemiological committee first, and anything unmatched falls into «Республика марказлари». A renamed parent upstream silently re-buckets its children. | `noteRegionAssign`, printed **twice**: under band 3 (where it qualifies 17 rows and a map) and under the organisation table (where it qualifies a column) | audit-data §6.3; `lib/parse-completion.ts` |
| 3 | **These may be sample figures.** | Band 0 `SeedBadge` «Захира нусха» in `--color-alarm`, driven by the `isSeed` flag both current routes discard | audit defect 3, **blocking**; `lib/data.ts:101-112` |
| 4 | **The report date is not the upload date.** | Band 0 stamp: «24.07.2026 ҳолатига» and «тизимга 24.07.2026 да юкланган» as two separate clauses | audit §7.2; `CompletionSnapshot.uploadedAt` |
| 5 | **«50 % дан паст» contains «0 %».** 907 is not a sibling of 343; the disjoint reading is 343 + 564. | Fact 3 `basis` «шундан 343 таси умуман бошламаган», and the distribution panel where the two are separate bars | audit defect 5 |
| 6 | **17 groups are not 17 regions, and one of them is one organisation.** Марказий аппарат: `orgCount = 1`, so its «ўртача» is that organisation's own 90,5 %. | `offMapHint` on the three `offMap` rows; `factRankBasis` on the region page («17 гуруҳ — 14 ҳудуд ва 3 марказий гуруҳ»); on `/toldirilish/markaziy-apparat` the fact label itself changes to «Ташкилотнинг тўлиқлиги» with basis «битта ташкилот — бу ўртача эмас» | audit defects 8 and 14 |
| 7 | **The source quantises completion.** No organisation anywhere in the file sits between 1 % and 25 %; the lowest non-zero value is **27,9 %**. Why the source produces that floor is unknown, and the screen says it is unknown. | `noteFloor` under distribution panel A, together with the removal of the empty band rather than the drawing of it | audit defect 10; `data/seed-completion.json` |
| 8 | **There is one day of data.** No trend, no velocity, no «сколько в день, чтобы успеть к 15.09». | `trendSingle` inside panel B (a string that exists today and is rendered by nothing), plus `limit2` in the limits block | audit defect 15; audit-data §5.2 |
| 9 | **Nobody knows how many people sit behind an organisation.** So a staff-weighted completion cannot be computed, and the unweighted mean cannot be repaired. | `limit1` | `CompletionOrg` shape; audit-data §4 |
| 10 | **Connection and completion cannot be joined.** «Уланган» is keyed by СТИР, completion by the ARGOS institution number; there is no common key, so this screen can never say whether a 0 % organisation is even connected. | `limit3`; `colIdHint` on the column header («…СТИР эмас»); `noteId` under the table | audit-data §6.7 / open question 11 |
| 11 | **Facility type is opaque.** Codes 2 / 4 / 6 with no dictionary — so no type cut is drawn and the field is not exported. | `limit4`; and the absence itself, recorded in §7.3 item 5 | audit-data §5.4 |
| 12 | **The percentage is computed upstream.** The route does not recompute an organisation's completion; it prints what hrm.argos.uz supplied. | `colRateHint` («ходим маълумотларининг тўлдирилган улуши, hrm.argos.uz ҳисоблайди») | `lib/parse-completion.ts` |
| 13 | **The ЖАМИ row is stored, not re-summed.** | The region export's last row is built from `overall`, with the guarantee restated in a code comment; band 1 and band 2 read the same stored fields | survive-list 6 |
| 14 | **The target is a real, dated ministry commitment.** 100 % by 15.09.2026, ministry letter of 04.08.2026 — the only target on this route, and «53 кун» is counted from the **snapshot** date, not the reader's clock. | `noteTrend`; `targetZero`; `factAvgCmp`; `deadlineLabel` | audit-data §5.3 |

### Numbers this screen needs and does not have — stated, never invented

- **A previous value for the central apparatus.** `CENTRAL_BASELINE = 0.48` was a recollection and
  is deleted. There is no before/after anywhere on this route; the only movement claim the screen
  can make is the trend panel, and it currently says it has one point.
- **A staff-weighted completion rate.** Impossible without head-counts per organisation
  (admission 9). Nothing on screen implies the mean is weighted.
- **A per-district or per-facility-level cut.** Not in the dataset at any grain (§7.6).
- **A pace requirement.** Needs a second snapshot (admission 8). The screen prints days remaining,
  which needs none.
- **Any WHO / ЖССТ norm or per-10 000 figure.** This repo holds no population denominators at all;
  no adequacy judgement is made or implied (floor 23).
- **The 12.08.2026 cause-report date.** `CAUSE_REPORT` is loaded and is the only other documented
  commitment permitted on this route, but on the committed snapshot the band-5 sentence does not
  reference it, so it renders nowhere. Recorded here so that the omission reads as a decision.
- **Whether a 0 % organisation is dormant, unconnected, or simply late.** The dataset distinguishes
  none of these. The order band therefore asks for names to be called, not for a cause to be
  assumed.

---

## 9. RESPONSIVE AND PRINT

### 9.1 What changes below `lg` (1024 px)

- `FactRow` goes 3 → 1 column; facts stack 24 px apart with a 1 px `--color-edge/30` hairline
  between. Every fact keeps its `basis` line and its comparator chip.
- `WhereBand` stacks: **list first, map second**. `mapBelow` is `false` (spread 68,4 pp ≫ 15 pp), so
  this is the width rule, not the spread rule — at ≥ 1024 px the map returns to the right, 7/12.
- Panels A and B go 6/12 → full width, in DOM order: тақсимот, then динамика.
- Map height 420 → **320** below `sm`.
- Panel padding 24 → 16 px below `sm`.

### 9.2 What changes at 390 px

- The `<h1>` wraps to two or three lines; the stamp wraps and the seed badge takes its own line.
- `figure-xl` stays **44 px**. «343» is three glyphs, ≈ 95 px in Plex Mono 600 at 44 px, inside a
  358 px column — it fits, so no new type step is introduced. An eighth size would violate the
  seven-step scale (00-design-system §5), which has now resolved the question against the two route
  specs that asked for a 36 px mobile clamp: there is none, on any route.
- All **17** ranked rows stay; a row wraps to two lines (label + `countText` below the bar) rather
  than truncating. Nothing is dropped, nothing scrolls inside the list.
- `DistBars` keeps all five labels and both numbers per row; the bar track shortens.
- The organisation table scrolls horizontally **inside its own panel**, «Ташкилот номи» frozen left
  on a `--color-panel` ground. **No column is dropped.** The page body never scrolls sideways.
- Band 5's export button and links become full-width, ≥ 44 px tall, 8 px apart.
- Everything except the table reflows to 320 px with no horizontal page scroll (floor 14).

### 9.3 Print and screenshot

The realistic use is a leader screenshotting one band into a Word memo, or printing the page for the
minister's folder. Therefore:

- **Header and footer print.** They carry the ministry name, «Манба: ARGOS HRM», the snapshot date
  and the **geoBoundaries CC BY 4.0** credit, which is a licence obligation. Only `nav` and
  `.no-print` are hidden.
- Every `Panel`, the `WhereBand` and the limits block get `break-inside: avoid`, so the organisation
  table never splits mid-row across a page and the limits block never separates from the table it
  qualifies.
- The table prints **expanded** — `collapse` is released for print, so the printed artefact is the
  full 1 721 rows, not the first 25 with an unclickable button.
- Ground goes white; the light canvas already matches paper, so nothing inverts and no ink-heavy
  fill is printed.
- **The greyscale test.** The choropleth ramp is monotonic in luminance and the distribution uses
  one hue; the only chromatic mark on the route is the three alarm rules of band 3, and each carries
  an `sr-only` word plus a `countText` that says 114 / 71 / 40. A black-and-white print loses no
  fact (floor 3).
- **The JavaScript-disabled test.** Bands 0, 1, 2, both source notes, the limits block and band 5
  are pure server HTML at their true values. The table renders its rows server-side — sorting,
  filtering, expansion and export are the only client behaviours. The map container renders at its
  exact 420 px as an empty bordered box, never a spinner and never a collapsed div.

**What a screenshot pasted into a ministry report must show, at minimum:** the question, «24.07.2026
ҳолатига», the seed badge if any, **343** with «1 721 ташкилотдан» beneath it, and — for a band cut
out of the middle of the page — that band's own «Манба ва усул» note, because every panel carries
one. A crop of band 3 alone therefore still tells the reader that the regional figure is an
unweighted mean and that the region is derived from the parent-organisation name.

---

## 10. ACCEPTANCE CHECKS

Run against the built page. Each is decidable from a screenshot, a keyboard or a grep.

1. Exactly **one** 44 px numeral exists on `/toldirilish`, it is «343», and it answers the `<h1>`.
2. The `<h1>` is a question, is unique across all routes, and is not the string the active nav item
   shows («Маълумотлар тўлиқлиги»).
3. Band 0 shows «24.07.2026 ҳолатига», «hrm.argos.uz — ташкилотлар бўйича тўлиқлик ҳисоботи»,
   «тизимга 24.07.2026 да юкланган» and «1 721 ташкилот»; with `isSeed` true it also shows
   «Захира нусха» in `--color-alarm`. Exactly one source stamp exists on the page.
4. The band-1 sentence is produced by `S.completion.finding*`, not by a literal — grep
   `app/toldirilish/` for Cyrillic string literals and find none.
5. The band-1 sentence is ≤ 20 words and every figure in it matches `data/seed-completion.json`:
   1 721 · 343 · «деярли ҳар 5 тадан бири» · 15.09.2026.
6. Setting `zeroCount` to 0 in a fixture switches the sentence to `findingNone`, the benchmark to
   `state:"met"` and the order band to `orderDone`; setting the snapshot date past 15.09.2026
   switches to `findingPast` and `deadlinePast`. Both are unit-testable without a browser.
7. Band 2 has exactly three facts, no cards, no borders, no accent dots, and repeats no figure from
   band 1. Fact 2's basis contains the word «оддий ўртачаси»; fact 3's basis contains «343».
8. `907` appears with its nested-set disclosure and **without** a comparator chip; `48,9%` appears
   with its unweighted-mean basis and the dated 100 % target.
9. Band 3 renders **all 17 rows** — no inner scroller, no `max-h`, no pagination — worst-first by
   average, Жиззах first at 21,0 % and Марказий аппарат last at 90,5 %.
10. Exactly **three** alarm rules exist in band 3 and they are on Самарқанд, Жиззах and Сурхондарё —
    i.e. one of them is on rank 4, not on ranks 1–3 — each with an `sr-only` word, and `whereHint`
    states the rule. At most three alarm marks are visible in any one viewport.
11. Every ranked row shows a count beside its percentage in the form «71 / 114 бошламаган»; the
    three `offMap` rows show `offMapHint`, are absent from the map, and are still links.
12. The map draws 14 polygons plus the Тошкент шаҳри enclave marker, all coloured by
    `classOf("toldirilish", …)`; grep `components/` for `#ff5a63`, `#0b3663`, `#152c4e`, `#3fb6ff`
    and find nothing. `visualMap` does not appear in the codebase.
13. The map is `role="img"` with `aria-describedby="qaerda-list"`, is not a tab stop, and every
    figure in its tooltip also appears in the list. The tooltip closes on `Escape`.
14. The distribution shows **five** bands — 343 / 564 / 474 / 329 / 11, summing to 1 721 — in
    natural order, never re-sorted by size, with no empty 1–25 % band and with `noteFloor`
    naming 27,9 % printed beneath the panel.
15. The trend panel renders `trendSingle` («Ҳозирча битта кунлик маълумот мавжуд…») at its full
    280 px reserved height, with the 100 % target line labelled and dated — not a spinner, not a
    collapsed box, not a single dot with no explanation.
16. The organisation table has a `<caption>` naming the rows, the row count and the applied sort;
    `scope` on every header cell; four columns; default sort «Тўлиқлик» ascending, so row 1 is a
    0,0 % organisation.
17. The table shows 25 rows plus «Барчасини кўрсатиш (1 721)»; expanding renders every row; no
    column is dropped at 1280, 1024, 768 or 390 px; the first column is frozen and the page body
    never scrolls sideways.
18. The table contains **no bar** in any cell and no flagged row; `ruleColumn` is not passed
    anywhere on this route.
19. Two export buttons exist, visually distinct (primary in band 5, quiet in the table toolbar) and
    verbally distinct («Ҳудудлар кесимини Excel'га юклаш» vs `ui.export.label`). The region file has
    5 columns + a ЖАМИ row read from `overall`; the organisation file has exactly the 4 on-screen
    columns and **no `orgType`**. Headers follow the language; organisation names do not.
20. Every panel carries its own «Манба ва усул» note inside or directly beneath it, including
    `noteAvg`, `noteRegionAssign` (twice), `noteFloor`, `noteTrend` and `noteId`.
21. Band 4 closes with «Бу маълумот нимани кўрсатмайди» containing exactly four items, each naming a
    consequence for the reading.
22. Band 5 is the last block in `<main>`, names 343 / 225 and the three regions with their counts,
    carries the primary export, carries the dated target with «ҳисобот санасидан 53 кун қолди», and
    offers ≤ 3 links each with a hint.
23. `/toldirilish/jizzax` renders: the colon title, «71» with «114 ташкилотдан», the republic
    comparator «республика бўйича 19,9%» with «+42,4 фоиз пункти», rank «1 / 17» with the
    14 + 3 disclosure, a four-band distribution, a one-point trend, and a **three**-column table.
    It renders no map and no ranked list.
24. `/toldirilish/markaziy-apparat` renders «1 дан 0 таси» rather than a percentage, labels fact 2
    «Ташкилотнинг тўлиқлиги» with «битта ташкилот — бу ўртача эмас», and shows no mean anywhere.
25. An unknown slug 404s; no page of zeros exists. `/toldirilish/samarqand` and
    `/toldirilish/toshkent-shahri` resolve — the slugs published by the current build still work.
26. Tabbing reaches all 17 ranked rows, the filter, the four header buttons, every visible region
    link, the show-all button and both exports, in visual order; nothing is focusable only by hover;
    nothing lands under the sticky header.
27. Six seconds after load with no input, nothing is moving; grep the stylesheet for
    `animation-iteration-count: infinite` and find nothing; `prefers-reduced-motion: reduce` changes
    nothing visible.
28. Screenshot with JavaScript disabled: complete and correct — 343, all 17 rows, all five
    distribution bands, the table's first 25 rows, the map box at its full 420 px, no blank region.
29. Greyscale conversion loses no fact; the printed page keeps the header, the footer and the
    geoBoundaries CC BY 4.0 credit, and prints the table expanded.
30. `components/completion/` no longer exists (all six files deleted); `S.pension.export` and
    `S.overview.regionTableHint` are referenced from no completion code; `npm test` green
    (including i18n key-set parity), `next build` green, and no `.toFixed` / `.toLocaleString` /
    `String(n)` on any rendered value in `app/toldirilish/`.
