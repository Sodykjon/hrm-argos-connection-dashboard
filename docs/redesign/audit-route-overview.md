# UX audit — Route `/` (rollout overview)

Branch `redesign/clarity`. Diagnosis only; no design proposed.
Figures quoted are the bundled seed data (`data/seed-snapshot.json` 02.07.2026,
`data/seed-completion.json` 24.07.2026, `data/seed-kadrlar.json` 06.08.2026) so
every claim below is checkable.

---

## 1. What this screen is for

A deputy minister opens `/` to decide **which regional health administration
gets a written order this week** — i.e. which of the 14 viloyats + the republican
group is furthest from the 100 % HRM ARGOS connection target, and by how many
organisations. The screen's job is to convert "3 886 organisations, 2 599
connected (66,9 %)" into a named, ranked list of who is holding the country back
— today Самарқанд (20,6 %, 382 unconnected), Фарғона (25,6 %) and Жиззах
(29,9 %) — and to say whether the gap is closing or not.

---

## 2. Inventory (DOM order)

| # | Block | File | Encodes | Vertical space (desktop ≈1240px) | Type |
|---|---|---|---|---|---|
| 1 | Page H1 «Ҳудудлар бўйича уланиш даражаси» | `app/page.tsx:26-28` | nothing — a label, and it is the *map's* title reused | ~34 px + 20 gap | prose |
| 2 | Live ticker (marquee) | `components/LiveFeed.tsx` via `app/page.tsx:31` | 15 region names + % + a ▲/▼ glyph, best-first, scrolling for 44 s per loop | ~40 px | tile-strip (animated) |
| 3 | Hero: giant % | `components/OverviewHero.tsx:19-23` | national connection rate 66,9 % | part of ~320 px | tile |
| 3a | Goal pill + gap | `OverviewHero.tsx:24-33` | "Мақсад — 100%" and «100%'гача: 33,1%» | — | tile |
| 3b | Sentence «3 886 дан 2 599 та ташкилот уланган» | `OverviewHero.tsx:36-57` | the same rate as a fraction | — | prose |
| 3c | Stacked bar + legend | `components/NationalBar.tsx` via `OverviewHero.tsx:60` | ulangan / ulanmagan / ochirilgan counts **and** their shares | ~50 px | chart |
| 3d | Ring gauge, 216 px | `components/ReadinessRing.tsx` via `OverviewHero.tsx:66` | the same 66,9 %, label suppressed | 216 px | chart |
| 4 | KPI row, 4 tiles | `components/StatTile.tsx` via `app/page.tsx:37-50` | total 3 886 / ulangan 2 599 / ulanmagan 1 012 / ochirilgan 275, each with % of total | ~150 px | tile |
| 5 | Choropleth map | `components/UzMap.tsx` via `NationalBoard.tsx:38-43` | 14 geographic regions by % (visualMap 0–100 legend) | ~470 px (h-[420px]) | chart |
| 6 | Ranking list, 15 rows | `NationalBoard.tsx:54-101` | rank, region, %, mini-bar, `ulangan/total` — worst-first, in a 420 px inner scroller | shares row 5 | table-in-a-list |
| 7 | «Эътибор талаб қилади» — lowest 3 | `components/AttentionStrip.tsx` | the first 3 rows of block 6, restated as cards | ~110 px | tile |
| 8 | «Ҳудудлар кесими» table + Excel export | `components/ConnectionRegionTable.tsx` | 6 columns × 15 rows + ЖАМИ — the same numbers as blocks 4, 6, 7 | ~630 px | table |
| 9 | Pension exposure card | `components/pension/PensionOverviewCard.tsx` | 13,6 % exposed / 93 709 people / 79 596 working / 14 113 reaching — a **different dataset and date** | ~132 px | tile + link |
| 10 | Completion card + ring | `app/page.tsx:78-103`, `ReadinessRing` at 92 px | 48,9 % avg / 1 721 orgs / 343 at zero — a **third dataset and date** | ~132 px | tile + link |
| 11 | Two quick links | `app/page.tsx:107-131` | 1 012 unconnected; trend | ~90 px | tile |

Total ≈ **2 400–2 550 px, about 3.5 laptop screenfuls**, of which roughly the
first 1 100 px say the single fact "66,9 %".

Not rendered here but visible on the route: the ticking clock
`components/LiveStatus.tsx` in `SiteHeader.tsx:48-51`, and the animated body
background (`app/globals.css:67-79` aurora, `:187-195` grid).
`components/StatusPill.tsx` is **never used on this route** — the status
vocabulary is re-invented ad hoc in `NationalBar.tsx:29-38` and
`StatTile.tsx:42-45`.

