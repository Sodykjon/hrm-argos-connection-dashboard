# 10 — ROUTE `/` · Rollout overview (the landing screen)

Branch `redesign/clarity`. Owner: **route-overview**. Files owned: `app/page.tsx` — and nothing else.
Governed by `docs/redesign/00-design-system.md` (the constitution) and `docs/redesign/21-components.md`
(the component contract). Where those state a value, this document does not restate it — it states
the props that carry it.

Every figure quoted below was read out of `data/seed-snapshot.json` (02.07.2026),
`data/seed-completion.json` (24.07.2026) and `data/seed-kadrlar.json` (06.08.2026) on 10.08.2026,
and cross-checked against `docs/redesign/audit-data.md §4`. Nothing here is estimated. Where a number
the design would want does not exist, §8 says so instead of supplying one.

---

## 1. THE JOB

**The decision this screen serves:** *which regional health administration gets a written order this
week, and what the order must say.*

**The question answered in the first three seconds:** «Уланиш қаерда тўхтаб қолган ва қанча
ташкилот қолди?» — where has connection stalled, and how many organisations are left.

The reader is a deputy minister with the folder open. In three seconds they must have: the national
level (66,9 %), the distance to a dated legal target (33,1 фоиз пункти to 100 % by 15.08.2026), and
the size of the work (1 012 organisations). By the time they reach band 3 they must have the three
names. By band 5 they must have a sentence they can dictate.

This screen is **not** a directory of the product. It is the connection report. The two other
datasets on the site (маълумотлар тўлиқлиги, пенсия ёши) appear once each, in band 4, as a labelled
figure with its own date and population and a link — because they are separate briefings and mixing
their head-counts into the connection story is the single most dangerous thing this page can do
(`audit-data §6.1`).

**One governing figure:** `66,9 %` — уланиш даражаси. It is the only `figure-xl` on the route.

---

## 2. WIREFRAME

Reading grammar: six bands, D6 order, 48 px between bands. Numbers in the left margin are the
intended reading order; the note beside each says what draws the eye there.

### 2.1 Desktop — 1280 px viewport, 1240 px container, 1192 px content

```
╔══════════════════════════════════════════════════════════════════════════════╗
║ NAVY CHROME  ⬤ ВАЗИРЛИК · HRM ARGOS           [ЎЗ|РУ] [Кириш/Чиқиш]         ║ 56  ← shell
║              Уланиш · Уланмаганлар · Динамика · Тўлдирилиш │ Пенсия · …     ║ 44  ← shell
╚══════════════════════════════════════════════════════════════════════════════╝
 ┌─────────────────────────────────────────────────────────────────────────────┐
 │ BAND 0 — Сарлавҳа                                            id="sarlavha"  │
①│ Қайси ҳудудлар ҳали уланмаган?                        (h1, PT Serif 700 28) │ 96
②│ 02.07.2026 ҳолатига · HRM ARGOS уланиш ҳисоботи · 3 886 ташкилот            │
 │                                             [Захира нусха]      ← alarm text│
 ├─────────────────────────────────────────────────────────────────────────────┤
 │ BAND 1 — Хулоса                                               id="xulosa"   │
③│ 3 886 ташкилотдан 1 012 таси ҳали уланмаган: уланиш 66,9% —                 │
 │ 15.08.2026 даги 100% мақсаддан 33,1 фоиз пункти паст.      (PT Serif 28/34) │ 200
 │                                                                             │
④│ 66,9%                       ← figure-xl, Plex Mono 600, 44 px               │
 │ 3 886 ташкилотдан           ← denominator, label/ink-2                      │
 │ ┌─────────────────────────────────────────────────────────────────────┃100%│
 │ │███████████████████████████████████████████▏                         ┃    │
 │ │   ╷    ╷    ┃    ╷    ╷    ┃    ╷    ╷    ┃    ╷    ╷    ╷    ╷     ┃    │
 │ └─────────────────────────────────────────────────────────────────────┃    │
 │  0        25%          50%           75%                        100% ↑мақсад│
 │  уланган 2 599 · уланмаган 1 012 · рўйхатдан чиқарилган 275                 │
 ├─────────────────────────────────────────────────────────────────────────────┤
 │ BAND 2 — Уч далил                                            id="dalillar"  │
⑤│ Ҳали уланмаган        Энг паст учта ҳудуд      Рўйхатдан чиқарилган         │ 120
 │ 1 012                 761                      275              ← figure-md │
 │ 3 886 ташкилотдан 26,0% барча уланмаганларнинг  3 886 ташкилотдан 7,1%,     │
 │                        75,2% и                  махражда қолади             │
 │ │мақсад 0 — 15.08.2026  │қолган рўйхатда 251 та  │шунинг учун кўрсаткич      │
 │                          ташкилот                 шифти 92,9%               │
 ├─────────────────────────────────────────────────────────────────────────────┤
 │ BAND 3 — Қаерда                                              id="qaerda"    │
 │ Қаерда — уланиш даражаси, энг пастдан                              (h2, 18) │
 │ Барча 15 сатр кўринади; энг паст учтаси белгиланган                (micro)  │
 │ ┌──── list 5/12 (≈478px) ────────┐ ┌──────── map 7/12 (≈690px) ───────────┐ │
⑥│ ┃1 Самарқанд   ███▎    20,6% ›   │ │                                      │ │
 │ ┃2 Фарғона     ████    25,6% ›   │ │    [choropleth, 14 polygons,         │⑦│480
 │ ┃3 Жиззах      █████   29,9% ›   │ │     1px --color-edge stroke,         │ │
 │ │4 Респ. муас. ███████ 43,0% ›   │ │     Тошкент ш. enclave marker]       │ │
 │ │  ⌞Ҳудудий эмас — марказий…     │ │                                      │ │
 │ │5 Қашқадарё  ███████████ 70,7%› │ │                                      │ │
 │ │… all 15 rows, no scroller …    │ │ ▤▤▤▤▤ 20 · 40 · 60 · 80 %  ╲ маъл.йўқ│ │
 │ │15 Тошкент ш. █████████████ 98,8│ │ Уланиш, %                            │ │
 │ └────────────────────────────────┘ └──────────────────────────────────────┘ │
 ├─────────────────────────────────────────────────────────────────────────────┤
 │ BAND 4 — Тафсилот                                           id="tafsilot"   │
 │ Тафсилот                                                           (h2, 18) │
 │ ┌─ PANEL ── Ҳудудлар кесими ───────────────────────── (h3) ───────────────┐ │
 │ │ Ҳудудлар бўйича уланиш ҳолати · 15 қатор · Уланиш, % бўйича ўсиб бориш  │ │
⑧│ │ Ҳудуд        Жами  Уланган  Уланиш,%          Уланмаган  Рўйхатдан чиқ. │ │var
 │ │ ┃Самарқанд     481       99  ███▎    20,6%           337              45 │ │
 │ │ … 15 rows … ЖАМИ 3 886 2 599 ████████ 66,9%        1 012             275 │ │
 │ └─────────────────────────────────────────────────────────────────────────┘ │
 │ Манба ва усул: уланиш даражаси = уланган ÷ жами, ARGOS формуласи бўйича…    │
 │                                                                             │
 │ Бошқа икки ҳисобот   ← 24 px group gap, no panel, no card          (h3, 16) │
⑨│ 0% да турган ташкилотлар          Пенсия ёшида ва унга шу йил етадиганлар   │
 │ 343                               93 709                        ← figure-md │
 │ 1 721 ташкилотдан 19,9% ·         689 089 ходимдан 13,6% ·                  │
 │ 24.07.2026 ҳолатига ·             06.08.2026 ҳолатига ·                     │
 │ маълумотлар тўлиқлиги ҳисоботи    HRM ARGOS кадрлар ҳисоботи                │
 │ │мақсад 0 — 15.09.2026 гача       │пенсия ёшида ишлаётган 79 596 ·          │
 │                                    шу йил етадиган 14 113                   │
 │ Маълумотлар тўлиқлиги ›   Пенсия ёши ва алмашинув эҳтиёжи ›                 │
 │                                                                             │
 │ ┌─ Бу маълумот нимани кўрсатмайди ────────────────────────────────────────┐ │
⑩│ │ · 100% мақсади ARGOS формуласи билан эришиб бўлмайди: …шифт 92,9%.      │ │
 │ │ · Уланиш — тизимга уланганлик, ундан фойдаланиш эмас: …                 │ │
 │ │ · Битта ҳисобот санаси бор: …ўсиш ёки тўхташ ҳақида ҳеч нима демайди.   │ │
 │ │ · 3 886 — юридик шахс мақомидаги ташкилотлар; филиаллар алоҳида…        │ │
 │ └─────────────────────────────────────────────────────────────────────────┘ │
 ├─────────────────────────────────────────────────────────────────────────────┤
 │ BAND 5 — Топшириқ                                          id="topshiriq"   │
⑪│ Топшириқ                                                           (h2, 18) │
 │ Самарқанд (337), Фарғона (290), Жиззах (134) — уланмаганларнинг 75,2% и     │ 180
 │ шу учтада; 15.08.2026 гача улаш режаси талаб қилинсин.                      │
 │ Уланиш мақсади: 15.08.2026                                                  │
 │ [ Excel'га юклаш ]   Уланмаган ташкилотлар рўйхати ›   Динамика ›           │
 └─────────────────────────────────────────────────────────────────────────────┘
╔══════════════════════════════════════════════════════════════════════════════╗
║ NAVY  Соғлиқни сақлаш вазирлиги · hrm.argos.uz · Манба: ARGOS HRM ·          ║ 64  ← shell
║       Харита: geoBoundaries (CC BY 4.0)                                      ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

**What draws the eye, step by step.**

| # | Object | Why it wins the glance there |
|---|---|---|
| ① | `<h1>` in PT Serif 28 px | The only serif at the top of an otherwise sans page, and the first ink after 100 px of navy chrome. It is a question, so it sets the task. |
| ② | As-of stamp + seed badge | 13 px `ink-2`; it does not compete. The `«Захира нусха»` badge is the one red mark in band 0 and is meant to be caught. |
| ③ | The Хулоса sentence, 28 px serif, ≤ 68ch | Largest *word* mass on the page. It is read as prose, not scanned. |
| ④ | `66,9 %` at 44 px Plex Mono | The single largest glyph run on the route (D2). Nothing else on the page is set at `figure-xl`, so it is an isolate, and the rule beneath it converts the isolate into a length on a common scale. |
| ⑤ | Three `figure-md` numerals, 24 px | A clear step down from ④, grouped by 24 px gaps and separated from band 1 by 48 px, so they read as *support*, not as peers. |
| ⑥ | The ranked list, and inside it the three `--color-alarm` left rules | The only saturated red inside `<main>`. Three marks, the alarm budget for this viewport. The eye lands on rows 1–3, which is exactly the decision. |
| ⑦ | The map | Reached second, after the list, because the list is DOM-first and the map is `aria-describedby` the list. It is illustration (D8). |
| ⑧ | The table | Reached only by a reader who wants the fourth column. It gets the widest container on the page (`ds-5`). |
| ⑨ | Two cross-dataset figures | Deliberately 24 px numerals, ~1 500 px down, each with its own date printed in the same component — so they cannot be misread as part of the connection story. |
| ⑩ | The limits box | Bordered, `body` size, immediately after the data it qualifies. Not footer dust. |
| ⑪ | The order | Last block on the page; recency makes it the retained one (`att-17`). |

### 2.2 Mobile — 390 px viewport, 358 px content (gutters 16 px)

```
╔════════════════════════════════╗
║ ⬤ HRM ARGOS       [ЎЗ|РУ] [⏻] ║  shell: the nav WRAPS to 2–3
╟────────────────────────────────╢  rows of 32 px. It never scrolls
║ ▉Уланиш▉ Уланмаганлар Динамика ║  sideways, never collapses to a
║ Тўлдирилиш                     ║  hamburger, and is NOT sticky
║ ────────────────────────────   ║  below 1024 px. Chrome here is
║ Кадрлар алмашинуви             ║  ≈ 168 px, not 100 px — every
║ Бўш ўринлар  Штат ва кадрлар   ║  fold budget below counts it.
╚════════════════════════════════╝  Owner: 10-route-shell.md §2.2
 ┌──────────────────────────────┐
