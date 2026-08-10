# UX audit — `/tarkib`, `/tarkib/[region]`, `/tarkib/mutaxassislik`

Branch `redesign/clarity`. Diagnosis only; no redesign proposed here.
Files audited: `app/tarkib/page.tsx`, `app/tarkib/[region]/page.tsx`,
`app/tarkib/mutaxassislik/page.tsx`, `components/tarkib/*` (11 files),
`app/globals.css`, `lib/tarkib-metrics.ts`, `lib/spec-metrics.ts`, `lib/regions.ts`,
`lib/format.ts`, `lib/i18n/uz.ts` (`tarkib` block, lines 391–571).

---

## 1. What this screen is for

A leader opens `/tarkib` to decide **where to send doctors and where to sign a
staffing order**: the establishment (штат) is nationally over-filled by headcount
(544 674 people against 506 810 stavka = 107,5 %) while doctors sit at **74,0 %**
(75 252 physical doctors against 101 654,25 doctor stavka) — so the question is not
"do we have enough people" but "which region, which district and which specialty is
short of *doctors*, and how much of that shortage is hidden behind moonlighting
rather than declared as vacancy".

The second decision is the succession one: 55 760 staff are already at pension age
and a further ~55 129 reach it within five years — i.e. **one in five of the whole
workforce**, and 29 674 of 75 252 doctors (39,4 %) — so the leader must know which
regions/specialties will lose their doctors first and whether the annual intake
(+29 880 hired / −24 851 left = +5 029 net) can cover it.

---

## 2. Inventory

### 2.1 `/tarkib` (app/tarkib/page.tsx)

| # | Block | File | Encodes | ≈ Vertical | Type |
|---|---|---|---|---|---|
| 1 | Page header + date | `app/tarkib/page.tsx:30–40` | title, subtitle, `fmtDate(TARKIB.date)` | 64 px | prose |
| 2 | Doctor-coverage hero | `components/tarkib/TarkibHero.tsx:20–50` | vrach coverage %, jismoniy/shtat, declared vacancy, hidden vacancy | 150 px | tile + bar |
| 3 | Source note | `app/tarkib/page.tsx:46–48` | provenance + why the metric was recomputed | 36 px | prose (grey) |
| 4 | 4 KPI tiles | `app/tarkib/page.tsx:50–84` → `components/StatTile.tsx` | shtat, jismoniy, pens, pens+yaqin (+2 shares) | 140 px | tiles |
| 5 | Choropleth map | `components/tarkib/TarkibMap.tsx:257–271` | vrach coverage by region, relative ramp | 420 px (320 mobile) | chart |
| 5b | Map scale key | `TarkibBoard.tsx:59–61` | ramp endpoints | 18 px | prose |
| 6 | Region ranking list (14) | `TarkibBoard.tsx:71–121` | **same** vrach coverage, worst-first, bar + % + doctor count | 420 px (scrolls) | list/bar |
| 7 | «Ходимлар таркиби» panel | `components/tarkib/CompositionPanel.tsx:38–131` | 5 category bars, gender split bar, 4 facts (dekret, hire/leave, toifasiz, degrees) | 420 px | bars + tile-facts |
| 8 | Top-10 specialty deficits | `components/tarkib/GapsTable.tsx:13–63` (+ CTA link `page.tsx:104–112`) | shtat, jismoniy, gap bar, gap %, pension count | 420 px | table |
| 9 | Regional cross-section table | `components/tarkib/TarkibTable.tsx:80–221` | 9 columns × 14 rows + РЕСПУБЛИКА total + xlsx export | 560 px | table |
| 10 | Terms footnote | `page.tsx:124–126` | definitions of 4 metric names | 45 px | prose (grey) |
| 11 | Quality footnote | `page.tsx:127–129` | recomputation + «пенсияга яқин» estimation method | 45 px | prose (grey) |

**Total ≈ 2 000 px ≈ 2,5 laptop screens. 11 blocks, 3 of them showing the same
number (2, 5, 6 — and 9 a fourth time in its `vrach` column).**

### 2.2 `/tarkib/[region]` (app/tarkib/[region]/page.tsx)

