# UX audit — `/toldirilish` and `/toldirilish/[region]` (маълумотлар тўлдирилиши)

Diagnosis only. No redesign proposed. All figures quoted from `data/seed-completion.json`
(24.07.2026 snapshot, 1 721 orgs, 17 groups) because that is what the route renders when
storage is empty, and its shape matches production.

---

## 1. What this screen is for

A leader opens this page to find out **which regions and which named organisations have not
yet entered their staff data into hrm.argos.uz**, ahead of the 15.09 deadline for 100 %
completion — that is, to decide *whom to call*. The two facts that drive that decision are
the count of organisations still at 0 % (343 nationally, 71 of them in Jizzakh alone) and
the per-organisation list with names and IDs that can be pasted into a letter.

---

## 2. Inventory — `/toldirilish`, DOM order

| # | Block | File | Encodes | Approx. height (1440 px laptop) | Kind |
|---|---|---|---|---|---|
| 1 | Page header + as-of date | `app/toldirilish/page.tsx:56-66` | Title, subtitle, snapshot date | ~64 px | prose |
| 2 | Live ticker marquee | `components/LiveFeed.tsx` (mounted at `page.tsx:69`) | 17 region names + % + ▲/▼, scrolling infinitely | ~44 px | tile/ambient |
| 3 | Hero ring — national average | `page.tsx:73-86`, `components/ReadinessRing.tsx` | `overall.avg` (48,9 %) as donut + animated number | ~230 px | chart |
| 4 | 3 stat tiles: orgs / 0 % / <50 % | `page.tsx:87-97`, `components/StatTile.tsx` | 1 721, 343, 907 | same row, ~230 px | tile |
| 5 | Central-apparatus highlight card | `page.tsx:101-183` | 90,5 % now vs 48 % "before", +42 pts chip, link | ~120 px | tile |
| 6 | Map + ranking board | `components/completion/CompletionBoard.tsx` (+ `CompletionMap.tsx`) | Choropleth of 14 geographic regions; scrolling ranked list of all 17 | ~500 px | chart + list |
| 7 | Region cross-section table | `components/completion/CompletionRegionTable.tsx` | 17 rows × 4 cols + ЖАМИ, worst-first, XLSX export | ~640 px | table |
| 8 | Distribution bars | `components/completion/CompletionDistribution.tsx` | 6 completion bands × org count | ~400 px (left half) | chart |
| 9 | Trend line + region selector | `components/completion/CompletionTrend.tsx` | avg over snapshot dates, goal markLine at 100 % | ~400 px (right half) | chart |
| 10 | Organisation table | `components/completion/CompletionTable.tsx` | search, region select, XLSX, 1 721 rows × 5 cols | ~730 px (70vh scroller) | table |

Total ≈ 3 400 px of scroll, ~4 laptop screenfuls.

### Inventory — `/toldirilish/[region]`

| # | Block | File | Encodes | Height | Kind |
|---|---|---|---|---|---|
| 1 | Back link + region title + "N-ўрин / 17" + date | `app/toldirilish/[region]/page.tsx:36-55` | rank, date | ~80 px | prose |
| 2 | Ring + "Мақсад — 100%" chip | `[region]/page.tsx:59-68` | `stat.avg` | ~250 px | chart |
| 3 | 3 stat tiles (identical set to national) | `[region]/page.tsx:69-73` | orgCount, zeroCount, below50 | same row | tile |
| 4 | Organisation table (no region column/filter) | `[region]/page.tsx:79-82` | that region's orgs | ~700 px | table |

The region page is the national page with blocks 2, 5, 6, 7, 8, 9 deleted and nothing put in
their place. It answers "how bad is this region" but not "compared with what".

---

## 3. What a reader must do to understand it

Reading path as actually built, top to bottom:

1. The eye is caught first by **motion, not by data**: the marquee at `page.tsx:69` is
   permanently scrolling, and three numbers (hero + 3 tiles) count up from zero on mount
   (`AnimatedNumber`, 1,2 s). Behind everything, `body::before` runs a 22 s aurora animation
   and `body::after` paints a blue grid (`app/globals.css:67-79, 187-195`).