---

## 3. What a reader must do to understand it

**Reading path, honestly walked.** Eyes land somewhere in the top 700 px. Six
things are moving there simultaneously: the marquee (`globals.css:182-184`), the
conic-gradient border rotating around the hero every 7 s
(`globals.css:164-179`, applied at `OverviewHero.tsx:13`), the pulsing green dot
(`OverviewHero.tsx:37-39`), the aurora background, the header clock ticking once
a second, and — on load — five numbers counting up at once (`AnimatedNumber` in
the hero plus four KPI tiles). Nothing is still.

**Things competing for the first glance: 8.** (1) marquee, (2) the 5.5rem
gradient «66,9%», (3) the 216 px glowing ring, (4) the gold goal pill, (5) the
rotating border, (6) the stacked bar, (7) four KPI tiles of equal weight,
(8) the animated background grid. None is subordinated to another.

**Distinct colours in the first screenful: ≥ 10 hues.** green `#2fd07a`, red
`#ff5a63`, slate `#7488a6`, sky `#3fb6ff`, gold `#f7c14b`, plus the ticker's
continuous ramp (red → amber `#f0a020` → yellow-green `#8dc63f` → green
`#10a06d`, `lib/format.ts:70-75`), on navy `#081222`, with three text greys
(`globals.css:10-12`) and two gradient text fills (`globals.css:152-161`).

**Numbers on the first screenful: ~26.** Ticker ≈ 7 visible at any instant
(and they move); hero 66,9 % + 100 % + 33,1 % + 3 886 + 2 599 + 3 segment counts
+ 3 segment shares = 11; KPI row 4 values + 3 shares = 7. A leader who wants
*one* number is given twenty-six, seven of which slide out of reach.

**Labels that are metric names, system terms or abbreviations rather than plain
statements:**

- «Умумий уланиш даражаси» (`uz.ts` `overview.heroEyebrow`) — a metric name, not a statement.
- «100%'гача:» (`goal.gapLabel`) — punctuation-as-syntax; reads as a form field.
- «Ўчирилган» / «Тизимдан ўчирилган» (`status.ochirilgan*`) — a system state. Nowhere on this screen does it say *what it means* or *whether it is bad*.
- «Жами ташкилотлар · Юридик мақомга эга» (`kpi.total*`) — a legal-status caveat compressed into 3 words.
- «жамидан» (`overview.ofTotal`, `StatTile.tsx:56`) — a bare denominator reference.
- «Ҳудудлар кесими» / «паст кўрсаткичдан юқорисига» (`overview.regionTable*`) — analyst register.
- «Республика муассасалари» — appears in the ranking and the table but not on the map, and the explanatory string `overview.republicHint` («Ҳудудий эмас — марказий тобе муассасалар») exists in `uz.ts` and **is never rendered on this page**.
- «HRM ARGOS», «hrm.argos.uz», «СТИР» in the chrome — undefined acronyms.
- Ticker «▲ / ▼» — glyphs that mean "trend" everywhere else in the world and mean something else here (see defect 1).

**Nothing on this screen tells the reader when the data is from.** No date, no
"as of", no source note.

---

## 4. Cognitive-load defects

1. **The ticker's ▲/▼ arrows are not a trend — they are a hardcoded threshold.**
   `components/LiveFeed.tsx:30` — `const up = r.percent >= 0.75;` rendered as
   ▲/▼ at `LiveFeed.tsx:46-51`. Every reader on earth reads ▲ as "rose" and ▼ as
   "fell". A region at a flat 74,9 % for three months shows a red down-arrow; a
   region that fell 20 points to 76 % shows a green up-arrow. This is an invented
   directional claim in a dashboard whose own rule is to never invent a number.
   **Severity: blocking.**

2. **No date anywhere on the screen, for three datasets of three different
   dates.** `app/page.tsx:19-21` reads three snapshots and renders none of their
   `.date` fields (`lib/types.ts:31`, `:98`, `:156`). Every other route in the
   repo does show it — `app/ulanmaganlar/page.tsx:30`,
   `app/toldirilish/page.tsx:64`, `app/pensiya/page.tsx:37`,
   `app/hududlar/[region]/page.tsx:59`. On the seed data blocks 1–8 are
   02.07.2026, block 10 is 24.07.2026 and block 9 is 06.08.2026 — **35 days
   apart, stacked without a seam.** The date survives only into the export
   filename (`app/page.tsx:67`). **Severity: blocking.**

