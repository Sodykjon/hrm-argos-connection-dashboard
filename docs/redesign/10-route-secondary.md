# 10 — ROUTE SPEC: the act half (`/ulanmaganlar`, `/trend`, `/hududlar/[region]`, `/not-found`, `/admin`)

Branch `redesign/clarity`. Owner: **route-secondary** (§5.5 of `21-components.md`).
Governed by `00-design-system.md` (constitution) and `21-components.md` (component contract).
Diagnosis this answers: `audit-route-secondary.md`. Figures: `audit-data.md §4`, re-verified against
`data/seed-snapshot.json` and `data/registry.json` on 10.08.2026 (see §0.3).

Files this document authorises changes to, and no others:

| File | Action |
|---|---|
| `app/ulanmaganlar/page.tsx` | rewritten |
| `app/trend/page.tsx` | rewritten |
| `app/hududlar/[region]/page.tsx` | rewritten |
| `app/admin/page.tsx` | rewritten |
| `components/admin/UploadBlock.tsx` | NEW, route-local (§6.7 rule 2) |
| `components/trend/ScopeForm.tsx` | NEW, route-local (§6.7 rule 2) |
| `app/not-found.tsx` | specified here, **owned by `shell`** (§5.4) — see §0.4 |

`components/OrgTable.tsx`, `components/TrendChart.tsx`, `components/StatTile.tsx`,
`components/ReadinessRing.tsx`, `components/NationalBar.tsx`, `components/StatusPill.tsx` are all
DELETE per `21-components.md §2`; this spec removes their last importers.

---

## 0. SCOPE, SHARED RULES, VERIFIED FIGURES

### 0.1 Which routes get the six-band grammar

| Route | Grammar | Why |
|---|---|---|
| `/ulanmaganlar` | full six bands (0–5) | It is an analytical worklist: it must rank before it lists. Blocking defect 1. |
| `/trend` | full six bands (0–5) | Named in D6's list. |
| `/hududlar/[region]` | bands 0, 1, 2, **4, 5** — band 3 omitted | The connection dataset has no sub-region grain; see §3.3.4. |
| `/admin` | **not analytical.** Head + one credential block + three dataset blocks. | An operator console. No governing figure, no finding, no order band. |
| `/not-found` | **not analytical.** One statement, one recovery list. | No data on the page at all. |

### 0.2 Shared decisions that bind all five routes

1. **One `figure-xl` per route.** `/ulanmaganlar` = 1 012. `/trend` = 66,9 %. `/hududlar/[region]` =
   that region's connection rate. `/admin` and `/not-found` have none.
2. **The alarm budget is three marks per route, and it is spent on the ranked list's worst-three
   `flag`.** No `Figure tone="alarm"` on any of these routes. Rationale: at 1366 × 768 the Band-1
   figure and the top of Band 3 can share a viewport, and 1 + 3 breaches the §4 maximum.
3. **No `benchmark` marker on any connection `ShtatRule`.** The stated target is 100 %, which is
   already the 2 px ink 100 % rule at the right edge of the track. Drawing a marker on top of it is
   a second ink line at the same x. The dated target is carried in words by the finding sentence and
   by `OrderBand.deadline`.
4. **Filters that select a subset of rows are server-side query parameters**, rendered as a
   `<form method="get">` with a `<select>` and a submit button. They are linkable, printable, appear
   in the `<caption>`, and work with JavaScript disabled (floor 18). Free-text search stays inside
   `DataTable` (client). Parameters: `?hudud=<regionSlug>` on `/ulanmaganlar`,
   `?holat=ulangan|ulanmagan|ochirilgan` on `/hududlar/[region]`, `?hudud=<regionSlug>` on `/trend`.
   `searchParams` is a **Promise** in this Next version — `const sp = await searchParams;` — verified
   against `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/page.md`.
   An unknown value falls back to "all" silently; it never 404s.
5. **Days-to-deadline is computed from the server clock, not from the data**, and is always printed
   *beside* the deadline date so the arithmetic is checkable:
   `days = Math.ceil((Date.UTC(2026,7,15) − Date.UTC(y,m,d of now)) / 86400000)`.
   Branches: `days > 0` → «15.08.2026 гача N кун»; `days === 0` → «Муддат — бугун, 15.08.2026»;
   `days < 0` → «Муддат ўтди — 15.08.2026». It is never coloured and never carries an arrow.
   This is the only clock-derived value in the product; `LiveStatus` stays deleted.
6. **Uzbek/Russian counter form.** Every count-with-noun string uses the colon form —
   «Ташкилотлар: 1 012» / «Организации: 1 012» — because Russian has no plural handling in this
   dictionary and «1 организаций» is a live defect (audit-i18n §4.2). All such keys take a
   **pre-formatted string**, never a number, which also fixes `unconnected.count(n: number)`
   rendering `1012` unspaced.
7. **Region label vs region key.** `regionLabel(name, lang)` is display only; the canonical Cyrillic
   name is the key for `regionSlug`, dataset lookup and `RankedItem.name`. Never inverted.

### 0.3 The figures this spec quotes (all read from the bundled seed, 10.08.2026)

**Уланиш, `data/seed-snapshot.json`, `date: 2026-07-02`, `isSeed: true`**

| | |
|---|---|
| Жами ташкилотлар | **3 886** |
| Уланган | **2 599** → `totals.percent` 0,668811 → **66,9 %** |
| Уланмаган | **1 012** |
| Рўйхатдан чиқарилган (`ochirilgan`) | **275** |
| Уланмаган ташкилоти бор гуруҳлар | **14 / 15** (Хоразм вилояти: 0) |
| Учта энг ёмон | Самарқанд **337** · Фарғона **290** · Жиззах **134** = **761** = 1 012 нинг **75,2 %** |
| Қолган 12 гуруҳда | **251** |
| Ҳисоблар сони тарихда (`getHistory()`) | **1** — 02.07.2026 |

**Реестр қоплами, уланмаган 1 012 ташкилот учун** (`data/registry.json`, join on STIR)

| Майдон | Тўлган | Улуш |
|---|---|---|
| `rahbar` | **58** | **5,7 %** |
| `tel` | **58** | 5,7 % |
| `manzil` | **60** | 5,9 % |
| `email` | 33 | 3,3 % |
| `contract` (`Org.contract`) | **0** | **0 %** |
| таққослаш: уланганларда `rahbar` | 2 538 / 2 599 | **97,7 %** |

`Org.contract` is empty on **every one** of the 1 012 unconnected rows. It therefore does **not**
become an on-screen column (§7, cut 4); it stays in the export, where its emptiness is visible and
harmless.

**Самарқанд вилояти** (the worked example for `/hududlar/[region]`): жами **481** · уланган **99**
(**20,6 %**) · уланмаган **337** (жамининг 70,1 %) · рўйхатдан чиқарилган **45** ·
географик рейтингда **14 / 14**; республика 66,9 % дан **−46,3 фоиз пункти**.

**Республика муассасалари** (the non-geographic group, slug `respublika`): жами 79 · уланган 34
(43,0 %) · уланмаган 19 · чиқарилган 26. `offMap: true`, no geographic rank.

**Documented targets** (`audit-data §5.3`): 100 % уланиш by **15.08.2026**; 100 % тўлдирилиш by
15.09.2026; cause reports due 12.08.2026. Nothing else may appear as a target.

### 0.4 Ownership overlap to resolve before implementation

`21-components.md §5.4` assigns `app/not-found.tsx` to **shell**; this brief assigns the *design* of
`/not-found` to route-secondary. This document specifies the screen; the file is edited by **shell**.
If shell has already landed a different `/not-found`, §3.4 here supersedes only the parts shell has
not implemented, and the copy keys in §5 must land regardless because `notFound.*` is referenced by
`regionFromSlug` failures on a route this spec owns.

---

## 1. THE JOB

### 1.1 `/ulanmaganlar`

**The decision:** which chief do I telephone first, and what exactly do I read out to him.

**First three seconds:** *1 012 organisations are still unconnected, three quarters of them sit in
Samarqand, Farg'ona and Jizzax, and the deadline is 15.08.2026.* Today the reader learns only the
number and then scrolls 1 700 unordered rows to learn where — the per-region counts are fetched and
thrown away at `page.tsx:14-16` (blocking defect 1). The ranked band restores them.

**What the screen is not:** it is not the connection dashboard. It carries no choropleth (§7 cut 1).

### 1.2 `/trend`

**The decision:** do I accept the campaign's pace, or do I summon someone this week.

**First three seconds:** *there is only one report, dated 02.07.2026, so no movement can be
computed yet* — in the repo as committed. With two or more reports: *the rate moved N percentage
points and M points remain to 100 % with X days left.* The route must be honest about which of those
two worlds it is in before it draws anything, because a one-point "trend" read as a flat line is the
exact failure protection item 13 exists to prevent.

**What the screen is not:** it is not a second connection ranking. It has no map (§7 cut 5).

### 1.3 `/hududlar/[region]`

**The decision:** I have the head of this region on the telephone — how bad is he, against whom,
and which of his institutions do I name.

**First three seconds:** *Samarqand: 99 of 481 connected (20,6 %), 337 not — last of 14 regions,
46,3 points below the republic.* Today the reader meets seventeen numbers describing four
quantities before the first organisation name (defect 8), and a rank whose denominator includes a
category that is not a place (defect 9).

### 1.4 `/not-found`

**The decision:** none. **The job:** get the reader back to a real region page in one click,
because the route exists only because region slugs are typed into URLs.

### 1.5 `/admin`

**The decision:** is this file safe to publish, and did the last publish land.
**Not a leadership screen.** No finding, no figure-xl, no order band. Its three obligations are:
show what the parser understood *before* anything is published, show a verdict for **all three**
datasets (today only connection has one, defect 18), and keep the upload history — the only audit
trail that exists.

---

## 2. WIREFRAME

Reading order is numbered. Band gaps 48 px, group gaps 24 px, item gaps 8 px. Container 1240 px,
gutters 24 px. Chrome (navy header + nav, 100 px) and footer are the shell's, unchanged.

### 2.1 `/ulanmaganlar` — desktop 1280

```
╔══════════════════════════════════════════════════════════════════════════════╗
║ NAVY CHROME — header 56 + nav 44                                             ║
╚══════════════════════════════════════════════════════════════════════════════╝
   ┌──────────────────────────────────────────────────────────────────────────┐
0  │ Қайси ташкилотларни улаш қолди?                    (h1, PT Serif 28) │ 96
   │ 02.07.2026 ҳолатига · HRM ARGOS уланиш ҳисоботи · Ташкилотлар: 3 886      │
   │ [Захира нусха]                                                            │
   ├──────────────────────────────────────────────────────────────────────────┤
1  │ 1 012 ташкилот ҳали уланмаган; шундан 761 таси уч ҳудудда —              │
   │ Самарқанд вилояти, Фарғона вилояти, Жиззах вилояти.        (PT Serif 28) │200
   │                                                                           │
   │ 1 012            3 886 ташкилотдан                                        │
   │ (Plex Mono 44)   │ Мақсад — 0; муддат 15.08.2026 гача 5 кун   (chip)      │
   ├──────────────────────────────────────────────────────────────────────────┤
2  │ Учта ҳудудда        Раҳбар ва телефони маълум   Рўйхатдан чиқарилган     │120
   │ 761                 58                          275                       │
   │ 1 012 нинг 75,2% и  1 012 нинг 5,7% и           3 886 ташкилотдан         │
   │ │ қолган 12 гуруҳда  │ уланганларда 97,7%       (комparator йўқ)          │
   │   251                                                                     │
   ├──────────────────────────────────────────────────────────────────────────┤
3  │ Қайси ҳудудда қанча қолган            уланмаган сони бўйича, кўпдан камга│
   │ ┌──────────────────────────── 12/12, харитасиз ──────────────────────────┐│
   │ │▌1 Самарқанд вилояти  ████████████████████████  337  481 дан · 20,6% › ││ 15
   │ │▌2 Фарғона вилояти    ████████████████████      290  426 дан · 25,6% › ││ rows
   │ │▌3 Жиззах вилояти     █████████                 134  201 дан · 29,9% › ││ no
   │ │ 4 Сурхондарё вилояти ███                        46  270 дан · 80,4% › ││ scroll
   │ │ …                                                                      ││
   │ │ 9 Республика муассасалари █                     19   79 дан · 43,0% › ││
   │ │   Ҳудудий эмас — марказий тобе муассасалар                             ││
   │ │ …                                                                      ││
   │ │15 Хоразм вилояти                                 0  186 дан · 87,1% › ││
   │ └────────────────────────────────────────────────────────────────────────┘│
   │ Шкала нисбий — устун узунлиги энг катта қиймат (337) га нисбатан.          │
   ├──────────────────────────────────────────────────────────────────────────┤
4  │ Уланмаган ташкилотлар рўйхати                                             │
   │ ┌ [Қидириш: ном, СТИР ёки раҳбар] [Ҳудуд ▾][Кўрсатиш] [Excel'га юклаш] ─┐│
   │ │ 1 012 қатор · Ҳудуд бўйича (уланмагани кўп ҳудуддан бошлаб)   (caption)││
   │ │ Ташкилот номи        Ҳудуд      СТИР    Раҳбар  Телефон  Манзил        ││ 32px
   │ │ ------------------------------------------------------------------------││ rows
   │ │ Samarqand tumani …   Самарқанд  305…    —       —        —             ││
   │ │ …                                                                      ││
   │ │            [Барчасини кўрсатиш (1 012)]                                ││
   │ └────────────────────────────────────────────────────────────────────────┘│
   │ Манба ва усул: раҳбар, телефон ва манзил реестрдан СТИР бўйича олинади.   │
   │ Уланмаган 1 012 ташкилотдан 58 тасида раҳбар ва телефон бор (5,7%).       │
   │                                                                          │
   │ ┌─ Бу маълумот нимани кўрсатмайди ──────────────────────────────────────┐│
   │ │ · Рўйхатда 275 рўйхатдан чиқарилган ташкилот йўқ.                     ││
   │ │ · Бир СТИР бир нечта ташкилотга тегишли — қуйи бўлинма бош            ││
   │ │   ташкилотнинг контактини олади.                                      ││
   │ │ · Маълумот 02.07.2026 ҳисоботидан; ундан кейинги уланишлар йўқ.       ││
   │ └───────────────────────────────────────────────────────────────────────┘│
   ├──────────────────────────────────────────────────────────────────────────┤
5  │ Топшириқ                                                                  │180
   │ Самарқанд (337), Фарғона (290) ва Жиззах (134) вилоятлари — 761 ташкилот  │
   │ 15.08.2026 гача уланиши шарт; қолган 12 гуруҳда 251 ташкилот.             │
   │ Муддат: 100% уланиш — 15.08.2026 (5 кун қолди)                            │
   │ [Excel'га юклаш]   [Уланиш динамикаси ›]  [Умумий кўриниш ›]              │
   └──────────────────────────────────────────────────────────────────────────┘
```

**What draws the eye, step by step.** (0) the serif question, the only 28 px line at the top;
(1) the 44 px mono `1 012` — the largest object on the page, and the only one; (2) three 24 px
figures on a single baseline, no cards to compete; (3) the ranked bars, whose length ordering is the
first thing the eye reads as a shape, with three alarm rules on the left edge of the worst three;
(4) the table, which is grey until searched; (5) the order sentence, last, so recency carries it.

### 2.2 `/ulanmaganlar` — mobile 390

```
╔══════════════════════════════╗
║ ⬤ HRM ARGOS   [ЎЗ|РУ] chips ║
╚══════════════════════════════╝
0│ Қайси ташкилотларни улаш    │  h1 wraps to 2 lines
 │ қолди?                     │
 │ 02.07.2026 ҳолатига        │  stamp wraps, ` · ` becomes a line break
 │ Ташкилотлар: 3 886         │
 │ [Захира нусха]             │
 ├────────────────────────────┤
1│ 1 012 ташкилот ҳали        │
 │ уланмаган; шундан 761 таси │
 │ уч ҳудудда — Самарқанд,    │
 │ Фарғона, Жиззах.           │
 │ 1 012        (still 44px)  │  figure-xl does NOT clamp (00 §5)
 │ 3 886 ташкилотдан          │
 │ Мақсад — 0; 15.08.2026     │
 ├────────────────────────────┤
2│ Учта ҳудудда         761   │  facts stack, hairline between,
 │ 1 012 нинг 75,2% и         │  each keeps its basis and comparator
 │ ──────────────────────     │
 │ Раҳбар ва тел.        58   │
 │ ──────────────────────     │
 │ Рўйхатдан чиқ.       275   │
 ├────────────────────────────┤
3│ Қайси ҳудудда қанча қолган │  all 15 rows, no scroller;
 │ ▌1 Самарқанд ███████ 337 › │  countText drops to a second line
 │      481 дан · 20,6%       │
 │ ▌2 Фарғона   ██████  290 › │
 │ …                          │
 ├────────────────────────────┤
4│ [Қидириш…]                 │  controls stack full-width
 │ [Ҳудуд ▾] [Кўрсатиш]       │
 │ [Excel'га юклаш]           │
 │ ┌──────────────────────┐→  │  table scrolls sideways inside its
 │ │Ташкилот│Ҳудуд│СТИР…  │   │  own container; «Ташкилот номи» frozen;
 │ └──────────────────────┘   │  NO column dropped
 │ Манба ва усул: …           │
 │ [Бу маълумот нимани…]      │
 ├────────────────────────────┤
5│ Топшириқ …                 │
 │ [Excel'га юклаш]           │
 └────────────────────────────┘
```

### 2.3 `/trend` — desktop 1280 (state A: one snapshot, the repo as committed)