2. **Things competing for the first glance: five.** The scrolling ticker, the big green
   ring, the three-tile row, the central-apparatus card with its green "+42" chip, and the
   glowing map below the fold edge. None is visually subordinate to another.
3. **Numbers on the first screenful (≈900 px minus site chrome): about 14.** 48,9 % (ring),
   1 721, 343, 907, 24.07.2026, plus roughly 8–9 region percentages visible in the marquee
   at any instant — and those change continuously, so the count is unstable by design.
4. **Distinct colours in view: at least nine.** Navy surface, `sov` blue, the green
   `text-grad-ul` hero gradient, `un` red (two tile dots), `sov` blue (one tile dot), the
   full red→amber→green continuum inside the marquee, gold `goal`, blue ambient grid lines,
   green/blue aurora wash. Only three of those carry meaning.
5. Then the reader must reconcile **three different renderings of the same quantity**:
   the ring (national avg), the ranking bars (per-region avg), the choropleth fill
   (per-region avg) — and further down a fourth, the ЖАМИ row of the cross-section table.
6. Labels that are metric names, system terms or abbreviations rather than plain statements:
   - "Ўртача тўлдирилиш" / "Барча ташкилотлар бўйича" (`uz.ts:170-171`) — a formula name; it
     never says *of what*, and the mean is over organisations, not over staff.
   - "Ҳисоботда" (`uz.ts:203`, column head) — a system term meaning "rows present in this
     CSV".
   - "0 % да" (`uz.ts:204`) — a value, used as a noun.
   - "ID" (`uz.ts:202`) — the ARGOS `institutionId`, unexplained and useless to a minister.
   - "orgType" (`CompletionTable.tsx:48`) — an untranslated raw field name shipped into the
     Excel export.
   - "пастдан юқорига" / "паст кўрсаткичдан юқорисига" (`uz.ts:180`, `uz.ts:85`) — sort-order
     notes where a sentence about who is worst belongs.
   - "Марказий аппарат", "Республика марказлари", "Санитар-эпидемиология қўмитаси" appear in
     a list titled "Ҳудудлар рейтинги" (`uz.ts:179`) although they are not regions.

---

## 4. Cognitive-load defects

1. **The national average is painted success-green regardless of its value.** `page.tsx:81`
   hard-codes `text-grad-ul` (globals.css:157-161, a `#d8ffe9 → #2fd07a` gradient) on the
   hero number. At 48,9 % — worse than half — the largest element on the page glows the same
   green the design system reserves for "уланган / good" (`--color-ul`, globals.css:31). The
   surrounding ring *does* use `rampColor` and renders amber, so the ring and the number
   inside it disagree with each other. **Blocking.**

2. **A number that is not in the data is displayed as if it were.** `CENTRAL_BASELINE = 0.48`
   at `page.tsx:51` is a recollection, acknowledged as such in its own comment
   (`page.tsx:44-50`), rendered as a labelled bar and a bold chip "+42 фоиз бандига ўсди"
   (`page.tsx:120-172`). It is the only before/after comparison anywhere on the screen, which
   makes the one unsourced figure the most persuasive object on the page. **Blocking.**

3. **The page cannot tell the reader that it is showing stale or seed data.** `getLatestCompletion`
   returns `{ snapshot, isSeed }` (`lib/data.ts:101-112`) and neither route reads `isSeed`;
   `snapshot.uploadedAt` is never rendered either. Meanwhile the marquee and the pulsing
   `live-dot` idiom say "live". A leader can be looking at a two-week-old CSV believing it is
   today's. **Blocking.**

4. **The ticker's ▲/▼ arrows encode a threshold but read as a trend.** `LiveFeed.tsx:30`,
   `const up = r.percent >= 0.75`. On the current snapshot 14 of 17 regions render a red ▼.
   Nothing has fallen; nothing here is a change at all. **Blocking** — it is a false
   statement in the most eye-catching element on the page.