①│ Қайси ҳудудлар ҳали          │  h1 wraps to 2 lines. 28 px kept.
 │ уланмаган?                   │
②│ 02.07.2026 ҳолатига ·        │  Stamp wraps; ` · ` separators
 │ HRM ARGOS уланиш ҳисоботи ·  │  break at spaces.
 │ 3 886 ташкилот               │
 │ [Захира нусха]               │
 ├──────────────────────────────┤
③│ 3 886 ташкилотдан 1 012      │  Sentence wraps to 4–5 lines.
 │ таси ҳали уланмаган: уланиш  │
 │ 66,9% — 15.08.2026 даги      │
 │ 100% мақсаддан 33,1 фоиз     │
 │ пункти паст.                 │
④│ 66,9%           ← still 44px │  «66,9%» ≈ 160 px < 358 px.
 │ 3 886 ташкилотдан            │
 │ ┌──────────────────────────┃ │  xl rule keeps 40 px height and
 │ │████████████████▏         ┃ │  its labelled 0/25/50/75/100 scale.
 │ └──────────────────────────┃ │
 │ 0    25%   50%   75%  100%   │
 │ уланган 2 599 ·              │  countsText wraps to 2 lines.
 │ уланмаган 1 012 ·            │
 │ рўйхатдан чиқарилган 275     │
 ├──────────────────────────────┤
⑤│ Ҳали уланмаган               │  FactRow stacks; a 1 px
 │ 1 012                        │  --color-edge/30 hairline between
 │ 3 886 ташкилотдан 26,0%      │  facts. Each keeps its own
 │ │мақсад 0 — 15.08.2026       │  comparator line.
 │ ────────────────────────────  │
 │ Энг паст учта ҳудуд          │
 │ 761  …                       │
 │ ────────────────────────────  │
 │ Рўйхатдан чиқарилган 275 …   │
 ├──────────────────────────────┤
 │ Қаерда — уланиш даражаси,    │
 │ энг пастдан                  │
⑥│ ┃1 Самарқанд ███▎  20,6% ›   │  List FIRST, all 15 rows, no
 │ ┃2 Фарғона   ████  25,6% ›   │  scroller, no pagination.
 │ … 15 rows …                  │
⑦│ ┌──── map, 320 px tall ────┐ │  Map always below the list at
 │ └──────────────────────────┘ │  <1024 px. Key wraps under it.
 ├──────────────────────────────┤
 │ Тафсилот                     │
 │ ┌─ Ҳудудлар кесими ────────┐ │
⑧│ │Ҳудуд│Жами│Улан│%│…    →  │ │  Table scrolls sideways inside
 │ └──────────────────────────┘ │  its own container, «Ҳудуд»
 │ Манба ва усул: …             │  frozen. NO column dropped.
 │                              │
 │ Бошқа икки ҳисобот           │
⑨│ 0% да турган ташкилотлар     │  Two facts stack.
 │ 343 · 1 721 дан 19,9% …      │
 │ …                            │
 │ Маълумотлар тўлиқлиги ›      │
 │ Пенсия ёши … ›               │
⑩│ ┌ Бу маълумот нимани …  ───┐ │
 │ └──────────────────────────┘ │
 ├──────────────────────────────┤