```
0  │ Уланиш суръати муддатга етадими?                                          │ 96
   │ 02.07.2026 ҳолатига · HRM ARGOS уланиш ҳисоботи · Ҳисоботлар: 1           │
   │ [Захира нусха]                                                            │
   ├──────────────────────────────────────────────────────────────────────────┤
1  │ Ҳозирча битта ҳисобот бор — 02.07.2026: уланиш даражаси 66,9%.            │
   │ Ўзгаришни ҳисоблаш учун иккинчи ҳисобот керак.                            │200
   │                                                                           │
   │ 66,9%   ┌──────────────────────────────────────────────────────────┃      │
   │ (44px)  │██████████████████████████████████████▏                   ┃      │
   │         └──────────────────────────────────────────────────────────┃      │
   │         0        25%           50%           75%             100%         │
   │         уланган 2 599 · уланмаган 1 012 · рўйхатдан чиқарилган 275        │
   ├──────────────────────────────────────────────────────────────────────────┤
2  │ Уланмаган                    Муддатгача                                  │120
   │ 1 012                        5 кун                                        │
   │ 3 886 ташкилотдан            15.08.2026                                   │
   │ │ мақсад 0 — 15.08.2026                                                   │
   ├──────────────────────────────────────────────────────────────────────────┤
3  │ Қайси ҳудуд қимирлади                                                     │
   │ ┌──────────────────────────────────────────────────────────────────────┐ │480
   │ │  Ҳудудлар кесимидаги ўзгариш иккита ҳисоботдан бошлаб кўринади.       │ │
   │ │  Ҳозир битта ҳисобот бор.                                             │ │
   │ │  [Уланмаганлар рўйхати ›]                                             │ │
   │ └──────────────────────────────────────────────────────────────────────┘ │
   ├──────────────────────────────────────────────────────────────────────────┤
4  │ Уланиш даражасининг вақт бўйича ўзгариши                                  │
   │ ┌ Кўлам: [Жами (Республика бўйича) ▾] [Кўрсатиш] ──────────────────────┐ │
   │ │ 100% ─────────────── Мақсад 100% — 15.08.2026 ──────────────         │ │
   │ │                                                                       │ │ 320
   │ │  Ҳозирча битта ҳисобот мавжуд. Янги ҳисоботлар юкланган сари          │ │
   │ │  динамика тўлдирилиб боради.                     ● 02.07 · 66,9%      │ │
   │ │   0% ──────────────────────────────────────────────────────────       │ │
   │ └───────────────────────────────────────────────────────────────────────┘ │
   │ Манба ва усул: ҳар нуқта — ARGOS ҳисоботининг санаси…                     │
   │ ┌ Ҳисоботлар (1 қатор, санадан бошлаб) ────────────────────────────────┐ │
   │ │ Ҳисобот санаси │Юкланган вақти│ Жами │Уланган│Уланиш,%│Уланмаган│Ўзг.│ │
   │ │ 02.07.2026     │02.07.2026 05:00│3 886│ 2 599 │ 66,9%  │ 1 012  │ —  │ │
   │ └───────────────────────────────────────────────────────────────────────┘ │
   │ [Бу маълумот нимани кўрсатмайди …]                                        │
   ├──────────────────────────────────────────────────────────────────────────┤
5  │ Топшириқ · Муддат: 100% уланиш — 15.08.2026 (5 кун қолди)                 │180
   │ [Excel'га юклаш] [Уланмаганлар рўйхати ›] [Умумий кўриниш ›]              │
```

State B (≥ 2 snapshots) differs only in bands 1, 2 and 3: band 1 carries the movement sentence,
band 2 gains the third fact «Охирги икки ҳисобот орасида», band 3 becomes the ranked list described
in §3.2.4. Nothing else moves.

### 2.4 `/trend` — mobile 390

Single column. Band 3's empty state keeps its 420 px reservation (do not collapse it — the height
is what stops the chart jumping when a second snapshot arrives). The scope `<select>` and its
submit button go full width, stacked, above the chart. The chart height clamps to 260 px. The
snapshot table scrolls sideways with «Ҳисобот санаси» frozen.

### 2.5 `/hududlar/[region]` — desktop 1280

```
   │ ‹ Барча ҳудудлар                                        (label, blue)     │ 26
0  │ Самарқанд вилояти: улаш иши қанча қолди?           (h1, PT Serif 28)     │ 96
   │ 02.07.2026 ҳолатига · HRM ARGOS уланиш ҳисоботи · Ташкилотлар: 481        │
   │ [Захира нусха]                                                            │
   ├──────────────────────────────────────────────────────────────────────────┤
1  │ Самарқанд вилояти: 481 ташкилотдан 99 таси уланган (20,6%),               │
   │ 337 таси уланмаган.                                        (PT Serif 28) │200
   │ 20,6%   ┌──────────────────────────────────────────────────────────┃      │
   │ (44px)  │███████████▏                                              ┃      │
   │         └──────────────────────────────────────────────────────────┃      │
   │         0        25%           50%           75%             100%         │
   │         уланган 99 · уланмаган 337 · рўйхатдан чиқарилган 45              │
   │         │ республика 66,9% · −46,3 фоиз пункти            (chip)          │
   ├──────────────────────────────────────────────────────────────────────────┤
2  │ Уланмаган              Рўйхатдан чиқарилган    Ҳудудлар орасида          │120
   │ 337                    45                      14 / 14                    │
   │ 481 ташкилотдан 70,1%  481 ташкилотдан         уланиш даражаси бўйича;    │
   │ │ мақсад 0 — 15.08.2026                        1-ўрин — энг юқори         │
   │                                                │ республика 66,9%         │
   ├──────────────────────────────────────────────────────────────────────────┤
4  │ Ташкилотлар рўйхати                                                       │
   │ ┌ [Қидириш…] [Ҳолат ▾][Кўрсатиш]              [Excel'га юклаш] ─────────┐│
   │ │ 481 қатор · Ҳолат бўйича (уланмагандан бошлаб)               (caption)││
   │ │ Ташкилот номи      СТИР   Раҳбар  Телефон  Манзил   Ҳолат             ││ 32px
   │ └───────────────────────────────────────────────────────────────────────┘│
   │ Манба ва усул: …    [Бу маълумот нимани кўрсатмайди …]                    │
   ├──────────────────────────────────────────────────────────────────────────┤
5  │ Топшириқ                                                                  │180
   │ Самарқанд вилоятида 337 ташкилот 15.08.2026 гача уланиши шарт.            │
   │ Муддат: 100% уланиш — 15.08.2026 (5 кун қолди)                            │
   │ [Excel'га юклаш] [Ҳудуднинг динамикаси ›] [Барча уланмаганлар ›]          │
```

Band 3 is **absent**, by design (§3.3.4). Its 48 px band gap is absent with it — bands 2 and 4 sit
48 px apart, not 96.

### 2.6 `/hududlar/[region]` — mobile 390

Same stacking rules as `/ulanmaganlar`. The `xl` rule's scale labels (`0 / 25% / 50% / 75% / 100%`)
stay; the counts line wraps to two lines rather than dropping a count.

### 2.7 `/not-found` — desktop 1280 and mobile 390 (one layout, max-width 680)

```
   ┌──────────────────────────────────────────────────────┐
1  │ Бундай саҳифа йўқ                    (h1, PT Serif 28)│
2  │ Сўралган ҳудуд ёки саҳифа мавжуд эмас. Ҳудуд номи     │  body, ≤68ch
   │ манзилда нотўғри ёзилган бўлиши мумкин.               │
   │                                                       │
3  │ Ҳудудлар                                    (section) │
   │ Қорақалпоғистон Республикаси   Сирдарё вилояти        │  2 columns ≥640,
   │ Андижон вилояти                Сурхондарё вилояти     │  1 column below.
   │ …                              Тошкент шаҳри          │  15 links, 24px rows
   │ Республика муассасалари                               │
   │                                                       │
4  │ [Бош саҳифага қайтиш]                                 │
   └──────────────────────────────────────────────────────┘
```

No «404». No hero numeral. The region list *is* the page's usefulness.

### 2.8 `/admin` — desktop 1280 (max-width 900, the console is not a data page)

```
0  │ Янги ҳисоботни юклаш                             (h1, PT Serif 28)      │
   │ ARGOS берган файлни юкланг — дашборд шу заҳоти янгиланади.               │
   ├────────────────────────────────────────────────────────────────────────┤
1  │ Админ пароли                                                            │
   │ [••••••••••••••••••••]  Парол учала маълумот тўпламига бирдай.          │
   ├────────────────────────────────────────────────────────────────────────┤
2  │ Уланиш ҳисоботи (.xlsx)                                       (h2)      │
   │ Ҳозир дашбордда: 02.07.2026 · юкланган 02.07.2026 05:00                 │
   │ ┌ Файл ────────────────────┐ ┌ Реестр (ихтиёрий) ──────────────────┐   │
   │ │ «Маълумотлар» ва «Ҳисобот»│ │ Раҳбар/телефон/манзил билан бойитиш │   │
   │ │ варақлари бор файл        │ │ учун (кам ўзгаради)                 │   │
   │ │ [Файлни танланг]          │ │ [Файлни танланг]                    │   │
   │ └───────────────────────────┘ └─────────────────────────────────────┘   │
   │ ┌ Юклашдан олдин текшириш ───────────────── ✓ Текширилди ────────────┐  │
   │ │ Жами 3 886   Уланган 2 599   Уланмаган 1 012   Уланиш 66,9%        │  │
   │ └────────────────────────────────────────────────────────────────────┘  │
   │ [Дашбордни янгилаш]                                                     │
   │ ┌ Юкланган ҳисоботлар (3 қатор, янгисидан бошлаб) ───────────────────┐  │
   │ │ Ҳисобот санаси │ Уланиш │ Уланган/Жами │ Юкланган вақти            │  │
   │ └────────────────────────────────────────────────────────────────────┘  │
   ├────────────────────────────────────────────────────────────────────────┤
3  │ Маълумот тўлдирилиши (кунлик CSV)      … same block shape …             │
   ├────────────────────────────────────────────────────────────────────────┤
4  │ Кадрлар ва пенсия ёши (CSV)            … same block shape …             │
```

Mobile 390: the two file cards stack; the preview stat row becomes 2 × 2; the history table scrolls
sideways with the date column frozen. Nothing else changes.

---

## 3. BAND-BY-BAND SPEC

Conventions for this section: `S` = the dictionary (`await getS()` — every `page.tsx` here is a
Server Component except `/admin`); `lang` = `await getLang()`; `snap`/`isSeed` =
`await getLatestSnapshot()`; `reg` = `await getRegistry()`; `hist` = `await getHistory()`.
Every number reaching the DOM passes through `lib/format.ts`. No component calls `.toFixed`.

### 3.1 `/ulanmaganlar`

**Page-level derivation (runs once, top of `page.tsx`):**

```ts
const un      = snap.orgs.filter(o => o.status === "ulanmagan");            // 1 012
const groups  = [...snap.regions].sort((a, b) => b.ulanmagan - a.ulanmagan); // 15 rows
const withUn  = groups.filter(r => r.ulanmagan > 0);                        // 14 rows
const top3    = groups.slice(0, 3);                                          // 337/290/134
const top3Sum = top3.reduce((s, r) => s + r.ulanmagan, 0);                   // 761
const rest    = snap.totals.ulanmagan - top3Sum;                             // 251
const maxUn   = groups[0].ulanmagan;                                         // 337
const contact = un.filter(o => reg[o.stir]?.rahbar && reg[o.stir]?.tel).length; // 58
const ulContact = snap.orgs.filter(o => o.status === "ulangan" && reg[o.stir]?.rahbar).length; // 2 538
const rank    = new Map(groups.map((r, i) => [r.name, i]));   // region → sort key for the table
const sp      = await searchParams;                            // { hudud?: string }
const picked  = typeof sp.hudud === "string"
                  ? regionFromSlug(sp.hudud, withUn.map(r => r.name)) : undefined;
const rows    = picked ? un.filter(o => o.region === picked) : un;
```

| Band | Primitive and props | Values, and where each comes from | Empty / missing behaviour |
|---|---|---|---|
| **0 Сарлавҳа** | `<PageHead title={S.unconnected.h1} sources={[{ asOf: S.ui.asOf(fmtDate(snap.date)), source: S.unconnected.sourceShort, population: S.unconnected.population(fmtInt(snap.totals.total)), seed: isSeed, seedLabel: S.ui.seed, seedHint: S.ui.seedHint }]} />` | `snap.date` = `2026-07-02` → «02.07.2026 ҳолатига». `snap.totals.total` = 3 886. `isSeed` = true for the committed seed → the badge renders. | `snap` never throws (`lib/data.ts` always returns the seed). If `snap.orgs` is empty the head still renders; bands 1–5 take their zero branches. |
| **1 Хулоса** | `<Verdict sentence={…} figure={fmtInt(snap.totals.ulanmagan)} denominator={S.unconnected.ofTotal(fmtInt(snap.totals.total))} benchmark={{ label: S.unconnected.targetChip(fmtDate("2026-08-15")), delta: deadlineText, state: "below" }} />` — **no `rule`**: the metric here is a count of organisations still to do, not an establishment ratio; the ratio is `/`'s governing figure and `/trend`'s. | Sentence: see §4.1. Figure `1 012` = `snap.totals.ulanmagan`. Denominator `3 886 ташкилотдан`. Benchmark label «Мақсад — 0», delta = the days-to-deadline string of §0.2 rule 5. | `ulanmagan === 0` → `sentence = S.unconnected.findingDone(fmtDate(snap.date))`, figure `0`, `state: "met"`. Bands 3–5 take their done branches. |
| **2 Уч далил** | `<FactRow facts={[f1, f2, f3]} />` | `f1` = {label `S.unconnected.factTop3`, value `fmtInt(761)`, basis `S.unconnected.factTop3Basis(fmtPct(761/1012, 1))` → «1 012 нинг 75,2% и», benchmark {label `S.unconnected.factTop3Cmp(fmtInt(251))`}}. `f2` = {label `S.unconnected.factContact`, value `fmtInt(58)`, basis `S.unconnected.factContactBasis(fmtPct(58/1012, 1))` → «1 012 нинг 5,7% и», benchmark {label `S.unconnected.factContactCmp(fmtPct(2538/2599, 0))` → «уланганларда 98%», a chip}}. `f3` = {label `S.unconnected.factRemoved`, value `fmtInt(275)` = `snap.totals.ochirilgan`, basis `S.unconnected.factRemovedBasis(fmtInt(3886))`, **no benchmark** — the data defines no target for deregistration and none is invented}. | Fewer than 3 non-zero groups → `f1` still renders with the groups that exist and the sentence uses the same list. `ochirilgan === 0` → `f3` renders `0` (a genuine zero, not `—`). |
| **3 Қаерда** | `<WhereBand id="qayerda" title={S.unconnected.whereTitle} hint={S.unconnected.whereHint} list={<RankedList id="unconnected-rank" items={items} axisMax={maxUn} axisNote={S.unconnected.axisNote(fmtInt(maxUn))} offMapHint={S.overview.republicHint} />} />` — **no `map`** (§7 cut 1). | `items` = all 15 `groups`, worst-first by `ulanmagan`: `{ name: r.name, label: regionLabel(r.name, lang), href: '/hududlar/' + regionSlug(r.name), value: r.ulanmagan, valueText: fmtInt(r.ulanmagan), countText: S.unconnected.rowCount(fmtInt(r.total), fmtPct(r.percent, 1)) → «481 дан · 20,6%», flag: i < 3, offMap: !isGeographicRegion(r.name) }`. | `groups.length === 0` → `<EmptyState kind="not-yet" message={S.unconnected.noRegions} minHeight={360} />` in the list slot. A group with `ulanmagan === 0` (Хоразм) renders a zero-length bar and `0` — **never** `—`, because zero here is measured. |
| **4 Тафсилот** | `<Panel title={S.unconnected.tableTitle} note={<Note variant="source" title={S.ui.note.source} items={[S.unconnected.sourceNote1, S.unconnected.sourceNote2(fmtInt(58), fmtInt(1012), fmtPct(58/1012,1))]} />}>` containing the scope form and `<DataTable …/>`; followed by `<Note variant="limits" title={S.unconnected.limitsTitle} items={[l1,l2,l3]} />`. | See the table spec below. | See below. |
| **5 Топшириқ** | `<OrderBand id="topshiriq" title={S.unconnected.orderTitle} order={…} deadline={{ label: S.unconnected.deadlineLabel, date: fmtDate("2026-08-15"), state: "below" }} export={exportSpec} links={[{label: S.unconnected.linkTrend, href: "/trend", hint: S.unconnected.linkTrendHint}, {label: S.unconnected.linkOverview, href: "/"}]} />` | `order` = `S.unconnected.order(names, fmtInt(761), fmtDate("2026-08-15"), fmtInt(251))`, where `names` = the three worst groups rendered as «Самарқанд вилояти (337), Фарғона вилояти (290), Жиззах вилояти (134)» — built by joining `regionLabel(r.name, lang) + " (" + fmtInt(r.ulanmagan) + ")"` with `«, »`. | `ulanmagan === 0` → `order = S.unconnected.orderDone(fmtDate(snap.date))`, `deadline.state = "met"`, links unchanged, export still offered. |

**Band 4, the register table — exact configuration**

