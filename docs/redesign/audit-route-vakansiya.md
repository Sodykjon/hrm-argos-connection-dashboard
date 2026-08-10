# UX audit — route `/vakansiya` (Бўш иш ўринлари ва кадрлар ҳаракати)

Diagnosis only. No redesign proposed here.

Files audited in full: `app/vakansiya/page.tsx` (102 ll.), `components/vakansiya/VakansiyaHero.tsx` (105 ll.), `VakansiyaBoard.tsx` (124 ll.), `VakansiyaMap.tsx` (249 ll.), `VakansiyaTable.tsx` (237 ll.), `app/globals.css` (215 ll.), `lib/regions.ts`, `lib/vakansiya-metrics.ts`, `lib/types.ts`, `lib/i18n/uz.ts:332-389`.

National figures referenced below are the real bundled snapshot, `data/seed-kadrlar.json` (2026-08-06): stavka 715 137, filled 689 089, vacant 26 048 (3,64 %), accepted 64 467, dismissed 8 140.

---

## 1. What this screen is for

A minister or deputy minister opens `/vakansiya` to find **which regions cannot fill the posts the state already pays establishment for** — 26 048 unfilled ставка out of 715 137 — and to decide which hokimiyat / regional health administration gets a hiring order. The second, quieter decision is a sanity check on churn: 64 467 people "accepted" against 8 140 "dismissed" in the period is a number leadership will be asked about in the room, and this is the only screen that carries it.

## 2. Inventory (DOM order)

| # | Block | File | Encodes | Vertical space (1440×900 laptop) | Type |
|---|---|---|---|---|---|
| 1 | Page header (title + subtitle) | `app/vakansiya/page.tsx:21-28` | Route name, data source sentence | ~64 px | prose |
| 2 | Hero card: animated 26 048 + tail sentence | `VakansiyaHero.tsx:24-39` | vacant count, rate 3,6 % | part of a ~330 px card | tile/prose |
| 2a | Hero sub-cards ×2 (`Part`) | `VakansiyaHero.tsx:41-49, 78-105` | stavka 715 137; filled 689 089 + 96,4 % | inside the same card, ~110 px | tile |
| 2b | Readiness ring 208 px + centred 96,4 % + caption | `VakansiyaHero.tsx:54-72`, `components/ReadinessRing.tsx` | 1 − rate, i.e. filled share | 208 px, same card | chart (ECharts pie) |
| 3 | Source note (grey, 0.72 rem) | `page.tsx:34-36`, string `uz.ts:387-388` | denominator provenance + formula | ~34 px | prose |
| 4 | KPI tile row ×4 (`StatTile`) | `page.tsx:38-66`, `components/StatTile.tsx` | stavka / filled / vacant / accepted (+dismissed as hint) | ~150 px | tile |
| 5 | Empty state (only when `regions.length === 0`) | `page.tsx:68-77` | "regional cut not uploaded" | ~120 px, usually absent | prose |
| 6 | Board card, left 7/12: choropleth map + relative-scale key | `VakansiyaBoard.tsx:43-60`, `VakansiyaMap.tsx` | vacancy rate per geographic region | 420 px map + ~20 px key + header | chart (ECharts map + scatter + visualMap) |
| 7 | Board card, right 5/12: ranked list, 14 rows, worst-first, bars | `VakansiyaBoard.tsx:62-120` | rate %, bar scaled to worst region, vacant count | max-h 420 px, scrolls | chart-ish list |
| 8 | Section heading «Ҳудудлар кесими» | `page.tsx:93` | — | ~28 px | prose |
| 9 | Table toolbar: search input + Excel export button | `VakansiyaTable.tsx:92-108` | filter, export | ~62 px | control |
| 10 | Row-count line | `VakansiyaTable.tsx:110-114` | "N та қатор" | ~30 px | prose |
| 11 | Table, 8 columns, sticky header, max-h 70vh | `VakansiyaTable.tsx:116-169` | №, region, stavka, filled, vacant, accepted, dismissed, rate+bar | up to 630 px, scrolls | table |
| 12 | Republic footnote (conditional) | `VakansiyaTable.tsx:171-175`, string `uz.ts:228-229` | what «Республика муассасалари» is | ~48 px | prose |

Ambient, always present and not in DOM order: aurora blob (`globals.css:67-79`), 46 px grid overlay (`globals.css:187-195`), rotating conic border on the hero (`globals.css:164-179` via `border-live`, `VakansiyaHero.tsx:24`).

## 3. What a reader must do to understand it