3. **Seed data is indistinguishable from real data.** `getLatestSnapshot()`
   returns `isSeed` (`lib/data.ts:33,47`) and `app/page.tsx:19` destructures only
   `{ snapshot }`, discarding it. A fresh deployment shows 66,9 % to the Minister
   with no indication it is placeholder. **Severity: blocking.**

4. **The national rate is stated six times.** 66,9 % as the hero number
   (`OverviewHero.tsx:19-23`), as the ring (`OverviewHero.tsx:66`), as the green
   segment of the stacked bar (`NationalBar.tsx:17-26`), as the prose sentence
   (`OverviewHero.tsx:36-57`), as the KPI tile's `shareOfTotal`
   (`app/page.tsx:42`), and as the ЖАМИ row's % cell
   (`ConnectionRegionTable.tsx:112-117`). Two of those (hero number, ring) are
   *the same figure rendered twice, side by side, 40 px apart*, and the ring's
   own label is switched off (`showLabel={false}`) precisely because it would
   read as a duplicate — an admission in code. **Severity: serious.**

5. **The stacked bar and the KPI row are the same chart twice.**
   `NationalBar.tsx:27-40` prints label + count + share for ulangan / ulanmagan /
   ochirilgan; `app/page.tsx:41-49` prints label + count + share for the same
   three, ~120 px below, in the same colours. One is a bar, one is tiles; the
   payload is identical. **Severity: serious.**

6. **The 15 regions are rendered three times in full and a fourth time in
   part.** Ranking list `NationalBoard.tsx:54-101` (worst-first), attention strip
   `AttentionStrip.tsx:10` (`sort(...).slice(0,3)` — literally the first three
   rows of the list above it), summary table `ConnectionRegionTable.tsx:28-31`
   (same sort again), and the ticker `LiveFeed.tsx:15` (same 15, sorted the
   *opposite* way, best-first). Самарқанд's 20,6 % appears four times within one
   scroll, twice within 300 px. **Severity: serious.**

7. **Two different colour ramps paint the same regions.** The map uses
   `UzMap.tsx:17` `RAMP = ["#ff5a63","#f7b23b","#9ee34f","#2fd07a"]` linearly
   over 0–100 (`UzMap.tsx:130-140`); the ranking, the attention cards, the
   table's % column and the ticker use `rampColor()` (`lib/format.ts:68-87`) with
   *different hexes* and *non-linear stops at 0 / 0.5 / 0.75 / 1*. The same
   region is one colour on the map and a measurably different colour in the row
   beside it. **Severity: serious.**

8. **Equal visual weight across radically unequal importance.** «Жами
   ташкилотлар 3 886» — a denominator that changes about never — gets the same
   card, the same type size (`StatTile.tsx:49`, 2.35rem) and the same glow as
   «Уланмаган 1 012», the only number on the page that implies an action. And
   «Ўчирилган 275», which nothing on the page explains, gets it too.
   **Severity: serious.**

9. **Colour is decorative before it is semantic.** Gold is reserved for "goal"
   (`globals.css:36-38`) yet appears only as a static pill saying 100 %;
   `.glow-ul/.glow-un/.glow-sov/.glow-goal` (`globals.css:119-122`) attach a
   24 px halo to numbers regardless of whether the number is good or bad — the
   *neutral* total 3 886 glows sky-blue (`StatTile.tsx:15`, `accent="sov"`) as
   loudly as the alarming 1 012 glows red. Green in the ticker means "≥75 %",
   green in the bar means "connected", green in the ring means "progress" — three
   meanings, one hue. **Severity: serious.**

10. **The hero is wrapped in a rotating conic-gradient border.**
    `OverviewHero.tsx:13` `border-live`, defined `globals.css:165-179`, a 7 s
    infinite `spin-border`. It animates forever beside a number that changes once
    a day. Combined with the 44 s marquee, the aurora (`globals.css:67-79`) and
    the fixed grid (`globals.css:187-195`), the page has four perpetual
    animations and zero data-driven ones. **Severity: serious.**

11. **A 420 px scroll region nested inside a 2 500 px page.**
    `NationalBoard.tsx:54` `max-h-[420px] overflow-y-auto` on the 15-row ranking.
    With 15 rows it clips the last 2–3 — the *best* regions here, but the
    scrollbar is `scroll-quiet` (`globals.css:86-89`, 8 px, low-contrast), so a
    reader in a meeting cannot tell the list is truncated. Trackpad scrolling
    over it also traps the page scroll. **Severity: serious.**