```tsx
<DataTable
  id="unconnected-table"
  caption={S.unconnected.tableCaption}     // DataTable appends row count + applied sort
  density="compact"                        // 32 px rows — an organisation-scale table
  columns={[
    { key: "name",   header: S.unconnected.col.name,   align: "start", sortable: true },
    { key: "region", header: S.unconnected.col.region, align: "start", sortable: true },
    { key: "stir",   header: S.unconnected.col.stir,   align: "start", width: "11ch",
      hint: S.unconnected.stirHint },
    { key: "rahbar", header: S.unconnected.col.rahbar, align: "start" },
    { key: "tel",    header: S.unconnected.col.tel,    align: "start", width: "16ch" },
    { key: "manzil", header: S.unconnected.col.manzil, align: "start" },
  ]}
  rows={rows.map(o => {
    const e = reg[o.stir] ?? {};
    return { key: `${o.stir}-${o.name}`, cells: [
      cellText(o.name, { title: o.name }),                       // never end-truncated, wraps ≤2 lines
      cellText(regionLabel(o.region, lang),
               { sort: String(rank.get(o.region)).padStart(2, "0") + o.name.toLowerCase() }),
      cellText(o.stir),
      e.rahbar ? cellText(e.rahbar) : cellNone(),
      e.tel    ? cellText(e.tel)    : cellNone(),
      e.manzil ? cellText(e.manzil) : cellNone(),
    ]};
  })}
  defaultSort={{ column: 1, direction: "asc" }}   // region rank asc = worst region first
  filter={{ placeholder: S.unconnected.search, empty: S.unconnected.filterEmpty }}
  collapse={{ rows: 25 }}
  export={exportSpec}
/>
```

* **Sort.** `defaultSort` is column 1 ascending, whose sort key is the region's *rank by
  `ulanmagan`* zero-padded, then the organisation name. The table therefore opens in exactly the
  order Band 3 ranked, and ties inside a region are alphabetical. This is the worst-first rule of
  §6 applied to a table whose rows carry no numeric metric of their own.
* **Search** covers **name + STIR + rahbar** — protection item 2. `DataTable.filter` as specified
  searches the first text column only; see the Foundation request in §11.1.
* **No `ruleColumn`** — no column on this table is the `<h1>` metric.
* **Missing contacts** are `cellNone()`, which renders `—` with an `sr-only` «маълумот йўқ» and
  sorts last in both directions. This is the audit's protection item 5: the gap is itself the
  finding, and on 94,3 % of rows it will be a dash.
* **`Манзил` stays a column.** It is 5,9 % filled and mostly dashes, and it is kept anyway because
  protection item 5 names it and because a dash there tells the registry team what to fix.
* **Empty states.** `rows.length === 0` because a region filter matched nothing →
  `filter.empty` text inside the table body (a `zero` state). `un.length === 0` (nothing left to
  connect) → the table is replaced by `<EmptyState kind="zero" message={S.unconnected.allDone} minHeight={240} />`.

**The region scope form** (`?hudud=`), rendered inside the panel, above the table, in the same row
as the search box at ≥ 640 px:

```tsx
<form method="get" action="/ulanmaganlar" className="…">
  <label htmlFor="hudud">{S.unconnected.scopeLabel}</label>
  <select id="hudud" name="hudud" defaultValue={sp.hudud ?? ""}>
    <option value="">{S.unconnected.allRegions}</option>
    {withUn.map(r => (
      <option key={r.name} value={regionSlug(r.name)}>
        {regionLabel(r.name, lang)} — {fmtInt(r.ulanmagan)}
      </option>
    ))}
  </select>
  <button type="submit">{S.unconnected.scopeApply}</button>
</form>
```

Options are built **only from regions that actually have unconnected organisations** (protection
item 3 — 14 of the 15 groups; Хоразм is absent because an option leading to an empty list is a false
lead). Each option prints its count, so the select is itself a ranking. The active scope is
reflected in the `<caption>` via `S.unconnected.tableCaptionScoped(label)`.

**The export** — protection item 1, unchanged in substance:

```ts
const exportSpec: ExportSpec = {
  filename: `HRM_ARGOS_ulanmaganlar_${snap.date}`,   // dated filename convention preserved
  sheet: S.unconnected.sheet,
  label: S.ui.export.label,
  columns: [S.unconnected.col.n, S.unconnected.col.name, S.unconnected.col.region,
            S.unconnected.col.stir, S.unconnected.col.rahbar, S.unconnected.col.tel,
            S.unconnected.col.email, S.unconnected.col.manzil, S.unconnected.col.status,
            S.unconnected.col.contract],
  rows: rows.map((o, i) => [i + 1, o.name, regionLabel(o.region, lang), o.stir,
                            reg[o.stir]?.rahbar ?? "", reg[o.stir]?.tel ?? "",
                            reg[o.stir]?.email ?? "", reg[o.stir]?.manzil ?? "",
                            S.status.ulanmagan, o.contract ?? ""],
  widths: [5, 44, 22, 12, 26, 16, 22, 40, 16, 16],
};
```

All ten columns, the ten widths, headers following the interface language while organisation names
never do, and the dated filename — every clause of protection item 1. The export follows the
**region scope and the search filter** (`rows` is the filtered set), which is the existing
behaviour and the reason the file is useful.

### 3.2 `/trend`

**Page-level derivation:**

```ts
const hist  = await getHistory();               // ManifestEntry[], chronological, 1 in the repo
const last  = hist[hist.length - 1];
const first = hist[0];
const prev  = hist.length >= 2 ? hist[hist.length - 2] : undefined;
const ppAll = (last.totals.percent - first.totals.percent) * 100;   // first → last
const ppStep= prev ? (last.totals.percent - prev.totals.percent) * 100 : undefined;
const gapPp = (1 - last.totals.percent) * 100;                       // 33,1 pp in the seed
const sp    = await searchParams;                                    // { hudud?: string }
const scope = typeof sp.hudud === "string"
  ? regionFromSlug(sp.hudud, last.regions.map(r => r.name)) : undefined;
```

| Band | Primitive and props | Values | Empty / missing behaviour |
|---|---|---|---|
| **0** | `<PageHead title={S.trend.h1} sources={[{ asOf: S.ui.asOf(fmtDate(last.date)), source: S.trend.sourceShort, population: S.trend.reports(fmtInt(hist.length)), seed: isSeed, seedLabel: S.ui.seed, seedHint: S.ui.seedHint }]} />` | «02.07.2026 ҳолатига · HRM ARGOS уланиш ҳисоботи · Ҳисоботлар: 1». `isSeed` from `getLatestSnapshot()` — `getHistory()` returns the merged seed entry, so when the only entry is `url === "seed"` the badge shows. | `hist` is never empty: `lib/data.ts` returns the seed entry. |
| **1** | `<Verdict sentence={…} figure={fmtPct(last.totals.percent, 0)} denominator={S.trend.ofTotal(fmtInt(last.totals.ulangan), fmtInt(last.totals.total))} rule={{ shtat: last.totals.total, band: last.totals.ulangan, valueText: fmtPct(last.totals.percent, 1), countsText: S.trend.counts(fmtInt(2599), fmtInt(1012), fmtInt(275)), alt: S.ui.rule.alt(…) }} />` | Figure **«67%»** (`figure-xl` ⇒ 0 decimals, 00 §5); `rule.valueText` is «66,9%» (a value block ⇒ 1 decimal) and is **not painted at `xl`** — `Verdict`'s `Figure` is the value block (00 §3), so the route still shows exactly one 44 px numeral and the number appears once per register. `countsText` = «уланган 2 599 · уланмаган 1 012 · рўйхатдан чиқарилган 275», so the unpainted part of the track is fully accounted for (1 012 + 275 = 1 287). No `benchmark` marker (§0.2 rule 3). | Sentence branches in §4.2. |
| **2** | `<FactRow facts={hist.length >= 2 ? [f1, f2, f3] : [f1, f3]} />` | `f1` = {label `S.status.ulanmagan`, value `fmtInt(1012)`, basis `S.trend.ofTotalShort(fmtInt(3886))`, benchmark {label `S.trend.targetZero(fmtDate("2026-08-15"))`}}. `f2` (≥2 only) = {label `S.trend.factStep`, value `fmtSigned(ppStep,1) + " " + S.ui.units.pp`, basis `S.trend.factStepBasis(fmtDate(prev.date), fmtDate(last.date))`}. `f3` = {label `S.trend.factDeadline`, value = the days string, basis `fmtDate("2026-08-15")`}. | `isNearlyUnchanged(ppStep)` → `f2.value = S.trend.nearlyUnchanged` and **no** arrow, no sign glyph, and the ±0,5 threshold is printed in the basis line. |
| **3** | ≥2 snapshots: `<WhereBand id="qayerda" title={S.trend.whereTitle} hint={S.trend.whereHint} list={<RankedList id="trend-rank" items={items} axisMin={Math.min(0, lo)} axisMax={hi}
  axisNote={S.trend.axisNote(fmtPp(lo,1), fmtPp(hi,1))} />} />` — **no map** (§7 cut 5). 1 snapshot: the same `WhereBand` with `list={<EmptyState kind="not-yet" message={S.trend.noHistory} action={{label: S.trend.noHistoryAction, href: "/ulanmaganlar"}} minHeight={420} />}` | `items` are the 15 groups **sorted by `Δpp` ascending** (least improvement first), and **the bar encodes `Δpp` too** — sort key and bar length are the same variable, so the column of bars reads as a shape in one glance, exactly as it does on the other five routes. `value` = `dpp`, `axisMin` = `min(0, min(dpp))`, `axisMax` = `max(dpp)`, `axisNote` = `S.trend.axisNote(fmtPp(lo,1), fmtPp(hi,1))` (**mandatory** — the scale is relative and signed). `valueText` = `fmtSigned(dpp,1) + " " + S.ui.units.pp`. The *level* moves into `countText` = `S.trend.rowLevel(fmtPct(r.percent,1), fmtInt(r.ulangan), fmtInt(r.total))` → «66,9% · 2 599 / 3 886». `flag: i < 3`. The `hint` names the sort. | A group present in `last` but absent from `first` (a new region in the feed) → `countText` uses `S.trend.rowNew`, `value: null` and `valueText: "—"` — the hatched no-data bar, because the delta genuinely does not exist for that group. It sorts last in both directions. Never 0 for "we don't know the delta", and never a zero-length bar that would read as "no movement". |
| **4** | `<Panel title={S.trend.chartTitle} note={<Note variant="source" title={S.ui.note.source} items={[S.trend.sourceNote1, S.trend.sourceNote2]} />}>` = scope form + `<TrendLine …/>`; then `<Panel title={S.trend.tableTitle}>` = `<DataTable …/>`; then `<Note variant="limits" …/>`. | See below. | See below. |
| **5** | `<OrderBand title={S.trend.orderTitle} order={S.trend.order(fmtInt(1012), fmtDate("2026-08-15"), fmtInt(hist.length))} deadline={{label: S.trend.deadlineLabel, date: fmtDate("2026-08-15"), state: "below"}} export={trendExport} links={[{label:S.trend.linkUnconnected, href:"/ulanmaganlar"},{label:S.trend.linkOverview, href:"/"}]} />` | The order names the outstanding count and the deadline; with one snapshot it additionally names what is missing: a second report. | — |

**Band 4, the chart:**

```tsx
<TrendLine
  points={series}                       // one series only
  seriesLabel={scope ? regionLabel(scope, lang) : S.trend.scopeAll}
  yMin={0} yMax={1}                     // NOT truncated — see the note below
  target={{ value: 1, label: S.trend.targetLine(fmtDate("2026-08-15")) }}
  height={320}
  ariaLabel={S.trend.chartAria}
  describedById="trend-table"
  singleNote={hist.length < 2 ? S.trend.single : undefined}
/>
```

`series` = `hist.map(h => ({ date: h.date, label: fmtDate(h.date).slice(0,5), value: scope ? (h.regions.find(r => r.name === scope)?.percent ?? null) : h.totals.percent, valueText: fmtPct(…, 1) }))`.
A snapshot that does not contain the scoped region yields `value: null` — the line **breaks**
(`connectNulls: false`) and both ends stay labelled; it is never interpolated and never zero.

**`yMin` is 0, deliberately.** The design system permits a truncated axis only on a line chart with
the minimum printed; the audit's defect 23 is that the current chart floors the axis just under the
observed minimum and pairs it with a glowing area and an «↑» badge, so a two-point regional series
looks like a rocket. The target is 100 % and the floor is 0 %, so the full axis is also the
*meaningful* axis here. No area fill. No knee dot (§7 cut 6). No in-chart delta badge (§7 cut 7).

**The scope form** — `components/trend/ScopeForm.tsx`, a **dual** component (no hooks, no
directive), rendered by `page.tsx`:

```tsx
export function ScopeForm(props: {
  options: { value: string; label: string }[];   // built by the page with regionLabel/regionSlug
  selected: string;                              // "" = all
  labelText: string; allText: string; applyText: string;
}): React.ReactElement;   // <form method="get" action="/trend"> + <select name="hudud"> + <button>
```

It renders only when `hist.length >= 2` **and** `last.regions.length > 0`; otherwise there is
nothing to scope and the control would be a dead end. This is protection item 15 preserved without
client state — it survives JavaScript being off, it is linkable (`/trend?hudud=samarqand`), and the
region page links straight into it.

**Band 4, the snapshots table** — the chart's text alternative (`describedById="trend-table"`):

| Column | Cell | Unit |
|---|---|---|
| Ҳисобот санаси | `cellText(fmtDate(h.date), { sort: h.date })` | — |
| Юкланган вақти | `cellText(fmtDateTime(h.uploadedAt), { sort: h.uploadedAt })` | — |
| Жами | `cellNum(h.totals.total, fmtInt(h.totals.total))` | `S.ui.units.orgs` |
| Уланган | `cellNum(h.totals.ulangan, fmtInt(h.totals.ulangan))` | `S.ui.units.orgs` |
| Уланиш | `cellRule({ sort: h.totals.percent, text: fmtPct(h.totals.percent,1), shtat: h.totals.total, band: h.totals.ulangan })` | `%` |
| Уланмаган | `cellNum(h.totals.ulanmagan, fmtInt(h.totals.ulanmagan))` | `S.ui.units.orgs` |
| Ўзгариш | `i === 0 ? cellNone() : cellNum(dpp, fmtSigned(dpp,1))` | `S.ui.units.pp` |

`density="regular"` (few rows), `ruleColumn: 4` — the one column carrying the `sm` rule, and it is
the `<h1>` metric. `defaultSort: { column: 0, direction: "asc" }` — chronological, matching the
chart's left-to-right axis, which is the deliberate and stated exception to worst-first (enc-8:
a chart and a table showing the same data on one screen share a sort direction). The first row's
Ўзгариш is `cellNone()` → `—`, never `0` and never `+0,0`. Export: the same columns.

`uploadedAt` on a public route is new (audit §7.11): «report dated 02.07, received 02.07 05:00» is
what leadership asks when it asks how fresh the list is.

### 3.3 `/hududlar/[region]`

**Page-level derivation:**

```ts
const { region: slug } = await params;                       // params is a Promise (Next 16)
const known = snap.regions.map(r => r.name);
const name  = regionFromSlug(slug, known);  if (!name) notFound();   // protection item 9
const stat  = snap.regions.find(r => r.name === name); if (!stat) notFound();
const orgs  = snap.orgs.filter(o => o.region === name);

// RANK OVER GEOGRAPHIC REGIONS ONLY — defect 9. «Республика муассасалари» is not a place.
const geo   = snap.regions.filter(r => isGeographicRegion(r.name))
                          .sort((a, b) => b.percent - a.percent);          // 14 rows, best first
const rank  = isGeographicRegion(name) ? geo.findIndex(r => r.name === name) + 1 : null;
const ppNat = (stat.percent - snap.totals.percent) * 100;                  // −46,3 for Самарқанд

const sp        = await searchParams;                                       // { holat?: string }
const statuses  = (["ulanmagan","ochirilgan","ulangan"] as Status[])
                    .filter(s => orgs.some(o => o.status === s));           // protection item 4
const holat     = statuses.includes(sp.holat as Status) ? sp.holat as Status : undefined;
const rows      = holat ? orgs.filter(o => o.status === holat) : orgs;
```