| # | Block | File | Encodes | ≈ Vertical | Type |
|---|---|---|---|---|---|
| 1 | Back link | `[region]/page.tsx:48–56` | nav | 24 px | link |
| 2 | Region title + rank + date | `[region]/page.tsx:57–65` | «Врач таъминоти рейтингида (пастдан): n / 14» | 60 px | prose |
| 3 | Doctor-coverage hero | `TarkibHero.tsx` (reused) | as above, regional | 150 px | tile + bar |
| 4 | Source note | `[region]/page.tsx:70–72` | provenance | 36 px | prose (grey) |
| 5 | 4 KPI tiles | `[region]/page.tsx:74–102` | identical set to national | 140 px | tiles |
| 6 | «Тоифалар кесими» | `components/tarkib/CatsTable.tsx:11–87` | 8 cols × 6 categories + ЖАМИ | 300 px | table |
| 7 | Composition stack | `components/tarkib/CompositionStack.tsx:23–50` | 5-segment 100 % bar + legend | 100 px | chart |
| 8 | 3 × band charts | `components/tarkib/BandBars.tsx:22–50` | age (5), tenure (4), qualification (3) | 210 px | bars |
| 9 | «Туманлар кесими» | `components/tarkib/DistrictTable.tsx:14–86` | 9 cols × 12–23 districts | 600 px | table |
| 10 | Specialty gaps + facts | `GapsTable.tsx` + `[region]/page.tsx:158–171` | 5-col table + 4 `<Fact>` items | 560 px | table + prose |
| 11–12 | Terms + quality footnotes | `[region]/page.tsx:175–180` | as above | 90 px | prose (grey) |

**Total ≈ 1 950 px. No map, so a leader cannot see who the neighbours are.**

### 2.3 `/tarkib/mutaxassislik` (app/tarkib/mutaxassislik/page.tsx)

| # | Block | File | Encodes | ≈ Vertical | Type |
|---|---|---|---|---|---|
| 1 | Back + title + date | `mutaxassislik/page.tsx:19–42` | nav, 237-specialty subtitle | 100 px | prose |
| 2 | Search box | `SpecExplorer.tsx:114–120` | free-text over name + Latin `src` | 56 px | control |
| 3 | 7 group chips | `SpecExplorer.tsx:121–135` | grp filter | 34 px | control |
| 4 | Count + sort caption | `SpecExplorer.tsx:137–140` | list length, "sorted by deficit" | 22 px | prose (grey) |
| 5 | Specialty list (237) | `SpecExplorer.tsx:141–189` | name, jismoniy/shtat, coverage %, deficit | sticky, ≤ viewport | list |
| 6 | 8 KPI tiles | `SpecExplorer.tsx:231–282` | shtat, jismoniy, taminl, gap, bosh, koef, pens, r5 | 230 px | tiles |
| 7 | Region coverage bars (14, expandable) | `SpecExplorer.tsx:285–352` | coverage per region, 100 % tick, drill-down to districts | 480 px + panels | bars |
| 7b | Bar-scale note | `SpecExplorer.tsx:351` | explains white tick and colour anchors | 20 px | prose (grey) |
| 8 | District drill-down | `SpecExplorer.tsx:487–526` | per-district bars, lazy `/spec-dist/*.json` | 30 px × districts | bars |
| 9 | Regional table | `SpecExplorer.tsx:354–422` | 9 cols × 14 rows + ЖАМИ | 520 px | table |
| 9b | «—» broken-row note | `SpecExplorer.tsx:417–421` | conditional data caveat | 40 px | prose (grey) |
| 10–11 | Terms + source footnotes | `mutaxassislik/page.tsx:46–51` | as above | 70 px | prose (grey) |

---

## 3. What a reader must do to understand it

**Reading path on `/tarkib`, honestly walked:**

1. Eye lands somewhere in a field of five competing entry points, all inside the
   fold: the 2,2–2,6 rem hero percentage (`TarkibHero.tsx:28`), four 2–2,35 rem
   animated KPI numbers (`StatTile.tsx:52–56`) that *count up* on load and pull the
   eye away from the hero, and — as soon as you scroll a finger — a 420 px glowing
   map. **Five things compete for the first glance; four of them are the same
   typographic weight.** The hero is only 10 % larger than the tiles beside it.