5. **The 0 % tile and the "<50 %" tile are nested sets shown as siblings.** `page.tsx:92-96`:
   343 and 907, same `accent="un"`, same size, side by side. `below50` includes every zero
   (`lib/types.ts` `below50: orgs strictly below 50%`), so the honest reading is 343 + 564,
   not 343 + 907. Nothing on screen says so. **Serious.**

6. **Two different colour ramps encode the same metric on the same card.** `CompletionMap.tsx:17`
   defines `RAMP = ["#ff5a63","#f7b23b","#9ee34f","#2fd07a"]` for the `visualMap` polygons,
   while the enclave dot for Tashkent city (`CompletionMap.tsx:93`), every ranking bar
   (`CompletionBoard.tsx:57`), every table figure and every org bar use `rampColor()`
   (`lib/format.ts:68-87`, stops `#e4483d/#f0a020/#8dc63f/#10a06d`). Tashkent city therefore
   gets one colour as a polygon-neighbourhood and a different one as a dot. **Serious.**

7. **Nothing on the screen has a benchmark.** Every percentage is absolute. There is no
   national line on the ranking, no delta versus the previous snapshot per region, no distance
   to the 15.09 target, no "how much must be entered per week to arrive". The only target
   marker in the whole route is the dashed gold `markLine` buried inside the trend chart
   (`CompletionTrend.tsx:104-116`) and a static chip on the region page
   (`[region]/page.tsx:64-67`) that carries no gap figure. **Serious.**

8. **The ranking mixes incomparable denominators and calls them all regions.**
   `CompletionBoard.tsx:22-25` ranks all 17 groups. "Марказий аппарат" is **one organisation**
   (seed: `orgCount: 1`) and ranks first at 90,5 %; "Санитар-эпидемиология қўмитаси" (245 orgs)
   and "Республика марказлари" (84) also sit in a list headed "Ҳудудлар рейтинги" while being
   absent from the map beside them (`CompletionBoard.tsx:18-21` filters to geographic only).
   The reader sees 14 shapes and 17 rows and is given no explanation. **Serious.**

9. **The same ordered fact is told three times in three forms.** Map (fill), ranking list
   (bar + %), cross-section table (`CompletionRegionTable.tsx`, sorted `a.avg - b.avg` at
   line 28-31 — identical order to the ranking at `CompletionBoard.tsx:22-25`). The table adds
   exactly two things the ranking lacks: the 0 % column and the ЖАМИ row. Roughly 1 100 px of
   scroll to deliver two columns of new information. **Serious.**

10. **The distribution chart contains a permanently empty bar and a misleading first bar.**
    `page.tsx:26-32` defines a 1–25 % band; in the real data it holds **0** organisations
    (bands: 343 / 0 / 564 / 474 / 329 / 11). The chart spends a sixth of its width on
    nothing, and the fact that the source quantises completion is silently hidden rather than
    stated. **Serious.**

11. **1 721 table rows are rendered into the DOM at once, unpaginated.**
    `CompletionTable.tsx:135-174`. Sorted worst-first, so the first screen is a wall of 0,0 %
    rows that all look alike; the bar in the rate cell (`:158-163`) has zero length for the
    343 rows that matter most. Scrolling is the only way to reach anything, and the search box
    is the only real navigation. **Serious.**

12. **Ambient animation competes with the data continuously, not just on entry.** The aurora
    (`globals.css:67-79`) and grid mask (`globals.css:187-195`) run behind the charts; the
    marquee never stops (`globals.css:182-184`, 44 s loop); `Reveal`/`RevealGroup`
    (`page.tsx:87-218`) delay every block until it scrolls into view, so a leader scrolling
    fast to the org table watches content fade in under them. In a projected meeting room
    this is noise on top of a 48,9 % result. **Serious.**

13. **Duplicated near-identical components across routes.** `CompletionRegionTable.tsx` and
    `components/ConnectionRegionTable.tsx` are line-for-line twins (both borrow
    `S.overview.regionTableHint` at line 59 and both label their export button with
    `S.pension.export` at line 68 — strings from *other* modules). Two files must be edited
    for one visual change, and the string reuse means the completion table's caption is
    literally owned by the connection page. **Minor** for the reader, **serious** for drift.