| Band | Primitive and props | Values (Самарқанд вилояти worked through) | Empty / missing behaviour |
|---|---|---|---|
| **back link** | a bare `next/link` to `/`, `label` step, `--color-blue`, text `S.region.back`, prefixed by `‹`, min height 24 px. Rendered above `PageHead`, inside band 0's `<section>`. Not a `DrilldownRow` — that primitive suffixes `›` and points forward. | «‹ Барча ҳудудлар» | — |
| **0** | `<PageHead title={S.region.h1(regionLabel(name, lang))} sources={[{ asOf: S.ui.asOf(fmtDate(snap.date)), source: S.unconnected.sourceShort, population: S.unconnected.population(fmtInt(stat.total)), seed: isSeed, seedLabel: S.ui.seed, seedHint: S.ui.seedHint }]} />` | «Самарқанд вилояти: улаш иши қанча қолди?» — unique per region, and no other route can collide with it. Population is **this region's** 481, not the national 3 886. | An unknown slug never reaches here (`notFound()`). |
| **1** | `<Verdict sentence={S.region.finding(label, fmtInt(481), fmtInt(99), fmtPct(0.2058,1), fmtInt(337))} figure={fmtPct(stat.percent,0)} denominator={S.trend.ofTotal(fmtInt(stat.ulangan), fmtInt(stat.total))} rule={{ shtat: stat.total, band: stat.ulangan, valueText: fmtPct(stat.percent,1), countsText: S.trend.counts(fmtInt(99), fmtInt(337), fmtInt(45)), alt: S.ui.rule.alt(…) }} benchmark={{ label: S.region.cmpNational(fmtPct(snap.totals.percent,0)), delta: `${fmtSigned(ppNat,1)} ${S.ui.units.pp}`, state: ppNat >= 0 ? "met" : "below" }} />` | Figure **«21%»** (0 decimals); `rule.valueText` «20,6%» feeds the title and the sr-only alt and is not painted at `xl` — one `figure-xl` on the route. Counts «уланган 99 · уланмаган 337 · рўйхатдан чиқарилган 45». One comparator only: «республика 67% · −46,3 фоиз пункти» — the chip's percentage takes the figure's grammar (0 decimals); the pp delta is not a percentage and keeps its decimal. | `stat.total === 0` → rule `band: null` (hatched «Маълумот йўқ»), figure `—`, sentence `S.region.findingEmpty(label)`. `ulanmagan === 0` → `S.region.findingDone(label, fmtInt(total))`, benchmark unchanged. `isNearlyUnchanged(ppNat)` → the delta string becomes `S.region.cmpNearly` with the ±0,5 threshold printed. |
| **2** | `<FactRow facts={[f1, f2, f3]} />` | `f1` = {`S.status.ulanmagan`, `fmtInt(337)`, basis `S.region.factLeftBasis(fmtInt(481), fmtPct(337/481,1))` → «481 ташкилотдан 70,1%», benchmark {label `S.trend.targetZero(fmtDate("2026-08-15"))`}}. `f2` = {`S.status.ochirilgan`, `fmtInt(45)`, basis `S.unconnected.factRemovedBasis(fmtInt(481))`, no benchmark}. `f3` = {`S.region.factRank`, value `14 / 14` built as `` `${rank} / ${geo.length}` `` — a share whose denominator is < 20, so **the percentage is suppressed and the pair is printed** (num-12), basis `S.region.rankBasis`, benchmark {label `S.region.cmpNational(fmtPct(snap.totals.percent,0))`}}. | **`Республика муассасалари` (rank === null)**: `f3` is replaced by {label `S.region.factRank`, value `—`, basis `S.overview.republicHint`} — no rank is asserted for a category that is not a place. `total === 0` → all three facts render `0`/`—` as measured. |
| **3** | **Omitted.** See §3.3.4. | | |
| **4** | `<Panel title={S.region.orgList} note={<Note variant="source" …/>}>` = status form + `<DataTable/>`; then `<Note variant="limits" title={S.region.limitsTitle} items={[…]} />`. | See below. | `orgs.length === 0` → `<EmptyState kind="not-yet" message={S.region.empty} minHeight={240} />` replaces the table; the export button is not rendered (an empty workbook is worse than no workbook). |
| **5** | `<OrderBand title={S.region.orderTitle} order={S.region.order(label, fmtInt(337), fmtDate("2026-08-15"))} deadline={{label: S.unconnected.deadlineLabel, date: fmtDate("2026-08-15"), state: stat.ulanmagan === 0 ? "met" : "below"}} export={exportSpec} links={links} />` | `links` = [{`S.region.linkTrend`, `/trend?hudud=${slug}#trend-chart`, hint `S.region.linkTrendHint`}, {`S.region.linkUnconnected`, `/ulanmaganlar?hudud=${slug}`}, {`S.region.linkOverview`, `/`}]. Three links, inside `DrilldownRow`'s 1–4 limit. | `ulanmagan === 0` → `order = S.region.orderDone(label, fmtInt(total))`. |

**3.3.1 The region org table**

Columns (6): Ташкилот номи · СТИР · Раҳбар · Телефон · Манзил · **Ҳолат**.
No Ҳудуд column — every row is this region, and a column with one repeated value is noise.
`density="compact"`, `collapse={{ rows: 25 }}` only when `rows.length > 25`.

`Ҳолат` is a plain text column (`StatusPill` is deleted — categorical colour does not exist in this
product), with a sort key that puts the work first:

```ts
const ORDER: Record<Status, string> = { ulanmagan: "0", ochirilgan: "1", ulangan: "2" };
cellText(S.status[o.status], { sort: ORDER[o.status] + o.name.toLowerCase() })
```

`defaultSort: { column: 5, direction: "asc" }` → уланмаган first, then рўйхатдан чиқарилган, then
уланган; alphabetical inside each. The caption says so.

**3.3.2 The status scope form** (`?holat=`), same shape as §3.1's region form, rendered only when
`statuses.length > 1` — protection item 4's exact condition preserved. Options are labelled with
their counts: «Уланмаган — 337». Unknown values fall back to "all".

**3.3.3 The export.** `filename: HRM_ARGOS_${slug}_${snap.date}` (protection item 1's dated
convention), the same ten columns as §3.1, `Ҳолат` filled from `S.status[o.status]` rather than a
hard-coded literal, and the exported set follows the active status filter and search.

**3.3.4 Why band 3 is omitted, stated rather than hidden**

The connection dataset has no sub-region grain: `Org` carries `region`, `name`, `stir`, `status`,
`contract` and nothing else (`lib/types.ts:5-11`). `RegistryEntry.mhobt` (the SOATO code) would
support a district rollup, but it is present on 1 478 of 2 496 registry keys overall and on ~6 % of
this route's unconnected rows — a district table built on it would be 94 % «маълумот йўқ» and would
imply a geography the data cannot support. So there is no honest «қаерда» *inside* a region, and
the finest grain that exists is the named-organisation table in band 4, which is where the reader
is sent. This absence is disclosed on-screen in the limits note (§8.3, item 3) rather than being
silently dropped.

### 3.4 `/not-found`

`app/not-found.tsx`, an `async` Server Component (permitted and already the pattern — the file
convention accepts no props, so it cannot know which slug failed; verified against
`node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/not-found.md`).

| # | Element | Spec |
|---|---|---|
| 1 | `<h1>` | `S.notFound.h1` in `title` (PT Serif 700, 28 px). The only `<h1>`. |
| 2 | `<p>` | `S.notFound.hint`, `body`, `--color-ink-2`, measure ≤ 68 ch. |
| 3 | `<h2>` + list | `S.notFound.regionsTitle`, then a `<ul>` of `next/link` for `[...GEO_REGIONS, REPUBLIC]` — 15 entries, `label` step, `--color-blue`, row height ≥ 24 px, `href={'/hududlar/' + regionSlug(name)}`, text `regionLabel(name, lang)`. Two columns at ≥ 640 px, one below. Order is `GEO_REGIONS`' declared order (the canonical display order), not alphabetical-by-translation, so ЎЗ and РУ show the same sequence. |
| 4 | link home | `S.notFound.home` → `/`, the one filled control on the page. |

Container `max-width: 680px`, top padding 64 px. No «404» numeral anywhere (§7 cut 10). No figure,
no card, no illustration. Region names are data and are never translated by the dictionary — they
go through `regionLabel`.

### 3.5 `/admin`

`app/admin/page.tsx` **remains a Client Component.** It is the single exception to §6.4: it parses
`.xlsx` and `.csv` in the browser, holds file state, and has no server-rendered figures to lose.
Floor 18 (readable with JavaScript disabled) does not apply to an upload console and is recorded as
not-applicable in §10.

**Structure**

```
PageHead (h1 + subtitle)          ← sources={[]}, no dataset stamp at page level
Credential block                  ← ONE password field for the whole page
UploadBlock × 3                   ← connection · completion · kadrlar
```

**Credential block.** One `<label>` + `<input type="password">` at the top, with
`S.admin.passwordNote` beneath: «Парол учала маълумот тўпламига бирдай». One field, one state —
which is what the code already did; the page now says so instead of rendering the same state three
times (defect 17). Disabled publish buttons keep their existing `!password` condition.

**`components/admin/UploadBlock.tsx`** — route-local, `"use client"`, one instance per dataset:

```tsx
export interface PreviewStat { label: string; value: string }

export interface UploadBlockProps {
  id: string;
  title: string;                    // «Уланиш ҳисоботи (.xlsx)»
  hint: string;                     // what the file is, in the operator's words
  /** «Ҳозир дашбордда: 02.07.2026 · юкланган 02.07.2026 05:00», or undefined before load. */
  liveLine?: string;
  files: {
    label: string; hint: string; accept: string; required?: boolean;
    picked?: string; onPick: (f: File | undefined) => void;
  }[];                              // 1 for completion/kadrlar, 2 for connection
  preview?: { verdict: "ok" | "warn"; verdictText: string; stats: PreviewStat[] };
  /** Parser warnings, rendered VERBATIM — they name the offending row. */
  warnings?: string[];
  warningsTitle: string;
  /** Parse-time failure: shown inside the file group. */
  parseError?: string;
  /** Publish-time failure: shown beside the button. Different slot, different meaning. */
  publishError?: string;
  publishLabel: string; publishingLabel: string;
  onPublish: () => void; canPublish: boolean; publishing: boolean;
  done?: { text: string; hint: string; href: string; hrefLabel: string; againLabel: string;
           onAgain: () => void };
  history?: React.ReactNode;        // a <DataTable/> built by the page
}
```

**Per-dataset configuration**

| Block | Files | Preview stats (from the parser, before any upload) | Verdict |
|---|---|---|---|
| Уланиш ҳисоботи | `hisobot.xlsx` (required) + `Реестр.xlsx` (**optional** — protection item 17) | Жами `t.total` · Уланган `t.ulangan` · Уланмаган `t.ulanmagan` · Уланиш `fmtPct(t.percent,1)` | `parsed.check.ok && parsed.warnings.length === 0` → `ok`; otherwise `warn`, and when `!check.ok` the block prints `S.admin.expectedGot(fmtInt(check.expected), fmtInt(check.got))` so the mismatch is a number, not an adjective |
| Тўлдирилиш | `HRM_tuldirilish_*.csv` | Ўртача `fmtPct(ct.avg,1)` · Ташкилотлар `fmtInt(ct.orgCount)` · Ҳеч нарса киритмаган `fmtInt(ct.zeroCount)` · 50% дан паст `fmtInt(ct.below50)` | `warnings.length === 0` → `ok`, else `warn` |
| Кадрлар | `HRM_kadrlar_*.csv` | Жами ходимлар `fmtInt(pt.total)` · Пенсия ёшида `fmtInt(pt.pensionWorking)` · Шу йили етади `fmtInt(pt.reaching)` · Ҳудудлар `fmtInt(regions.length)` | `warnings.length === 0` → `ok`, else `warn` |

All three parsers already return `warnings: string[]`; connection additionally returns
`check: { ok, expected, got }`. **Connection's warnings are currently parsed and never rendered** —
`UploadBlock` renders them for all three, which is defect 18 closed with fields that already exist.
Warnings render as a bordered list in `body`/`--color-ink-2` under the preview, titled
`S.admin.warningsTitle`, **never** in gold-on-card dust.

**Two error slots, two meanings** (defect 19). A parse failure is the parser's own message, rendered
verbatim inside the file group — for kadrlar this is the string that names the offending row, and
the existing comment explaining why it must not be replaced stays in the code. A publish failure is
rendered beside the publish button, with the distinct 401 / 501 / 400 texts preserved
(`S.admin.errAuth` / `S.admin.errNoStore` / the per-dataset parse text) and the HTTP-status suffix
appended only for other statuses. The two slots use different type and position; neither uses a red
banner fill.

**History** becomes a `DataTable` per block (`density="compact"`, `defaultSort: {column: 0,
direction: "desc"}` — newest first, an operator log reads newest-first), replacing three copy-pasted
`<ul>`s (defect 16 / cut list). Columns: Ҳисобот санаси · the dataset's key figure · Юкланган
вақти. This preserves protection item 16's audit trail and gives it a caption and `scope`
attributes for free.

**File pickers must be keyboard-reachable.** The current markup sets `className="hidden"` on the
`<input type="file">`, which removes it from the tab order and leaves a `<label>` that cannot be
focused — the console is keyboard-inoperable today. Use `.sr-only` on the input (focusable but
invisible), style the wrapping label with `:focus-within` to draw the 2 px `--color-blue` ring, and
give the label `htmlFor`/`id`. Quality floor 5 and 6.

**Success state** stays per-block (`done`), with its own destination link — `/` for connection,
`/toldirilish` for completion, `/pensiya` for kadrlar (protection item 18: three independently
publishable datasets, each with its own history and its own destination).

---

## 4. THE CONCLUSION LINE

Every sentence below is a **function in the dictionary** taking already-formatted strings, per D5.
None is hand-written prose about a value. Each is ≤ 20 words. Each names a number and its
comparison. The branch conditions are exhaustive and computable.

### 4.1 `/ulanmaganlar`

**Rendered today, against the committed seed:**

> **UZ** «1 012 ташкилот ҳали уланмаган; шундан 761 таси уч ҳудудда — Самарқанд вилояти, Фарғона вилояти, Жиззах вилояти.»
> **RU** «1 012 организаций ещё не подключены; из них 761 — в трёх регионах: Самаркандская область, Ферганская область, Джизакская область.»

**Template and branches.** Inputs: `left = snap.totals.ulanmagan`, `top3Sum`, `names` (the ≤ 3
worst groups by `ulanmagan`, joined with «, », each rendered through `regionLabel`),
`nGroups = groups.filter(r => r.ulanmagan > 0).length`.

| # | Condition | Key | UZ | RU |
|---|---|---|---|---|
| A | `left === 0` | `unconnected.findingDone(date)` | «Уланмаган ташкилот қолмади — барчаси ${date} ҳолатига уланган.» | «Неподключённых организаций не осталось — все подключены на ${date}.» |
| B | `left > 0 && top3Sum / left >= 0.5` | `unconnected.finding(left, top3, names)` | «${left} ташкилот ҳали уланмаган; шундан ${top3} таси уч ҳудудда — ${names}.» | «${left} организаций ещё не подключены; из них ${top3} — в трёх регионах: ${names}.» |
| C | `left > 0 && top3Sum / left < 0.5` | `unconnected.findingSpread(left, groups)` | «${left} ташкилот ҳали уланмаган; улар ${groups} ҳудудга тарқалган, бирортаси ярмини тутмайди.» | «${left} организаций ещё не подключены; они рассредоточены по ${groups} регионам, ни один не даёт половины.» |

Observed: `761 / 1 012 = 75,2 % ≥ 50 %` → branch **B**. If fewer than three groups have any
unconnected organisations, branch B still applies and `names` simply carries the groups that exist —
the word «уч» is replaced by the count via the same key taking `names` only (implementers: build
`names` with the count prefix «${n} ҳудудда — » when `n !== 3`; the key text uses `${names}` for
the whole clause, so no plural agreement is needed in either language).

### 4.2 `/trend`

**Rendered today (one snapshot in the repo):**

> **UZ** «Ҳозирча битта ҳисобот бор — 02.07.2026: уланиш даражаси 66,9%. Ўзгаришни ҳисоблаш учун иккинчи ҳисобот керак.»
> **RU** «Пока есть один отчёт — 02.07.2026: уровень подключения 66,9%. Для расчёта изменения нужен второй отчёт.»

**Template and branches.** Inputs: `ppAll = (last.percent − first.percent) × 100`,
`gapPp = (1 − last.percent) × 100`, `from = fmtPct(first.percent,1)`, `to = fmtPct(last.percent,1)`,
`pp = fmtPp(Math.abs(ppAll), 1)`, `gap = fmtPp(gapPp, 1)`.

| # | Condition | Key | UZ | RU |
|---|---|---|---|---|
| A | `hist.length < 2` | `trend.findingSingle(date, rate)` | «Ҳозирча битта ҳисобот бор — ${date}: уланиш даражаси ${rate}. Ўзгаришни ҳисоблаш учун иккинчи ҳисобот керак.» | «Пока есть один отчёт — ${date}: уровень подключения ${rate}. Для расчёта изменения нужен второй отчёт.» |
| B | `ppAll > 0.5` | `trend.findingUp(from, to, pp, gap)` | «Уланиш даражаси ${from} дан ${to} га — ${pp} фоиз пунктига ошди; 100% гача ${gap} фоиз пункти қолди.» | «Уровень подключения вырос с ${from} до ${to} — на ${pp} процентных пункта; до 100% осталось ${gap}.» |
| C | `ppAll < −0.5` | `trend.findingDown(from, to, pp, gap)` | «Уланиш даражаси ${from} дан ${to} га — ${pp} фоиз пунктига пасайди; 100% гача ${gap} фоиз пункти қолди.» | «Уровень подключения снизился с ${from} до ${to} — на ${pp} процентных пункта; до 100% осталось ${gap}.» |
| D | `isNearlyUnchanged(ppAll)` (`|ppAll| ≤ 0.5`) | `trend.findingFlat(rate, gap)` | «Уланиш даражаси деярли ўзгармаган (±0,5 фоиз пунктидан кам): ${rate}; 100% гача ${gap} фоиз пункти қолди.» | «Уровень подключения почти не изменился (менее ±0,5 п.п.): ${rate}; до 100% осталось ${gap}.» |

Branch D draws **no arrow and no sign glyph**, and prints its own threshold — the rule that stops a
0,2 pp wobble being reported as progress. Branches B and C carry the direction in the **verb**, so
the magnitude string stays unsigned and the sentence never reads «−4,2 фоиз пунктига пасайди».

### 4.3 `/hududlar/[region]`

**Rendered today for `/hududlar/samarqand`:**

> **UZ** «Самарқанд вилояти: 481 ташкилотдан 99 таси уланган (20,6%), 337 таси уланмаган.»
> **RU** «Самаркандская область: из 481 организации подключены 99 (20,6%), 337 — нет.»

The colon construction is deliberate: it avoids the Uzbek locative suffix (which would have to be
appended to a data value) and the Russian prepositional case (which the dictionary cannot inflect).
The same template therefore renders correctly for all 15 keys, including «Тошкент шаҳри» and
«Республика муассасалари».

| # | Condition | Key | UZ | RU |
|---|---|---|---|---|
| A | `stat.total === 0` | `region.findingEmpty(label)` | «${label}: бу гуруҳда ҳисоботда ташкилот кўрсатилмаган.» | «${label}: в отчёте по этой группе нет организаций.» |
| B | `stat.ulanmagan === 0` | `region.findingDone(label, total)` | «${label}: ${total} ташкилотнинг барчаси уланган.» | «${label}: все ${total} организаций подключены.» |
| C | otherwise | `region.finding(label, total, ulangan, rate, left)` | «${label}: ${total} ташкилотдан ${ulangan} таси уланган (${rate}), ${left} таси уланмаган.» | «${label}: из ${total} организаций подключены ${ulangan} (${rate}), ${left} — нет.» |

