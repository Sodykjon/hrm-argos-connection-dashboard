# UX audit — `/pensiya` and `/pensiya/[region]` (pension exposure)

Diagnosis only. No redesign proposed here.
Files audited: `app/pensiya/page.tsx`, `app/pensiya/[region]/page.tsx`,
`components/pension/{PensionHero,PensionBoard,PensionMap,PensionTable,PensionAgeChart,PensionForecast,GenderSplit,PensionDonut}.tsx`,
`lib/pension-metrics.ts`, `lib/regions.ts`, `app/globals.css`, `lib/i18n/uz.ts`.

---

## 1. What this screen is for

A leader opens `/pensiya` to decide **where replacement hiring must be ordered first** — which
regions are about to lose the largest share of their medical workforce to pension age, and how many
people that is in absolute terms, so that a training/recruitment instruction can be sized and
addressed to a named hokimiyat or regional health administration.
`/pensiya/[region]` exists to answer the follow-up asked in the same meeting — "how bad is
Sirdaryo exactly, and is it its 60+ cohort or its 50–60 cohort that is the problem?" — before the
minister signs a topshiriq naming that region.

---

## 2. Inventory

### `/pensiya` (national), in DOM order

| # | Block | File | Encodes | Approx. vertical space | Kind |
|---|---|---|---|---|---|
| 1 | Page header (title + subtitle) | `app/pensiya/page.tsx:22-29` | route name, data source phrase | ~70 px | prose |
| 2 | Hero card | `components/pension/PensionHero.tsx:23-72` | `exposed` count, "one in N" sentence, two component tiles (working / reaching + shares), donut | ~360–420 px | tile + chart + prose |
| 2a | ↳ Hero donut | `components/pension/PensionDonut.tsx:26-98` | working / reaching / rest as parts of total, share % in centre, 3-row legend | 208 px (inside #2) | chart |
| 3 | Source note | `app/pensiya/page.tsx:36-38` | which ARGOS report the numbers came from | ~34 px | prose |
| 4 | 4 × StatTile row | `app/pensiya/page.tsx:40-71`, `components/StatTile.tsx` | total, pensionWorking (+share), reaching (+share), pensionWorkingWomen | ~150 px desktop / ~310 px at 2-col | tile |
| 5 | Empty-state card (conditional) | `app/pensiya/page.tsx:73-82` | "regional cut not uploaded yet" | ~110 px when shown | prose |
| 6 | PensionBoard = map + ranking, one card | `components/pension/PensionBoard.tsx:43-128` | choropleth of `exposedShare` (7/12) + ranked list of 14 geographic regions with bar, % and count (5/12) | ~470–520 px | chart + list |
| 6a | ↳ Map scale key | `PensionBoard.tsx:61-63` | that the colour ramp is relative, with its endpoints | ~20 px | prose |
| 7 | Age-composition card | `app/pensiya/page.tsx:93-102` | 5 horizontal bars (u30…60+), single blue series | ~380 px | chart |
| 7a | ↳ GenderSplit strip | `components/pension/GenderSplit.tsx:25-56` | overall women/men share as one stacked bar + legend | ~85 px (inside #7) | chart |
| 8 | Forecast card | `app/pensiya/page.tsx:103-118` | 4 bars: now / EOY / +5y* / +10y*, share of today's workforce | ~340 px | chart |
| 8a | ↳ Forecast footnote | `app/pensiya/page.tsx:114-116` (`uz.ts:293`) | the estimation method, 4 sentences | ~50 px | prose |
| 9 | Regional table section heading | `app/pensiya/page.tsx:122-123` | "Ҳудудлар кесими" | ~26 px | prose |
| 10 | PensionTable | `components/pension/PensionTable.tsx:88-172` | search box, Excel export button, row count, 7-column table (16 rows), inline bar+% | ~600 px (max-h 70vh, scrolls) | table |
| 10a | ↳ Republic footnote | `PensionTable.tsx:166-170` | what «Республика муассасалари» is | ~40 px | prose |

Total scroll length: roughly **2 600–3 000 px** on a 1440-wide laptop — about 3.5 screenfuls.

### `/pensiya/[region]`, in DOM order

| # | Block | File | Encodes | Approx. space | Kind |
|---|---|---|---|---|---|
| 1 | Back link | `app/pensiya/[region]/page.tsx:40-48` | navigation to `/pensiya` | ~24 px | prose |
| 2 | Region title + rank line | `[region]/page.tsx:49-57` | region name, `rank / N`, snapshot date | ~60 px | prose |
| 3 | Hero card (identical component) | `[region]/page.tsx:60` → `PensionHero.tsx` | same 6 figures, region-scoped | ~360–420 px | tile + chart |
| 4 | Source note | `[region]/page.tsx:63-65` | same sentence as national | ~34 px | prose |
| 5 | 4 × StatTile row | `[region]/page.tsx:67-87` | same 4 metrics again | ~150 px | tile |
| 6 | Age-composition card | `[region]/page.tsx:89-95` | 5 bars, no gender strip | ~360 px | chart |

Six blocks, of which **three restate the same four numbers**. No forecast, no comparison against
the national figure, no organisation list, no next action.

---

## 3. What a reader must do to understand it

**First glance.** Above the fold on a 1440×850 laptop the page presents, competing for attention
simultaneously:

1. the 4.6 rem green hero number (`PensionHero.tsx:32-35`)
2. the sentence wrapped around it, which contains a second number ("ҳар 7 нафардан бири")
3. the animated conic-gradient border sweeping around the hero card (`.border-live`, `globals.css:164-179`)
4. the 208 px donut with a third, differently-defined percentage in its centre (`PensionDonut.tsx:81-85`)
5. the donut's 3-row legend, carrying two counts already stated to its left
6. the two hero "Component" tiles, each with a count and a red percentage
7. the animated aurora blob and the 46 px ambient grid behind everything (`globals.css:67-79`, `187-195`)

That is **seven** claimants on the first glance, and six of them are the same underlying fact.

**Distinct chromatic hues in the first screenful:** green (hero digits `text-grad-ul`, and the green
arc of the spinning border), MoH blue (eyebrow `text-sov`, the blue arc of the same border), red
(`#ff5a63` donut segment + the two hero share figures in `text-un`, `PensionHero.tsx:91`), amber
(`#f7b23b` donut segment), slate (`#7488a6` donut rest), plus three greys of body text. **Five
chromatic hues before scrolling.** Scroll one screen and pink (`#ff7eb6`, `GenderSplit.tsx:6`),
flat sky blue (`#3fb6ff`, `PensionAgeChart.tsx:12`) and the 4-stop green→red risk ramp
(`PensionMap.tsx:19`) arrive, bringing the page total to **at least nine** hue families, in which
green means "good" on the map and "our headline crisis number" in the hero.

**Numbers on the first screenful:** hero count (1), "one in N" (2), donut centre % (3), donut legend
counts (4,5,6), hero component counts (7,8) and their shares (9,10), the date in the source note
(11). Scroll 150 px more and the StatTile row adds four values plus two shares → **17 numbers before
the map**, encoding six distinct quantities.

**Reading path, honestly walked.** The reader lands on a big green number and must first work out
that green here is bad. The number is `pensionWorking + reaching`, a compound the page never names
in one plain phrase — the reader assembles it from the sentence tail. They then meet the donut's
centre percentage, which is the same compound expressed as a share, then two tiles that decompose
it, then four StatTiles that recompose it with the same two components in a different order, a
different visual weight and different accent colours. Only at ~1 000 px down does the map — the
block that actually answers "where" — appear. The ranked list beside it is the single most
decision-useful object on the page and it sits in a 5/12 column with a `max-h-[420px]` scroll
(`PensionBoard.tsx:73`), so on a laptop the bottom regions are hidden behind a scrollbar.

**Labels that are metric names, abbreviations or system terms rather than plain statements:**

- «Кадрлар алмашинуви эҳтиёжи» (`uz.ts:239`) — hero eyebrow, a coined metric name, set in
  0.66 rem uppercase mono with 0.18em tracking (`globals.css:106-112`); uppercase Cyrillic at that
  tracking is genuinely slow to read.
- «Алмашинув улуши» (`uz.ts:308`) — the table's sortable column and the map tooltip's first line.
  It is a constructed term; nothing on screen defines it as "pension-age + reaching this year".
- «Пенсия ёшида, ишламоқда» / «Шу йили пенсия ёшига етади» (`uz.ts:247-250`) — dense noun phrases,
  used as tile labels three times each per page.
- «Шундан хотин-қизлар» (`uz.ts:253`) — "of which women", but the tile sits fourth in a row whose
  first tile is «Жами ходимлар»; the disambiguating hint is 0.72 rem `ink-faint` (`StatTile.tsx:52-58`).
- «+5 йил*» / «+10 йил*» (`uz.ts:290-291`) — the asterisk is the only on-chart marker that two of
  four bars are estimates.
- `K` axis abbreviation (`PensionAgeChart.tsx:49`) — a Latin thousands suffix in an all-Cyrillic UI.
- «нафар» / «та қатор» (`uz.ts:299`, `338`) — unit words doing the work a column header should do.
- `S.map.people` = «Ходимлар» appears only inside the map tooltip (`PensionMap.tsx:118`).
- «Республика муассасалари» — a system classification, explained in a footnote at the very bottom
  of the table (`PensionTable.tsx:166-170`), 2 800 px below where the reader first meets the concept.

---

## 4. Cognitive-load defects

1. **The headline figure is rendered in the "good" colour.** `PensionHero.tsx:34` applies
   `.text-grad-ul`, a white→`#2fd07a` gradient with a green drop-shadow (`globals.css:157-161`).
   `--color-ul` is the design system's *connected / success* token (`globals.css:30`) and is used as
   exactly that on the map's low end (`PensionMap.tsx:19`). The single most alarming number on the
   route is painted with the token that everywhere else means "fine". A reader glancing at a
   projector reads reassurance. **Severity: blocking.**

2. **The same fact is stated six times in the first two blocks.** `exposed` appears as the hero
   digits (`PensionHero.tsx:32`), as the donut centre share (`PensionDonut.tsx:81`), decomposed in
   the hero Components (`PensionHero.tsx:46-57`), decomposed *again* in the donut legend
   (`PensionDonut.tsx:93-95`), and decomposed a *third* time in the StatTile row
   (`app/pensiya/page.tsx:44-59`). The StatTile row adds literally no fact the hero has not already
   shown — `total` is the donut's whole, `pensionWorking`/`reaching` are its two hot segments. The
   reader spends the first screenful confirming that six things are one thing.
   **Severity: blocking.**

3. **Two different definitions of "pension exposure" sit 600 px apart, both unlabelled.** The hero
   share is `(pensionWorking + reaching) / total` (`lib/pension-metrics.ts:32`). The forecast's
   first bar, labelled «Бугун» (`uz.ts:288`), is `pensionWorking / total` only
   (`pension-metrics.ts:85, 92`); the second bar «Йил охири» is the hero's number. A reader who
   remembers the hero percentage and then looks at the forecast sees a *lower* figure for "today"
   and no explanation. **Severity: blocking.**

4. **The region rank is computed on a different population than the ranking the reader clicked
   from.** `app/pensiya/[region]/page.tsx:32-35` ranks over `snapshot.regions` — all 16 rows,
   including «Республика муассасалари» and any ARGOS level row — while `PensionBoard.tsx:29-35`
   ranks over geographic rows only. A region can therefore be #3 in the list on `/pensiya` and
   display «Алмашинув эҳтиёжи бўйича: 4 / 16» after one click. Two authoritative-looking ranks for
   the same region in the same session. **Severity: blocking.**

5. **Three chart types encode the same variable.** `exposedShare` is drawn as a choropleth
   (`PensionMap.tsx:155-185`), as a bar-in-list (`PensionBoard.tsx:108-118`) and as a bar-in-table-cell
   (`PensionTable.tsx:211-225`) — three encodings, three legends/keys, one number. The map and the
   list are at least adjacent and cross-highlight; the table repeats both 1 200 px lower.
   **Severity: serious.**

6. **No benchmark anywhere on either route.** Every figure is a bare level: no prior snapshot, no
   national reference line on the region page, no target, no delta. `getKadrlarHistory()` exists in
   `lib/data.ts:152` and `KadrlarManifest` carries every past snapshot inline
   (`lib/types.ts:164-175`) — the page imports neither. A leader cannot tell whether 13.8 % is
   worsening or improving, which is the first question after "how bad". **Severity: serious.**

7. **The colour ramp is relative and the disclaimer is grey dust.** `riskRamp` spans only the
   observed spread (`pension-metrics.ts:141-144`), so the least-exposed region is painted full green
   and the worst full red even if the spread is 2 pp. The one sentence that makes this honest is
   0.7 rem `ink-faint` under the map (`PensionBoard.tsx:61-63`), and the equivalent endpoints in the
   `visualMap` are 10 px mono (`PensionMap.tsx:142-144`). In a screenshot pasted into a report, the
   map says "half the country is in the red" and the caveat is illegible.
   **Severity: serious.**

8. **StatTile accent colours are decorative, not semantic.** `app/pensiya/page.tsx:42-69` assigns
   `sov` to total, `un` (red, glowing) to pensionWorking, `och` (grey) to reaching, `sov` again to
   women. "Reaching pension age this year" — the most actionable number on the page, the one that
   sizes this year's hiring — is the only tile in neutral grey (`StatTile.tsx:17`), while a
   descriptive gender count gets brand blue. Colour here rotates for variety.
   **Severity: serious.**

9. **The forecast's legitimacy lives in a footnote.** `app/pensiya/page.tsx:114-116` renders
   `uz.ts:293`: four sentences at 0.72 rem `ink-faint` explaining the uniform-distribution
   assumption, the dual pension age, and which two of the four bars are real. Half of the chart's
   information content is unusable without it, and it is styled as the least important text in the
   card. On the region route the forecast is absent entirely, so the reader never learns the method
   exists. **Severity: serious.**

10. **Ambient animation competes with the data continuously.** `.border-live` spins a conic gradient
    around the hero card forever (`PensionHero.tsx:23`, `globals.css:164-179`); `body::before` runs a
    22 s aurora loop (`globals.css:67-79`); `body::after` overlays a 46 px glowing grid
    (`globals.css:187-195`); `.glow-*` text-shadows bloom the tile numbers (`StatTile.tsx:14-18`).
    None of it carries information. In a meeting room projector this reads as motion around a number
    the reader is trying to hold in their head. **Severity: serious.**

11. **Six numbers count up from zero on load, plus a staggered reveal.** `AnimatedNumber` animates
    the hero figure (`PensionHero.tsx:32`), the donut centre (`PensionDonut.tsx:81`) and all four
    StatTiles (`StatTile.tsx:47`), each over 1.2 s; the donut itself animates 1.5 s
    (`PensionDonut.tsx:40`); `RevealGroup` staggers the tiles in on scroll
    (`app/pensiya/page.tsx:40-71`). For the first ~2 s every figure on screen is wrong.
    **Severity: minor** (it is honest after 2 s) **— but serious for screenshots.**

12. **`whileInView` hides below-fold content from print and screenshot.** `Reveal` uses
    `whileInView` with `once: true` (`components/motion/Reveal.tsx:26-27`), applied to the board
    (`page.tsx:85`) and both chart cards (`page.tsx:93,103`). Print CSS exists
    (`globals.css:209-215`) but nothing forces the reveal to resolve, so a print/PDF of an unscrolled
    page renders those blocks at `opacity: 0`. This route is used to produce slides.
    **Severity: serious.**

13. **The table is 7 columns and shows a different table to every reader.**
    `PensionTable.tsx:118-140`: № / Ҳудуд / Жами / Хотин-қизлар / Пенсия ёшида / Шу йили етади /
    Алмашинув улуши. Three of them are `hidden … sm:table-cell` / `md:table-cell`
    (lines 120, 123, 129), so a phone shows 4 columns, a small laptop 6, a desktop 7 — and the Excel
    export (`PensionTable.tsx:69-77`) always writes all 7. Two people comparing screens are looking
    at different tables. **Severity: serious.**

14. **The ranking — the most decision-useful block — is visually the weakest.** `PensionBoard.tsx:73`
    caps it at `max-h-[420px]` with `overflow-y-auto`, so the worst regions and the best regions
    cannot be seen together; the rank badge is uniform `bg-line-soft` grey at every position
    (`line 93`), giving rank 1 and rank 14 identical weight; and it sits in the narrower 5/12 column
    beside a map that answers the same question less precisely. **Severity: serious.**

15. **Critical figures exist only in hover tooltips.** The map tooltip is the only place carrying
    per-region working / reaching / total together (`PensionMap.tsx:114-118`); the age chart's share
    per band exists only on hover (`PensionAgeChart.tsx:32-39`). None of it survives a screenshot,
    a projector, or a touch device. **Severity: serious.**

16. **GenderSplit is off-topic where it sits, and adds two decorative hues.**
    `GenderSplit.tsx:5-6` introduces `#ff7eb6` pink and `#3fb6ff` blue purely as gender
    stereotype-coding, inside the *age composition* card (`app/pensiya/page.tsx:100`). Its own note
    (`uz.ts:280`) apologises for a chart that is not on screen — a caveat about an absent thing.
    It is national/region gender composition, unrelated to pension exposure.
    **Severity: minor** (the disclosure is admirable) **— placement is the defect.**

17. **The age chart flattens the very distinction the page is about.** A single colour `#3fb6ff` for
    all five bands (`PensionAgeChart.tsx:12, 64`) means «60 ёшдан юқори» and «30 ёшгача» are drawn
    identically. The reader must map the y-axis labels to the pension threshold themselves, in a
    chart whose card headline is about pension age. **Severity: minor.**

18. **`/pensiya/[region]` is a near-copy of the parent with less information.** It renders the same
    hero (`[region]/page.tsx:60`), the same four StatTiles (`67-87`) and the same age chart (`89-95`),
    and drops the forecast, the gender strip and the table. There is nothing region-specific on the
    region page except the numbers — no organisation breakdown, no comparison to the national share,
    no link onward. It is a dead end reached by three separate affordances (map click, list link,
    table has none). **Severity: serious.**

19. **Seed data can render silently as real data.** `getLatestKadrlar()` returns `isSeed`
    (`lib/data.ts:139-149`); `app/pensiya/page.tsx:17` and `[region]/page.tsx:22` destructure only
    `snapshot`, and `isSeed` is referenced nowhere in `app/` or `components/`. A fallback dataset
    would appear under the same authoritative source note (`uz.ts:320`) naming hrm.argos.uz.
    **Severity: blocking** (data-honesty).

20. **The source note is placed after the number it qualifies, at the smallest size on the page.**
    `app/pensiya/page.tsx:36-38`, 0.72 rem `ink-faint`. Its content — that ARGOS publishes several
    staff totals differing by 100 000+ and this is the "Амалдаги ходимлар" one — is the answer to
    the first question any deputy minister will ask, and it is styled as the last thing to read.
    **Severity: minor.**

21. **Nothing on either route states an action, an owner, or a deadline.** The route's purpose is to
    trigger a replacement-hiring instruction, but the page ends at a sortable table with an Excel
    button (`PensionTable.tsx:97-105`). No "N people must be replaced in region X by date Y", no
    link to `/vakansiya` even though the same `KadrlarStat` carries `vacant`, `accepted` and
    `dismissed` (`lib/types.ts:134-139`). **Severity: serious.**

---

## 5. What must survive

Protection list. A redesign that loses any of these loses something leadership relies on.

1. **The absolute count `pensionWorking + reaching`**, headlined as a count, not only as a
   percentage (`PensionHero.tsx:32`, `pension-metrics.ts:21-45`). It sizes an order.
2. **Its two components kept adjacent to it** — «Пенсия ёшида, ишламоқда» and «Шу йили пенсия ёшига
   етади» must never be quotable separately from the compound (`PensionHero.tsx:45-58`).
3. **The compound's honest name.** «Алмашинув улуши» rather than "pension-age share" — the comment
   at `PensionMap.tsx:110-113` records that calling it pension-age overstates by 2.2 pp against the
   very next tooltip line.
4. **The "деярли" qualifier logic** in the "one in N" sentence (`pension-metrics.ts:43`,
   `uz.ts:241-242`). It is what keeps the headline from overstating.
5. **The source note naming the exact ARGOS report and column** (`uz.ts:320`). Without it the first
   question in the room has no answer on screen.
6. **The relative-scale key with printed endpoints** (`PensionBoard.tsx:61-63`,
   `PensionMap.tsx:142`). Same rule as the connection choropleth: a relative ramp must state its
   own range.
7. **Geographic-only ranking and map.** `PensionBoard.tsx:24-35` and `:19-21` exclude
   «Республика муассасалари»; the comment records that on the first real pull a single misclassified
   eye hospital topped the ranking of "regions". This constraint must be preserved.
8. **«Республика муассасалари» remaining visible somewhere in full**, with its explanatory note
   (`PensionTable.tsx:40-45, 166-170`) — it is 65 810 people, larger than nine viloyats.
9. **The estimate/measurement distinction in the forecast**, surviving a screenshot: dashed
   translucent bars plus asterisked axis labels (`PensionForecast.tsx:78-89`, `uz.ts:290-291`).
   The comment at `PensionForecast.tsx:13-19` is right that this is the one failure the dashboard
   cannot afford.
10. **The forecast method statement itself** (`uz.ts:293`) — conservative by construction, dual
    pension age, fixed denominator. It may be re-styled but not removed.
11. **The 5-band age composition from real columns**, including the measured `u30`
    (`pension-metrics.ts:115-128`) and the inverse y-axis reading young→old
    (`PensionAgeChart.tsx:55`).
12. **The gender disclosure** — that ARGOS provides no gender split per age band
    (`GenderSplit.tsx:8-14`, `uz.ts:280`). It may move; it must not vanish.
13. **Region drill-down from both the map and the ranking list**, with hover cross-highlighting
    between them (`PensionBoard.tsx:53-57, 85-88`; `PensionMap.tsx:227-234`).
14. **Search + Excel export of the regional cut**, with language-correct headers and canonical keys
    never exported (`PensionTable.tsx:65-86`). Regional administrations work from this file.
15. **Sortable worst-first default ordering** (`PensionTable.tsx:20, 55-57`).
16. **The rank statement on the region page, with its metric named** — `uz.ts:313-314` explicitly
    disambiguates that here rank 1 means *worst*, unlike the connection routes.
17. **The empty-state for "regional cut not uploaded yet"** (`app/pensiya/page.tsx:73-82`) and the
    fact that both charts read `overall` only, so the page still works pre-upload
    (`page.tsx:90-91`).
18. **Negative-value clamping before anything reaches a chart** (`pension-metrics.ts:118`,
   `PensionHero.tsx:64-66`, `GenderSplit.tsx:17-18`).
19. **Reduced-motion respect** across `Reveal`, `AnimatedNumber` and `globals.css:197-207`.
20. **Region name display via `regionLabel(name, lang)` with the canonical Cyrillic key preserved**
    (`lib/regions.ts`, used at `PensionBoard.tsx:99`, `PensionTable.tsx:147`).

---

## 6. What should be cut or merged

1. **The 4 × StatTile row on `/pensiya`** (`page.tsx:40-71`) — every value is already in the hero;
   it is pure repetition costing 150–310 px.
2. **The 4 × StatTile row on `/pensiya/[region]`** (`[region]/page.tsx:67-87`) — same duplication,
   same component, one screen lower.
3. **The donut legend's counts** (`PensionDonut.tsx:93-95`) — identical to the hero Components
   sitting 40 px to their left; keep the swatches, drop the repeated numbers.
4. **Either the ranked list or the table's bar+% column** — `PensionBoard.tsx:108-118` and
   `PensionTable.tsx:211-225` are the same encoding of the same value twice on one page.
5. **`.border-live` on the hero** (`PensionHero.tsx:23`) — a permanently spinning border on the card
   the reader is trying to read a number from.
6. **The `body::after` ambient grid and `body::before` aurora** for this route
   (`globals.css:67-79, 187-195`) — decoration behind dense figures.
7. **The `.glow-*` text-shadows on StatTile figures** (`StatTile.tsx:14-18`) — they blur tabular
   numerals for no informational gain.
8. **The count-up animation on all six figures** (`AnimatedNumber`) — or restrict it to the single
   hero figure.
9. **`hidden sm:table-cell` / `md:table-cell` column hiding** (`PensionTable.tsx:120,123,129`) —
   decide the columns once; a table that differs per viewport cannot be discussed in a meeting.
10. **`GenderSplit` inside the age card** (`page.tsx:100`) — merge it into a workforce-composition
    context, not the pension card; it answers a different question.
11. **The separate `S.pension.tableTitle` heading** (`page.tsx:123`) above a card that already has a
    toolbar — merge the heading into the card header like every other block on the page.
12. **The duplicated source note on the region route** (`[region]/page.tsx:63-65`) — merge with the
    date already printed in the rank line at `[region]/page.tsx:53-56`, which states the same date
    twice within 60 px.

---

## 7. Data available but unused

All of the following is already in `KadrlarStat` / `KadrlarSnapshot` (`lib/types.ts:127-175`) or in
`lib/data.ts`, and is not shown on either route.

1. **Historical snapshots — the single biggest gap.** `getKadrlarHistory()` (`lib/data.ts:152-166`)
   returns every past snapshot with full `overall` *and* `regions` inline. Neither route imports it.
   There is therefore no trend, no delta versus the last upload, and no answer to "is this getting
   worse" — for a metric whose entire meaning is directional.
2. **`stavka` and `vacant`** (`types.ts:130, 134`). The genuinely decision-shaped ratio is
   *exposed people versus vacancies already unfilled in the same region* — a region with 14 %
   pension exposure and 20 % vacancy is a different problem from one with 14 % and 2 %. Both numbers
   are in the same object and neither appears on this route.
3. **`accepted` and `dismissed`** (`types.ts:136-139`) — the actual replacement flow. Whether a
   region is already hiring faster than it is losing people is computable today and is the direct
   answer to "what must I order done".
4. **`reachingWomen`** (`types.ts:152`) — the page shows `pensionWorkingWomen` but never
   `reachingWomen`, even though the forecast's whole subtlety (`pension-metrics.ts:66-73`) turns on
   women reaching 55.
5. **`u30` vs `a60p` as a replacement ratio.** Both bands are plotted, but the ratio between them —
   whether a region has a bench to promote from — is never stated, and it varies far more across
   regions than `exposedShare` does.
6. **Per-region forecast.** `pensionForecast()` (`pension-metrics.ts:75`) takes any `KadrlarStat`
   and the region page passes it a full one — the forecast is simply not rendered there
   (`[region]/page.tsx` has no `PensionForecast` import).
7. **Per-region gender split.** `GenderSplit` is likewise region-capable (`GenderSplit.tsx:15`) and
   only rendered nationally (`page.tsx:100`).
8. **The region's position relative to the national share.** Both numbers are in scope on
   `[region]/page.tsx:22-28`; only the rank is shown, never the gap in pp.
9. **`isSeed`** (`lib/data.ts:139-149`) — available, never surfaced anywhere in the app.
10. **`snapshot.uploadedAt`** (`types.ts:157`) — only `snapshot.date` is printed
    (`page.tsx:37`), so a reader cannot tell whether a stale report was uploaded today.