2. Having read 74,0 %, the reader has no idea whether that is good. There is no
   target, no norm, no previous period, no "vs Республика" line. The only implicit
   comparison is the ranking list 500 px below.
3. The reader then meets the same 74,0 % three more times (map polygon, ranking
   row, table column) — each time in a *different colour* (see defect 1).
4. To learn what «Таъминланиш» actually divides by, the reader must scroll ~1 900 px
   to the terms paragraph at `page.tsx:124–126`, set in 0.72 rem `ink-faint`.

**Counts on the first screenful (1440 × 800 laptop, `/tarkib`):**

- **Distinct numbers: 17.** Hero: 74,0 % / 75 252 / 101 654 / 12 123 / 14 279 (5).
  Header + source note dates: 01.01.2026 twice + 03.08.2026 (3). Tiles:
  506 810 / 544 674 / 55 760 / 110 889 + 10,2 % + 20,4 % (6). Map key endpoints (2),
  first ranking row (1).
- **Distinct hues in view: 12** — ink (#eaf1fb), ink-soft, ink-faint, sov #3fb6ff,
  ul #2fd07a, un #ff5a63, warn #f7b23b, och #7488a6, goal #f7c14b, map area #152c4e,
  map ramp's fifth green #9ee34f (`TarkibMap.tsx:25`), tooltip navy #0b3663 — over a
  background that is itself three radial gradients plus an animated aurora plus a
  blue grid (`globals.css:60–79, 187–195`).
- **Semantic colours reused as decoration: 4** (ul, un, warn, goal all appear as
  category fills, not as status).

**Labels that are metric names, system terms or abbreviations rather than plain
statements** (all Uzbek-Cyrillic source strings in `lib/i18n/uz.ts`):

| Label | Where | Problem |
|---|---|---|
| «Штат бирликлари» | uz.ts:401 | accounting term for funded posts; not "how many jobs exist" |
| «Жисмоний шахслар» | uz.ts:403 | legal term for "people"; hint «Жами ходимлар» carries the meaning, at 0.72 rem |
| «Таъминланиш, %» | uz.ts:471, 445, 476 | a ratio name, not a statement; its denominator is defined 1 900 px below |
| «Ўриндошлик» | uz.ts:449 | moonlighting coefficient — a bare number 1,19 with no unit |
| «Вакансия, %» vs «Расман бўш» vs «Бўш» | uz.ts:444, 443, 469 | three names for the same quantity across three tables on the same route |
| «Йиллик оқим» | uz.ts:478 | signed net flow; sign convention explained only in the footnote |
| «Пенсия хавфи, %» | uz.ts:477 | includes a *modelled* half-band estimate; caveat only in the last paragraph |
| «5 йиллик пенсия хавфи» | uz.ts:407 | same metric, different name from the table column |
| «сof» / «r5» / «koef» / «agg» | data & code | internal keys surfacing as column semantics |
| «Врач таъминоти рейтингида (пастдан): n / 14» | uz.ts:423 | the single most decision-relevant sentence on the region page, rendered in the faintest style on it (`[region]/page.tsx:61–64`) |
| «—» in spec tables | `SpecExplorer.tsx:408, 411` | means "source row failed validation", explained only if `hasBroken` |

---

## 4. Cognitive-load defects

**1. The same number is painted in two different colour scales side by side — BLOCKING.**
`TarkibMap.tsx:25` hard-codes `RAMP = ["#ff5a63","#f7b23b","#9ee34f","#2fd07a"]` for
the choropleth, while the ranking bar/number next to it and the table cell below it
call `coverageColor` → `rampColor` (`lib/format.ts:68–87`), whose stops are
`#e4483d / #f0a020 / #8dc63f / #10a06d`. Same region, same metric, two visibly
different reds and two different greens, 40 px apart (`TarkibBoard.tsx:52` vs `:100`).
The reader cannot use colour as a key at all.

**2. Four incompatible colour encodings for «Таъминланиш» across one route — BLOCKING.**
- relative ramp over observed min/max: `TarkibMap.tsx:37–48`, used by map, ranking, `TarkibTable.tsx:132`;
- absolute 0,80 / 0,95 thresholds: `CatsTable.tsx:51–53`;
- absolute 60 / 85 thresholds: `DistrictTable.tsx:61–63`;
- absolute 0,50 → 1,00 anchor: `SpecExplorer.tsx:25–28`.

A district at 82 % is amber on the region page and green-ish on the specialty page.
Each choice is individually defensible (each has a code comment defending it), which
is exactly why the reader cannot learn the rule.

**3. Six unlabelled bar normalisations — SERIOUS.**
`TarkibBoard.tsx:77` (÷ best region), `TarkibTable.tsx:133–134` (÷ best region),
`GapsTable.tsx:12,45` (÷ largest gap), `BandBars.tsx:21,35` (÷ largest band),
`CompositionPanel.tsx:32,49` (÷ largest category), `SpecExplorer.tsx:298,501` (÷ 1,2 fixed).
Only the last one tells the reader (`SpecExplorer.tsx:351`). Bar length therefore
means six different things on three pages, and a full bar never means "full".

**4. The hero progress bar's colour is decorative, not semantic — SERIOUS.**
`TarkibHero.tsx:36–41`: the filled portion is `bg-gradient-to-r from-un via-warn to-ul`
clipped to `width: 74%`. The gradient is applied to the *filled element*, so it
re-scales with the value: a 30 % bar and a 95 % bar both start red and end green. The
tip is always green. Colour carries zero information while looking like it carries all
of it. This is the page's lead visual.

**5. KPI accent colours mislead — SERIOUS.**
`app/tarkib/page.tsx:52–83` and `[region]/page.tsx:75–101` assign
`accent="sov" | "ul" | "och" | "un"` to shtat / jismoniy / pens / risk. In this palette
`ul` is the success colour (`globals.css:28`) and `StatTile.tsx:18` adds `glow-ul`.
So «Жисмоний шахслар» — a raw headcount, neither good nor bad — is rendered in glowing
green, reading as "this is fine", while the pension tile beside it is neutral slate.
Four tiles, four different colours, for four facts of unequal importance and no
inherent valence.

**6. Status colours reused as categorical fills — SERIOUS.**
`CompositionPanel.tsx:11–16` and `CompositionStack.tsx:6–12`: `orta` = `ul` (green =
"good"), `boshqa` = `warn` (amber = "warning"), `kichik` = `goal` (gold = "target").
An amber «Бошқа ходимлар» segment reads as an alert. `BandBars` on the region page
compounds it: `[region]/page.tsx:125, 132, 139` gives age = blue, tenure = green,
qualification = gold, i.e. three different colours for three neutral dimensions,
consuming three of the five status hues.

**7. Three renderings of one metric on one screen — SERIOUS.**
`TarkibBoard` puts a choropleth (`page.tsx:87` → `TarkibMap`) and a ranked bar list
(`TarkibBoard.tsx:71–121`) of `vrachTaminlShare` side by side, and `TarkibTable`
(`page.tsx:118`) prints the same value a third time with its own bar. The map is the
weakest of the three (relative ramp over a 54–91 pp spread, no labels until hover) and
the most expensive (420 px, an async geo fetch, an ECharts instance).

**8. Every table exceeds six columns — SERIOUS.**
`TarkibTable` 9 (`TarkibTable.tsx:99–127`), `CatsTable` 8 (`CatsTable.tsx:16–31`),
`DistrictTable` 9 (`DistrictTable.tsx:19–39`), `SpecExplorer` table 9
(`SpecExplorer.tsx:362–386`). Worse, columns are dropped by breakpoint
(`hidden sm:table-cell` / `md:` / `lg:`) with **no indication that anything was
hidden** — a leader on a 1280 px laptop and a leader on a projector are shown
different tables and neither is told.

**9. All caveats dumped as grey dust at the bottom — SERIOUS.**
`app/tarkib/page.tsx:124–129`, `[region]/page.tsx:175–180`,
`mutaxassislik/page.tsx:46–51`: 0.72 rem `text-ink-faint`, below the fold, after the
last table. They contain load-bearing information — the definition of «Таъминланиш»,
that «пенсияга яқин» is **an estimate equal to half the 50–59 band** (uz.ts:520–521),
and that the source workbooks' own summary rows are wrong. The single most important
honesty statement on the route is styled as the least important text on it.

**10. Header date says 01.01.2026 on a "newest" dataset — SERIOUS.**
`TARKIB.date` and `SPEC.date` are both `"2026-01-01"` (`data/tarkib-2026-08-03.json`,
`data/mutaxassislik-2026-08-03.json`), rendered by `page.tsx:38`, `[region]/page.tsx:63`,
`mutaxassislik/page.tsx:39` as «01.01.2026 ҳолатига». The source note two lines below
then says the files were downloaded 03.08.2026 (uz.ts:397–398). A leader reads a
seven-month-old date on the freshest page in the product and has to reconcile two
dates unaided. Whichever is correct, the screen must not show both without saying
which is the reporting date and which the extraction date.

**11. Group totals compete with real specialties in one ranked list — SERIOUS.**
`SpecExplorer.tsx:89–101` filters by `grp` but never excludes `cat.agg`, so
«Врачлар жами» sits in the same deficit-sorted list as «Оила врачи», distinguished
only by `font-bold` (`SpecExplorer.tsx:156`). Sorted by gap, the aggregate necessarily
outranks every member of its own group. The default selection *does* exclude `agg`
(`SpecExplorer.tsx:75`), so the code already knows this is wrong in one place and not
the other.

**12. Eight equal-weight KPI tiles — SERIOUS.**
`SpecExplorer.tsx:231–282`: eight identically styled `<Kpi>` cards. The one that
answers the page's question — «Етишмаётган ставка» — is fourth, at the same size as
«Расман бўш ўринлар». Nothing on the panel says why *this* specialty is showing
(it is the largest doctor deficit, chosen at `SpecExplorer.tsx:74–76`).

**13. The only benchmark on the page is a 1 px 40 %-opacity line — SERIOUS.**
`SpecExplorer.tsx:330–334` and `:502–507` draw the 100 % reference tick as
`bg-white/40`, 1 px wide, inside a 2,5 px-tall rounded bar. This is the one place on
the whole route where a target is drawn at all, and it is the faintest mark in the
component. Its meaning lives in a grey note below (`:351`).

**14. Ambient animation competes with data — SERIOUS.**
`globals.css:67–79` runs a 22 s infinite blurred aurora behind everything;
`globals.css:187–195` overlays a 46 px blue grid; `.card` adds
`backdrop-filter: blur(10px)` (`:98`) so every panel is translucent over moving
colour. On top of that `app/tarkib/page.tsx:42, 50, 86` wraps the hero, the tile row
and the board in scroll-triggered `Reveal`/`RevealGroup` fades, and every `StatTile`
counts its number up (`StatTile.tsx:52`). A number that animates cannot be read
during a meeting until it stops.

**15. Motion treatment is inconsistent between sibling pages — MINOR (but jarring).**
`/tarkib` wraps blocks in `Reveal` (`page.tsx:42, 50, 86`); `/tarkib/[region]` and
`/tarkib/mutaxassislik` use none. Navigating from the national page to a region
changes the product's behaviour with no reason a reader could infer.

**16. Near-duplicate components — SERIOUS (maintenance + inconsistency).**
`CompositionPanel.tsx:6–16` and `CompositionStack.tsx:6–12` declare the *same*
`SEGMENTS` array twice, with a comment in each promising they agree. They already
diverge in presentation (bars-per-category vs one stacked bar) but claim to be the
same view. `TarkibTable` and `SpecExplorer`'s regional table are two hand-written
9-column region tables with different sort behaviour (`TarkibTable.tsx:28,114–120`
has a sort toggle; `SpecExplorer.tsx:218` is fixed).

**17. No number on the route has a benchmark — SERIOUS.**
506 810 stavka, 544 674 people, 55 760 pensioners, 1,19 moonlighting coefficient,
+5 029 net flow: not one carries a target, a norm, a per-10 000-population figure or a
prior period. The dataset is a single snapshot, so a trend genuinely does not exist —
but the comparisons that *do* exist in the data (region vs Республика, category vs
category, this district vs its region) are never drawn as comparisons. The РЕСПУБЛИКА
row exists in `TarkibTable.tsx:192–216` but is at the bottom of a 15-row table, not
next to the region's own figure on `[region]`.

**18. The headline paradox is never stated — SERIOUS.**
National `taminlShare` = 544 674 / 506 809,55 = **107,5 %** while
`vrachTaminlShare` = **74,0 %**. That single contrast is the finding of this dataset.
It is computable only by the reader, from the last column of the last table
(`TarkibTable.tsx:204–209`) plus the hero at the top of the page.

**19. Hidden vacancy is buried in a run-on sentence — SERIOUS.**
`TarkibHero.tsx:43–48` prints «12 123 расман бўш · 14 279 ўриндошлик билан ёпилган
(яширин бўшлиқ)» as one 0.78 rem line. `vrachHidden` (`tarkib-metrics.ts:103–105`)
is the most original number the product computes — more doctor stavka is missing
*silently* than is declared vacant — and it is the smallest text in its own card.

**20. Region page has no spatial or peer context — SERIOUS.**
`[region]/page.tsx` renders no map and no neighbour comparison. The rank string
(`:62`) is the entire peer context and it is `text-ink-faint` at 0.78 rem. A regional
chief cannot see whether his 68 % is the region's problem or the country's.

**21. Two different "specialty deficit" experiences — MINOR.**
`/tarkib` shows the top 10 national gaps as a 5-column table (`page.tsx:114`), while
`/tarkib/mutaxassislik` shows all 237 as a searchable list with a completely different
row grammar (`SpecExplorer.tsx:142–183`). Same data, two visual languages, one CTA
between them (`page.tsx:104–112`).

**22. `TarkibGap.koef` is computed, typed, shipped and never rendered — MINOR.**
`tarkib-metrics.ts:36–37` and `uz.ts:448` define the column; no component renders it.
Same for `S.tarkib.gapUnit` (uz.ts:460), `S.tarkib.facts.ayol` (uz.ts:485),
`S.tarkib.pensTileHint` (uz.ts:406) and `vrachRisk5Share` (`tarkib-metrics.ts:112`).
Dead strings drift out of sync between `uz.ts` and `ru.ts`.

**23. `<h2>` weight is indistinguishable from body — MINOR.**
Section headings are `text-[0.95rem] font-semibold` (`page.tsx:93, 101`;
`[region]/page.tsx:105, 111, 147, 154`; `SpecExplorer.tsx:287, 355`) against a body of
0.82 rem. A 0,13 rem step is not a hierarchy; the reader has 11 sections and no map of
them.

**24. Scroll-inside-scroll on the ranking list — MINOR.**
`TarkibBoard.tsx:71` caps the region list at `max-h-[420px]` with its own scrollbar.
With exactly 14 regions the list is only marginally taller than the cap, so the reader
gets a scroll trap that hides one or two rows for no gain.

---

## 5. What must survive

Protection list. The redesign may re-present any of these, but must not lose them.

**Facts**
1. Doctor coverage as **people ÷ stavka**, recomputed — not the workbooks' broken
   column (`tarkib-metrics.ts:87–97`, rationale in `lib/tarkib.ts:1–10`). National
   74,0 %.
2. **Hidden vacancy**: `shtat − jismoniy − bosh` (`tarkib-metrics.ts:103–105`).
   14 279 doctor stavka missing but never declared vacant. This number exists nowhere
   else in the ministry's reporting.
3. Declared vacancy (`bosh`) kept **separate** from hidden — the two must never be
   merged into one "shortage" figure.
4. The 107,5 % overall vs 74,0 % doctor contrast (both derivable today).
5. Pension exposure at both levels: `pens` and `pens + yaqin` with its share
   (`risk5Share`), **and** the disclosure that `yaqin` is an estimate = half the 50–59
   band (uz.ts:520–521).
6. Per-category establishment table: shtat / bosh / vak% / jismoniy / taminl% / koef /
   dekret for all 6 categories + reconciled ЖАМИ (`CatsTable.tsx`).
7. Moonlighting coefficient `koef` (`tarkib-metrics.ts:117–119`) — it is the mechanism
   that explains how 74 % coverage still staffs the wards.
8. District-level rows within each region, worst-first (`DistrictTable.tsx:13`),
   including `sof` (net annual flow) and `r5`.
9. Specialty deficits with `gap`, `gap ÷ shtat` and pension count
   (`GapsTable.tsx:40–58`).
10. All 237 specialties × 14 regions × district drill-down (`SpecExplorer`,
    `/spec-dist/{slug}.json`).
11. The `null` / «—» honesty markers where a source row failed validation
    (`spec-metrics.ts:64–76`, `SpecExplorer.tsx:219, 417–421`) — never fill these with
    zeroes.
12. Region ranking position out of 14 (`[region]/page.tsx:38–41`).
13. Gender split, `dekret`, `qabul`/`boshagan`/net, `toifa` distribution,
    academic degrees (`fanD`/`fanN`), age and tenure bands.
14. РЕСПУБЛИКА total row on every table, reconciling to the regions
    (`TarkibTable.tsx:192`, `CatsTable.tsx:66`, `SpecExplorer.tsx:393`).
15. Provenance: 14 regional «Кадр» workbooks, and the statement that this dataset is
    **not** the ARGOS statistics constructor and must not be mixed with it
    (`lib/tarkib.ts:1–10`, uz.ts:397–398).

**Interactions**
16. Map/ranking hover linking (`TarkibBoard.tsx:25, 83–85`; `TarkibMap.tsx:75–81`).
17. Click-through region → `/tarkib/[region]` from map, ranking and table
    (`TarkibBoard.tsx:56, 81`; `TarkibTable.tsx:143–148`).
18. XLSX export of the regional cross-section (`TarkibTable.tsx:51–76`) — this is how
    the figures reach ministry letters.
19. Specialty search matching **both** Cyrillic name and Latin workbook spelling
    (`SpecExplorer.tsx:89–98`, `SpecCat.src`).
20. Group filter chips (`SpecExplorer.tsx:121–135`).
21. Deep-linkable selected specialty via `?m=` (`mutaxassislik/page.tsx:12–13`,
    `SpecExplorer.tsx:105–108`) — leaders paste these links.
22. Region → district expansion that persists across specialty switches
    (`SpecExplorer.tsx:206–207`).
23. Table sort toggle on doctor coverage (`TarkibTable.tsx:114–120`).
24. Full UZ/RU parity, with data strings (region, district, specialty names) never
    translated (`GapsTable.tsx:6–9`, `DistrictTable.tsx:9`, `regions.ts:138–140`).
25. Print stylesheet behaviour (`globals.css:209–215`) — these pages get printed for
    the minister.

---

## 6. What should be cut or merged

| Cut / merge | Justification |
|---|---|
| The choropleth **or** the ranking list on `/tarkib` — not both | Same metric, same relative ramp, 900 px of vertical for one number; the ranking is strictly more readable (names + values visible without hover). |
| `TarkibHero`'s gradient progress bar (`TarkibHero.tsx:36–41`) | Its colour encodes nothing and pretends to; the number above it already says 74,0 %. |
| `TarkibMap.tsx:25` local `RAMP` | Duplicates `rampColor` with different hex; one ramp must serve the route. |
| Three of the four coverage colour scales (defect 2) | One threshold rule, stated once. |
| Merge `CompositionPanel` + `CompositionStack` into one component with a `dense` prop | They already duplicate `SEGMENTS`; two files guarantee they drift. |
| `StatTile` accent colours on shtat/jismoniy (`page.tsx:55, 63`) | Neutral facts do not get status colours; keep colour for pension risk only. |
| `Reveal` / `RevealGroup` wrappers (`page.tsx:42, 50, 86`) and `AnimatedNumber` count-up | Delays reading in a meeting; adds nothing after the first second, and siblings don't do it. |
| The `max-h-[420px]` cap on a 14-row list (`TarkibBoard.tsx:71`) | Nested scrollbar for one hidden row. |
| Terms + quality footnotes as separate trailing paragraphs (×3 pages) | Merge into one disclosure surfaced next to the metrics they define, not 1 900 px away. |
| `agg` rows from the ranked specialty list (`SpecExplorer.tsx:89–101`) | A group total cannot compete in a ranking of its own members; keep them as a header/summary. |
| 8 spec KPI tiles → 3 lead + rest secondary (`SpecExplorer.tsx:231–282`) | Equal weight across unequal importance. |
| The duplicated Excel-export code path if a second export appears | Currently only `TarkibTable` exports; the specialty table has none (see §7). |
| Dead i18n keys: `gapUnit`, `facts.ayol`, `gapCol.koef`, `pensTileHint`; dead export `vrachRisk5Share` | Shipped, translated, never rendered. |

---

## 7. Data available but unused

All of these exist in the bundled datasets today; none requires a new source.

1. **`vrachRisk5Share`** (`tarkib-metrics.ts:112–114`) — doctor-specific pension
   exposure. National: (21 082 + 8 592) / 75 252 = **39,4 %** of doctors are at or
   near pension age, versus 20,4 % workforce-wide. The route shows only the
   all-staff figure; the doctor figure is the far more alarming one and is exported
   but never rendered.
2. **`region.vrach.band` / doctor `koef`** — doctor moonlighting specifically
   (89 531 / 75 252 = 1,19 stavka per doctor nationally). `koef` is shown per
   category on the region page but the doctor value never appears on `/tarkib`,
   where the whole hero is about doctors.
3. **`TarkibGap.koef`** (`tarkib-metrics.ts:36–37`) — per-specialty moonlighting is
   computed and shipped, and the column label exists (uz.ts:448); nothing renders it.
   It distinguishes "we have no one" from "one person is doing two jobs".
4. **`SV.dekret` per specialty** (`spec-metrics.ts:48`) — maternity leave by
   specialty is in `mutaxassislik-*.json` and never surfaced; it is the difference
   between headcount and *available* headcount.
5. **`SV.yaqin` per specialty** — used only inside `specR5Share`; the raw
   near-pension count per specialty per region is never shown, though it is exactly
   what a training-intake order needs.
6. **`region.gaps` beyond 10** — the national row carries 12 gap entries;
   `page.tsx:114` slices to 10 with no "show all".
7. **`TarkibDistrict.sof`** exists per district but there is no aggregation or
   ranking of it — the districts *losing* staff fastest are computable and unshown.
8. **`toifa` on the national page** — qualification distribution
   (81 645 олий / 84 286 1-2-тоифа / **378 743 тоифасиз = 69,5 %**) is drawn only on
   region pages via `BandBars`; nationally only the raw `toifasiz` count appears in
   `CompositionPanel.tsx:116–123`, without the share it represents of the profession.
9. **`yosh` / `staj` nationally** — age and tenure bands exist on `national`
   (`data/tarkib-*.json`) and are rendered only per region.
10. **Region-vs-national delta** — every metric could carry "vs Республика" from data
    already on the page; no component computes one.
11. **Rank on every metric, not just doctor coverage** — `[region]/page.tsx:38–41`
    ranks only `vrachTaminlShare`; the same three lines would rank pension risk,
    vacancy or net flow.
12. **XLSX export on `/tarkib/[region]` and `/tarkib/mutaxassislik`** — the district
    table and the 237-specialty table are the two most letter-bound artefacts on the
    route and neither can be exported; only `TarkibTable` can
    (`TarkibTable.tsx:51–76`).
13. **`SpecCat.src`** (Latin workbook spelling) is indexed for search
    (`SpecExplorer.tsx:96`) but never displayed — showing it would let an HR officer
    verify a match against the source workbook.
14. **Count of districts below a threshold** — `DistrictTable` sorts by coverage but
    never says "7 of 17 districts are under 70 %", which is the sentence an order is
    written from.

---

*Diagnosis complete. No redesign proposed in this document.*