The comparison lives in the **benchmark chip beside the figure**, not in the sentence, because
Band 1 permits exactly one comparator and the chip is the one that survives a screenshot crop:
«республика 66,9% · −46,3 фоиз пункти» / «республика 66,9% · −46,3 п.п.».

### 4.4 `/not-found` and `/admin`

Neither screen opens with a computed finding, and neither may pretend to.
`/not-found` opens with a statement of fact («Бундай саҳифа йўқ») and a recovery list.
`/admin` opens with an instruction («ARGOS берган файлни юкланг — дашборд шу заҳоти янгиланади»).
Each `UploadBlock` opens with a *measured* line — «Ҳозир дашбордда: 02.07.2026 · юкланган
02.07.2026 05:00» — read from that dataset's history endpoint, not asserted.

---

## 5. COPY TABLE

This is the implementation list for `foundation-i18n` (§6.8 of the component contract). **NEW** =
add. **REWRITE** = the key exists and its text changes. **KEEP** = unchanged, listed so the
namespace can be reviewed as a whole. Every function-valued key takes **pre-formatted strings**;
none takes a raw `number`. Terminology follows `audit-i18n §5`: one word per concept —
**уланган / уланмаган / рўйхатдан чиқарилган**, **фоиз пункти** (never «фоиз банди»),
**ташкилот** (муассаса only for republic-level), **ҳисобот санаси**, brand always Latin
**HRM ARGOS**.

### 5.0 Conventions this table obeys

* Counter strings use the colon form («Ташкилотлар: 1 012» / «Организации: 1 012») so Russian needs
  no plural agreement — the defect behind «1 организаций» today.
* «Excel'га юклаш» is **not** re-declared per namespace; it comes from `ui.export.label`, and the
  apostrophe-after-Latin form is replaced there by «Excel файлга юклаш» / «Скачать в Excel».
* No string exceeds 25 words. No string contains «хатолик», «нотўғри», an error code, or an
  evaluative intensifier in data copy (build gate 32) — the two remaining `admin.err*` strings say
  what to do instead.
* Russian is budgeted at 1,5 × the Uzbek length; the slots that carry it here (fact labels, column
  headers) are all full-width or wrapping, and none is a fixed-width chip.

### 5.1 Consumed from `ui.*` — not redefined here

`ui.asOf` · `ui.seed` · `ui.export.label` · `ui.units.orgs` · `ui.units.people` · `ui.units.pp` ·
`ui.table.rows` · `ui.table.sortedBy` · `ui.table.asc` · `ui.table.desc` · `ui.table.sortBy` ·
`ui.table.worst` · `ui.table.noData` · `ui.table.showAll` · `ui.table.showLess` ·
`ui.table.searchLabel` · `ui.table.filterEmpty` · `ui.rule.alt` · `ui.rule.altUnknown` ·
`ui.note.source` · `ui.note.limits` · `ui.empty.notYet` · `ui.empty.zero` · `ui.empty.failed`.
Also consumed unchanged: `status.ulangan`, `status.ulanmagan`, `overview.republicHint`,
`kadrlar.republicNote`, `footer.*`.

### 5.2 `unconnected` — `/ulanmaganlar`

| Key | Kind | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|---|
| `unconnected.h1` | NEW | Қайси ташкилотларни улаш қолди? | Какие организации осталось подключить? | Band 0, `<h1>` |
| `unconnected.sourceShort` | NEW | HRM ARGOS уланиш ҳисоботи | Отчёт о подключении HRM ARGOS | Band 0 stamp |
| `unconnected.population` | NEW `(n)` | Ташкилотлар: ${n} | Организации: ${n} | Band 0 stamp |
| `unconnected.finding` | NEW `(left, top3, names)` | ${left} ташкилот ҳали уланмаган; шундан ${top3} таси уч ҳудудда — ${names}. | ${left} организаций ещё не подключены; из них ${top3} — в трёх регионах: ${names}. | Band 1 |
| `unconnected.findingSpread` | NEW `(left, groups)` | ${left} ташкилот ҳали уланмаган; улар ${groups} ҳудудга тарқалган, бирортаси ярмини тутмайди. | ${left} организаций ещё не подключены; они рассредоточены по ${groups} регионам, ни один не даёт половины. | Band 1, branch C |
| `unconnected.findingDone` | NEW `(date)` | Уланмаган ташкилот қолмади — барчаси ${date} ҳолатига уланган. | Неподключённых организаций не осталось — все подключены на ${date}. | Band 1, branch A |
| `unconnected.ofTotal` | NEW `(n)` | ${n} ташкилотдан | из ${n} организаций | Band 1, denominator |
| `unconnected.targetChip` | NEW `(date)` | Мақсад — 0; муддат ${date} | Цель — 0; срок ${date} | Band 1, benchmark chip |
| `unconnected.daysLeft` | NEW `(n, date)` | ${date} гача ${n} кун | до ${date} осталось дней: ${n} | chip delta, Band 5 |
| `unconnected.daysToday` | NEW `(date)` | Муддат — бугун, ${date} | Срок — сегодня, ${date} | same slot, `days === 0` |
| `unconnected.daysPast` | NEW `(date)` | Муддат ўтди — ${date} | Срок прошёл — ${date} | same slot, `days < 0` |
| `unconnected.factTop3` | NEW | Учта ҳудудда | В трёх регионах | Band 2, fact 1 label |
| `unconnected.factTop3Basis` | NEW `(share)` | 1 012 нинг ${share} и → шаблон: уланмаганларнинг ${share} и | ${share} от неподключённых | Band 2, fact 1 basis |
| `unconnected.factTop3Cmp` | NEW `(n)` | қолган ҳудудларда ${n} | в остальных регионах ${n} | Band 2, fact 1 chip |
| `unconnected.factContact` | NEW | Раҳбар ва телефони маълум | Известны руководитель и телефон | Band 2, fact 2 label |
| `unconnected.factContactBasis` | NEW `(share)` | уланмаганларнинг ${share} и | ${share} от неподключённых | Band 2, fact 2 basis |
| `unconnected.factContactCmp` | NEW `(share)` | уланганларда ${share} | у подключённых ${share} | Band 2, fact 2 chip |
| `unconnected.factRemoved` | NEW | Рўйхатдан чиқарилган | Снято с учёта | Band 2, fact 3 label |
| `unconnected.factRemovedBasis` | NEW `(n)` | ${n} ташкилотдан; бу рўйхатга кирмайди | из ${n} организаций; в список не входят | Band 2, fact 3 basis |
| `unconnected.whereTitle` | NEW | Қайси ҳудудда қанча қолган | Где сколько осталось | Band 3, `<h2>` |
| `unconnected.whereHint` | NEW | уланмаган ташкилотлар сони бўйича, кўпдан камга | по числу неподключённых организаций, от большего к меньшему | Band 3 hint |
| `unconnected.rowCount` | NEW `(total, rate)` | ${total} дан · уланиш ${rate} | из ${total} · подключение ${rate} | Band 3 row, `countText` |
| `unconnected.axisNote` | NEW `(max)` | Шкала нисбий — устун узунлиги энг катта қиймат (${max}) га нисбатан. | Шкала относительная — длина полосы задана наибольшим значением (${max}). | Band 3, under the list |
| `unconnected.noRegions` | NEW | Ҳисоботда ҳудудлар кесими йўқ. | В отчёте нет разреза по регионам. | Band 3 empty state |
| `unconnected.tableTitle` | NEW | Уланмаган ташкилотлар рўйхати | Список неподключённых организаций | Band 4, panel title |
| `unconnected.tableCaption` | NEW | Уланмаган ташкилотлар, ҳудуд бўйича — уланмагани кўп ҳудуддан бошлаб | Неподключённые организации, по регионам — начиная с региона с наибольшим числом | `<caption>` |
| `unconnected.tableCaptionScoped` | NEW `(label)` | Уланмаган ташкилотлар — ${label} | Неподключённые организации — ${label} | `<caption>` when `?hudud=` is set |
| `unconnected.scopeLabel` | NEW | Ҳудуд | Регион | scope form label |
| `unconnected.scopeApply` | NEW | Кўрсатиш | Показать | scope form submit |
| `unconnected.allRegions` | KEEP | Барча ҳудудлар | Все регионы | scope form, first option |
| `unconnected.search` | REWRITE | Ном, СТИР ёки раҳбар бўйича қидириш… (мас. 305) | Поиск по названию, ИНН или руководителю… (напр. 305) | table search box |
| `unconnected.filterEmpty` | NEW | Бу шарт бўйича ташкилот топилмади. Қидирувни тозаланг ёки бошқа ҳудудни танланг. | По этому условию организации не найдены. Очистите поиск или выберите другой регион. | table, zero-match state |
| `unconnected.allDone` | NEW | Уланмаган ташкилот қолмади. | Неподключённых организаций не осталось. | table, `un.length === 0` |
| `unconnected.stirHint` | NEW | Солиқ тўловчининг идентификация рақами — ташкилотларни таққослаш калити | Идентификационный номер налогоплательщика — ключ сопоставления организаций | СТИР column header `title` |
| `unconnected.col.n` | KEEP | № | № | export only |
| `unconnected.col.name` | KEEP | Ташкилот номи | Название организации | table + export |
| `unconnected.col.region` | KEEP | Ҳудуд | Регион | table + export |
| `unconnected.col.stir` | KEEP | СТИР | ИНН | table + export |
| `unconnected.col.rahbar` | KEEP | Раҳбар | Руководитель | table + export |
| `unconnected.col.tel` | KEEP | Телефон | Телефон | table + export |
| `unconnected.col.email` | KEEP | Электрон почта | Электронная почта | export only |
| `unconnected.col.manzil` | KEEP | Манзил | Адрес | table + export |
| `unconnected.col.status` | KEEP | Ҳолат | Статус | export only |
| `unconnected.col.contract` | REWRITE | Шартнома рақами | Номер договора | export only |
| `unconnected.sheet` | KEEP | Ташкилотлар | Организации | xlsx sheet name |
| `unconnected.sourceNote1` | NEW | Раҳбар, телефон ва манзил алоҳида реестрдан СТИР бўйича қўшилади. | Руководитель, телефон и адрес подставляются из отдельного реестра по ИНН. | Band 4, source note |
| `unconnected.sourceNote2` | NEW `(withContact, left, share)` | Уланмаган ${left} ташкилотдан ${withContact} тасида раҳбар ва телефон бор — ${share}. | Из ${left} неподключённых организаций руководитель и телефон есть у ${withContact} — ${share}. | Band 4, source note |
| `unconnected.limitsTitle` | NEW | Бу маълумот нимани кўрсатмайди | О чём эти данные не говорят | Band 4, limits box |
| `unconnected.limit1` | NEW `(n)` | Рўйхатда рўйхатдан чиқарилган ${n} ташкилот йўқ — улар улаш режасига кирмайди. | В списке нет ${n} снятых с учёта организаций — они не входят в план подключения. | limits item |
| `unconnected.limit2` | NEW | Бир СТИР бир нечта ташкилотга тегишли бўлиши мумкин: қуйи бўлинма бош ташкилотнинг раҳбари ва телефонини олади. | Один ИНН может относиться к нескольким организациям: подразделение наследует руководителя и телефон головной организации. | limits item |
| `unconnected.limit3` | NEW `(date)` | Маълумот ${date} ҳисоботидан; ундан кейин уланганлар бу рўйхатда кўринмайди. | Данные из отчёта от ${date}; подключившиеся позже в этом списке не отражены. | limits item |
| `unconnected.orderTitle` | NEW | Топшириқ | Поручение | Band 5, `<h2>` |
| `unconnected.order` | NEW `(names, sum, date, rest)` | ${names} — жами ${sum} ташкилот ${date} гача уланиши шарт; қолган ҳудудларда ${rest} ташкилот. | ${names} — всего ${sum} организаций должны подключиться до ${date}; в остальных регионах ${rest}. | Band 5 |
| `unconnected.orderDone` | NEW `(date)` | ${date} ҳолатига улаш иши тугалланган; рўйхат назорат учун сақланади. | На ${date} подключение завершено; список сохраняется для контроля. | Band 5, zero branch |
| `unconnected.deadlineLabel` | NEW | 100% уланиш муддати | Срок 100% подключения | Band 5 deadline |
| `unconnected.linkTrend` | NEW | Уланиш динамикаси | Динамика подключения | Band 5 link |
| `unconnected.linkTrendHint` | NEW | суръат муддатга етадими | успевает ли темп к сроку | Band 5 link hint |
| `unconnected.linkOverview` | NEW | Умумий кўриниш | Общий обзор | Band 5 link |

`unconnected.title`, `unconnected.subtitle`, `unconnected.export`, `unconnected.count`,
`unconnected.empty`, `unconnected.allStatuses`, `unconnected.noContact` are **REMOVED** (see §5.7).

### 5.3 `trend` — `/trend`

| Key | Kind | Uzbek Cyrillic | Russian | Where |
|---|---|---|---|---|
| `trend.h1` | NEW | Уланиш суръати муддатга етадими? | Успевает ли темп подключения к сроку? | Band 0 |
| `trend.sourceShort` | NEW | HRM ARGOS уланиш ҳисоботлари | Отчёты о подключении HRM ARGOS | Band 0 stamp |
| `trend.reports` | NEW `(n)` | Ҳисоботлар: ${n} | Отчёты: ${n} | Band 0 stamp |
| `trend.findingSingle` | NEW `(date, rate)` | Ҳозирча битта ҳисобот бор — ${date}: уланиш даражаси ${rate}. Ўзгаришни ҳисоблаш учун иккинчи ҳисобот керак. | Пока есть один отчёт — ${date}: уровень подключения ${rate}. Для расчёта изменения нужен второй отчёт. | Band 1, branch A |
| `trend.findingUp` | NEW `(from, to, pp, gap)` | Уланиш даражаси ${from} дан ${to} га — ${pp} фоиз пунктига ошди; 100% гача ${gap} фоиз пункти қолди. | Уровень подключения вырос с ${from} до ${to} — на ${pp} процентных пункта; до 100% осталось ${gap}. | Band 1, branch B |
| `trend.findingDown` | NEW `(from, to, pp, gap)` | Уланиш даражаси ${from} дан ${to} га — ${pp} фоиз пунктига пасайди; 100% гача ${gap} фоиз пункти қолди. | Уровень подключения снизился с ${from} до ${to} — на ${pp} процентных пункта; до 100% осталось ${gap}. | Band 1, branch C |
| `trend.findingFlat` | NEW `(rate, gap)` | Уланиш даражаси деярли ўзгармаган (±0,5 фоиз пунктидан кам): ${rate}; 100% гача ${gap} фоиз пункти қолди. | Уровень подключения почти не изменился (менее ±0,5 п.п.): ${rate}; до 100% осталось ${gap}. | Band 1, branch D |
| `trend.ofTotal` | NEW `(ulangan, total)` | ${total} ташкилотдан ${ulangan} таси уланган | из ${total} организаций подключены ${ulangan} | Band 1, denominator |
| `trend.ofTotalShort` | NEW `(total)` | ${total} ташкилотдан | из ${total} организаций | Band 2, fact basis |
| `trend.counts` | NEW `(ul, un, och)` | уланган ${ul} · уланмаган ${un} · рўйхатдан чиқарилган ${och} | подключено ${ul} · не подключено ${un} · снято с учёта ${och} | Band 1, rule `countsText` |
| `trend.targetZero` | NEW `(date)` | мақсад 0 — ${date} | цель 0 — ${date} | Band 2, fact 1 chip |
| `trend.factStep` | NEW | Охирги икки ҳисобот орасида | Между двумя последними отчётами | Band 2, fact 2 label |
| `trend.factStepBasis` | NEW `(from, to)` | ${from} → ${to} | ${from} → ${to} | Band 2, fact 2 basis |
| `trend.nearlyUnchanged` | NEW | деярли ўзгармаган | почти без изменений | Band 2, `|pp| ≤ 0,5` |
| `trend.nearlyBasis` | NEW | ўзгариш ±0,5 фоиз пунктидан кам | изменение менее ±0,5 п.п. | Band 2, threshold printed |
| `trend.factDeadline` | NEW | Муддатгача | До срока | Band 2, fact 3 label |
| `trend.whereTitle` | NEW | Қайси ҳудуд қимирлади | Какие регионы сдвинулись | Band 3 `<h2>` |
| `trend.whereHint` | NEW | ўзгариши энг кам ҳудуддан бошлаб; устун ҳам ўзгаришни кўрсатади | начиная с региона с наименьшим изменением; полоса показывает то же изменение | Band 3 hint |
| `trend.rowLevel` | NEW `(pct, ulangan, total)` | жорий даража ${pct} · ${ulangan} / ${total} | текущий уровень ${pct} · ${ulangan} / ${total} | Band 3 `countText` — the Δ is now the row's `valueText` and its bar |
| `trend.axisNote` | NEW `(lo, hi)` | Шкала нисбий: ўзгариш ${lo} — ${hi} оралиғида. Абсолют шкала эмас. | Шкала относительная: изменение в диапазоне ${lo} — ${hi}. Не абсолютная шкала. | `RankedList.axisNote`, mandatory here |
| `trend.rowNew` | NEW `(ulangan, total)` | биринчи ҳисоботда йўқ · ${ulangan} / ${total} | отсутствует в первом отчёте · ${ulangan} / ${total} | Band 3 row, new group |
| `trend.noHistory` | NEW | Ҳудудлар кесимидаги ўзгариш иккита ҳисоботдан бошлаб кўринади. Ҳозир битта ҳисобот бор. | Изменение по регионам видно начиная со второго отчёта. Сейчас есть один отчёт. | Band 3 empty state |
| `trend.noHistoryAction` | NEW | Уланмаганлар рўйхати | Список неподключённых | Band 3 empty state action |
| `trend.chartTitle` | NEW | Уланиш даражасининг вақт бўйича ўзгариши | Изменение уровня подключения во времени | Band 4 panel title |
| `trend.chartAria` | NEW | Уланиш даражасининг ҳисобот саналари бўйича чизиқли графиги | Линейный график уровня подключения по датам отчётов | chart `aria-label` |
| `trend.targetLine` | NEW `(date)` | Мақсад 100% — ${date} | Цель 100% — ${date} | chart `markLine` label |
| `trend.single` | KEEP | Ҳозирча битта ҳисобот мавжуд. Янги ҳисоботлар юкланган сари динамика тўлдирилиб боради. | Пока есть один отчёт. По мере загрузки новых отчётов динамика будет дополняться. | `TrendLine.singleNote` |
| `trend.scopeLabel` | NEW | Кўлам | Охват | scope form label |
| `trend.scopeAll` | REWRITE (`totalOption`) | Жами — Республика бўйича | Итого — по Республике | scope form, first option |
| `trend.scopeApply` | NEW | Кўрсатиш | Показать | scope form submit |
| `trend.tableTitle` | NEW | Ҳисоботлар | Отчёты | Band 4, table panel |
| `trend.tableCaption` | NEW | Юкланган ҳисоботлар, санадан бошлаб | Загруженные отчёты, начиная с даты | `<caption>` |
| `trend.col.date` | NEW | Ҳисобот санаси | Дата отчёта | table |
| `trend.col.uploaded` | NEW | Юкланган вақти | Время загрузки | table |
| `trend.col.total` | NEW | Жами ташкилотлар | Всего организаций | table |
| `trend.col.ulangan` | NEW | Уланган | Подключено | table |
| `trend.col.rate` | NEW | Уланиш | Подключение | table (unit `%` in the header) |
| `trend.col.ulanmagan` | NEW | Уланмаган | Не подключено | table |
| `trend.col.delta` | NEW | Ўзгариш | Изменение | table (unit «фоиз пункти» / «п.п.») |
| `trend.sheet` | NEW | Ҳисоботлар | Отчёты | xlsx sheet |
| `trend.sourceNote1` | NEW | Ҳар нуқта — ARGOS ҳисоботининг санаси; чизиқ фақат ҳисобот бўлган саналарни бирлаштиради. | Каждая точка — дата отчёта ARGOS; линия соединяет только те даты, по которым есть отчёт. | Band 4 source note |
| `trend.sourceNote2` | NEW | Уланиш даражаси = уланган ÷ жами; рўйхатдан чиқарилганлар махражда қолади, шунинг учун 100% фақат улар нолга тушганда мумкин. | Уровень подключения = подключено ÷ всего; снятые с учёта остаются в знаменателе, поэтому 100% достижимо только при их нулевом числе. | Band 4 source note |
| `trend.limitsTitle` | NEW | Бу маълумот нимани кўрсатмайди | О чём эти данные не говорят | Band 4 limits |
| `trend.limit1` | NEW | Ташкилот кесимидаги тарих сақланмайди — фақат ҳудуд ва республика йиғиндиси. | История по отдельным организациям не хранится — только по регионам и Республике. | limits item |
| `trend.limit2` | NEW | Икки ҳисобот орасидаги оралиқ тенг эмас; чизиқ ораликдаги қийматни кўрсатмайди. | Интервалы между отчётами неодинаковы; линия не показывает промежуточные значения. | limits item |
| `trend.limit3` | NEW | Суръат бўйича башорат ҳисобланмайди — бунинг учун камида уч ҳисобот керак. | Прогноз по темпу не рассчитывается — для него нужно минимум три отчёта. | limits item |
| `trend.orderTitle` | NEW | Топшириқ | Поручение | Band 5 |
| `trend.order` | NEW `(left, date, reports)` | ${date} гача ${left} ташкилот уланиши шарт; ҳозирча ${reports} ҳисобот юкланган, кейинги ҳисобот муддатдан олдин келиши керак. | До ${date} должны подключиться ${left} организаций; загружено отчётов: ${reports}, следующий отчёт нужен до срока. | Band 5 |
| `trend.deadlineLabel` | NEW | 100% уланиш муддати | Срок 100% подключения | Band 5 |
| `trend.linkUnconnected` | NEW | Уланмаганлар рўйхати | Список неподключённых | Band 5 link |
| `trend.linkOverview` | NEW | Умумий кўриниш | Общий обзор | Band 5 link |