12. **The map and the lists disagree about the population, silently.**
    `NationalBoard.tsx:18-21` filters out «Республика муассасалари» (79 orgs,
    43,0 %) from the map; `NationalBoard.tsx:22-25`,
    `ConnectionRegionTable.tsx:28-31` and `LiveFeed.tsx:15` keep it. So the map
    covers 3 807 organisations and the table 3 886, with no note. The note that
    would fix it exists unused (`uz.ts` `overview.republicHint`). It can also
    enter the "worst 3" cards (`AttentionStrip.tsx:10`) and put a non-place among
    places. **Severity: serious.**

13. **Three unrelated populations sit adjacent with no reconciliation.** Block 8
    ends at 3 886 *organisations*; block 9 (`PensionOverviewCard.tsx:35-40`) opens
    with 689 089 *people* from `seed-kadrlar`; block 10 (`app/page.tsx:94`) says
    1 721 *organisations* from `seed-completion`. Why the ARGOS connection
    register has 3 886 orgs and the completion register 1 721 is a real and
    important question, and the page invites it without answering it.
    **Severity: serious.**

14. **The page H1 is the map's subtitle.** `app/page.tsx:27` renders
    `S.overview.mapTitle` («Ҳудудлар бўйича уланиш даражаси»), and
    `NationalBoard.tsx:33` renders the identical string as the map panel's `h2`
    600 px lower. The page therefore has no title of its own, and one string is
    two different headings. **Severity: minor (but a screen-reader defect too —
    two headings, same text, different levels).**

15. **The summary table is at the 6-column limit and one column is derived.**
    `ConnectionRegionTable.tsx:73-84`: Ҳудуд / Жами / Уланган / Уланиш % /
    Уланмаган / Ўчирилган. `%` is `Уланган ÷ Жами` and `Уланмаган` is
    `Жами − Уланган − Ўчирилган`; two of six columns carry no new information,
    and the reader must hold four numbers per row to know they are redundant.
    **Severity: minor.**

16. **The pension card shows a bare 13,6 % in alarm-red with no benchmark.**
    `PensionOverviewCard.tsx:21-28`. Is 13,6 % of the workforce at or reaching
    pension age high? The card cannot say — no prior year, no comparator, no
    worst region named. The component's own comment (`:24-25`) worries about the
    figure being unlabelled and then labels it «Улуш» ("share"), which does not
    answer the question either. Same defect on the completion card
    (`app/page.tsx:92`): 48,9 %, no benchmark, no target, no direction.
    **Severity: serious.**

17. **Two near-identical link cards, built twice.** `PensionOverviewCard.tsx`
    and the inline completion card at `app/page.tsx:78-103` are the same layout
    (92 px badge / title / meta line / arrow) — even the `Arrow()` SVG is
    duplicated verbatim (`app/page.tsx:136-145` and
    `PensionOverviewCard.tsx:48-57`). One is a component, one is inline JSX; the
    comment at `PensionOverviewCard.tsx:7` says "mirrors the completion card"
    rather than sharing it. Below them sit two *more* near-identical link cards
    (`app/page.tsx:107-131`) at a smaller size — four link tiles, three
    templates. **Severity: minor.**

18. **The ring is a chart engine to draw one number.** `ReadinessRing.tsx`
    mounts ECharts (client bundle, 1.5 s animation, `shadowBlur: 22` glow) for a
    single donut, twice on this page (216 px in the hero, 92 px in the completion
    card). It also hardcodes `#1b3157` (`:58`) and `#eaf1fb` (`:34`) instead of
    the tokens in `globals.css:10,17`, so it will not follow the palette.
    **Severity: minor.**

19. **A ticking clock implies live data that does not exist.**
    `components/LiveStatus.tsx` (rendered `SiteHeader.tsx:48-51`) counts seconds;
    its own comment (`LiveStatus.tsx:5-10`) states the data changes about once a
    day and there is deliberately no refresh. The green pulsing dot in the hero
    (`OverviewHero.tsx:37-39`) makes the same false promise. **Severity:
    minor** (in chrome, not this route — but it is on screen and it lies).