14. **The region page has no context whatsoever.** `[region]/page.tsx` shows a ring, three
    counts and a list. There is no national average to compare against, no neighbouring
    region, no trend (even though `CompletionTrend` already supports a per-region scope —
    `CompletionTrend.tsx:38-51`), no list of that region's 0 % organisations as a distinct
    block. "N-ўрин / 17" (`:51`) is the only comparison and it silently ranks against the
    mixed 17 described in defect 8. **Serious.**

15. **Caveat text exists in the string table but is never rendered.** `uz.ts:189` defines
    `trendSingle` ("only one day of data so far…") — no component references it. When the
    trend has a single point the chart draws one dot and says nothing. Similarly
    `kadrlar.republicNote` explains the non-geographic groups but is not shown here.
    **Serious** (silence, not grey dust — but the same failure).

16. **Hard-coded hex values bypass the token system inside every chart.** `#0b3663` tooltips
    (`CompletionMap.tsx:117`, `CompletionDistribution.tsx:23`, `CompletionTrend.tsx:58`),
    `#152c4e` land fill, `#22334f`/`#172a45` axes, `#8ba0bd` axis text, `#3fb6ff` line — none
    of them come from `@theme` in `globals.css:8-44`. The charts and the page can drift apart
    and nothing catches it. **Minor** for the reader, real for maintenance.

17. **`ReadinessRing` is used two different ways for the same metric.** National page hides
    its label and overlays an `AnimatedNumber` (`page.tsx:76-83`); the region page uses the
    built-in ECharts `title` (`[region]/page.tsx:62`). Different typeface treatment, different
    animation, same component. **Minor.**

18. **Export buttons appear twice with identical styling and different scope.**
    `CompletionRegionTable.tsx:61-69` (17 rows) and `CompletionTable.tsx:90-98` (1 721 rows)
    are visually indistinguishable. A user who wants "the list" can easily download the
    summary. **Minor.**

19. **The rate column header doubles as the sort toggle with only an arrow glyph.**
    `CompletionTable.tsx:123-131`. The affordance is a 0,9em ↑; there is no indication that
    the default (ascending, worst-first) is a deliberate editorial choice. **Minor.**

---

## 5. What must survive

These are load-bearing. A redesign that loses any of them loses the job the page does.

1. **The count of organisations at exactly 0 %** — nationally (343) and per region
   (`CompletionRegionTable` column `zero`, `:103-105`; `StatTile` at `page.tsx:92`). This is
   the headline finding and the basis of the letters that go out.
2. **The named, per-organisation list with its ARGOS `id`**, searchable and filterable by
   region (`CompletionTable.tsx:69-89`) — this is what makes an order actionable.
3. **Both XLSX exports**, with region-summary and full-list scopes and language-following
   headers (`CompletionRegionTable.tsx:33-50`, `CompletionTable.tsx:40-63`).
4. **Worst-first ordering as the default**, in the ranking, the region table and the org
   table (`CompletionBoard.tsx:22-25`, `CompletionRegionTable.tsx:28-31`,
   `CompletionTable.tsx:22`).
5. **Region drill-down from both the map and the ranking**, on the same slugs
   (`CompletionBoard.tsx:42, 61`; `lib/regions.ts:94-105`) — deep links are shared in chats.
6. **The ЖАМИ row rendered from the stored `overall`, not re-summed client-side**
   (`CompletionRegionTable.tsx:43, 108-120`) — the comment at `:9-15` is right and this must
   stay true.
7. **Per-region org counts** shown next to every percentage (`CompletionBoard.tsx:92-94`,
   `col.inReport`) — without them Samarkand's 290 orgs and Sirdaryo's 49 read as equals.
8. **The trend over snapshot dates with the per-region scope selector, and its null-gap
   handling** (`CompletionTrend.tsx:38-51` — an absent region is `null`, never 0 %).
9. **The map's exclusion of non-geographic groups** (`CompletionBoard.tsx:18-21`,
   `isGeographicRegion`) and the Tashkent-city enclave marker (`CompletionMap.tsx:19-22, 83-95`)
   — without the marker the capital is invisible at this scale.