`trend.title`, `trend.subtitle`, `trend.rateLine`, `trend.countLine`, `trend.byRegion`,
`trend.snapshots`, `trend.totalOption`, `trend.change`, `trend.deltaPts`, `trend.sinceFirst` are
**REMOVED or REPLACED** (see §5.7).

### 5.4 `region` — `/hududlar/[region]`

| Key | Kind | Uzbek Cyrillic | Russian | Where |
|---|---|---|---|---|
| `region.back` | KEEP | Барча ҳудудлар | Все регионы | back link |
| `region.h1` | NEW `(label)` | ${label}: улаш иши қанча қолди? | ${label}: сколько осталось подключить? | Band 0 `<h1>` |
| `region.finding` | NEW `(label, total, ulangan, rate, left)` | ${label}: ${total} ташкилотдан ${ulangan} таси уланган (${rate}), ${left} таси уланмаган. | ${label}: из ${total} организаций подключены ${ulangan} (${rate}), ${left} — нет. | Band 1 |
| `region.findingDone` | NEW `(label, total)` | ${label}: ${total} ташкилотнинг барчаси уланган. | ${label}: все ${total} организаций подключены. | Band 1, branch B |
| `region.findingEmpty` | NEW `(label)` | ${label}: бу гуруҳда ҳисоботда ташкилот кўрсатилмаган. | ${label}: в отчёте по этой группе нет организаций. | Band 1, branch A |
| `region.cmpNational` | NEW `(rate)` | республика ${rate} | Республика ${rate} | Band 1 chip, Band 2 fact 3 chip |
| `region.cmpNearly` | NEW | республика даражасидан деярли фарқ қилмайди (±0,5 фоиз пунктидан кам) | почти не отличается от республиканского уровня (менее ±0,5 п.п.) | Band 1 chip, flat branch |
| `region.factLeftBasis` | NEW `(total, share)` | ${total} ташкилотдан ${share} | ${share} из ${total} организаций | Band 2, fact 1 basis |
| `region.factRank` | NEW | Ҳудудлар орасида | Среди регионов | Band 2, fact 3 label |
| `region.rankBasis` | NEW | уланиш даражаси бўйича 14 ҳудуд ичида; 1-ўрин — энг юқори | среди 14 регионов по уровню подключения; 1-е место — наивысшее | Band 2, fact 3 basis |
| `region.orgList` | KEEP | Ташкилотлар рўйхати | Список организаций | Band 4 panel title |
| `region.tableCaption` | NEW `(label)` | ${label} ташкилотлари, ҳолат бўйича — уланмагандан бошлаб | Организации: ${label}, по статусу — начиная с неподключённых | `<caption>` |
| `region.tableCaptionScoped` | NEW `(label, holat)` | ${label} ташкилотлари — ${holat} | Организации: ${label} — ${holat} | `<caption>` when `?holat=` set |
| `region.statusLabel` | NEW | Ҳолат | Статус | status form label + column header |
| `region.allStatuses` | NEW | Барча ҳолатлар | Все статусы | status form, first option |
| `region.statusOption` | NEW `(label, n)` | ${label} — ${n} | ${label} — ${n} | status form option |
| `region.search` | NEW | Ном, СТИР ёки раҳбар бўйича қидириш… | Поиск по названию, ИНН или руководителю… | table search |
| `region.empty` | KEEP | Бу ҳудуд бўйича ташкилотлар топилмади. | По этому региону организации не найдены. | Band 4 empty state |
| `region.sourceNote1` | NEW | Ҳудуд ташкилот ҳисоботидаги «Ҳудуд» устунидан олинади; ташкилот номлари таржима қилинмайди. | Регион берётся из столбца «Регион» отчёта по организациям; названия организаций не переводятся. | Band 4 source note |
| `region.limitsTitle` | NEW | Бу маълумот нимани кўрсатмайди | О чём эти данные не говорят | Band 4 limits |
| `region.limit1` | NEW | Ҳисоботда туман кесими йўқ — энг майда даража ташкилотнинг ўзи. | В отчёте нет разреза по районам — наименьший уровень это сама организация. | limits item |
| `region.limit2` | NEW | Уланиш даражаси махражида рўйхатдан чиқарилганлар қолади, шунинг учун улар нолга тушмагунча 100% мумкин эмас. | Снятые с учёта остаются в знаменателе, поэтому 100% недостижимо, пока их число не станет нулевым. | limits item |
| `region.limit3` | NEW `(date)` | Ҳудуд динамикаси алоҳида саҳифада; бу саҳифада фақат ${date} ҳолати. | Динамика региона — на отдельной странице; здесь только состояние на ${date}. | limits item |
| `region.orderTitle` | NEW | Топшириқ | Поручение | Band 5 |
| `region.order` | NEW `(label, left, date)` | ${label}да ${left} ташкилот ${date} гача уланиши шарт. | ${label}: ${left} организаций должны подключиться до ${date}. | Band 5 |
| `region.orderDone` | NEW `(label, total)` | ${label}: ${total} ташкилотнинг барчаси уланган; назорат сақланади. | ${label}: все ${total} организаций подключены; контроль сохраняется. | Band 5, zero branch |
| `region.linkTrend` | NEW | Ҳудуднинг динамикаси | Динамика региона | Band 5 link |
| `region.linkTrendHint` | NEW | шу ҳудуд бўйича вақт чизиғи | временной ряд по этому региону | Band 5 link hint |
| `region.linkUnconnected` | NEW | Ҳудуднинг уланмаганлари | Неподключённые в регионе | Band 5 link |
| `region.linkOverview` | NEW | Умумий кўриниш | Общий обзор | Band 5 link |

`region.rankOf` and `region.breakdown` are **REMOVED** (§5.7). The Uzbek `region.order` is the one
place a locative suffix is appended to a data value («${label}да»); it is grammatical for all 15
canonical keys because every one ends in «и». Russian uses the colon form, which needs no case.

### 5.5 `notFound` — `/not-found`

| Key | Kind | Uzbek Cyrillic | Russian | Where |
|---|---|---|---|---|
| `notFound.h1` | REWRITE (`title`) | Бундай саҳифа йўқ | Такой страницы нет | `<h1>` |
| `notFound.hint` | REWRITE | Сўралган ҳудуд ёки саҳифа мавжуд эмас. Ҳудуд номи манзилда нотўғри ёзилган бўлиши мумкин. | Запрошенный регион или страница не существует. Возможно, название региона указано в адресе с ошибкой. | body |
| `notFound.regionsTitle` | NEW | Ҳудудлар | Регионы | `<h2>` above the recovery list |
| `notFound.home` | KEEP | Бош саҳифага қайтиш | Вернуться на главную | the one filled control |

### 5.6 `admin` — `/admin`

| Key | Kind | Uzbek Cyrillic | Russian | Where |
|---|---|---|---|---|
| `admin.h1` | REWRITE (`title`) | Янги ҳисоботни юклаш | Загрузка нового отчёта | `<h1>` |
| `admin.subtitle` | REWRITE | ARGOS берган файлни юкланг — дашборд шу заҳоти янгиланади. | Загрузите файл из ARGOS — дашборд обновится сразу. | under `<h1>` |
| `admin.password` | KEEP | Админ пароли | Пароль администратора | credential block |
| `admin.passwordPh` | KEEP | Паролни киритинг | Введите пароль | credential block |
| `admin.passwordNote` | NEW | Парол учала маълумот тўпламига бирдай. | Пароль одинаковый для всех трёх наборов данных. | credential block |
| `admin.liveLine` | NEW `(date, uploaded)` | Ҳозир дашбордда: ${date} · юкланган ${uploaded} | Сейчас на дашборде: ${date} · загружено ${uploaded} | each block header |
| `admin.liveNone` | NEW | Ҳали ҳеч нарса юкланмаган — дашборд намуна маълумотини кўрсатмоқда. | Пока ничего не загружено — дашборд показывает демонстрационные данные. | each block header |
| `admin.connSection` | NEW | Уланиш ҳисоботи (.xlsx) | Отчёт о подключении (.xlsx) | block 1 `<h2>` |
| `admin.hisobotFile` | KEEP | HRM ARGOS ҳисоботи (.xlsx) | Отчёт HRM ARGOS (.xlsx) | file card |
| `admin.hisobotHint` | KEEP | «Маълумотлар» ва «Ҳисобот» варақлари бор файл | Файл с листами «Маълумотлар» и «Ҳисобот» | file card |
| `admin.registryFile` | KEEP | Реестр файли (.xlsx) — ихтиёрий | Файл реестра (.xlsx) — необязательно | file card |
| `admin.registryHint` | KEEP | Раҳбар/телефон/манзил билан бойитиш учун (кам ўзгаради) | Для обогащения руководителем, телефоном и адресом (меняется редко) | file card |
| `admin.compSection` | KEEP | Маълумот тўлдирилиши (кунлик CSV) | Заполнение данных (ежедневный CSV) | block 2 `<h2>` |
| `admin.compSubtitle` | REWRITE | hrm.argos.uz дан олинган кунлик тўлдирилиш CSV файлини юкланг. | Загрузите ежедневный CSV о заполнении, полученный с hrm.argos.uz. | block 2 hint |
| `admin.compFile` | KEEP | Тўлдирилиш CSV файли | CSV-файл заполнения | file card |
| `admin.compHint` | REWRITE | Файл номидаги сана ҳисобот санаси бўлади: HRM_tuldirilish_2026-07-24.csv | Дата в имени файла становится датой отчёта: HRM_tuldirilish_2026-07-24.csv | file card |
| `admin.compAvg` | KEEP | Ўртача | Среднее | preview stat |
| `admin.compOrgs` | KEEP | Ташкилотлар | Организации | preview stat |
| `admin.compZero` | REWRITE | Ҳеч нарса киритмаган | Ничего не внесли | preview stat |
| `admin.compBelow50` | REWRITE | 50% дан паст | Ниже 50% | preview stat |
| `admin.compPublish` | KEEP | Тўлдирилиш дашбордини янгилаш | Обновить дашборд заполнения | publish button |
| `admin.compHistory` | KEEP | Юкланган кунлар | Загруженные дни | history caption |
| `admin.penSection` | REWRITE | Кадрлар ва пенсия ёши (CSV) | Кадры и пенсионный возраст (CSV) | block 3 `<h2>` |
| `admin.penSubtitle` | REWRITE | АРГОС расмий статистикасидан олинган кадрлар CSV файлини юкланг. | Загрузите CSV по кадрам из официальной статистики АРГОС. | block 3 hint |
| `admin.penFile` | KEEP | Пенсия ёши CSV файли | CSV-файл по пенсионному возрасту | file card |
| `admin.penHint` | REWRITE | Файл номидаги сана ҳисобот санаси бўлади: HRM_kadrlar_2026-08-06.csv | Дата в имени файла становится датой отчёта: HRM_kadrlar_2026-08-06.csv | file card |
| `admin.penTotal` | REWRITE | Жами ходимлар | Всего работников | preview stat |
| `admin.penWorking` | KEEP | Пенсия ёшида | В пенсионном возрасте | preview stat |
| `admin.penReaching` | KEEP | Шу йили етади | Достигнут в этом году | preview stat |
| `admin.penRegions` | KEEP | Ҳудудлар | Регионы | preview stat |
| `admin.penPublish` | KEEP | Пенсия дашбордини янгилаш | Обновить дашборд по пенсиям | publish button |
| `admin.pickFile` | KEEP | Файлни танланг | Выберите файл | file card |
| `admin.parsing` | KEEP | Файл ўқилмоқда… | Файл читается… | file card |
| `admin.preview` | KEEP | Юклашдан олдин текшириш | Проверка перед загрузкой | preview panel title |
| `admin.validated` | KEEP | Текширилди | Проверено | verdict, `ok` |
| `admin.mismatch` | REWRITE | Файлдаги йиғинди ҳисобланган йиғиндига мос эмас — юклаш мумкин, лекин фарқни текширинг. | Итог в файле не совпадает с рассчитанным — загрузить можно, но проверьте расхождение. | verdict, `warn` |
| `admin.expectedGot` | NEW `(expected, got)` | Файлда ${expected}, ҳисобланди ${got}. | В файле ${expected}, рассчитано ${got}. | under the verdict |
| `admin.warningsTitle` | NEW | Файлдан топилган изоҳлар | Замечания по файлу | warnings list |
| `admin.publish` | KEEP | Дашбордни янгилаш | Обновить дашборд | publish button |
| `admin.publishing` | KEEP | Юкланмоқда… | Загрузка… | publish button |
| `admin.success` | KEEP | Муваффақиятли янгиланди | Успешно обновлено | done state |
| `admin.successHint` | KEEP | Дашборд энг сўнгги маълумотни кўрсатмоқда. | Дашборд показывает самые свежие данные. | done state |
| `admin.goDashboard` | KEEP | Дашбордга ўтиш | Перейти на дашборд | done state |
| `admin.again` | KEEP | Яна юклаш | Загрузить ещё | done state |
| `admin.history` | KEEP | Юкланган ҳисоботлар | Загруженные отчёты | history caption |
| `admin.penHistory` | KEEP | Юкланган ҳисоботлар | Загруженные отчёты | history caption |
| `admin.records` | REWRITE `(n)` | Ташкилотлар: ${n} | Организации: ${n} | registry file card, picked state |
| `admin.picked` | NEW `(date, n)` | ${date} · ташкилотлар: ${n} | ${date} · организации: ${n} | file card, picked state |
| `admin.pickedRegions` | NEW `(date, n)` | ${date} · ҳудудлар: ${n} | ${date} · регионы: ${n} | kadrlar file card |
| `admin.colDate` | NEW | Ҳисобот санаси | Дата отчёта | history table |
| `admin.colUploaded` | NEW | Юкланган вақти | Время загрузки | history table |
| `admin.colFigure` | NEW | Кўрсаткич | Показатель | history table |
| `admin.errParse` | KEEP | Файлни ўқиб бўлмади. ARGOS форматидаги .xlsx файл эканига ишонч ҳосил қилинг. | Не удалось прочитать файл. Убедитесь, что это .xlsx в формате ARGOS. | parse-error slot |
| `admin.compErrParse` | REWRITE | CSV файлни ўқиб бўлмади. hrm.argos.uz дан олинган .csv файл эканига ишонч ҳосил қилинг. | Не удалось прочитать CSV. Убедитесь, что файл получен с hrm.argos.uz. | parse-error slot |
| `admin.penErrParse` | REWRITE | CSV файлни ўқиб бўлмади. АРГОС расмий статистикасидан олинган .csv файл эканига ишонч ҳосил қилинг. | Не удалось прочитать CSV. Убедитесь, что файл получен из официальной статистики АРГОС. | parse-error slot |
| `admin.errAuth` | REWRITE | Парол қабул қилинмади. Қайта киритинг. | Пароль не принят. Введите ещё раз. | publish-error slot (401) |
| `admin.errNoStore` | REWRITE | Сақлаш хизмати уланмаган. Тизим маъмурига мурожаат қилинг. | Хранилище не подключено. Обратитесь к администратору системы. | publish-error slot (501) |
| `admin.errGeneric` | REWRITE | Юклаб бўлмади. Бир оздан сўнг қайта уриниб кўринг. | Не удалось загрузить. Повторите попытку чуть позже. | publish-error slot (other) |