20. **`animationDuration: 1500` on the ring plus `AnimatedNumber` count-ups plus
    `Reveal`/`RevealGroup` fade-and-rise on every block** (`app/page.tsx:37,53,
    58,63,72,77,107`, `components/motion/Reveal.tsx`) means content arrives
    progressively as the reader scrolls. In a meeting, scrolling back up to
    re-check a figure re-triggers nothing (`once: true`) but scrolling down the
    first time delays every number by 0.5 s + stagger. **Severity: minor.**

---

## 5. What must survive

Protection list. The redesign may re-present these; it may not lose them.

1. **The national rate and its fraction** — 66,9 %, and the fact that it means
   2 599 of 3 886 organisations. Both parts: the percentage alone is not
   actionable, the counts alone are not comparable.
2. **The 100 % target and the distance to it** — «Мақсад — 100%» and the 33,1 %
   gap (`OverviewHero.tsx:25-32`). This is a Presidential-decree target with
   dated deadlines (15.08 connection, 15.09 completion); the screen must keep
   naming it.
3. **The four national counts** — total 3 886, ulangan 2 599, ulanmagan 1 012,
   ochirilgan 275. `ulanmagan` in particular: it is the workload.
4. **Every region, ranked worst-first, with % and `ulangan/total`.** All 15 rows
   must remain reachable — the ranking is what a regional chief looks for, and
   being 12th is itself the message.
5. **The geographic map with click-through to `/hududlar/[slug]`**
   (`NationalBoard.tsx:42`) — leadership reads the country as a map, and the
   region page is the drill-down.
6. **Hover linkage between map and list** (`NationalBoard.tsx:15,38-41,62-65`) —
   the only way to answer "which one is that?" without labels on the map.
7. **The named worst three** (`AttentionStrip.tsx`) with unconnected counts and a
   link each — this is the closest thing on the page to an order.
8. **The Excel export of the regional table**
   (`ConnectionRegionTable.tsx:33-52`), including the ЖАМИ row. Ministry staff
   paste this into letters; the export is a real workflow, not a nicety.
9. **The ЖАМИ row rendering stored totals, never a client re-sum**
   (`ConnectionRegionTable.tsx:9-15,108-120`) — a deliberate correctness
   guarantee. Keep the guarantee and the comment.
10. **Per-region `ochirilgan`** — deleted organisations change the denominator
    and are queried; keep the number even if it moves out of the main table.
11. **The two cross-dataset entry points** — pension (`/pensiya`) and completion
    (`/toldirilish`) — with at least one honest headline figure each (13,6 % /
    93 709 people; 48,9 % / 343 orgs at zero). These are separate briefings; the
    overview must keep pointing at them.
12. **`343 orgs at 0 %`** (`app/page.tsx:96-99`) — a count of organisations that
    have done literally nothing. It is the single most order-generating figure
    on the page and it currently sits in 0.8rem grey.
13. **Links to `/ulanmaganlar` and `/trend`** (`app/page.tsx:109,121`) — the
    named-organisation list and the time series.
14. **Bilingual correctness**, including the deliberate UZ/RU word-order swap in
    the hero sentence (`OverviewHero.tsx:41-55`) and `regionLabel()` never being
    used as a key (`lib/regions.ts:134-140`).
15. **Reduced-motion and print behaviour** (`globals.css:197-215`) — the deck is
    printed for meetings.

---

## 6. What should be cut or merged

| Cut / merge | Justification |
|---|---|
| **The ▲/▼ glyphs in the ticker** (`LiveFeed.tsx:30,46-51`) | They assert a direction the data does not contain. Cut outright, or replace with a real day-over-day delta from `getHistory()`. |
| **The whole marquee** (`LiveFeed.tsx`) | 40 px of perpetual motion restating block 6 in the opposite sort order; unreadable while moving; nothing can be found in it on purpose. |
| **The 216 px ring** (`OverviewHero.tsx:66`) | Duplicate of the number 40 px to its left, with its own label disabled to hide the duplication. |
| **Either the stacked bar or the KPI row** (`NationalBar.tsx` vs `app/page.tsx:37-50`) | Same three numbers, same three shares, same three colours, 120 px apart. |
| **`Жами ташкилотлар` as a full-weight KPI tile** (`app/page.tsx:39`) | A denominator, not a status. Belongs inside the ulangan figure ("2 599 of 3 886"), not beside it. |
| **The attention strip *or* the top of the ranking list** (`AttentionStrip.tsx:10`) | It is `sort().slice(0,3)` of the list directly above it. Merge: mark the worst three inside the ranking, or keep the cards and start the ranking at #4. |
| **The 6-column table's derived columns** (`ConnectionRegionTable.tsx:79-83`) | `%` and `Уланмаган` are arithmetic on the other columns; the Excel export can keep all six. |
| **The ranking list *or* the table** | Both are all 15 regions, worst-first, with % and counts. One of them is the region view; the other is 630 px of restatement. |
| **`border-live` on the hero** (`OverviewHero.tsx:13`) | A perpetual rotating gradient around a daily number. |
| **The duplicated `Arrow()` SVG and the two link-card templates** (`app/page.tsx:136-145`, `PensionOverviewCard.tsx:48-57`) | One component, four uses. |
| **The header clock** (`LiveStatus.tsx`) | Its own source comment says the data does not refresh; a ticking clock next to day-old data is a false signal. |
| **The `max-h-[420px]` inner scroller** (`NationalBoard.tsx:54`) | Hides regions behind an invisible scrollbar. Let the page scroll. |
| **`.glow-*` on neutral figures** (`StatTile.tsx:14-18`) | Reserve the halo for figures that mean something is wrong. |