10. **The snapshot date in the header** (`page.tsx:63-65`) — everything on the page is
    as-of, and screenshots of it circulate.
11. **Full UZ/RU parity, with data strings never translated** (`regionLabel` used for display
    only; canonical keys for slugs, map features and `<option value>` — `CompletionTable.tsx:84`,
    `CompletionMap.tsx:104-106`).
12. **The central-apparatus entry point** to `/toldirilish/markaziy-apparat` (`page.tsx:102`)
    — leadership looks at its own building first. (The *baseline claim* inside it is
    defect 2; the link is not.)

---

## 6. What should be cut or merged

| Cut / merge | Why |
|---|---|
| The `LiveFeed` marquee (`page.tsx:69`) | Its ▲/▼ is factually wrong (defect 4) and it repeats the ranking that appears 600 px below. |
| The `text-grad-ul` hero gradient (`page.tsx:81`) | Colour must follow the value; it currently contradicts the ring around it. |
| The "before 48 %" bar and "+42" chip (`page.tsx:117-173`) | Not in any dataset; violates the project's own data-honesty rule. |
| The ranking list **or** the region cross-section table (`CompletionBoard.tsx:47-102` vs `CompletionRegionTable.tsx`) | Same rows, same order; merge into one table that keeps the 0 % column, ЖАМИ and the drill-down link. |
| The "1–25 %" distribution band (`page.tsx:27`) | Structurally empty in the real data. |
| The distribution chart as a separate card (`page.tsx:201-209`) | Six numbers; a labelled band strip costs a tenth of the height. |
| `Reveal` / `RevealGroup` wrappers on data blocks (`page.tsx:87, 101, 186, 191, 201, 210`) | Scroll-triggered fades delay the exact content a hurried reader is scrolling to. |
| `CompletionRegionTable` as a file distinct from `ConnectionRegionTable` | Twins; one parameterised component. |
| `S.pension.export` / `S.overview.regionTableHint` used inside completion components | Cross-module string borrowing makes the copy impossible to edit safely. |
| One of the two ramps (`CompletionMap.tsx:17` `RAMP`) | Keep `rampColor` as the single source. |

---

## 7. Data available but unused

Present in the module, absent from the screen:

1. **`isSeed`** (`lib/data.ts:101-112`) — whether the page is showing bundled seed data. Not
   rendered anywhere; the single most important caveat this route could carry.
2. **`snapshot.uploadedAt`** (`lib/types.ts` `CompletionSnapshot`) — when the CSV was
   ingested, as distinct from the report date. Only `date` is shown.
3. **Day-over-day change per region.** `getCompletionHistory()` returns full
   `regions[]` for every snapshot (`CompletionManifestEntry.regions`), so "Jizzakh +1,2 pts
   since 24.07" and "no movement in 6 days" are both computable today. The trend chart
   consumes this history but shows one line at a time; no delta reaches the tables, the
   ranking or the region page.
4. **`zeroCount` and `below50` per region over time** — same source, would answer "is the
   0 % count actually falling?", which is the real campaign metric. Currently only today's
   value exists on screen.
5. **`orgType`** (`CompletionOrg.orgType`, values `2 / 4 / 6` plus undefined in the current
   snapshot). Carried through to the Excel export under the raw field name
   (`CompletionTable.tsx:48`) but never decoded or shown in the UI — completion very likely
   differs sharply by facility type, and this is the only structural cut available.
6. **Per-region trend on the region page.** `CompletionTrend` already supports scoping to one
   region (`CompletionTrend.tsx:38-51`); `/toldirilish/[region]` does not mount it.
7. **Distance to the 15.09 deadline as a rate.** With `history` dates and today's average, the
   required daily/weekly pace is derivable from data already loaded — no new source needed.
8. **The 0 % organisations as their own addressable list.** They exist in `orgs`
   (`o.completion === 0`, already filtered at `page.tsx:26` just to count them) but are only
   reachable by scrolling the 1 721-row table.
9. **Region rank position by 0 % count**, not just by average — Samarkand is 4th-worst by
   average but holds the largest absolute block of untouched organisations (114). The average
   ranking actively hides it.