`admin.previewNone` is REMOVED (the preview panel simply does not render before a file is parsed).
`admin.errNoStore` loses «Vercel Blob»: the storage moved to Upstash Redis KV, so the current text
would be wrong on the day it appears, and the vendor is not the operator's business either way.
`admin.penSubtitle` loses the repository path `docs/bookmarklets/kadrlar.md` — a repo path must not
ship in production UI.

### 5.7 Keys removed by this spec

| Key | Why |
|---|---|
| `unconnected.title`, `unconnected.subtitle` | Replaced by `unconnected.h1`; the subtitle named the system, not the job. |
| `unconnected.count(n: number)` | Rendered `1012` unspaced and forced «1 организаций» in RU. Replaced by `ui.table.rows` (the table's own count) and `unconnected.population`. |
| `unconnected.empty` | Split into `filterEmpty` (a filter matched nothing) and `allDone` (genuinely nothing left) — one state may never stand in for the other. |
| `unconnected.export` | `ui.export.label`. |
| `unconnected.allStatuses` | Moves to `region.allStatuses`; there is no status filter on `/ulanmaganlar` (every row has one status). |
| `unconnected.noContact` | `ui.table.noData` on a `cellNone()`. |
| `trend.title`, `trend.subtitle` | Replaced by `trend.h1`. |
| `trend.change` | «Ўзгариш (биринчи ҳисоботдан)» named a metric and hid the date. Replaced by `factStep` + `factStepBasis`, which print both dates. |
| `trend.deltaPts` | «фоиз банди» is not standard Uzbek and «банд» already means *occupied post*. Percentage points now come from `ui.units.pp` = «фоиз пункти» / «п.п.», with the sign from `fmtSigned`. |
| `trend.snapshots(n: number)` | Replaced by `trend.reports(n: string)` — formatted, and «ҳисобот» not «snapshot». |
| `trend.rateLine`, `trend.countLine`, `trend.byRegion`, `trend.sinceFirst` | Their chart no longer exists; the line is direct-labelled by `seriesLabel`. |
| `trend.totalOption` | Renamed `trend.scopeAll`. |
| `region.rankOf(n, total)` | Direction unstated — the trap the pension namespace already fixed. Replaced by the `factRank` value pair plus `rankBasis`, which says «1-ўрин — энг юқори». |
| `region.breakdown` | The ring + stacked bar it titled are deleted. |
| `goal.target100`, `goal.gapLabel`, `goal.remaining`, `goal.toGoal`, `goal.reached` | The gold goal chip is deleted (defect 11); the target now lives in `OrderBand.deadline` and the finding sentence. Removal is co-ordinated with `route-overview`, which also consumes `goal.*`. |
| `kpi.rate`, `kpi.total`, `kpi.ulangan`, `kpi.ulanmagan`, `kpi.ochirilgan`, `kpi.totalHint` | The `StatTile` grid is deleted on all three of these routes. `/admin`'s preview reuses `kpi.*` today; it now uses its own `admin.*` labels. Co-ordinate with `route-overview` before deleting the keys themselves. |
| `status.ochirilganShort` | «Ўчирилган» standalone reads as "we deleted it". One word for the concept: `status.ochirilgan`, rewritten by `foundation-i18n` to «Рўйхатдан чиқарилган» / «Снято с учёта» per the glossary. |
| `live.*` | `LiveStatus` is deleted. |

---

## 6. INTERACTION

Motion budget is the four transitions of §8 of the design system and nothing else: 120 ms row
hover, 120 ms map↔list outline (not used here — no maps), 150 ms sticky-header shadow, 0 ms focus
ring. No entrance animation, no count-up, no chart growth.

### 6.1 `/ulanmaganlar`

| Object | Pointer | Keyboard | Result |
|---|---|---|---|
| Ranked row (15) | whole row is the target, ≥ 40 px tall; hover → background `--color-paper`, 120 ms | `Tab` reaches each `<a>` in rank order; `Enter` activates | navigates to `/hududlar/{slug}` |
| Search box | click | `Tab`; typing filters as you type; `Escape` clears the field and restores all rows | client filter over name + STIR + rahbar |
| Region `<select>` + `Кўрсатиш` | click | `Tab` → `select` → `button`; `Enter` submits | full navigation to `/ulanmaganlar?hudud={slug}`; the browser's back button restores the previous scope |
| Sortable header (`Ташкилот номи`, `Ҳудуд`) | click toggles asc/desc | real `<button>` inside `<th>`; `Enter`/`Space` | `aria-sort` on the sorted column only, visible ▲/▼, and the `<caption>` updates |
| `Барчасини кўрсатиш (1 012)` | click | `Tab`, `Enter` | expands to every row; the control becomes `Камроқ кўрсатиш` |
| `Excel'га юклаш` (band 4 toolbar, `variant="quiet"`; band 5, `variant="primary"`) | click | `Tab`, `Enter` | writes the **filtered** set with all ten columns |
| Band 5 links (2) | whole row | `Tab` | `/trend`, `/` |

**Focus order:** skip-link (shell) → header → nav → back/`h1` region *(none here)* → Band 1 has no
focusable element → Band 3 ranked rows 1…15 → search box → region select → `Кўрсатиш` → export
(quiet) → sortable headers left→right → `Барчасини кўрсатиш` → Band 5 export → Band 5 links →
footer. Nothing is focusable inside Band 2. Nothing lands under the sticky chrome
(`scroll-margin-top: 7rem`).

### 6.2 `/trend`

| Object | Pointer | Keyboard | Result |
|---|---|---|---|
| Ranked row (≥ 2 snapshots) | whole row | `Tab`, `Enter` | `/hududlar/{slug}` |
| Empty-state action (1 snapshot) | click | `Tab`, `Enter` | `/ulanmaganlar` |
| Scope `<select>` + `Кўрсатиш` | click | `Tab`, `Enter` | `/trend?hudud={slug}#trend-chart`; the anchor puts the chart under the reader's eye after the reload |
| Chart tooltip | hover a point | the chart is **not** a keyboard target; the snapshots table is its text alternative and carries every value | `Escape` dismisses the tooltip (`hideTip`); `confine: true`, `enterable: true`; the tooltip carries **no figure that the table does not** |
| Snapshot table headers | click | `<button>` in `<th>` | sort; chronological remains the default |

**Focus order:** header → nav → Band 3 rows (or the empty-state action) → scope select → `Кўрсатиш`
→ table headers → export → Band 5 links → footer. The chart itself takes no focus; the line has no
interactive elements other than its tooltip, which is reachable only by pointer and therefore
carries nothing exclusive (Q-floor).

### 6.3 `/hududlar/[region]`

| Object | Pointer | Keyboard | Result |
|---|---|---|---|
| `‹ Барча ҳудудлар` | click | first focusable element in `<main>` | `/` |
| Status `<select>` + `Кўрсатиш` | click | `Tab`, `Enter` | `/hududlar/{slug}?holat=ulanmagan` |
| Search box | click | `Tab`; `Escape` clears | name + STIR + rahbar |
| Sortable headers (`Ташкилот номи`, `Ҳолат`) | click | `<button>` | sort |
| Band 5 links (3) | whole row | `Tab` | `/trend?hudud={slug}#trend-chart`, `/ulanmaganlar?hudud={slug}`, `/` |

**Focus order:** back link → search → status select → `Кўрсатиш` → export (quiet) → table headers →
`Барчасини кўрсатиш` (only when > 25 rows) → Band 5 export → Band 5 links.

### 6.4 `/not-found`

Focus order: `h1` is not focusable → the 15 region links in declared order → `Бош саҳифага қайтиш`.
Each link is a full-width row ≥ 24 px. Hover tints the row `--color-paper` in 120 ms.

### 6.5 `/admin`

Focus order: password → block 1 file input(s) → block 1 publish → block 1 history headers → block 2
… → block 3 …. Each `<input type="file">` is `.sr-only` (**focusable**), its wrapping label draws
the 2 px `--color-blue` ring on `:focus-within`, and `Enter`/`Space` opens the file dialog — the
current `hidden` class makes this impossible and is a defect this spec fixes. Publish buttons are
`disabled` until a parsed file and a password exist; a disabled button is not focusable, so the
error slot beside it is what explains the state. No drilldowns, no sorting beyond the history
tables' own headers.

### 6.6 Drilldown targets, complete list

| From | To |
|---|---|
| `/ulanmaganlar` ranked row | `/hududlar/<regionSlug>` |
| `/ulanmaganlar` band 5 | `/trend`, `/` |
| `/ulanmaganlar` scope form | `/ulanmaganlar?hudud=<regionSlug>` |
| `/trend` ranked row | `/hududlar/<regionSlug>` |
| `/trend` scope form | `/trend?hudud=<regionSlug>#trend-chart` |
| `/trend` band 3 empty state | `/ulanmaganlar` |
| `/trend` band 5 | `/ulanmaganlar`, `/` |
| `/hududlar/[region]` back | `/` |
| `/hududlar/[region]` status form | `/hududlar/<slug>?holat=<status>` |
| `/hududlar/[region]` band 5 | `/trend?hudud=<slug>#trend-chart`, `/ulanmaganlar?hudud=<slug>`, `/` |
| `/not-found` | `/hududlar/<regionSlug>` × 15, `/` |
| `/admin` done states | `/`, `/toldirilish`, `/pensiya` |

---

## 7. WHAT WAS CUT, AND WHY

### 7.1 Reconciliation against the audit's "what must survive" list (§5, all 20 items)

| # | Protection | Where it lives now |
|---|---|---|
| 1 | Excel export of the **filtered** set, 10 columns, 10 widths, language-following headers, untranslated org names, dated filename | §3.1 `exportSpec` (`/ulanmaganlar`) and §3.3.3 (region). `ExportButton` in both the table toolbar and Band 5, one `ExportSpec`. **Intact.** |
| 2 | Free-text search over name, STIR **and** rahbar | `DataTable.filter` with the multi-column search of Foundation request §11.1. **Intact, pending that request.** |
| 3 | Region filter populated only with regions that have unconnected orgs | §3.1 scope form: options built from `withUn` (14 of 15; Хоразм absent). Each option now also prints its count. **Intact and improved.** |
| 4 | Status filter + status column, offered only when > 1 status is present | §3.3.2, same condition (`statuses.length > 1`); the column is plain text, no pill. **Intact.** |
| 5 | Director, phone, address per row, with an explicit missing marker | Three columns kept, `cellNone()` → `—` + `sr-only` «маълумот йўқ». **Intact.** |
| 6 | STIR on screen, not only in the export | Column 3 of both tables, with a `hint` explaining what it is. **Intact.** |
| 7 | The live filtered count | `DataTable`'s own `<caption>` row count (`ui.table.rows`), which updates with the filter and is quotable. **Intact.** |
| 8 | As-of date on every data route | `PageHead` → `AsOf`, `micro`/`ink-2`, plus the seed badge. Now also in Band 1's deadline chip and in `limit3`. **Intact and promoted** (defect 24). |
| 9 | Slug ↔ canonical name resolution, 404 on unknown slugs, `fallbackSlug` | `regionFromSlug(slug, known)` then `notFound()`, unchanged; `lib/regions.ts` is frozen. **Intact.** |
| 10 | `regionLabel(name, lang)` for display, canonical name as key | Every list item, table cell, `<option>` and export cell. `RankedItem.name` is the canonical key, `.label` the display. **Intact.** |
| 11 | Four-way status breakdown per region (total / ulangan / ulanmagan / ochirilgan) with shares | Facts survive, triple encoding does not: total = Band 0 population + the rule's track; ulangan = the figure and the rule's fill; ulanmagan = Band 2 fact 1 with its share; ochirilgan = Band 2 fact 2. All four appear in `countsText` on one line. **Intact.** |
| 12 | The region's rank among regions | Band 2 fact 3, denominator **fixed to the 14 geographic regions** and direction stated. **Intact and corrected** (defect 9, 10). |
| 13 | The single-snapshot caveat on `/trend` | Two places: the Band 1 finding (branch A) and `TrendLine.singleNote`. **Intact and promoted from a warning box to the conclusion.** |
| 14 | Tooltip answers only for measured points | No interpolated curve exists any more — the shaping spline and the knee dot are gone, so there is nothing that could report a value it does not have. `connectNulls: false`. **Intact by construction.** |
| 15 | Per-region scope selector on the trend chart | `components/trend/ScopeForm.tsx`, a GET form (§3.2). Now linkable and JS-free. **Intact.** |
| 16 | The whole `/admin` publish pipeline: parse-before-publish, ok/mismatch badge, verbatim pension message, warnings list, distinct 401/501/400, history with timestamps | §3.5. The verdict and the warnings list are extended to **all three** datasets; the verbatim parser message keeps its own slot. **Intact and extended.** |
| 17 | Optional registry upload | `UploadBlock.files[1].required` is absent for the registry. **Intact.** |
| 18 | Three independently publishable datasets with their own histories and destinations | Three `UploadBlock` instances, three histories, three `done.href`. **Intact.** |
| 19 | Print styles | §9.2; the stylesheet now **keeps** header and footer (the geoBoundaries CC BY 4.0 credit is a licence obligation) and drops only `nav`. **Intact and corrected.** |
| 20 | Reduced-motion honouring | `@media (prefers-reduced-motion: reduce)` in the token block; nothing on these routes loops or count-ups, so there is nothing left to suppress. **Intact by construction.** |

**Nothing on the protection list is lost.** Two items are conditional on Foundation requests (§11):
item 2 needs multi-column search, and item 1's completeness in *print* is discussed in §9.2.

### 7.2 What was deliberately cut

| # | Cut | Justification |
|---|---|---|
| 1 | The choropleth on `/ulanmaganlar` (never existed; explicitly refused rather than added) | D8: the map can only tell you rank, which the ranked list already tells you in order with the numbers attached. The connection choropleth is `/`'s instrument and duplicating it here would make two routes look like the same route. |
| 2 | The `№` column on screen | A row ordinal that changes with every sort is noise; it survives in the export where it numbers the delivered file. |
| 3 | The address as a *sub-line* under the organisation name | It becomes a real column with a real header, because a value with no header cannot be sorted, exported truthfully or read by a screen reader in context. |
| 4 | `Org.contract` as an on-screen column | It is empty on **all 1 012** unconnected rows (§0.3). A column of 1 012 dashes is not information. It stays in the export, where its emptiness is inspectable. Recorded here so the audit's «data available but unused» item 2 is answered rather than ignored. |
| 5 | The map on `/trend` | Change is a signed quantity; a signed map needs a diverging scheme, i.e. a second hue, which D4 forbids. The ranked list carries the signed value as text. |
| 6 | The invented knee dot (`KNEE_DATE_LABEL = "20.06"`, `KNEE_PCT = 43`) | An unsourced number drawn in the same ink as measured ones. Direct violation of the data-honesty rule. Deleted with `TrendChart.tsx`. |
| 7 | The in-chart «↑ +N фоиз банди» graphic and the dashed first-report markLine | Three encodings of one delta (defect 5). The delta now appears once, as Band 2 fact 2, with both its dates. |
| 8 | The dynamically raised y-axis floor | `yMin = 0`, `yMax = 1`. The metric's target is 100 % and its floor is 0 %; a truncated axis here amplifies a two-point regional series into a rocket (defect 23). |
| 9 | The readiness ring, the stacked `NationalBar` and the 2 × 2 `StatTile` grid on the region page | Three encodings of four numbers, ~600 px before the first organisation name (defect 8). One `ShtatRule` at `xl` plus three facts carry all four counts and all their shares. |
| 10 | The gold «Мақсад — 100%» chip | A fifth semantic colour restating a target the 100 % rule already draws and the finding sentence already states (defect 11). |
| 11 | The «404» numeral | A system code as the visual headline for a non-technical audience (defect 26). The status code is still returned by the framework; it is simply not the page's largest object. |
| 12 | Two of the three `/admin` password fields, two of the three success cards, three copy-pasted history `<ul>`s, the duplicated `FileCard`/`PreviewStat` stacks | ~350 duplicated lines and three chances for the datasets to drift (defects 16, 17). One credential block, one `UploadBlock`, three configurations. |
| 13 | `StatusPill` | Categorical colour does not exist in this product; the status is a word in a text column. |
| 14 | The `max-h-[70vh]` inner scroller on both org tables | Nested scroll containers capture the wheel and break the sticky header (defect 15); pagination/scroll guarantees an incomplete paste into the minister's report. Replaced by `collapse: { rows: 25 }` with an explicit control that says how many rows are hidden. |
| 15 | `hidden md:table-cell` / `lg:` / `sm:` on the region, rahbar and tel columns | On a 1 280 px laptop the rahbar column — the reason the page exists — was the first thing withheld, with nothing telling the reader (defect 14). No data column is dropped at any width; the table scrolls. |

---

## 8. DATA-QUALITY DISCLOSURE

Each admission below has a **fixed on-screen location**. None lives only in a footer, a tooltip, an
image or this document.

### 8.1 The registry is emptiest exactly where the page needs it

58 of 1 012 unconnected organisations (5,7 %) carry a director and a telephone; 2 538 of 2 599
connected ones (97,7 %) do. The registry only really knows organisations that have already signed a
contract.

* **Where it appears:** as **Band 2 fact 2** — a `figure-md` `58` with its basis and the connected
  comparator, i.e. in the second-most prominent position on the page — and again verbatim in the
  panel's «Манба ва усул» note beneath the table (`unconnected.sourceNote2`).
* **Why there:** this is not a caveat, it is the finding that makes the page's own promise
  («раҳбар ва телефон билан») false 94,3 % of the time. It is stated before the reader discovers it
  by scrolling.

### 8.2 One STIR can belong to several organisations

211 STIRs are shared by more than one organisation row (max 26 rows on a single STIR), so the join
is many-to-one and a subdivision inherits its parent legal entity's contact.
**Where:** `unconnected.limit2`, in the limits box closing Band 4 on `/ulanmaganlar`.

### 8.3 What the connection dataset cannot say

| Admission | Location |
|---|---|
| 275 deregistered organisations are not in the list and are not part of the connection target | `/ulanmaganlar` Band 2 fact 3 **and** `unconnected.limit1` |
| The data is from the 02.07.2026 report; anything connected since is not reflected | `unconnected.limit3`, `region.limit3`, and the `AsOf` stamp in Band 0 of every route here |
| There is no district grain — the finest unit is the organisation | `region.limit1` (§3.3.4) |
| «Уланиш даражаси» keeps deregistered organisations in its denominator (ARGOS's own formula), so 100 % is unreachable while any exist | `trend.sourceNote2` under the chart, and `region.limit2` |
| Per-organisation history is not stored, so no "this organisation improved" claim is possible | `trend.limit1` |
| Report intervals are unequal and the line shows nothing between two points | `trend.limit2` |
| No pace forecast is computed; three snapshots would be the minimum | `trend.limit3` |

### 8.4 The seed badge

The committed data is the seed (`isSeed === true` from `getLatestSnapshot()`), so **«Захира нусха»**
renders in `--color-alarm` beside the as-of stamp on `/ulanmaganlar`, `/trend` and
`/hududlar/[region]` until an operator publishes a real upload, with `ui.seedHint`
(«тизимга юкланмаган») on the stamp line in `ink-2`. It is real text with a 1 px border, never a
colour alone, and it is **sentence case**: `00 §5` bans an uppercase Cyrillic `micro` label and a
badge is not exempt (manifest §3.6). On `/admin` the equivalent is `admin.liveNone`.

### 8.5 The one number on these screens that is **not** from the data

The days-to-deadline value is arithmetic on the server clock and the documented 15.08.2026 target
(§0.2 rule 5). It is therefore always printed **beside the deadline date itself**, never alone,
never coloured, never with an arrow — so the reader can check it. It is the only clock-derived
value in the product, and the deleted `LiveStatus` (which showed the viewer's own clock beside
day-old data) does not come back.

### 8.6 Numbers this spec wanted and the data cannot supply — so they do not appear

1. **"At the current rate, region X reaches 100 % on date Y."** Needs ≥ 3 snapshots; the repo has
   one. Not rendered, and `trend.limit3` says so.
2. **Week-on-week movement per region.** Computable only when ≥ 2 snapshots exist; until then Band 3
   of `/trend` is an explicit `not-yet` empty state, not a flat line and not zeros.
3. **District-level rollup of unconnected organisations.** `RegistryEntry.mhobt` exists but is
   present on roughly 6 % of the rows that would need it. Not attempted (§3.3.4).
4. **`RegistryEntry.tulov` (payment %) as a leverage metric.** Its meaning is undocumented, its
   coverage is 44 % overall, and its values are strings. Not presented on any screen. It is not in
   the export either, because exporting an unexplained percentage invites it to be quoted.
5. **A per-organisation "connected but empty" cross-view.** The connection and completion datasets
   have **no join key** (STIR vs ARGOS `institutionId`), so the contrast is only available at region
   level — and at region level it belongs to `/toldirilish`, not here. Not shown, not implied.
6. **Any target other than 15.08.2026 (уланиш) and 15.09.2026 (тўлдирилиш).** No WHO norm, no
   per-10 000 figure, no staffing standard — this repo holds no population denominators at all.

---

## 9. RESPONSIVE AND PRINT

### 9.1 Mobile and narrow widths

| Width | Behaviour |
|---|---|
| ≥ 1024 px | As drawn in §2. `FactRow` is a 3-column grid. Band 3's list spans the full 12 columns because there is no map beside it on any of these routes. |
| 640–1023 px | `FactRow` becomes 2 + 1. The scope form drops below the search box. Table unchanged (it scrolls). |
| < 640 px | Single column throughout. Panel padding 16 px. `figure-xl` **stays 44 px** — RESOLVED by `00 §5`: no eighth type step, no responsive prop on `Figure`, and «1 012» is ≈ 160 px inside a 358 px column. Facts stack with a 1 px `--color-edge/30` hairline between them, each keeping its basis and its comparator. Ranked rows put `countText` on a second line rather than truncating it. |
| 320 px | Everything except the two data tables reflows with no horizontal page scroll. The tables scroll inside their own `.scroll-x` container with the identifying column frozen; **no column is dropped** at any width. |
| 200 % zoom | No content is lost; the tables scroll, the facts stack, the ranked list wraps. |
| 1366 × 768 (the reference laptop) | Each route answers its own question above the fold: `/ulanmaganlar` shows head + finding + the 1 012 + the three facts; `/trend` shows head + finding + the rule; `/hududlar/[region]` shows head + finding + the rule + the first fact. |

### 9.2 Print, and the screenshot pasted into a ministry report

A screenshot of Band 0 + Band 1 must be a complete, self-explanatory object: the question, the date,
the seed badge if any, the sentence, the figure, its denominator and its comparator — all real text,
all at full opacity in the server HTML, nothing revealed on scroll. That is the reason `Reveal` and
`AnimatedNumber` are gone: today `/ulanmaganlar` pastes as a title over an empty region and the
figure can paste as `0`.

Printing:

* `header` and `footer` **print** — they carry the ministry name, the source line and the
  geoBoundaries CC BY 4.0 attribution (a licence obligation). Only `nav` and `.no-print` are hidden.
* Each `Panel` sets `break-inside: avoid`, so a table does not split its header from its first row.
* The scope forms and the search box are `.no-print` — a `<select>` in a printed report is noise.
  The active scope is still legible because it is written into the `<caption>`.
* **The register table prints only its first 25 rows** while `collapse` is collapsed, and the full
  1 012 rows once expanded. This is stated in the panel's source note, and the Excel export is named
  in Band 5 as the way to deliver the complete register. Foundation request §11.3 would remove the
  caveat entirely.
* No element on these routes uses `background-clip: text`, a gradient, a shadow on a data mark, or a
  colour that carries meaning without a text restatement, so a greyscale print loses no fact.

---

## 10. ACCEPTANCE CHECKS

Run against the built pages. Each is decidable from a screenshot, a keyboard, a grep or the network
tab — none requires asking the implementer what they meant.

**Structure and hierarchy**

1. Each of `/ulanmaganlar`, `/trend`, `/hududlar/[region]` renders exactly **one** element at
   `figure-xl`, and it is the answer to that page's `<h1>`. `/admin` and `/not-found` render none.
2. The five `<h1>` strings are distinct from each other and from the seven nav labels; the region
   `<h1>` contains the region's display name.
3. Bands appear in the order Сарлавҳа → Хулоса → Уч далил → Қаерда → Тафсилот → Топшириқ, 48 px
   apart, with band 3 present on `/ulanmaganlar` and `/trend` and **absent** on
   `/hududlar/[region]` — and its absence does not leave a 96 px gap.
4. Band 2 never contains four facts (the tuple type makes a fourth a compile error) and never
   repeats the Band 1 figure.
5. Band 5 is the last band on all three analytical routes, and it names units, counts, a dated
   target and an export.

**Numbers and honesty**

6. Every percentage on screen shows its denominator inside the same component. Grep the routes for
   `fmtPct` and check each call site has a `basis`, `denominator`, `countText` or adjacent column.
7. `/ulanmaganlar` prints `1 012` with `3 886 ташкилотдан`; `/trend` prints `66,9%` with
   `3 886 ташкилотдан 2 599 таси уланган`; `/hududlar/samarqand` prints `20,6%` with
   `481 ташкилотдан 99 таси уланган`.
8. The rank on `/hududlar/samarqand` reads `14 / 14`, **not** `15 / 15` and not `14 / 15`; on
   `/hududlar/respublika` the rank fact renders `—` with the republic hint.
9. The thousands separator is U+00A0 everywhere (`1 012`, not `1012`, not U+202F) — pinned by
   `tests/format.test.ts`.
10. No route renders `0` or a ramp colour where a value is missing: every absent contact is `—` with
    an `sr-only` «маълумот йўқ», and the first row's Ўзгариш on `/trend` is `—`.
11. Every finding sentence is produced by a dictionary function taking formatted strings. Grep
    `lib/i18n/uz.ts` for a hand-written claim about a value on these five routes — there must be
    none, and every branch of §4 must exist as its own key.
12. Only two dated targets appear anywhere on these routes: 15.08.2026 and (by link only) 15.09.2026.
    Grep for any other date used as a target.
13. `isSeed` renders «Захира нусха» on all three data routes with the committed seed.
14. Both dates appear beside every days-to-deadline value.

**Tables**

15. Every `<table>` has a `<caption>` naming the rows, the row count and the applied sort, and
    `scope` on every header cell. Five tables qualify: two org tables, one snapshots table, three
    admin history tables.
16. No `hidden sm:table-cell` / `md:` / `lg:` appears on any `<th>` or `<td>` in these routes.
17. At 390 px the page body does not scroll horizontally; the tables do, inside `.scroll-x`, with
    the first column frozen.
18. The `/ulanmaganlar` search box filters on organisation name, on a STIR fragment, and on a
    director's surname — all three.
19. The Excel file produced from `/ulanmaganlar` with `?hudud=samarqand` and the search box empty
    contains exactly 337 data rows, ten columns in the specified order, and the filename
    `HRM_ARGOS_ulanmaganlar_2026-07-02.xlsx`.
20. The region export filename is `HRM_ARGOS_samarqand_2026-07-02.xlsx`.

**Interaction, keyboard, colour**

21. Tab order matches §6 on each route; nothing lands under the sticky chrome; every focused element
    shows a 2 px `--color-blue` ring at ≥ 3:1 against both the control and its surroundings.
22. On `/admin`, `Tab` reaches each file input and `Enter` opens the file dialog (i.e. the input is
    `.sr-only`, not `hidden`).
23. At most **three** `--color-alarm` marks exist in any viewport on any of these routes, and all
    three are the ranked list's worst-three rules, each accompanied by an `sr-only` word.
24. Converted to greyscale, no fact is lost on any of the five screens.
25. Six seconds after load with no input, nothing is moving. `prefers-reduced-motion: reduce`
    removes nothing but transitions.

**First paint and build**

26. With JavaScript disabled, `/ulanmaganlar`, `/trend`, `/hududlar/[region]` and `/not-found`
    screenshot complete and correct: every figure at its true value, the ranked list fully rendered,
    the scope forms functional (they are GET forms), the chart container at its exact final height.
    (`/admin` is exempt and is the only exemption.)
27. Cumulative layout shift on each of those four routes is 0.0.
28. `/trend?hudud=samarqand` returns the region-scoped chart and `/trend?hudud=nonsense` returns the
    national chart without a 404.
29. `/hududlar/nonsense` returns the not-found screen, and that screen lists all 15 region links.
30. `npm test` green (including the new `tests/i18n.test.ts` key-set and leaf-type parity), and
    `next build` green with `lib/i18n/ru.ts` matching `typeof UZ` exactly.

---

## 11. ФУНДАМЕНТГА СЎРОВ / FOUNDATION REQUESTS

Per §6.7 of the component contract. Each names the primitive, the prop, why a local adaptation is
insufficient, and the exact TypeScript.

### 11.1 `DataTable` — multi-column free-text filter (**blocking**: protection item 2)

The contract's `filter` searches "the first text/link column". `/ulanmaganlar` and
`/hududlar/[region]` must search **organisation name, STIR and director name** — officials arrive
knowing exactly one of the three, and this is the audit's protection item 2. A local adaptation is
impossible: the filter state lives inside `DataTable`, and re-implementing the table in
`components/ulanmaganlar/` is exactly what D13 forbids.

```ts
filter?: {
  placeholder: string;
  empty: string;
  /** Column indices searched, in addition to the first text column.
   *  Matching is case-insensitive substring over the cell's `text`.
   *  Default: [] — current behaviour. */
  alsoSearch?: number[];
};
```

Call site: `filter={{ placeholder, empty, alsoSearch: [2, 3] }}` (СТИР, Раҳбар).

### 11.2 `RankedList` — a count metric with an explicit axis maximum

`RankedItem.value` is documented as "0..1 for geometry", while `axisMax` is documented as "bar
denominator … any other value means the scale is relative". `/ulanmaganlar` ranks by an absolute
count (337 … 0) with `axisMax = 337`. Request: **a doc-comment change only, no code change** —
state that `value` may be any non-negative number when `axisMax` is set, that geometry is
`value / axisMax`, and that `axisNote` is then mandatory. Without the clarification an implementer
will normalise the counts to 0..1 in the route and the two bars stop being comparable to their
printed values.

### 11.2a `RankedList` — `axisMin`, so `/trend`'s bar can encode a signed change (**granted**)

`/trend` Band 3 sorted by `Δpp` and drew the *level*, so the sort key and the bar length were two
different variables and the column of bars was unordered — the one thing this component exists to
prevent, and the thing every other `RankedList` in the product gets right (`00 §9` rule 2 requires
the sort to be on the `<h1>` metric, and here that metric is pace). Making the bar encode `Δpp`
needs an origin, because a Δpp can be negative and a zero-length bar for −3 pp would read as "no
movement".

**Granted as `axisMin?: number` (default 0)** in `21-components.md §1.18`: the track draws a zero
baseline inside itself and negative bars run left of it, which is `00 §9`'s zero-baseline rule
applied to a signed measure. `axisNote` becomes mandatory. This is the only list in the product that
sets it, and with the committed single snapshot Band 3 renders the `EmptyState`, so the code path is
unexercised at launch — that is a mitigation for the risk of getting it wrong, not a reason to.

### 11.3 `DataTable` — `collapse` must render every row in the server HTML

`collapse: { rows: 25 }` on a 1 012-row table must not mean the server HTML contains 25 rows: with
JavaScript disabled, and in print, the remaining 987 would simply not exist — the "incomplete paste
into the minister's report" failure that ex-tradeoff-5 forbids. Request: implement `collapse` as a
CSS-only disclosure — render every `<tr>`, hide rows past `rows` with a class, and drive the toggle
with a `<details>`/checkbox pattern so it works without JavaScript.

```ts
/** Every row is present in the DOM; rows past `rows` are hidden by CSS and
 *  revealed by a JS-free disclosure control. Legal only when rows.length > 25. */
collapse?: { rows: number };
```

### 11.4 `PageHead` — `sources: []` must render nothing

`/admin` has no page-level dataset (each block carries its own live line), so it passes
`sources={[]}`. Request: confirm this renders no stamp line and no empty node, rather than an empty
`<p>` that leaves a 20 px hole under the `<h1>`.

### 11.5 `Figure` — the mobile clamp

**CLOSED — request refused.** §9.1 assumed `figure-xl` clamps to 36 px below `sm`, applied inside
`Figure` rather than by each route (a route-level override would be an eighth type size). The
request was to confirm the clamp lives in the primitive.

**Answer: there is no clamp.** `00 §5` resolves it — floor 36 forbids an eighth type step, four
other route specs budgeted for 44 px, and the arithmetic clears: the widest governing figure in the
product is «26 048» at ≈ 165 px inside a 358 px column. `FigureProps` therefore takes **no
responsive prop**, `Figure` applies no media query, and §9.1 and the §2.2 wireframe above have been
corrected to «still 44 px».

---

## 12. ЯНГИ САТРЛАР / NEW STRINGS

The complete list is §5, which is written to be implemented verbatim by `foundation-i18n`:
§5.2 (`unconnected`, 41 keys), §5.3 (`trend`, 44), §5.4 (`region`, 27), §5.5 (`notFound`, 4),
§5.6 (`admin`, 52), and the removals in §5.7. Until those keys land, these routes render the
element without its label or reuse the nearest existing key — **never** an English placeholder and
never a fabricated figure.

Three of the removals in §5.7 (`goal.*`, `kpi.*`, `status.ochirilganShort`) are consumed by
`route-overview` as well and must be co-ordinated with that owner before deletion; this spec stops
consuming them on its own routes regardless.