Reading path, honestly walked:

1. Eye lands on the hero card. Four things compete inside it alone: the 4.6 rem green-gradient **26 048**, the 208 px **green ring reading 96,4 %**, and two sub-cards each with their own 1.75 rem number. Plus a rotating light travelling around the card border.
2. The reader must reconcile a red-flavoured headline ("unfilled") rendered in the **green** `.text-grad-ul` gradient (`VakansiyaHero.tsx:34`) with a **green** ring next to it that means the opposite thing. The only thing preventing "problem solved" is a 0.62 rem uppercase caption at 0.14 em tracking (`VakansiyaHero.tsx:65-67`) — the smallest text in the block guards the biggest misreading.
3. Scroll ~30 px and the same four numbers appear again as KPI tiles (`page.tsx:38-66`): stavka and filled are **verbatim repeats** of the hero sub-cards; vacant is a verbatim repeat of the headline. Only `accepted` (and `dismissed` buried in its hint) is new.
4. Then the board: map and ranking say the same thing twice, with a *third* colour scale in play.
5. Then the table, which says it a fourth time with two extra columns.

Counts on first screenful (hero + source note + KPI row, ~1440×900):

- **Competing for first glance: 4** — hero count, hero ring, two hero sub-cards. Six if the KPI row is partly visible.
- **Distinct numbers visible: 11** — 26 048, 3,6 %, 715 137, 689 089, 96,4 %, 96,4 % (ring), then 715 137, 689 089, 96,4 %, 26 048, 3,6 %, 64 467, 8 140 in the tiles. Of those, **only 64 467 and 8 140 are not already on screen.**
- **Distinct hues in view: 7** — `--color-ul` green (#2fd07a, hero number + ring + filled % + tile 2), `--color-un` red (#ff5a63, vacant tile), `--color-sov` blue (#3fb6ff, stavka tile + eyebrow + glow), `--color-och` slate (#7488a6, accepted tile), ink (#eaf1fb), ink-soft (#a7bad6), ink-faint (#7086a4). Scroll into the board and the 4-stop map ramp adds amber #f7b23b and lime #9ee34f → **9**.
- **Numbers with a benchmark: 1.** Only the filled share (96,4 %) is expressed against anything. Nothing on this page carries a target, a previous-period value, a national average line, or a threshold. There is no "is 3,6 % good?" answer anywhere.

Labels that are jargon, metric-names or abbreviations rather than plain statements:

- «Бўшлик даражаси» / «Бўшлик, %» (`uz.ts:348, 378`) — a coined metric name, not a sentence.
- «Иш ўринлари» vs «Жами иш ўринлари» vs «Штат бўйича» (`uz.ts:342-343, 375`) — three renderings of the same concept, one of them in the tile and one in the table header.
- «Тўлдирилган» (`uz.ts:344`) — "filled" of *what* is only recoverable from the hint.
- «штатнинг тўлдирилганлиги» (`uz.ts:354`) — the load-bearing disambiguator, set in the smallest type on the page.
- «Қабул қилинган» / «Бўшаган» (`uz.ts:379-380`) — system terms from the ARGOS constructor; they do not say "over which period".
- «Ҳудудлар кесими» (`uz.ts:366`) — a report-writer's term, not a leader's.
- «Шкала X — Y оралиғида (нисбий)» (`uz.ts:358-359`) — correct and necessary, but phrased as a chart-technique caveat.
- «Республика муассасалари» (`uz.ts:228-229`) — 100-word definition, grey, at the very bottom.
- Eyebrows in mono uppercase 0.66 rem at 0.18 em tracking (`globals.css:106-112`) — «юқоридан пастга», «Тўлдирилмаган иш ўринлари» — decorative typography applied to load-bearing words.

## 4. Cognitive-load defects

1. **The KPI row is a near-total duplicate of the hero.** `page.tsx:38-66` re-renders stavka, filled and vacant — all three already shown at `VakansiyaHero.tsx:32-49`. Three of four tiles carry zero new information, yet each costs a card, an accent colour, an animated count-up and ~150 px. The reader re-reads 715 137 and 689 089 and has to work out whether they are the same figures or a different cut. **Severity: serious.**
2. **The headline number is painted green.** `VakansiyaHero.tsx:34` applies `.text-grad-ul` (green gradient, `globals.css:157-161`) to the *vacancy* count, while `--color-un` red is the token this system reserves for the bad-signal (`globals.css:32`) and is used for the vacant tile 30 px below (`page.tsx:53`). The same fact is red in one block and green in the other. Colour is decorative here, and it contradicts itself. **Severity: blocking.**
3. **A green 96,4 % ring sits beside a red vacancy story, guarded only by 0.62 rem type.** `VakansiyaHero.tsx:54-67`; the code comment at `VakansiyaHero.tsx:14-16` names this exact risk and then mitigates it with the smallest text on the page. `ReadinessRing` also colours by `rampColor(percent)` (`ReadinessRing.tsx:20`) so it is *always* green at 96 %, in every region and forever — a channel that never varies carries no information but takes 208 px. **Severity: serious.**
4. **No benchmark anywhere.** Not one figure on this page is compared to a target, a prior snapshot, or a peer. `lib/data.ts:152` exposes `getKadrlarHistory()` and the page never calls it (`page.tsx:1-17`). The leader cannot answer "is it getting better?", which is the second question they will ask after "where is it bad?". **Severity: blocking.**
5. **Map and ranking are the same chart twice.** `VakansiyaBoard.tsx:43-60` (choropleth) and `:62-120` (ranked bars) encode one variable — `m.rate` — with the same ramp (`riskRamp` at `:36` and `VakansiyaMap.tsx:79` are computed twice from the same array). The map is the weaker of the two: with a relative ramp over a spread the key itself admits is narrow, it can only tell you rank, which the list already tells you, in order, with the numbers attached. **Severity: serious.**
6. **Third statement of the same variable, in a table wider than 6 columns.** `VakansiyaTable.tsx:117-146` renders 8 columns (№, Ҳудуд, Иш ўринлари, Тўлдирилган, Бўш, Қабул, Бўшаган, Бўшлик%+bar). The bar in the rate cell (`:221-226`) is a fourth rendering of the rate. The responsive strategy hides columns by breakpoint (`md:`, `sm:`, `lg:`), so on a 1280 px projector the leader silently loses stavka/accepted/dismissed with no indication they exist — but the Excel export at `:70-79` always writes all eight. On-screen truth ≠ exported truth. **Severity: serious.**
7. **`accepted` / `dismissed` are shown with no period and no interpretation, and the one honest caveat about them is a code comment invisible to the reader.** `page.tsx:85-89` documents that regional `accepted` largely measures bulk onboarding into ARGOS (133 of Samarkand's 224 orgs entered 80 %+ of their whole staff as "accepted"), which is why no turnover chart exists — correct call. But the columns still ship raw at `VakansiyaTable.tsx:213-218` and the tile at `page.tsx:58-64` headlines 64 467 with the same distortion baked in, unlabelled. A reader will read "64 467 hired vs 8 140 left" as a hiring triumph. **Severity: blocking.**
8. **Two independent colour scales for one dataset.** `riskColor` (green→red, via `rampColor(1-t)`, `lib/pension-metrics.ts:159-161`) drives the ranking bars and the table, while `VakansiyaMap.tsx:20` hardcodes its own 4-stop `RAMP` array and feeds it to `visualMap.inRange`. They are visually similar and structurally unrelated; a token change in one will silently desync the other. **Severity: minor (visual), serious (maintenance).**
9. **Ambient motion competes with data.** The hero carries `border-live` (`VakansiyaHero.tsx:24`), a conic-gradient light rotating every 7 s (`globals.css:164-179`) directly around the page's most important number; the body carries a 22 s aurora (`globals.css:67-79`) and a fixed 46 px grid (`globals.css:187-195`). Every figure on screen also counts up on mount (`AnimatedNumber`, 1.2 s) and again on every data change. In a meeting, a permanently moving border around the headline is a distraction with no message. **Severity: serious.**
10. **Provenance and definitions are grey dust.** The 200-character source note (`page.tsx:34-36`) sits at 0.72 rem `text-ink-faint` (#7086a4 on #081222 — low contrast by design), *between* the hero and the KPI row, where it interrupts without being read. The «Республика муассасалари» definition (`VakansiyaTable.tsx:171-175`) is at the absolute bottom of a 70vh-scrolling table, i.e. after the row it explains has already confused the reader. **Severity: serious.**
11. **The relative colour ramp is honest but under-explained, and its two statements disagree in precision.** `VakansiyaBoard.tsx:57-59` prints the endpoints at 1 decimal; the map's `visualMap.text` (`VakansiyaMap.tsx:140`) prints the same endpoints again, 8 px away, in mono 10 px. Two labels for one scale. Meanwhile the map tooltip uses `fmtPct(d.share)` with no decimals (`VakansiyaMap.tsx:112-113`) while everything else on the page uses 1 decimal — the same region reads "4 %" on hover and "3,6 %" in the list. **Severity: serious (the inconsistency), minor (the duplication).**
12. **Hover-only interaction with no keyboard or touch path.** The ranking rows use `onMouseEnter`/`onMouseLeave` on a `<div>` (`VakansiyaBoard.tsx:82-83`) — not focusable, not tappable. The map wires `onSelect` through its props (`VakansiyaMap.tsx:56-58`) but `VakansiyaBoard` never passes it (`:50-54`), so the hint «Ҳудуд устига босиб, батафсил кўринг» (`uz.ts:357`, rendered at `VakansiyaBoard.tsx:47`) **promises a click-through that does not exist**. On a touchscreen in a meeting room, nothing on the board responds. **Severity: blocking (the false affordance), serious (a11y).**
13. **`isSeed` is discarded.** `page.tsx:15` destructures only `{ snapshot }` from `getLatestKadrlar()`, dropping the `isSeed` flag (`lib/data.ts:136,147`). If storage is unreachable the page silently renders seed figures as live ministry data with a real-looking date. **Severity: serious.**
14. **The empty state can never be right and useful at once.** `page.tsx:68-77` hides map, ranking and table when `regions` is empty, but the hero and the four KPI tiles still render full national figures — so the reader sees a complete-looking page with a "not uploaded yet" card wedged in the middle. **Severity: minor.**
15. **`vacantHint` and `rate`/`rateHint` strings exist and are never rendered** (`uz.ts:347, 348-349`) — the vacant tile at `page.tsx:50-57` passes `shareOfTotal` instead of `hint`, so «Тўлдирилмаган иш ўринлари» never appears. Dead copy in the source of truth invites drift between UZ and RU. **Severity: minor.**
16. **Duplicated near-identical components across routes.** `VakansiyaBoard`/`VakansiyaMap`/`VakansiyaTable` are structural clones of `PensionBoard`/`PensionMap`/`PensionTable` (`app/pensiya/page.tsx:1-11` shows the same skeleton: hero → source note → 4 StatTiles → board → table), differing mainly in which field of the same `KadrlarStat` they read. A leader who has just read `/pensiya` reads the identical layout again and must check the headings to know which page they are on. **Severity: serious.**

## 5. What must survive

Protection list — the redesign may not lose any of these.

1. **26 048 as a count, not only as 3,6 %.** The rationale at `VakansiyaHero.tsx:9-11` is right: a percentage is a statistic, a count is a problem someone must solve.
2. **The denominator, on screen, next to the headline** — 715 137 stavka. And the explicit statement that the rate is `vacant / stavka`, not `vacant / filled` (`lib/vakansiya-metrics.ts:22-29`; string `uz.ts:387-388`). ARGOS publishes several staff totals; without this the first question in the room is unanswerable.
3. **The named data source and snapshot date** (`page.tsx:35`, `fmtDate(snapshot.date)`).
4. **Filled = 689 089 and the fill share**, because leadership will quote 96,4 % anyway; it must be present and correctly captioned rather than absent and reconstructed wrongly.
5. **Per-region vacancy rate for the 14 geographic regions, ranked worst-first, with the absolute vacant count beside each rate** (`VakansiyaBoard.tsx:26-32, 100-112`). This is the actual decision object.
6. **The geographic-only rule for map and ranking** (`VakansiyaBoard.tsx:17-20`, `lib/regions.ts:62-81`). The reasoning at `lib/regions.ts:16-27` — a single misclassified eye hospital ranked first at 22,7 % — must not be re-broken.
7. **The relative-scale disclosure** (`VakansiyaBoard.tsx:57-59`). With a narrow national spread, an unlabelled ramp turns 2pp into a crisis. Keep the endpoints stated, in one place.
8. **Non-geographic rows still visible somewhere with their explanation** — «Республика муассасалари» is 65 810 people, larger than nine regions (`VakansiyaTable.tsx:41-46`). Keep the row and keep the definition (`uz.ts:228-229`).
9. **Raw `accepted` / `dismissed` per region available as columns**, deliberately *not* charted (`page.tsx:85-89`). Keep the data, keep the refusal to visualise it.
10. **Excel export of the full 8-column regional cut** (`VakansiyaTable.tsx:66-88`) — this is how the figures reach a хат/буйруқ. Region names exported via `regionLabel`, canonical key never exported.
11. **Region search / filter** (`VakansiyaTable.tsx:93-98`) and **sort direction toggle** (`:138-144`).
12. **Full UZ/RU parity**, including redrawing ECharts labels and tooltips on language switch (`VakansiyaMap.tsx:221-223`) and never translating data strings (`lib/regions.ts:134-140`).
13. **The stavka = 0 guard on the ring** (`VakansiyaHero.tsx:52-54`) and the `Math.min(1, …)` clamp on the rate (`lib/vakansiya-metrics.ts:29`) — both prevent a fake 100 %.
14. **`prefers-reduced-motion` honoured** (`globals.css:197-207`, `Reveal.tsx`, `AnimatedNumber`).

## 6. What should be cut or merged

| Cut / merge | Why |
|---|---|
| The 4-tile KPI row (`page.tsx:38-66`) — merge into the hero | Three of four tiles repeat hero figures verbatim; only accepted/dismissed is new and it needs a caveat, not a tile. |
| The 208 px readiness ring (`VakansiyaHero.tsx:54-72`) | It is `1 − rate`, always green, never varies; it costs a chart, 208 px and the page's worst misreading risk to restate one number already printed twice. |
| One of {choropleth, ranked list} (`VakansiyaBoard.tsx:43-60` vs `:62-120`) | Identical encoding of one variable; the list carries names and values, the map carries only rank. |
| The duplicate scale label — either `mapKey` prose (`VakansiyaBoard.tsx:57`) or `visualMap.text` (`VakansiyaMap.tsx:140`) | Two labels, 8 px apart, for one scale. |
| The rate bar inside the table's rate cell (`VakansiyaTable.tsx:221-226`) | A fourth encoding of the same variable inside an 8-column table. |
| `border-live` on the hero (`VakansiyaHero.tsx:24`) | A light permanently orbiting the page's key number carries no message and pulls the eye off it. |
| The `body::after` 46 px grid (`globals.css:187-195`) | Ambient texture behind dense tabular data; costs contrast, adds nothing. |
| Hardcoded `RAMP` in the map (`VakansiyaMap.tsx:20`) — merge into `riskColor` | Two colour systems for one dataset; guarantees future desync. |
| Dead strings `vacantHint`, `rate`, `rateHint` (`uz.ts:347-349`) | Never rendered; unused copy drifts between UZ and RU. |
| The eyebrow treatment on load-bearing words (`globals.css:106-112`) | 0.66 rem mono uppercase at 0.18 em tracking is decoration applied to the caption that prevents the ring being misread. |

## 7. Data available but unused

All of these are already in `KadrlarStat` (`lib/types.ts:127-153`) or `lib/data.ts`, i.e. no invention required.

1. **Time series.** `getKadrlarHistory()` (`lib/data.ts:152-168`) returns every prior snapshot with full `overall` + `regions`. This page calls only `getLatestKadrlar()`. A vacancy rate with no direction is half a fact — "is it getting better?" is answerable today and is not answered.
2. **`net` (accepted − dismissed)** is computed in `vacancyMetrics` (`lib/vakansiya-metrics.ts:17, 37`) and **never rendered anywhere on the page.** Nationally +56 327. Given defect 7 it needs a caveat, but it is a computed metric the module already exposes and the screen drops.
3. **Vacancies as a share of the national vacancy pool.** Where the 26 048 actually *are* — a region can have a modest rate and still hold the largest absolute block. The table shows counts but never their share of the total, so "fix the biggest block first" cannot be read off the screen.
4. **Regional totals check.** The sum of `regions[].vacant` versus `overall.vacant` is trivially computable and would surface upload gaps; nothing on the page reconciles the parts to the whole.
5. **`totalWomen`** (`lib/types.ts:136`) — 549 311 of 689 089, i.e. 79,7 % of the workforce. Present in the same row, used on `/pensiya`, unused here.
6. **Age bands `u30 … a60p`** (`lib/types.ts:142-146`) and **`pensionWorking` / `reaching`** (`:148-152`). Regional vacancy pressure and imminent retirement pressure compound; the two are in the same object, split across two routes, and never joined. The reader must open `/pensiya` and hold 14 regions in their head to see it.
7. **Dismissals as a rate** (`dismissed / total`) rather than a raw count — the one turnover figure the `page.tsx:85-89` caveat does *not* discredit, since the ARGOS bulk-onboarding artefact inflates `accepted`, not `dismissed`.
8. **`isSeed`** (`lib/data.ts:136`) — available at the call site, never surfaced (see defect 13).