---

## 7. Data available but unused

All of these are already loaded or one existing call away — none requires new
data or an ARGOS pull.

1. **The report date and upload time.** `Snapshot.date` / `.uploadedAt`
   (`lib/types.ts:31-32`), plus the same on both other snapshots. Already
   fetched at `app/page.tsx:19-21`, rendered nowhere. `fmtDate`/`fmtAgo` exist
   (`lib/format.ts:89-113`).
2. **Seed-vs-real flag.** `isSeed` (`lib/data.ts:33`), discarded.
3. **Change since the previous snapshot.** `getHistory()` (`lib/data.ts:63`)
   returns every `ManifestEntry` with full `totals` *and* per-region `regions`
   (`lib/types.ts:53-59`). `/trend` already computes a delta
   (`app/trend/page.tsx:14`). The overview shows no movement at all — a leader
   cannot tell whether 66,9 % is progress or stagnation, which is exactly the
   question the fake ▲/▼ pretends to answer.
4. **Which regions moved, and which did not move at all.** Same source as (3);
   "no change in 3 reports" is the strongest order-triggering fact available and
   is entirely absent.
5. **`completion.overall.below50` = 907 organisations** (`lib/types.ts:88`) —
   shown on `/toldirilish` (`app/toldirilish/page.tsx:95`), omitted here, though
   it is nearly 3× the zero count already displayed.
6. **The worst completion region and the worst pension region.**
   `completion.regions[]` and `pension.regions[]` are both loaded at
   `app/page.tsx:20-21`; only the two national averages are used. No region is
   ever named for either dataset.
7. **Vacancies.** `KadrlarStat.stavka` 715 137 vs `total` 689 089 vs `vacant`
   26 048 (`lib/types.ts:130-137`) — a 3,6 % national vacancy rate, in memory,
   unshown. There is a whole `/vakansiya` route the overview never mentions.
8. **Turnover.** `accepted` 64 467 vs `dismissed` 8 140 (`lib/types.ts:138-141`)
   — hired 8× more than lost this period; a headline fact, unused.
9. **Age structure.** `u30` 92 763 (13,5 % under 30) against `a60p` 39 332
   (`lib/types.ts:143-147`) — the counterweight that makes the 13,6 % pension
   figure interpretable. Loaded, unused.
10. **Women's share.** `totalWomen` 549 311 = 79,7 % of staff
    (`lib/types.ts:134`), and `pensionWorkingWomen` 58 956 of 79 596 pension-age
    staff (`lib/types.ts:150`). Loaded, unused.
11. **Organisation names and contacts.** `snapshot.orgs[]` (`lib/types.ts:35`)
    and `getRegistry()` (`lib/data.ts:50`) carry `rahbar`, `tel`, `manzil`
    (`lib/types.ts:39-48`). **The overview never names a single organisation or a
    single accountable person** — it can say Самарқанд is at 20,6 % but not who
    to call. That is the gap between a monitor and an instrument of command.
12. **`overview.republicHint`** (`lib/i18n/uz.ts`) — the one string that would
    explain why the map and the table count different populations. Written,
    translated, never rendered.
13. **`overview.nationalBar`** («Тақсимот») — a heading for block 3c that would
    tell the reader what the stacked bar is. Written, never rendered; the bar is
    currently unlabelled.
14. **`StatusPill`** (`components/StatusPill.tsx`) — the repo's own status
    vocabulary, unused on this route while two blocks re-implement it inline.