⑪│ Топшириқ                     │
 │ Самарқанд (337), Фарғона     │
 │ (290), Жиззах (134) — …      │
 │ Уланиш мақсади: 15.08.2026   │
 │ [ Excel'га юклаш ]           │  Button is full-width, ≥44 px.
 │ Уланмаган ташкилотлар …  ›   │
 │ Динамика ›                   │
 └──────────────────────────────┘
```

**Above the fold at the reference laptop (1366 × 768).** Chrome 100 px + band 0 (96) + band 1 (200)
+ band 2 (120) = 516 px. Bands 0–2 are fully visible without scrolling, so the route answers its own
question above the fold (quality floor 16). Band 3's first two ranked rows are also visible at that
height.

---

## 3. BAND-BY-BAND SPEC

Common to the whole route:

```tsx
// app/page.tsx — Server Component. No "use client" anywhere in app/.
export const dynamic = "force-dynamic";   // unchanged; reads fresh per request
```

Data loaded once at the top:

```tsx
const S    = await getS();
const lang = await getLang();
const { snapshot, isSeed }              = await getLatestSnapshot();
const { snapshot: completion, isSeed: completionSeed } = await getLatestCompletion();
const { snapshot: kadrlar,   isSeed: kadrlarSeed }     = await getLatestKadrlar();
const history = await getHistory();          // for the prior-snapshot delta only
const { totals, regions } = snapshot;
```

Derived once, above the JSX (all arithmetic is here; no component computes):

```tsx
const ranked      = [...regions].sort((a, b) => a.percent - b.percent);   // worst-first
const worst3      = ranked.slice(0, 3);
const worst3Unc   = worst3.reduce((n, r) => n + r.ulanmagan, 0);          // 761
const restUnc     = totals.ulanmagan - worst3Unc;                          // 251
const ceiling     = totals.total > 0
  ? (totals.total - totals.ochirilgan) / totals.total : 0;                 // 0.92923
const gapPp       = (1 - totals.percent) * 100;                            // 33.1189
const prev        = history.length >= 2 ? history[history.length - 2] : null;
const uncDelta    = prev ? totals.ulanmagan - prev.totals.ulanmagan : null;
const worst3Mixed = worst3.some((r) => !isGeographicRegion(r.name));
```

`vacancyMetrics` / `pensionMetrics` are imported for band 4 only:
`const pm = pensionMetrics(kadrlar.overall);` → `pm.exposed` = 93 709, `pm.exposedShare` = 0,136003.

---

### BAND 0 — Сарлавҳа

**Primitive:** `PageHead` (dual).

```tsx
<PageHead
  id="sarlavha"
  title={S.overview.h1}
  sources={[{
    asOf:       S.ui.asOf(fmtDate(snapshot.date)),          // «02.07.2026 ҳолатига»
    source:     S.overview.source,                          // «HRM ARGOS уланиш ҳисоботи»
    population: `${fmtInt(totals.total)} ${S.ui.units.orgs}`,// «3 886 ташкилот»
    seed:       isSeed,
    seedLabel:  S.ui.seed,                                  // «Захира нусха»
    seedHint:   S.ui.seedHint,                              // «тизимга юкланмаган»
  }]}
/>
```

| Slot | Value | Source |
|---|---|---|
| `title` | «Қайси ҳудудлар ҳали уланмаган?» | `S.overview.h1` — a question, unique across all seven routes, and **not** `overview.mapTitle` (defect 14) |
| `asOf` | «02.07.2026 ҳолатига» | `Snapshot.date` → `fmtDate` → `S.ui.asOf` |
| `source` | «HRM ARGOS уланиш ҳисоботи» | static |
| `population` | «3 886 ташкилот» | `totals.total` |
| `seed` | `true` today | `getLatestSnapshot().isSeed` — currently discarded by `app/page.tsx:19`; this is defect 3 |

**One stamp, not three.** The contract says one `SourceStamp` per dataset on the page. This route's
`<h1>`, bands 1–3 and the primary table are *all* one dataset, and the two other datasets appear
exactly once each, in band 4, where each carries its own date, population and source **inside the
same component as its figure** (see band 4). Three stamps in band 0 would state dates 1 500 px away
from the figures they qualify — the failure `num-23` names. Floors 19 and 27 are met by the band-4
`basis` lines; this is a deliberate, recorded reading of the contract, not an omission.

**Empty / missing:** `snapshot.date` is always present (`lib/data.ts` never throws and always returns
a dated seed). If a future snapshot lacks `date`, `fmtDate` must not print `Invalid Date` — the route
passes `S.ui.map.noData` in that slot. Not reachable with any committed data.

**Must not contain:** a figure, a chart, a control, a metric name as the heading, or the string the
active nav item shows.

---

### BAND 1 — Хулоса

**Primitive:** `Verdict` (dual), containing `Figure` + one `xl` `ShtatRule`.

```tsx
<Band id="xulosa">
  <Verdict
    sentence={finding}                                     // see §4
    figure={fmtPct(totals.percent, 0)}                     // «67%» — figure-xl, 0 decimals (00 §5)
    denominator={S.overview.ofOrgs(fmtInt(totals.total))}  // «3 886 ташкилотдан»
    rule={{
      shtat: totals.total,            // 3 886  — the track = every organisation
      band:  totals.ulangan,          // 2 599  — the painted band
      // NO benchmark marker: the target is 100 %, which IS the 2 px ink 100 % rule at the
      // right edge (00 §3). A marker at x = 1 paints that line twice. The dated target is
      // carried in words by the finding sentence and by OrderBand.deadline.
      targetMet: totals.percent >= 1,          // false
      valueText: fmtPct(totals.percent, 1),    // «66,9%» — value block, 1 decimal, not painted at xl
      countsText: S.overview.ruleCounts(
        fmtInt(totals.ulangan),      // 2 599
        fmtInt(totals.ulanmagan),    // 1 012
        fmtInt(totals.ochirilgan),   // 275
      ),
    }}
  />
</Band>
```

| Slot | Value on the committed data | Derivation |
|---|---|---|
| `sentence` | «3 886 ташкилотдан 1 012 таси ҳали уланмаган: уланиш 66,9% — 15.08.2026 даги 100% мақсаддан 33,1 фоиз пункти паст.» | `S.overview.finding(...)` — §4 |
| `figure` | `66,9%` | `totals.percent` = 0.668811, `fmtPct(_, 1)` |
| `denominator` | «3 886 ташкилотдан» | `totals.total` |
| rule track | 3 886 | `totals.total` |
| rule fill | 2 599 → 66,9 % of the track | `totals.ulangan` |
| unpainted | 1 287 = 1 012 уланмаган + 275 рўйхатдан чиқарилган | both named in `countsText`, so the hole is never anonymous |
| benchmark marker | ink vertical at 100 %, labelled «мақсад 100%» | the documented target (`audit-data §5.3`) |

**Why the two counts are both printed.** The rule's unpainted region is 1 287, which is *not* the
same as уланмаган (1 012). Printing only «бўш 1 287» would silently invent 275 unconnected
organisations. `countsText` names all three states, so the arithmetic closes on screen.

**No `benchmark` chip.** `VerdictProps.benchmark` is **omitted**. The comparison is carried twice
already — by the sentence («…33,1 фоиз пункти паст») and by the marker on the rule. A chip would be
the second comparator the contract forbids.

**No `alt`.** `S.ui.rule.alt(...)` is worded in ставка («Штат … Банд … Бўш») and would state a false
unit here. The rule ships **without** `alt`; the Хулоса sentence and the printed `countsText` are
real DOM text beside it and are the text alternative the contract itself names. A correctly worded
`ui.rule.altCount(...)` is requested in the Foundation table below; when it lands, pass it.

**Benchmark shown beside the figure:** «мақсад 100%», with the dated deadline carried in the
sentence and repeated in band 5.

**Empty / missing:**
* `totals.total === 0` → render `<EmptyState kind="not-yet" message={S.overview.emptyTotals} minHeight={200} />` in place of the whole `Verdict`. Not reachable with the committed seed.
* `totals.percent >= 1` → the `findingMet` branch (§4) and `targetMet: true`, which turns the marker `--color-target`. The fill stays blue.
* `totals.ulanmagan === 0 && totals.percent < 1` → the `findingCeiling` branch (§4). Reachable: Хоразм already sits at `ulanmagan: 0`.

**Must not contain:** a second `figure-xl`, a ring, a donut, a second comparison, a control, a link.

---

### BAND 2 — Уч далил

**Primitive:** `FactRow` with a 3-tuple of `Fact`, each carrying `Benchmark`.

```tsx
<Band id="dalillar">
  <FactRow facts={[
    { label: S.overview.fact.unconnected,                       // «Ҳали уланмаган»
      value: fmtInt(totals.ulanmagan),                          // «1 012»
      basis: S.overview.fact.unconnectedBasis(
               fmtPctOf(totals.ulanmagan, totals.total, 1),     // «26,0%»
               fmtInt(totals.total)),                           // «3 886»
      benchmark: {
        label: S.overview.fact.unconnectedTarget(CONNECT_DEADLINE), // «мақсад 0 — 15.08.2026 гача»
        delta: uncDelta === null ? undefined
             : uncDelta === 0 ? S.overview.fact.unchanged
             : S.overview.fact.delta(`${fmtSigned(uncDelta)} ${S.ui.units.orgs}`),
        state: "below",
      } },
    { label: worst3Mixed ? S.overview.fact.worst3Mixed : S.overview.fact.worst3,
      value: fmtInt(worst3Unc),                                 // «761»
      basis: S.overview.fact.worst3Basis(
               fmtPctOf(worst3Unc, totals.ulanmagan, 1)),       // «75,2%»
      benchmark: {
        label: S.overview.fact.worst3Rest(`${fmtInt(restUnc)} ${S.ui.units.orgs}`),
        state: "neutral",
      } },
    { label: S.overview.fact.deregistered,                      // «Рўйхатдан чиқарилган»
      value: fmtInt(totals.ochirilgan),                         // «275»
      basis: S.overview.fact.deregisteredBasis(
               fmtPctOf(totals.ochirilgan, totals.total, 1),    // «7,1%»
               fmtInt(totals.total)),
      benchmark: {
        label: S.overview.fact.ceiling(fmtPct(ceiling, 1)),     // «…шифти 92,9%»
        state: "neutral",
      } },
  ]} />
</Band>
```

| Fact | Value | Denominator shown | Its own comparator | Provenance |
|---|---|---|---|---|
| Ҳали уланмаган | **1 012** | «3 886 ташкилотдан 26,0%» | «мақсад 0 — 15.08.2026 гача» (+ prior-snapshot delta when history ≥ 2) | `Totals.ulanmagan`; target from the ministry letter 04.08.2026 (`audit-data §5.3`) |
| Энг паст учта ҳудуд | **761** | «барча уланмаганларнинг 75,2% и» | «қолган рўйхатда 251 ташкилот» | Σ `ulanmagan` over `ranked.slice(0,3)` = 337 + 290 + 134; rest = 1 012 − 761 |
| Рўйхатдан чиқарилган | **275** | «3 886 ташкилотдан 7,1%, махражда қолади» | «шунинг учун кўрсаткич шифти 92,9%» | `Totals.ochirilgan`; ceiling = (3 886 − 275) ÷ 3 886 (`audit-data §6.7`) |

**Why fact 3 is not a footnote.** `totals.percent` keeps рўйхатдан чиқарилган in the denominator
(ARGOS's own formula), so the 100 % target printed in band 1 is arithmetically unreachable while 275
deregistered organisations exist. That is a *finding about the target on this screen*, not build
trivia, and putting it 1 200 px lower would repeat the "caveats as grey dust" failure
(`audit-zz §6`). It appears here **and** in the limits block.

**The label branch.** `overview.fact.worst3` says «ҳудуд». `ranked.slice(0,3)` can in principle
include «Республика муассасалари», which is not a region. When
`worst3.some(r => !isGeographicRegion(r.name))` is true the route uses
`overview.fact.worst3Mixed` («Рейтингнинг қуйи учта сатри») instead. On the committed data the
branch is false (Самарқанд, Фарғона, Жиззах).

**No alarm tone.** `Fact` has no `tone` prop and none is requested. The alarm budget for this route
is spent on the three `flag` rules in band 3.

**Empty / missing:**
* `totals.ulanmagan === 0` → fact 2's `basis` would divide by zero. Guard: when `totals.ulanmagan === 0`, facts 1 and 2 collapse to a single fact «Ҳали уланмаган 0» with `benchmark.state: "met"` and the row ships as a 2-tuple. `FactRowProps.facts` accepts 1, 2 or 3 items.
* `history.length < 2` → `delta` is `undefined` and the chip shows the target only. Never a fabricated `+`.
* `uncDelta === 0` → «аввалги ҳисоботдан ўзгармаган», no arrow, no sign (`num-20`).

**Must not contain:** cards, borders, accent dots, a fourth item, a figure band 1 already stated, a share without its denominator.

---

### BAND 3 — Қаерда

**Primitives:** `WhereBand` (client) wrapping `RankedList` (client) and `RegionMap` (client).

```tsx
const items: RankedItem[] = ranked.map((r, i) => ({
  name:      r.name,                                  // canonical Cyrillic key
  label:     regionLabel(r.name, lang),               // display only, never a key
  href:      `/hududlar/${regionSlug(r.name)}`,
  value:     r.percent,
  valueText: fmtPct(r.percent, 1),                    // «20,6%»
  countText: `${fmtInt(r.ulangan)} / ${fmtInt(r.total)}`,   // «99 / 481»
  rule:      { shtat: r.total, band: r.ulangan },   // no benchmark: target = 100 % = the rule
  flag:      i < 3,
  offMap:    !isGeographicRegion(r.name),
}));

const mapData: MapDatum[] = ranked
  .filter((r) => isGeographicRegion(r.name))
  .map((r) => ({
    name:  r.name,
    value: r.percent,
    lines: [
      `${S.overview.col.percent}: ${fmtPct(r.percent, 1)}`,
      `${S.status.ulangan}: ${fmtInt(r.ulangan)} / ${fmtInt(r.total)}`,
    ],
  }));

<Band id="qaerda">
  <WhereBand
    title={S.overview.whereTitle}
    hint={S.overview.whereHint}
    mapBelow={spreadPp(mapData.map((d) => d.value ?? 0)) < 15}      // 78,2 pp → false
    list={<RankedList id="qaerda-list" items={items}
            offMapHint={S.overview.republicHint} />}
    map={<RegionMap metric="ulanish" data={mapData} hrefBase="/hududlar/"
            metricLabel={S.overview.col.percent}
            breakLabels={breaksOf("ulanish").map((b) => fmtPct(b, 0))}
            ariaLabel={S.map.ariaConnection}
            describedById="qaerda-list" height={420} />}
  />
</Band>
```

**Rows, on the committed data** — all 15, worst-first, no scroller, no pagination:

| # | Ҳудуд | valueText | countText | flag | offMap |
|---|---|---|---|---|---|
| 1 | Самарқанд вилояти | 20,6% | 99 / 481 | ✓ | |
| 2 | Фарғона вилояти | 25,6% | 109 / 426 | ✓ | |
| 3 | Жиззах вилояти | 29,9% | 60 / 201 | ✓ | |
| 4 | Республика муассасалари | 43,0% | 34 / 79 | | ✓ |
| 5 | Қашқадарё вилояти | 70,7% | 234 / 331 | | |
| 6 | Навоий вилояти | 80,1% | 161 / 201 | | |
| 7 | Сурхондарё вилояти | 80,4% | 217 / 270 | | |
| 8 | Андижон вилояти | 85,3% | 250 / 293 | | |
| 9 | Бухоро вилояти | 85,9% | 225 / 262 | | |
| 10 | Қорақалпоғистон Республикаси | 86,5% | 224 / 259 | | |
| 11 | Хоразм вилояти | 87,1% | 162 / 186 | | |
| 12 | Сирдарё вилояти | 88,0% | 146 / 166 | | |
| 13 | Наманган вилояти | 88,8% | 237 / 267 | | |
| 14 | Тошкент вилояти | 92,9% | 274 / 295 | | |
| 15 | Тошкент шаҳри | 98,8% | 167 / 169 | | |

`axisMax` is left at its default `1`, so a full bar means 100 % and no `axisNote` is required.
Each row draws the **same instrument** as band 1 at `md` size — `shtat = total`, `band = ulangan`,
benchmark at 100 %.

**Map.** `metric="ulanish"` → absolute regime, frozen breaks 20 / 40 / 60 / 80 (`lib/scales.ts`).
Observed spread 98,8 − 20,6 = **78,2 pp**, far above 15, so `mapBelow` computes `false` and the map
sits beside the list at ≥ 1024 px. 14 polygons; «Республика муассасалари» is excluded from the map
and stays in the list with `offMapHint` — the string `overview.republicHint` that exists today and
is never rendered (defect 12, unused data 12). The Тошкент шаҳри enclave marker is retained and
coloured by the same `classOf()` as the polygons.

Class occupancy on the committed data: class 1 (< 20 %) **empty**, class 2 Самарқанд/Фарғона/Жиззах,
class 3 (40–60 %) **empty for geographic regions**, class 4 Қашқадарё, class 5 the remaining ten.
The `RampKey` still prints all five swatches and all four break values: the breaks are frozen per
metric and must not be re-fitted to make the picture busier (`enc-18`).

**Tooltip discipline.** Two lines only, and both figures appear in the ranked list row beside it.
Уланмаган per region is deliberately **not** in the tooltip — it lives in the table (band 4), fact 2
and the order sentence, so no number exists only on hover.

**Benchmark shown beside each figure:** the 100 % rule drawn on every row's `md` rule, plus the rank
number itself (position out of 15), plus the ramp key's four break values on the map.

**Empty / missing:**
* `regions.length === 0` → the whole `WhereBand` is replaced by `<EmptyState kind="not-yet" message={S.overview.emptyRegions} minHeight={480} />`. The height is reserved so the page does not reflow.
* `mapData.length === 0` (all groups non-geographic) → pass `map={undefined}`; `WhereBand` renders the list full width. No empty map box.
* A region with `total === 0` → `value: null`, `valueText: "—"`, `rule: null`; it sorts last in the ranked list and renders a hatched polygon (`HATCH_EDGE`) on the map. Never `0`, never a dropped row.
* GeoJSON not yet fetched → `RegionMap` reserves 420 px and shows the empty bordered box with `S.ui.map.loading`; never a spinner, never a collapsed box.

**Must not contain:** an inner scroller, the same ranking restated as a strip of cards, a
non-geographic group inside the map, any figure available only on hover.

---

### BAND 4 — Тафсилот

Three groups, 24 px apart, inside one `Band` (48 px from band 3).

#### 4a — `Panel` + `DataTable` — «Ҳудудлар кесими»

```tsx
const columns: DataColumn[] = [
  { key: "region",  header: S.overview.col.region },                                   // Ҳудуд
  { key: "total",   header: S.overview.col.total,        unit: S.ui.units.orgs },
  { key: "ulangan", header: S.status.ulangan,            unit: S.ui.units.orgs },
  { key: "percent", header: S.overview.col.percent,      unit: "%",
    hint: S.overview.col.percentHint },
  { key: "left",    header: S.status.ulanmagan,          unit: S.ui.units.orgs },
  { key: "deleted", header: S.overview.col.deregistered, unit: S.ui.units.orgs },
];

const rows: DataRow[] = ranked.map((r, i) => ({
  key: r.name,
  flag: i < 3,
  cells: [
    cellLink(regionLabel(r.name, lang), `/hududlar/${regionSlug(r.name)}`),
    cellNum(r.total,   fmtInt(r.total)),
    cellNum(r.ulangan, fmtInt(r.ulangan)),
    cellRule({ sort: r.percent, text: fmtPct(r.percent, 1),
               shtat: r.total, band: r.ulangan }),
    cellNum(r.ulanmagan,  fmtInt(r.ulanmagan)),
    cellNum(r.ochirilgan, fmtInt(r.ochirilgan), { tone: "ink-2" }),
  ],
}));

// STORED totals — never a client re-sum. This guarantee exists today
// (ConnectionRegionTable.tsx:9-15) and must survive verbatim, comment included.
const total: TotalRow = { label: S.ui.units.totalRow, cells: [
  cellNum(totals.total,   fmtInt(totals.total)),
  cellNum(totals.ulangan, fmtInt(totals.ulangan)),
  cellRule({ sort: totals.percent, text: fmtPct(totals.percent, 1),
             shtat: totals.total, band: totals.ulangan }),
  cellNum(totals.ulanmagan,  fmtInt(totals.ulanmagan)),
  cellNum(totals.ochirilgan, fmtInt(totals.ochirilgan)),
]};

<Panel title={S.overview.tableTitle} hint={S.overview.tableHint} titleAs="h3"
       note={<Note variant="source" title={S.ui.note.source}
                   items={[S.overview.note.method, S.overview.note.totals]} />}>
  <DataTable
    id="hududlar-jadvali"
    caption={S.overview.tableCaption}
    columns={columns}
    rows={rows}
    total={total}
    defaultSort={{ column: 3, direction: "asc" }}
    density="regular"
    // NO ruleColumn: Band 3 ranks these same 15 groups on this same metric with an md rule
    // per row (00 §3). The rate here is a numeral; the shape is upstairs.
  />
</Panel>
```

| Column | Unit in header | Value | Kind |
|---|---|---|---|
| Ҳудуд | — | `regionLabel(name, lang)`, links to `/hududlar/[slug]` | `link` |
| Жами ташкилот | ташкилот | `RegionStat.total` | `num` |
| Уланган | ташкилот | `RegionStat.ulangan` | `num` |
| Уланиш, % | % | `RegionStat.percent`, 1 decimal down the whole column | `rule` (the only `sm` rule on the page) |
| Уланмаган | ташкилот | `RegionStat.ulanmagan` | `num` |
| Рўйхатдан чиқарилган | ташкилот | `RegionStat.ochirilgan`, `tone: "ink-2"` | `num` |

* **15 rows ≤ 25** → no `collapse`, no `filter`, no pagination, no inner scroller. The whole table pastes into Word.
* **ЖАМИ, not РЕСПУБЛИКА.** The glossary reserves «РЕСПУБЛИКА» for the national row, but this table contains a *row* called «Республика муассасалари». A total row labelled «РЕСПУБЛИКА» fourteen rows below it is a collision. `S.ui.units.totalRow` = «ЖАМИ» / «ИТОГО», and the reason is this sentence.
* **Derived columns kept.** `%` and `Уланмаган` are arithmetic on the others (`audit-route-overview §4.15`) but they are the two columns the reader actually reads and the two the export must carry. They stay, and the derivation is stated in the source note rather than hidden.
* **No column is dropped at any width.** Below 1024 px the table scrolls inside `.scroll-x` with «Ҳудуд» frozen.
* `Уланиш, %` header carries `hint` = «Уланган ÷ жами; рўйхатдан чиқарилганлар махражда қолади» as a `title` on the sort button.

**Source note (rendered directly beneath the panel, `body` / `ink-2`):**
1. «Уланиш даражаси = уланган ÷ жами, ARGOS формуласи бўйича; рўйхатдан чиқарилган ташкилотлар махражда қолади.»
2. «ЖАМИ сатри сақланган миллий йиғиндини кўрсатади — жадвал қайта ҳисобламайди.»

**Empty / missing:** `regions.length === 0` → the panel is not rendered at all (there is nothing to
tabulate); band 3's `EmptyState` already says why. A `RegionStat` with `total === 0` renders
`cellNone()` in the percent column: `—`, sorted last in both directions.

#### 4b — «Бошқа икки ҳисобот» — the two cross-dataset entry points

No panel. Facts are grouped by whitespace (`att-21`); a card here would make two foreign datasets
look like part of the connection table.

```tsx
<SectionHead id="boshqa-h" title={S.overview.crossTitle} hint={S.overview.crossHint} />

<FactRow facts={[
  { label: S.overview.cross.zeroLabel,                       // «0% да турган ташкилотлар»
    value: fmtInt(completion.overall.zeroCount),             // «343»
    basis: S.overview.cross.zeroBasis(
             fmtPctOf(completion.overall.zeroCount, completion.overall.orgCount, 1), // «19,9%»
             fmtInt(completion.overall.orgCount),            // «1 721»
             fmtDate(completion.date)),                      // «24.07.2026»
    benchmark: { label: S.overview.cross.zeroTarget(COMPLETION_DEADLINE), state: "below" } },
  { label: S.overview.cross.pensionLabel,   // «Пенсия ёшида ва унга шу йил етадиганлар»
    value: fmtInt(pm.exposed),                               // «93 709»
    basis: S.overview.cross.pensionBasis(
             fmtPct(pm.exposedShare, 1),                     // «13,6%»
             fmtInt(kadrlar.overall.total),                  // «689 089»
             fmtDate(kadrlar.date)),                         // «06.08.2026»
    benchmark: { label: S.overview.cross.pensionSplit(
             fmtInt(kadrlar.overall.pensionWorking),         // «79 596»
             fmtInt(kadrlar.overall.reaching)) } },          // «14 113»
]} />

<DrilldownRow links={[
  { label: S.overview.link.completion, href: "/toldirilish", hint: S.overview.link.completionHint },
  { label: S.overview.link.pension,    href: "/pensiya",     hint: S.overview.link.pensionHint },
]} />
```

**Every date, population and source is inside the same component as its figure**, in the `basis`
line — which is exactly what floors 19, 21 and 27 require and what defect 13 (three unrelated
populations adjacent with no reconciliation) breaks today.

| Fact | Value | Basis line printed under it | Comparator |
|---|---|---|---|
| 0% да турган ташкилотлар | **343** | «1 721 ташкилотдан 19,9% · 24.07.2026 ҳолатига · маълумотлар тўлиқлиги ҳисоботи» | «мақсад 0 — 15.09.2026 гача» |
| Пенсия ёшида ва унга шу йил етадиганлар | **93 709** | «689 089 ходимдан 13,6% · 06.08.2026 ҳолатига · HRM ARGOS кадрлар ҳисоботи» | «пенсия ёшида ишлаётган 79 596 · шу йил етадиган 14 113» |

**Deliberate omission: the 48,9 % completion average is not on this screen.** `overall.avg` is an
*unweighted mean of organisations* — a 12-person clinic weighs the same as a 2 000-bed hospital
(`audit-data §6.2`). Presented without that sentence it is a trap, and this route has no room for
the sentence. `343 / 1 721` is the same story told with a number that cannot mislead, and
`/toldirilish` carries the mean with its own label. The audit's protection item 11 asks for "at
least one honest headline figure each"; this is it.

**Seed badges.** If `completionSeed` or `kadrlarSeed` is true, a `<SeedBadge label={S.ui.seed} />`
renders inline at the end of that fact's `basis` line. Both are true on the committed data.

**Empty / missing:**
* `completion.overall.orgCount === 0` → replace fact 1 with `<EmptyState kind="not-yet" message={S.overview.cross.zeroEmpty} minHeight={120} />`; keep the `/toldirilish` link.
* `kadrlar.overall.total === 0` → same treatment with `S.overview.cross.pensionEmpty`; keep the `/pensiya` link. `pensionMetrics` is divide-by-zero safe and returns 0 shares, but a 0 % share must not be printed as a fact.
* `kadrlar.regions` is `[]` on the committed seed — irrelevant here; this route uses the national row only and never claims a regional pension cut.

#### 4c — «Бу маълумот нимани кўрсатмайди» (closes band 4)

```tsx
<Note variant="limits" title={S.ui.note.limits} items={[
  S.overview.limits.formula(fmtInt(totals.ochirilgan), fmtPct(ceiling, 1)),
  S.overview.limits.notWorking,
  ...(history.length < 2 ? [S.overview.limits.oneReport] : []),
  S.overview.limits.legalEntity(fmtInt(totals.total)),
]} />
```

Four items maximum, each naming the **consequence for the reading**:

1. «100% мақсади ARGOS формуласи билан эришиб бўлмайди: рўйхатдан чиқарилган 275 ташкилот махражда қолгани учун шифт 92,9%.»
2. «Уланиш — тизимга уланганлик, ундан фойдаланиш эмас: уланган ташкилотнинг ходим маълумотлари бўш бўлиши мумкин.»
3. *(only when `history.length < 2`)* «Битта ҳисобот санаси бор: бу саҳифа ўсиш ёки тўхташ ҳақида ҳеч нима демайди.»
4. «3 886 — юридик шахс мақомидаги ташкилотлар; филиал ва бўлинмалар алоҳида саналмайди, шунинг учун бу сон ходимлар сони билан таққосланмайди.»

Item 4 is the replacement for `kpi.totalHint` («Юридик мақомга эга»), a three-word fragment carrying
the most consequential caveat on the current landing page.

**Must not contain:** a footnote marker inside a data cell, a caveat below `micro`, a chart title
rendered inside a canvas.

---

### BAND 5 — Топшириқ

**Primitive:** `OrderBand` (dual; renders the client `ExportButton` as a child).

```tsx
const worst3Names = worst3
  .map((r) => `${regionLabel(r.name, lang)} (${fmtInt(r.ulanmagan)})`)
  .join(", ");                                   // punctuation only — no Cyrillic literal

<Band id="topshiriq">
  <OrderBand
    title={S.overview.orderTitle}
    order={S.overview.order(
      worst3Names,                                         // «Самарқанд (337), Фарғона (290), Жиззах (134)»
      fmtPctOf(worst3Unc, totals.ulanmagan, 1),            // «75,2%»
      CONNECT_DEADLINE)}                                   // «15.08.2026»
    deadline={{ label: S.overview.orderDeadline, date: CONNECT_DEADLINE, state: "below" }}
    export={{
      filename: `HRM_ulanish_hududlar_${snapshot.date}`,
      sheet:    S.overview.exportSheet,
      columns:  columns.map((c) => c.header),
      rows: [
        ...ranked.map((r) => [
          regionLabel(r.name, lang), r.total, r.ulangan,
          toPct(r.percent), r.ulanmagan, r.ochirilgan,
        ]),
        [S.ui.units.totalRow, totals.total, totals.ulangan,
         toPct(totals.percent), totals.ulanmagan, totals.ochirilgan],
      ],
      widths: [34, 14, 10, 11, 12, 22],
      label: S.ui.export.label,
    }}
    links={[
      { label: S.overview.link.unconnected, href: "/ulanmaganlar",
        hint: S.overview.link.unconnectedHint(fmtInt(totals.ulanmagan)) },
      { label: S.overview.link.trend, href: "/trend",
        hint: history.length < 2
              ? S.overview.link.trendSingle
              : S.overview.link.trendHint(fmtInt(history.length)) },
    ]}
  />
</Band>
```

| Slot | Value | Derivation |
|---|---|---|
| order sentence | «Самарқанд (337), Фарғона (290), Жиззах (134) — уланмаганларнинг 75,2% и шу учтада; 15.08.2026 гача улаш режаси талаб қилинсин.» | names + `ulanmagan` from `ranked.slice(0,3)`; share = 761 ÷ 1 012 |
| deadline | «Уланиш мақсади: 15.08.2026» | the documented ministry target, `state: "below"` because `percent < 1` |
| export | 6 columns × 15 rows + ЖАМИ, identical to the on-screen table | on-screen truth = exported truth |
| link 1 | «Уланмаган ташкилотлар рўйхати» — «1 012 ташкилот — номи, СТИРи ва ҳудуди» | the hint deliberately does **not** promise раҳбар/телефон: only 5,7 % of unconnected organisations carry a contact (`audit-data §6.4`) |
| link 2 | «Динамика» — «Ҳозирча битта ҳисобот — ўзгариш ҳисобланмайди» today | `getHistory().length` |

`CONNECT_DEADLINE = "15.08.2026"` and `COMPLETION_DEADLINE = "15.09.2026"` are module constants in
`app/page.tsx` with a comment citing the ministry letter of 04.08.2026. They are dates, not
translated strings, so they live in the route rather than the dictionary.

**Empty / missing:**
* `totals.ulanmagan === 0` → the order sentence branches to `S.overview.orderDone(fmtDate(snapshot.date))` — «02.07.2026 ҳолатига уланмаган ташкилот қолмади; рўйхатдан чиқарилганлар бўйича қарор талаб қилинади.» The export and the links stay.
* `regions.length === 0` → the order block renders the deadline, the links and no `order` sentence. Never a fabricated name.

**Must not contain:** a fabricated target, a rate with no absolute count, a decorative link grid
(two links, not five).

---

## 4. THE CONCLUSION LINE

The sentence is **computed**, never written (D5). It is a function in `lib/i18n/uz.ts` taking
already-formatted strings, mirroring the existing `region.rankOf` pattern.

### 4.1 The sentence on the committed data

**Uzbek Cyrillic (default):**

> **3 886 ташкилотдан 1 012 таси ҳали уланмаган: уланиш 66,9% — 15.08.2026 даги 100% мақсаддан 33,1 фоиз пункти паст.**

**Russian:**

> **Из 3 886 организаций 1 012 ещё не подключены: уровень подключения 66,9% — на 33,1 процентного пункта ниже цели 100% к 15.08.2026.**

It is a finding, not a label: it names what remains undone (1 012 organisations), the level (66,9 %),
and the comparison (a dated legal target and the signed distance to it). 16 words in Uzbek, 20 in
Russian — inside the ≤ 20-word band-1 budget and the ≤ 25-word i18n build gate. Every figure in it
traces to `Totals` and to the ministry letter of 04.08.2026.

### 4.2 The template and its branches

```ts
// lib/i18n/uz.ts — overview namespace
finding: (total: string, unconnected: string, pct: string, gapPp: string, date: string) =>
  `${total} ташкилотдан ${unconnected} таси ҳали уланмаган: уланиш ${pct} — ` +
  `${date} даги 100% мақсаддан ${gapPp} фоиз пункти паст.`,

findingCeiling: (total: string, connected: string, pct: string, deregistered: string) =>
  `Уланмаган ташкилот қолмади: ${total} дан ${connected} таси уланган — ${pct}; ` +
  `қолган ${deregistered} таси рўйхатдан чиқарилган, шунинг учун кўрсаткич шу ерда тўхтайди.`,

findingMet: (total: string, date: string) =>
  `Барча ${total} ташкилот уланган — ${date} мақсади бажарилди.`,
```

```ts
// lib/i18n/ru.ts
finding: (total, unconnected, pct, gapPp, date) =>
  `Из ${total} организаций ${unconnected} ещё не подключены: уровень подключения ${pct} — ` +
  `на ${gapPp} процентного пункта ниже цели 100% к ${date}.`,

findingCeiling: (total, connected, pct, deregistered) =>
  `Неподключённых организаций не осталось: из ${total} подключены ${connected} — ${pct}; ` +
  `остальные ${deregistered} сняты с учёта, поэтому показатель здесь останавливается.`,

findingMet: (total, date) =>
  `Все ${total} организаций подключены — цель к ${date} выполнена.`,
```

### 4.3 Branch selection — the exact rule

```tsx
const finding =
  totals.percent >= 1
    ? S.overview.findingMet(fmtInt(totals.total), CONNECT_DEADLINE)
  : totals.ulanmagan === 0
    ? S.overview.findingCeiling(
        fmtInt(totals.total), fmtInt(totals.ulangan),
        fmtPct(totals.percent, 1), fmtInt(totals.ochirilgan))
  : S.overview.finding(
        fmtInt(totals.total), fmtInt(totals.ulanmagan),
        fmtPct(totals.percent, 1), fmtPp(gapPp, 1), CONNECT_DEADLINE);
```

| Condition | Branch | Why it exists |
|---|---|---|
| `totals.percent >= 1` | `findingMet` | The target is met; the default sentence would print «0 фоиз пункти паст», which is not a finding. |
| `totals.ulanmagan === 0 && totals.percent < 1` | `findingCeiling` | Reachable and important: Хоразм already has `ulanmagan: 0`. The default sentence would say «0 таси ҳали уланмаган … мақсаддан 12,9 фоиз пункти паст», implying work that does not exist. The ceiling branch says the true thing: the residue is deregistered organisations and the indicator stops there. |
| otherwise | `finding` | The normal case. |

No threshold is applied to `gapPp` itself: the value is a *distance to a target*, not a change
between two snapshots, so `isNearlyUnchanged()` does not apply and no «деярли ўзгармаган» form is
needed. The only place `isNearlyUnchanged` is relevant on this route is the optional prior-snapshot
delta in band 2, which is a **count** of organisations — there the rule is exact: `delta === 0`
renders «аввалги ҳисоботдан ўзгармаган» with no sign and no arrow.

### 4.4 The idiom that was rejected

«Ҳар уч ташкилотдан бири ҳали уланмаган» reads better and is **false**: 1 287 ÷ 3 886 = 33,12 %,
which is below one third, and 1 012 ÷ 3 886 = 26,0 %, which is closer to one in four. The
`pensionMetrics.nearly` precedent in this repo (a share below `1/oneIn` must be prefixed «деярли»)
is the house rule for that class of claim. Rather than spend three words on a hedge, the sentence
states the count.

---

## 5. COPY TABLE

Namespaced per the contract. `lib/i18n/uz.ts` is the source of truth; `ru.ts` mirrors the shape
exactly (`satisfies Strings`). **All of `overview.*` is rewritten** — the old namespace is deleted,
not amended. `NEW` = the key does not exist today · `REPL` = the key exists and its text changes ·
`KEEP` = text unchanged.

Terminology applied throughout (`audit-i18n §5`): **уланган / уланмаган / рўйхатдан чиқарилган** —
never «ўчирилган», which reads as "we deleted it"; **уланиш даражаси, %**; **маълумотлар
тўлиқлиги** for the `/toldirilish` dataset, never «тўлдирилиш», so it cannot be confused with a
filled *post*; **фоиз пункти**, never «фоиз банди»; **ташкилот**, with «муассаса» reserved for
«Республика муассасалари»; **HRM ARGOS** in Latin; **ЖАМИ** for this table's total row (§3 4a).
Region names never come from the dictionary — `regionLabel(name, lang)`.

All function arguments arrive **already formatted** by `lib/format.ts` (the `audit-i18n §1.6` rule:
strings whenever the value carries locale formatting). No key takes a raw `number`.

### 5.1 `overview.*`

| # | Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|---|
| 1 | `h1` REPL | Қайси ҳудудлар ҳали уланмаган? | Какие регионы ещё не подключены? | Band 0 `PageHead.title` (`<h1>`) |
| 2 | `source` NEW | HRM ARGOS уланиш ҳисоботи | Отчёт о подключении HRM ARGOS | Band 0 `SourceStamp.source` |
| 3 | `finding(total, unconnected, pct, gapPp, date)` NEW | `${total} ташкилотдан ${unconnected} таси ҳали уланмаган: уланиш ${pct} — ${date} даги 100% мақсаддан ${gapPp} фоиз пункти паст.` | `Из ${total} организаций ${unconnected} ещё не подключены: уровень подключения ${pct} — на ${gapPp} процентного пункта ниже цели 100% к ${date}.` | Band 1 `Verdict.sentence`, default branch (§4.2) |
| 4 | `findingCeiling(total, connected, pct, deregistered)` NEW | `Уланмаган ташкилот қолмади: ${total} дан ${connected} таси уланган — ${pct}; қолган ${deregistered} таси рўйхатдан чиқарилган, шунинг учун кўрсаткич шу ерда тўхтайди.` | `Неподключённых организаций не осталось: из ${total} подключены ${connected} — ${pct}; остальные ${deregistered} сняты с учёта, поэтому показатель здесь останавливается.` | Band 1, `ulanmagan === 0` branch |
| 5 | `findingMet(total, date)` NEW | `Барча ${total} ташкилот уланган — ${date} мақсади бажарилди.` | `Все ${total} организаций подключены — цель к ${date} выполнена.` | Band 1, `percent >= 1` branch |
| 6 | `ofOrgs(n)` NEW | `${n} ташкилотдан` | `из ${n} организаций` | Band 1 `Verdict.denominator` |
| 7 | `ruleTarget` **CUT** | — | — | Was `ShtatRule.benchmarkLabel` on the `xl` rule. Deleted with the marker: at 100 % the marker is the 100 % rule (00 §3), and the dated target is already spelled out in `finding` and in `order`/`deadlineLabel`. |
| 8 | `ruleCounts(connected, unconnected, deregistered)` NEW | `уланган ${connected} · уланмаган ${unconnected} · рўйхатдан чиқарилган ${deregistered}` | `подключено ${connected} · не подключено ${unconnected} · снято с учёта ${deregistered}` | `ShtatRule.countsText` — the line that stops the unpainted 1 287 being anonymous |
| 9 | `emptyTotals` NEW | Уланиш ҳисоботида ташкилотлар сони нол — ҳисобот ҳали юкланмаган. | В отчёте о подключении ноль организаций — отчёт ещё не загружен. | Band 1 `EmptyState.message`, `totals.total === 0` |
| 10 | `fact.unconnected` NEW | Ҳали уланмаган | Ещё не подключены | Band 2 fact 1 label |
| 11 | `fact.unconnectedBasis(pct, total)` NEW | `${total} ташкилотдан ${pct}` | `${pct} из ${total} организаций` | Band 2 fact 1 `basis` |
| 12 | `fact.unconnectedTarget(date)` NEW | `мақсад 0 — ${date} гача` | `цель 0 — до ${date}` | Band 2 fact 1 `benchmark.label` |
| 13 | `fact.unchanged` NEW | аввалги ҳисоботдан ўзгармаган | без изменений к предыдущему отчёту | Band 2 fact 1 `benchmark.delta`, `uncDelta === 0` |
| 14 | `fact.delta(v)` NEW | `аввалги ҳисоботдан ${v}` | `к предыдущему отчёту ${v}` | Band 2 fact 1 `benchmark.delta`, `history.length ≥ 2` |
| 15 | `fact.worst3` NEW | Энг паст учта ҳудуд | Три региона с самым низким уровнем | Band 2 fact 2 label, default |
| 16 | `fact.worst3Mixed` NEW | Рейтингнинг қуйи учта сатри | Три нижние строки рейтинга | Band 2 fact 2 label when `worst3Mixed` |
| 17 | `fact.worst3Basis(pct)` NEW | `барча уланмаганларнинг ${pct} и` | `${pct} всех неподключённых` | Band 2 fact 2 `basis` |
| 18 | `fact.worst3Rest(n)` NEW | `қолган рўйхатда ${n}` | `в остальном списке ${n}` | Band 2 fact 2 `benchmark.label` |
| 19 | `fact.deregistered` NEW | Рўйхатдан чиқарилган | Снято с учёта | Band 2 fact 3 label |
| 20 | `fact.deregisteredBasis(pct, total)` NEW | `${total} ташкилотдан ${pct}, махражда қолади` | `${pct} из ${total} организаций, остаются в знаменателе` | Band 2 fact 3 `basis` |
| 21 | `fact.ceiling(pct)` NEW | `шунинг учун кўрсаткич шифти ${pct}` | `поэтому потолок показателя ${pct}` | Band 2 fact 3 `benchmark.label` |
| 22 | `whereTitle` REPL | Қаерда — уланиш даражаси, энг пастдан | Где — уровень подключения, от самого низкого | Band 3 `WhereBand.title` (`<h2>`) |
| 23 | `whereHint` REPL | Барча 15 сатр кўринади; энг паст учтаси белгиланган | Видны все 15 строк; три самые низкие отмечены | Band 3 `WhereBand.hint` |
| 24 | `republicHint` KEEP | Ҳудудий эмас — марказий тобе муассасалар | Не региональные — учреждения центрального подчинения | `RankedList.offMapHint` — written in `uz.ts` today and never rendered (defect 12) |
| 25 | `emptyRegions` NEW | Ҳудудлар кесими ҳали юкланмаган: уланиш ҳисоботида ҳудуд сатрлари йўқ. | Разрез по регионам ещё не загружен: в отчёте о подключении нет строк регионов. | Band 3 `EmptyState.message`, `regions.length === 0` |
| 26 | `tableTitle` REPL | Ҳудудлар кесими | Разрез по регионам | Band 4a `Panel.title` (`h3`) |
| 27 | `tableHint` REPL | Ҳар бир сатр — битта ҳудуд; барча сонлар ташкилот сонида | Каждая строка — один регион; все числа — в организациях | Band 4a `Panel.hint` |
| 28 | `tableCaption` NEW | Ҳудудлар бўйича уланиш ҳолати | Состояние подключения по регионам | `<caption>`; `DataTable` appends the row count and the applied sort |
| 29 | `col.region` KEEP | Ҳудуд | Регион | Table header, column 1 |
| 30 | `col.total` REPL | Жами ташкилот | Всего организаций | Table header, column 2 (was the ambiguous «Жами») |
| 31 | `col.percent` KEEP | Уланиш, % | Подключение, % | Table header column 4; map tooltip line 1; `RegionMap.metricLabel` |
| 32 | `col.percentHint` NEW | Уланган ÷ жами; рўйхатдан чиқарилганлар махражда қолади | Подключено ÷ всего; снятые с учёта остаются в знаменателе | `title` on the column-4 sort button |
| 33 | `col.deregistered` NEW | Рўйхатдан чиқарилган | Снято с учёта | Table header, column 6 |
| 34 | `totalRow` **→ `ui.units.totalRow`** (manifest §3.4) | ЖАМИ | ИТОГО | `TotalRow.label`, and the last row of the export (§3 4a: not «РЕСПУБЛИКА») |
| 35 | `note.method` NEW | Уланиш даражаси = уланган ÷ жами, ARGOS формуласи бўйича; рўйхатдан чиқарилган ташкилотлар махражда қолади. | Уровень подключения = подключено ÷ всего, по формуле ARGOS; снятые с учёта организации остаются в знаменателе. | Band 4a source note, item 1 |
| 36 | `note.totals` NEW | ЖАМИ сатри сақланган миллий йиғиндини кўрсатади — жадвал қайта ҳисобламайди. | Строка ИТОГО показывает сохранённый национальный итог — таблица его не пересчитывает. | Band 4a source note, item 2 |
| 37 | `crossTitle` NEW | Бошқа икки ҳисобот | Два других отчёта | Band 4b `SectionHead.title` (`h3`) |
| 38 | `crossHint` NEW | Бошқа сана, бошқа популяция — бу сонлар уланиш сонларига қўшилмайди | Другая дата, другая совокупность — эти числа не складываются с числами подключения | Band 4b `SectionHead.hint` (defect 13) |
| 39 | `cross.zeroLabel` NEW | 0% да турган ташкилотлар | Организации на 0% | Band 4b fact 1 label |
| 40 | `cross.zeroBasis(pct, orgs, date)` NEW | `${orgs} ташкилотдан ${pct} · ${date} ҳолатига · маълумотлар тўлиқлиги ҳисоботи` | `${pct} из ${orgs} организаций · на ${date} · отчёт о полноте данных` | Band 4b fact 1 `basis` — date, population and source inside the figure's own component |
| 41 | `cross.zeroTarget(date)` NEW | `мақсад 0 — ${date} гача` | `цель 0 — до ${date}` | Band 4b fact 1 `benchmark.label` |
| 42 | `cross.zeroEmpty` NEW | Маълумотлар тўлиқлиги ҳисоботи ҳали юкланмаган. | Отчёт о полноте данных ещё не загружен. | Band 4b fact 1 `EmptyState.message` |
| 43 | `cross.pensionLabel` NEW | Пенсия ёшида ва унга шу йил етадиганлар | В пенсионном возрасте и достигающие его в этом году | Band 4b fact 2 label |
| 44 | `cross.pensionBasis(pct, staff, date)` NEW | `${staff} ходимдан ${pct} · ${date} ҳолатига · HRM ARGOS кадрлар ҳисоботи` | `${pct} из ${staff} работников · на ${date} · кадровый отчёт HRM ARGOS` | Band 4b fact 2 `basis` |
| 45 | `cross.pensionSplit(working, reaching)` NEW | `пенсия ёшида ишлаётган ${working} · шу йил етадиган ${reaching}` | `в пенсионном возрасте работают ${working} · достигнут в этом году ${reaching}` | Band 4b fact 2 `benchmark.label` |
| 46 | `cross.pensionEmpty` NEW | Кадрлар ҳисоботи ҳали юкланмаган. | Кадровый отчёт ещё не загружен. | Band 4b fact 2 `EmptyState.message` |
| 47 | `link.completion` NEW | Маълумотлар тўлиқлиги | Полнота данных | Band 4b `DrilldownRow` → `/toldirilish` |
| 48 | `link.completionHint` NEW | ҳар бир ташкилот бўйича тўлиқлик даражаси ва 0% рўйхати | уровень полноты по каждой организации и список на 0% | Band 4b link hint |
| 49 | `link.pension` NEW | Пенсия ёши ва алмашинув эҳтиёжи | Пенсионный возраст и потребность в замещении | Band 4b `DrilldownRow` → `/pensiya` |
| 50 | `link.pensionHint` NEW | ёш таркиби, 5 ва 10 йиллик прогноз | возрастная структура, прогноз на 5 и 10 лет | Band 4b link hint |
| 51 | `limits.formula(deregistered, ceiling)` NEW | `100% мақсади ARGOS формуласи билан эришиб бўлмайди: рўйхатдан чиқарилган ${deregistered} ташкилот махражда қолгани учун шифт ${ceiling}.` | `Цель 100% недостижима по формуле ARGOS: ${deregistered} снятых с учёта организаций остаются в знаменателе, поэтому потолок ${ceiling}.` | Band 4c limits item 1 |
| 52 | `limits.notWorking` NEW | Уланиш — тизимга уланганлик, ундан фойдаланиш эмас: уланган ташкилотнинг ходим маълумотлари бўш бўлиши мумкин. | Подключение — это факт подключения к системе, а не работа в ней: у подключённой организации данные сотрудников могут быть пустыми. | Band 4c limits item 2 |
| 53 | `limits.oneReport` NEW | Битта ҳисобот санаси бор: бу саҳифа ўсиш ёки тўхташ ҳақида ҳеч нима демайди. | Есть только одна дата отчёта: эта страница ничего не говорит о росте или остановке. | Band 4c limits item 3, **only when `history.length < 2`** |
| 54 | `limits.legalEntity(total)` NEW | `${total} — юридик шахс мақомидаги ташкилотлар; филиал ва бўлинмалар алоҳида саналмайди, шунинг учун бу сон ходимлар сони билан таққосланмайди.` | `${total} — организации со статусом юридического лица; филиалы и подразделения отдельно не считаются, поэтому это число не сопоставимо с числом сотрудников.` | Band 4c limits item 4 — the replacement for `kpi.totalHint` |
| 55 | `orderTitle` NEW | Топшириқ | Поручение | Band 5 `OrderBand.title` (`<h2>`) |
| 56 | `order(names, pct, date)` NEW | `${names} — уланмаганларнинг ${pct} и шу учтада; ${date} гача улаш режаси талаб қилинсин.` | `${names} — на эти три приходится ${pct} всех неподключённых; потребовать план подключения до ${date}.` | Band 5 `OrderBand.order`; `names` is built in the route from `regionLabel` + counts, punctuation only |
| 57 | `orderDone(date)` NEW | `${date} ҳолатига уланмаган ташкилот қолмади; рўйхатдан чиқарилганлар бўйича қарор талаб қилинади.` | `На ${date} неподключённых организаций не осталось; требуется решение по снятым с учёта.` | Band 5, `totals.ulanmagan === 0` |
| 58 | `orderDeadline` NEW | Уланиш мақсади | Цель по подключению | Band 5 `OrderBand.deadline.label`; the component joins it with the date: «Уланиш мақсади: 15.08.2026» |
| 59 | `exportSheet` REPL | Уланиш | Подключение | xlsx sheet name (was `regionTableSheet`) |
| 60 | `link.unconnected` REPL | Уланмаган ташкилотлар рўйхати | Список неподключённых организаций | Band 5 `DrilldownRow` → `/ulanmaganlar` |
| 61 | `link.unconnectedHint(n)` NEW | `${n} ташкилот — номи, СТИРи ва ҳудуди` | `${n} организаций — название, ИНН и регион` | Band 5 link hint. It promises **only** these three fields: 5,7 % of unconnected organisations carry a раҳбар or a phone (`audit-data §6.4`) |
| 62 | `link.trend` REPL | Динамика | Динамика | Band 5 `DrilldownRow` → `/trend` |
| 63 | `link.trendHint(n)` NEW | `${n} ҳисобот санаси — уланиш даражасининг ўзгариши` | `${n} дат отчётов — изменение уровня подключения` | Band 5 link hint, `history.length ≥ 2` |
| 64 | `link.trendSingle` NEW | Ҳозирча битта ҳисобот — ўзгариш ҳисобланмайди | Пока один отчёт — изменение не рассчитывается | Band 5 link hint, `history.length < 2` (true today) |

**64 keys.** Every string named in §2, §3 and §4 of this document is in the table above or in §5.2 /
§5.3 below; nothing else is rendered on this route.

### 5.2 Keys requested outside this namespace

| Key | Uzbek Cyrillic | Russian | Note |
|---|---|---|---|
| `ui.rule.altCount(total, unit, filled, filledPct, rest, restPct)` NEW | `Жами ${total} ${unit}; шундан ${filled} — ${filledPct}; қолган ${rest} — ${restPct}.` | `Всего ${total} ${unit}; из них ${filled} — ${filledPct}; остальные ${rest} — ${restPct}.` | `foundation-i18n`. `ui.rule.alt(...)` is worded in ставка («Штат … Банд … Бўш») and would state a false unit on a count of organisations, so §3 ships the `xl` rule **without** `alt`. When this key lands the route passes it: «Жами 3 886 ташкилот; шундан 2 599 — 66,9%; қолган 1 287 — 33,1%.» + `ui.rule.target`. |
| `status.ochirilgan` REPL | Рўйхатдан чиқарилган | Снято с учёта | Glossary fix (`audit-i18n §5`): «Тизимдан ўчирилган» / «Удалено из системы» implies *we* deleted it. This route does not consume the key — it uses `overview.col.deregistered` and `overview.fact.deregistered` — but the two must not disagree across routes. |
| `status.ochirilganShort` REPL | Рўйхатдан чиқ. | Снято с учёта | Same reason; used by `/trend` and the shell. |

### 5.3 `ui.*` and shared keys consumed unchanged

`ui.asOf(date)` · `ui.seed` · `ui.units.orgs` · `ui.units.pp` · `ui.export.label` ·
`ui.note.source` · `ui.note.limits` · `ui.empty.notYet` ·
`ui.table.rows/sortedBy/asc/desc/sortBy/worst/noData` ·
`ui.map.hint/loading/noData/relativeScale` ·
`status.ulangan` («Уланган» / «Подключено») and `status.ulanmagan` («Уланмаган» / «Не подключено»),
used as table headers and inside the map tooltip · `map.ariaConnection`
(«Ўзбекистон ҳудудлари бўйича уланиш харитаси»), reused as-is.

### 5.4 Deleted keys

From `overview.*`: `asOf`, `updated`, `heroEyebrow`, `nationalBar`, `mapTitle`, `mapHint`,
`rankingTitle`, `rankingHint`, `attention`, `attentionHint`, `republic`, `ofTotal`, `orgsUnit`,
`seeUnconnected`, `seeTrend`, `unconnectedHint`, `trendHint`, `orgsConnected`, `regionTableTitle`,
`regionTableHint`, `regionTableSheet`.

Reasons: `asOf` moves to `ui.asOf` (one stamp component for the whole product); `mapTitle` was doing
double duty as the page `<h1>` and the map's `<h2>` (defect 14); `mapHint` promised a click-through
as a caption when the polygons really navigate; `rankingHint` («пастдан юқорига») stated a direction
without the metric and is replaced by `whereTitle`/`whereHint`; `attention*` die with the strip
(§7.2); `republic` was a *data key* held in the dictionary — `regionLabel()` owns it; `ofTotal`
(«жамидан») and `orgsUnit` are bare postpositions replaced by `ofOrgs` and `ui.units.orgs`;
`heroEyebrow`, `nationalBar` and `orgsConnected` belong to components that are deleted.

The route also stops consuming `kpi.*` (the tile row is gone — `kpi.totalHint` survives as
`limits.legalEntity`) and `goal.*` (the target is carried by the finding sentence, the rule's
benchmark marker and `orderDeadline`; `goal.gapLabel` «100%'гача:» is punctuation-as-syntax).
Neither namespace is deleted: `/hududlar/[region]`, `/trend` and `/toldirilish/[region]` still use
them, and this route does not own them.

---

## 6. INTERACTION

### 6.1 Focus order (Tab from the top of `<main>`)

Bands 0, 1 and 2 contain **no focusable element**.

1. Band 3 — the 15 ranked-list rows, in visual rank order. Each row is one `<a>` covering the whole
   row (≥ 24 px target), including «Республика муассасалари», which has a real
   `/hududlar/<slug>` page even though it is off the map.
2. Band 4a — the 6 sortable column-header `<button>`s, left to right.
3. Band 4a — the region link in each body row, top to bottom in the current sort order. The ЖАМИ
   row is not a link.
4. Band 4b — the two `DrilldownRow` links: `/toldirilish`, then `/pensiya`.
5. Band 5 — `ExportButton` (`variant="primary"`).
6. Band 5 — the two `DrilldownRow` links: `/ulanmaganlar`, then `/trend`.

The map is `role="img"` and is **not** a tab stop; the ranked list beside it is the keyboard path and
is its `aria-describedby` target. Nothing lands under the sticky chrome (`scroll-margin-top: 7rem`,
global). There are exactly **15 + 6 + 15 + 4 + 1 = 41** focus stops in `<main>` and no focus trap.

### 6.2 Pointer and hover

| Trigger | Effect | Duration |
|---|---|---|
| Hover/focus a ranked-list row | row background → `--color-paper`; `useRegionHover().setActive(name)` | 120 ms ease-out |
| Hover/focus a ranked-list row | the paired polygon gains a 2 px `--color-ink` outline | 120 ms |
| Hover a map polygon | the polygon gains the 2 px outline **and** the paired list row highlights | 120 ms |
| Hover a table row | background → `--color-paper` | 120 ms |
| Page scrolled > 0 | sticky header gains `--shadow-pop` | 150 ms |
| `:focus-visible` | 2 px `--color-blue` ring, 2 px offset | instant |

The two-way map↔list linkage is an existing behaviour (`NationalBoard.tsx:15,38-41,62-65`) and
survives verbatim in `WhereBand`'s `RegionHoverProvider`. Nothing else moves: no marquee, no
rotating border, no pulsing dot, no count-up, no `Reveal` (D11 — all five existed on this route).

### 6.3 Click targets and URLs

| Object | URL |
|---|---|
| Ranked-list row (all 15) | `/hududlar/<slug>`, `slug = regionSlug(canonicalName)` |
| Map polygon (14) and the Тошкент шаҳри enclave marker | `/hududlar/<slug>` — `hrefBase="/hududlar/"` |
| Table «Ҳудуд» cell (all 15) | `/hududlar/<slug>` — the same target as the row |
| Band 4b links | `/toldirilish`, `/pensiya` |
| Band 5 links | `/ulanmaganlar`, `/trend` |

The display label is never a key: `RankedItem.name`, `MapDatum.name` and `DataRow.key` all carry the
canonical Cyrillic name; only `label` goes through `regionLabel(name, lang)`.

### 6.4 Sorting

Default `{ column: 3, direction: "asc" }` — «Уланиш, %» ascending, i.e. worst-first, matching the
ranked list above it, so the chart and the table on one screen share a sort direction. Every numeric
column is sortable; «Ҳудуд» sorts alphabetically by the **displayed** label. Sortable headers are
`<button>`s inside `<th>`; `aria-sort` is set on the sorted column only, with a visible ▲/▼.
`cellNone()` (a region with `total === 0`) sorts last in both directions. The `<caption>` states the
applied sort, so a re-sorted screenshot is self-describing.

### 6.5 Filtering, expansion, pagination

**None of the three.** 15 rows ≤ 25, so `filter`, `collapse` and pagination are all omitted and no
inner scroller exists anywhere on the route — the ranked list and the table are both fully rendered
at every width. This is the direct repair of `NationalBoard.tsx:54` (`max-h-[420px]`, an invisible
8 px scrollbar clipping the last rows).

### 6.6 Export

One `ExportSpec`, owned by Band 5. `ExportButton` dynamically imports `xlsx`. Six columns × 15 rows
plus the stored ЖАМИ row — identical to the on-screen table, in the same order, with
`regionLabel(name, lang)` for the names and raw numbers (not strings) so Excel can sum them.
Filename `HRM_ulanish_hududlar_2026-07-02.xlsx`. There is no second export button in the table
toolbar: one button, one truth.

### 6.7 Language switch

`LangSwitch` writes the cookie in a Server Function and calls `router.refresh()`. The server tree
re-renders, so every string prop of `RankedList`, `RegionMap` and `DataTable` — including the map's
tooltip `lines[]` and the `RampKey` labels — arrives already translated and ECharts redraws.
Canonical keys do not move; the URL does not change; the sort and the ranking are computed on the
server from `percent`, not from the label, so the order is identical in both languages.

---

## 7. WHAT WAS CUT AND WHY

### 7.1 The audit's protection list (`audit-route-overview §5`), item by item

| # | Must survive | Where it lives now |
|---|---|---|
| 1 | The national rate **and** its fraction — 66,9 %, 2 599 of 3 886 | Band 1: `Figure size="xl"` = «66,9%», `denominator` = «3 886 ташкилотдан», `countsText` = «уланган 2 599 · …», and the finding sentence states both |
| 2 | The 100 % target and the distance to it | The finding's second clause («…33,1 фоиз пункти паст»), the ink benchmark marker labelled «мақсад 100%» on the `xl` rule, fact 1's «мақсад 0 — 15.08.2026 гача», and `orderDeadline` «Уланиш мақсади: 15.08.2026» |
| 3 | The four national counts, `ulanmagan` above all | 3 886 in the stamp and the denominator; 2 599 / 1 012 / 275 in `ruleCounts`; 1 012 and 275 again as Band-2 facts with their own comparators; all four in the ЖАМИ row and the export |
| 4 | Every region ranked worst-first with % and `ulangan/total`, all 15 reachable | `RankedList`, 15 rows, `valueText` «20,6%» + `countText` «99 / 481», no scroller, no pagination (§6.5) |
| 5 | The geographic map with click-through to `/hududlar/[slug]` | `RegionMap hrefBase="/hududlar/"`, 14 polygons + the Тошкент шаҳри enclave marker |
| 6 | Two-way hover linkage between map and list | `WhereBand` → `RegionHoverProvider` / `useRegionHover` (§6.2) |
| 7 | The named worst three, with counts and a link each | `flag: i < 3` on the top three ranked rows and the same three table rows, **and** the Band-5 order sentence naming them with their counts; every one of them is a link. *Form changed* — see below |
| 8 | The Excel export of the regional table, ЖАМИ included | Band 5 `ExportSpec`: 6 columns × 15 rows + ЖАМИ (§6.6) |
| 9 | ЖАМИ = stored totals, never a client re-sum | `TotalRow.cells` built from `totals`, never from `rows`. §3 4a requires the existing comment (`ConnectionRegionTable.tsx:9-15`) to survive verbatim, and `note.totals` states the guarantee on screen |
| 10 | Per-region `ochirilgan` | Table column 6, `tone: "ink-2"`, and in the export |
| 11 | Both cross-dataset entry points, one honest headline figure each | Band 4b: **343** (`/toldirilish`) and **93 709** (`/pensiya`), each with its own date, population and source in its `basis` line. *Form changed* — see below |
| 12 | 343 organisations at 0 % | Band 4b fact 1 at `figure-md` with a dated target «мақсад 0 — 15.09.2026 гача». It was 0,8 rem grey; it is now the largest numeral in Band 4 |
| 13 | Links to `/ulanmaganlar` and `/trend` | Band 5 `DrilldownRow`, each with a hint that says what is actually there (§5.1 #61, #64) |
| 14 | Bilingual correctness, including the UZ/RU word-order difference and `regionLabel` never used as a key | `finding` / `order` are separate templates per language with their own word order (§4.2); `name` stays canonical everywhere, `label` is display-only (§6.3) |
| 15 | Reduced-motion and print behaviour | Global reduced-motion rule with nothing left to suppress; print keeps header and footer (§9.3) |

Nothing on the list was lost. Two items changed **form**:

- **#7** — the worst three are no longer a strip of three cards restating the first three rows of the
  list beneath them (`AttentionStrip.tsx:10` is literally `sort().slice(0,3)`). They are marked
  *inside* the ranking with a `--color-alarm` left rule plus an `sr-only` word, and they are named in
  prose in Band 5 where an order is written. Same three names, same three counts, three fewer cards.
- **#11** — the completion headline is **343 / 1 721**, not the 48,9 % average. `overall.avg` is an
  unweighted mean of organisations (`audit-data §6.2`); it needs a sentence this route has no room
  for, and `/toldirilish` carries it with that sentence. The audit asks for "at least one honest
  headline figure each" and 343 is the more order-generating of the two anyway (protection item 12).

### 7.2 Cut, with the reason

| Cut | Reason |
|---|---|
| The marquee `LiveFeed` and its ▲/▼ glyphs | The arrows are `r.percent >= 0.75`, not a direction (`LiveFeed.tsx:30`) — an invented claim, **blocking**. The strip also restated the ranking in the opposite sort order while moving |
| `OverviewHero`'s `border-live`, the pulsing dot, `AnimatedNumber` | Four perpetual animations beside a number that changes once a day; the page printed «0» in the largest type for 1,2 s of every visit (D11) |
| Both `ReadinessRing`s (216 px and 92 px) | An ECharts donut to draw one number, with its own label switched off to hide the duplication (defect 4). The `xl` Штат чизғичи carries the same value on a common scale (D3) |
| `NationalBar` **and** the 4-up `StatTile` row | The same three counts and three shares, twice, 120 px apart (defect 5). Replaced by one rule with `countsText` plus three facts that are each new information (D2) |
| `AttentionStrip` | `sort().slice(0,3)` of the list directly beneath it (defect 6) — see #7 above |
| `.glow-*` haloes and `rampColor()` / the `RAMP` arrays | The neutral denominator 3 886 glowed as loudly as the alarming 1 012; and the same region was one colour on the map and a measurably different colour in the row beside it (defects 7, 9). Class assignment is now `classOf("ulanish", …)` from `lib/scales.ts`, frozen breaks 20/40/60/80 |
| `PensionOverviewCard`, the inline completion card, the two quick-link cards and the duplicated `Arrow()` SVG | Four link tiles from three templates (defect 17). Now one `FactRow` + two `DrilldownRow`s |
| `max-h-[420px]` on the ranking | An inner scroller hides rows from a screenshot and traps the page scroll (defect 11) |
| `S.overview.mapTitle` as the `<h1>` | One string used as both the page title and the map's `<h2>` 600 px lower (defect 14). The `<h1>` is now a question unique across the seven routes |
| `kpi.totalHint` «Юридик мақомга эга» | A three-word fragment carrying the most consequential caveat on the page. Promoted to a full sentence: `limits.legalEntity` |
| The 48,9 % completion average | §7.1 #11 |
| `completion.overall.below50` (907) | Real and unused (`audit §7.5`), but it is a *third* completion figure on a connection screen. It belongs on `/toldirilish`; adding it here would re-open defect 13 |
| Organisation names and contacts (`audit §7.11`) | The route names regions, not organisations. `/ulanmaganlar` names them — and 94 % of that list has no contact (`audit-data §6.4`), which is why the Band-5 link hint promises only name, СТИР and region |

**Deliberately *not* cut: the ranking list or the table.** The audit offers "the ranking list *or*
the table" as a merge candidate. Both stay, and the reason is that they are not the same object: the
list is the decision object — rank, rate, `n / N`, one link, five columns of screen — while the table
is the only place per-region **уланмаган** and **рўйхатдан чиқарилган** exist, and it is the export
source. They share a sort direction (`enc-8`) and sit in different bands with 48 px and a different
`<h2>` between them. This is a recorded retention, not an oversight.

### 7.3 Foundation requests (`components/ui/*` — not editable by this route)

| Primitive | Prop / key needed | Why a local workaround is not enough | Exact signature |
|---|---|---|---|
| `ShtatRule` / `Verdict` | The `xl` rule must not render its own value block at `figure-xl` when `Verdict` already renders `<Figure size="xl">` | On this route `figure` and `rule.valueText` are the **same string** — «66,9%» — so the page would paint the identical numeral twice, breaking D2's "exactly one `figure-xl` per route". The value block is inside the primitive and cannot be suppressed at the call site. Affects `/tarkib`, `/pensiya` and `/vakansiya` identically | `ShtatRuleProps` gains `valueInline?: boolean; // default false. true => valueText renders at the label step beside countsText instead of figure-xl above the track.` `Verdict` sets it on the rule whenever it also renders its own `Figure` |
| `foundation-i18n` | `ui.rule.altCount(...)` | `ui.rule.alt(...)` is worded in ставка and would announce «Штат 3 886 ставка» for a count of organisations — a false unit in the screen-reader path (§5.2) | See §5.2 |

Until `valueInline` lands the route passes `valueText: fmtPct(totals.percent, 1)` and accepts the
duplicated type step as a **visual** defect recorded in the PR — never a data defect. Until
`altCount` lands the `xl` rule ships with **no** `alt`; the finding sentence and the printed
`countsText` are real DOM text beside it and are the text alternative the contract itself names.

---

## 8. DATA-QUALITY DISCLOSURE

What this screen must admit about its own numbers, and the exact slot for each admission.

| # | The admission | Exact location | Source |
|---|---|---|---|
| 1 | **These may be sample figures.** | Band 0 `SeedBadge` «Захира нусха» in `--color-alarm`, driven by the `isSeed` flag `app/page.tsx:19` discards today; plus an inline `SeedBadge` at the end of each Band-4b `basis` line when `completionSeed` / `kadrlarSeed` | `getLatestSnapshot().isSeed`; defect 3, blocking |
| 2 | **The 100 % target is arithmetically unreachable while 275 organisations are deregistered.** The ceiling is 92,9 %. | Band 2 fact 3 comparator «шунинг учун кўрсаткич шифти 92,9%» **and** Band 4c limits item 1 — stated where the target is read, not 1 200 px below it | `totals.percent` keeps ўчирилган in the denominator, `audit-data §6.7` |
| 3 | **The denominator of `уланиш даражаси` is every organisation, deregistered included.** | Band 4a source note item 1 (`note.method`) and `col.percentHint` on the sort button | ARGOS's own formula, `audit-data §6.7` |
| 4 | **Connection is not use.** A connected organisation may have entered nothing. | Band 4c limits item 2 | `audit-data §6.2`; the 343-at-0 % figure in Band 4b is the same point made with a number |
| 5 | **There is one report date, so this page says nothing about movement.** | Band 4c limits item 3 (rendered only when `history.length < 2`), the Band-5 trend hint `link.trendSingle`, and the **omission** of the Band-2 delta chip — never a zero delta, never an arrow | `getHistory().length === 1` as committed; `audit-data §5.2` |
| 6 | **3 886 counts legal entities; branches and subdivisions are not counted separately.** So it must not be compared with a head-count. | Band 4c limits item 4 (`limits.legalEntity`) | `kpi.totalHint`, promoted; `audit-data §6.1` |
| 7 | **The map covers 14 of the 15 groups — 3 807 of 3 886 organisations.** «Республика муассасалари» is not a place. | The row stays in the ranked list, marked `offMap`, carrying `republicHint`; it is in the table, in the ЖАМИ row and in the export. The list, not the map, is the complete population | Defect 12 and unused-data 12 — the string exists today and is never rendered |
| 8 | **Three datasets, three dates, three populations.** 3 886 organisations (02.07.2026), 1 721 organisations (24.07.2026), 689 089 people (06.08.2026). | Each Band-4b fact prints its own date, population and source **inside the same component as its figure**, and `crossHint` says the numbers do not add up. They are 1 500 px below the connection figures, at `figure-md`, in their own titled group | Defect 13; floors 19, 21, 27; `audit-data §6.1` |
| 9 | **The completion average is a trap.** | Not shown. `343 / 1 721` is shown instead, with the reason recorded in §3 4b; `/toldirilish` carries `avg` with its own label | `audit-data §6.2` |
| 10 | **The unconnected register has a contact for 5,7 % of unconnected organisations.** | The Band-5 link hint promises only «номи, СТИРи ва ҳудуди» — it does not promise раҳбар or телефон | `audit-data §6.4` |
| 11 | **ЖАМИ is a stored total, not a re-sum of the visible rows.** | Band 4a source note item 2 (`note.totals`) | `ConnectionRegionTable.tsx:9-15`, protection item 9 |
| 12 | **A region with `total === 0` is unknown, not zero.** | `valueText: "—"`, `rule: null`, sorted last, hatched polygon (`HATCH_EDGE`), `cellNone()` in the table with an `sr-only` «маълумот йўқ» | `enc-28`, `num-15` |

### Numbers this screen needs and does not have — stated, never invented

- **A direction.** With one snapshot there is no delta, so the Band-2 comparator ships as the target
  alone and `/trend`'s hint says why. This is the exact hole the fake ▲/▼ was filling
  (defect 1, blocking); it is now a printed sentence instead of a glyph.
- **A forecast.** "At the current rate Самарқанд arrives on date Y" needs ≥ 2 snapshots
  (`audit-data §7.10`). Nothing on this screen projects, and no key exists that could.
- **Who to call.** The route names regions, never an organisation or a person (`audit §7.11`); the
  drill-down does, with its coverage caveat.
- **Any adequacy judgement.** This repo holds no population denominators at all
  (`audit-data §5.3`); nothing on the screen implies whether 66,9 % is normal for a country.
- **A join between уланиш and тўлдирилиш.** The two datasets have no join key (STIR vs
  `institutionId`), so the screen places them side by side with their own populations and makes no
  cross-claim (`audit-data §7.11`).

---

## 9. RESPONSIVE AND PRINT

### 9.1 Below `lg` (1024 px)

- `WhereBand` stacks: list first, map below at its full width. `mapBelow` is `false` at ≥ 1024 px
  (spread 78,2 pp ≫ 15), so this is the breakpoint behaviour, not the spread rule.
- `FactRow` goes 3 → 1 column below `sm`, facts stacked with a 1 px `--color-edge/30` hairline; each
  keeps its own `basis` line and its own comparator. Same for the Band-4b pair.
- Map height 420 → **320** below `sm`. Panel padding 24 → 16 px below `sm`.
- The table scrolls sideways **inside its own container**, «Ҳудуд» frozen on a `--color-panel`
  ground. **No column is dropped at any width**; the page body never scrolls horizontally.

### 9.2 At 390 px

- The `<h1>` wraps to two lines at 28 px; the stamp wraps at its ` · ` separators and the seed badge
  takes its own line.
- `figure-xl` stays **44 px**: «66,9%» is five glyphs ≈ 160 px inside a 358 px column. No new type
  step is introduced for mobile.
- The `xl` rule keeps its 40 px height and its labelled `0 / 25% / 50% / 75% / 100%` scale;
  `countsText` wraps to two lines rather than dropping a state.
- All 15 ranked rows stay; the map is below them; the `RampKey` wraps under the map.
- Band 5's `ExportButton` and links become full-width, ≥ 44 px tall, 8 px apart.

### 9.3 Print and screenshot

A leader screenshots one band into a Word memo, or prints the page for the minister's folder.

- **Header and footer print.** They carry the ministry name, «Манба: ARGOS HRM» and the
  **geoBoundaries CC BY 4.0** credit, which is a licence obligation. Only `nav` and `.no-print` are
  hidden, replaced by a one-line provenance block.
- Every panel and the limits box get `break-inside: avoid`, so the 15-row table never splits
  mid-row and the limits block never separates from the data it qualifies.
- The ground goes white; the light canvas already matches paper, so nothing inverts.
- **Greyscale test.** The ramp is monotonic in luminance, vacancy/absence is unpainted, and the three
  alarm marks are also carried by rank position and an `sr-only` word — a black-and-white print
  loses no fact. There is no red/green pair anywhere on the route.
- **JavaScript-disabled test.** Bands 0, 1, 2, 4a, 4b, 4c and 5 are pure server HTML at their true
  values; the ranked list and the table render their rows server-side (hover, sort and export are
  the only client behaviours); the map container renders at exactly 420 px with the empty bordered
  box and `ui.map.loading` — never a spinner, never a collapsed div. CLS budget 0.0.

**What a pasted screenshot must show, at minimum:** the question, «02.07.2026 ҳолатига», the seed
badge if any, `66,9%` with «3 886 ташкилотдан», and — for any band cut out of the middle of the page
— its own source note, because every panel carries one.

---

## 10. ACCEPTANCE CHECKS

Run against the built page. Each is decidable from a screenshot, a keyboard or a grep.

1. Exactly **one** 44 px numeral exists on the route, it is «66,9%», and it answers the `<h1>`.
2. The `<h1>` is «Қайси ҳудудлар ҳали уланмаган?» — a question, unique across all seven routes, and
   not the string the active nav item shows.
3. Band 0 shows «02.07.2026 ҳолатига · HRM ARGOS уланиш ҳисоботи · 3 886 ташкилот», and with
   `isSeed` true also «Захира нусха» in `--color-alarm`.
4. The Band-1 sentence comes from `S.overview.finding*` — grep `app/page.tsx` for Cyrillic string
   literals and find none.
5. The sentence is ≤ 20 words and every figure in it matches `data/seed-snapshot.json`
   (3 886 · 1 012 · 66,9 % · 33,1 фоиз пункти · 15.08.2026).
6. The `xl` rule's track is 3 886, its fill is 2 599 (66,9 % of the track), the benchmark marker is
   at 100 % and is labelled, and `countsText` names all three states — 2 599 + 1 012 + 275 = 3 886
   closes on screen.
7. Every percentage on the page shows its denominator inside the same component
   (`Verdict.denominator`, `Fact.basis`, the table's count columns).
8. Band 2 has exactly three facts, each with its own comparator, no cards, no borders, no accent
   dots, and no figure Band 1 already stated.
9. Band 3 shows all 15 rows with no inner scroller, no pagination and no `max-h`; row 4
   («Республика муассасалари») is marked `offMap` and shows `republicHint`; the map has 14 polygons
   plus the Тошкент шаҳри marker.
10. The map sits **beside** the list at ≥ 1024 px (spread 78,2 pp) and below it under 1024 px; the
    `RampKey` prints all five swatches and the four frozen breaks 20/40/60/80 even though classes 1
    and 3 are empty.
11. At most three `--color-alarm` marks are visible in any one viewport — the three flagged ranked
    rows — and each carries an `sr-only` word, never colour alone.
12. Every figure in a map tooltip also appears in the ranked-list row beside it; the tooltip is
    hoverable, is dismissed with `Escape`, and prints one decimal, matching the list.
13. The table has a `<caption>` naming the rows, the row count and the applied sort, and `scope` on
    every header cell; default sort is column 4 «Уланиш, %» ascending — worst-first, matching the
    ranked list.
14. No data column is hidden at 1280, 1024, 768 or 390 px; below 1024 px the table scrolls inside
    its own container with «Ҳудуд» frozen and the page body does not scroll sideways.
15. The ЖАМИ row prints 3 886 / 2 599 / 66,9 % / 1 012 / 275 from `totals`, not from a re-sum of the
    rendered rows, and the guarantee comment survives in the source.
16. The exported xlsx has exactly the same six columns in the same order, 15 rows plus ЖАМИ,
    region names via `regionLabel`, numbers as numbers, filename
    `HRM_ulanish_hududlar_2026-07-02.xlsx`.
17. Band 4b shows two figures at `figure-md` — 343 and 93 709 — each with its own date, population
    and source **inside its own component**, and the group hint says the numbers do not add up.
    Neither 48,9 % nor 907 appears anywhere on the route.
18. Every panel carries its own «Манба ва усул» note inside or directly beneath it; no caveat lives
    only in a footer, a tooltip or an image.
19. Band 4 closes with «Бу маълумот нимани кўрсатмайди» containing four items on the committed data
    (three when `history.length ≥ 2`), each naming a consequence for the reading, at `body` size.
20. Band 5 is the last block; it names the three regions with their counts, carries the dated target
    15.08.2026, the export and exactly two links; no target on the page is fabricated.
21. Nothing on the page asserts a direction: no ▲/▼, no delta chip, no "improved" — with one
    snapshot in `getHistory()`, `/trend`'s hint reads «Ҳозирча битта ҳисобот — ўзгариш
    ҳисобланмайди».
22. Tabbing reaches all 15 ranked rows, the 6 sort buttons, all 15 table region links, the four
    drill-down links and the export button in visual order; the map is not a tab stop; nothing is
    reachable only by hover.
23. Six seconds after load with no input, nothing on the screen is moving; with
    `prefers-reduced-motion: reduce` nothing changes, because nothing loops.
24. Screenshot with JavaScript disabled: complete and correct — every figure at its true value, the
    map box at its full reserved 420 px, no blank region, no «0» anywhere.
25. Greyscale conversion loses no fact; the printed page keeps the header, the footer and the
    geoBoundaries CC BY 4.0 credit, and no panel splits across a page break.
26. Switching ЎЗ → РУ re-renders the sentence, the facts, the list, the map tooltip, the ramp key,
    the table headers and the order sentence; the ranking order and every figure are unchanged.
27. `npm test` green (including `tests/i18n.test.ts` key-set parity for the rewritten
    `overview.*`), `next build` green, and no `.toFixed` / `.toLocaleString` / `String(n)` on any
    rendered value in `app/page.tsx`.
