# Exemplar statistical and workforce dashboards

Research brief for the `redesign/clarity` rebuild of HRM ARGOS.
Scope: how respected national-statistics and health-workforce publishers lay out a
screen, and what of that is stealable for a 14-region ministry staffing dashboard.
Audience for the *output*: implementers. Audience for the *product*: ministry leadership.

Web access **was** available. Every source below was returned by a search or fetch in
this session. Verification markers:

- `[fetched]` — I read the page through WebFetch in this session.
- `[search-summary]` — the fetch was refused (HTTP 403) or returned an empty body; the
  claim rests on the search engine's extract of that exact URL. Treated as weaker.
- `[repo]` — internal evidence in this repository.

Claims I could not source at all are marked **UNVERIFIED** inline. No citation is invented.

---

## SOURCES

**Standards and design systems**

1. UK Government Analysis Function. *Data visualisation: charts.*
   https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/ `[fetched]`
2. UK Government Analysis Function. *Accessible charts: a checklist of the basics.*
   https://analysisfunction.civilservice.gov.uk/policy-store/charts-a-checklist/ `[fetched]`
3. UK Government Analysis Function. *Data visualisation: testing dashboards for design and accessibility.*
   https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-testing-dashboards-for-design-and-accessibility/ `[fetched]`
4. UK Government Analysis Function. *Data visualisation: colours.*
   https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-colours-in-charts/ `[fetched]`
5. UK Government Analysis Function. *Data visualisation: tables.*
   https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-tables/ `[fetched]`
6. ONS Service Manual. *Data visualisation — Principles.*
   https://service-manual.ons.gov.uk/data-visualisation/guidance/principles `[fetched]`
7. Style.ONS. *Titles and subtitles.*
   https://style.ons.gov.uk/data-visualisation/tables/titles-subtitles/ `[search-summary]` —
   the page body fetched empty; the ≤10-word rule is taken from the search extract of this
   URL and is corroborated independently by [8].
8. Publications Office of the EU / data.europa.eu. *Data Visualisation Guide — Guidelines for visualisation titles.*
   https://data.europa.eu/apps/data-visualisation-guide/guidelines-for-visualisation-titles `[fetched]`
9. W3C WAI-ARIA Authoring Practices Guide. *Sortable Table pattern.*
   https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/ `[fetched]`

**Exemplar publishers and dashboards**

10. Our World in Data. *Redesigning our interactive data visualizations.*
    https://ourworldindata.org/redesigning-our-interactive-data-visualizations `[fetched]`
11. WHO. *Data design principles* (data.who.int).
    https://data.who.int/products/data-design-principles `[fetched]`
12. WHO. *Density of physicians (per 10 000 population)* — indicator page, data.who.int.
    https://data.who.int/indicators/i/217795A `[fetched]`
13. WHO. *Global Health Observatory* landing page.
    https://www.who.int/data/gho `[fetched]`
14. Eurostat Statistics Explained. *Healthcare personnel statistics — physicians.*
    https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Healthcare_personnel_statistics_-_physicians `[fetched]`
15. NHS England Digital. *NHS Workforce Statistics — December 2025.*
    https://digital.nhs.uk/data-and-information/publications/statistical/nhs-workforce-statistics/december-2025 `[search-summary]` — fetch returned HTTP 403.
16. OECD. *Health at a Glance 2025 — Indicator overview: country dashboards and major trends.*
    https://www.oecd.org/en/publications/health-at-a-glance-2025_8f9e3f98-en/full-report/indicator-overview-country-dashboards-and-major-trends_368ac397.html `[search-summary]` — fetch returned HTTP 403.
17. WHO. *National Health Workforce Accounts: a factsheet* (NHWA, 78 indicators, DHIS2 platform).
    https://www.who.int/docs/librariesprovider2/default-document-library/thenationalhealthworkforceaccounts-a-factsheet.pdf `[search-summary]`

**Research**

18. Bach, B., Freeman, E., Abdul-Rahman, A., Turkay, C., Khan, S., Fan, Y., Chen, M. (2022).
    *Dashboard Design Patterns.* IEEE VIS 2022, Best Paper Honourable Mention.
    https://arxiv.org/abs/2205.00757 `[fetched — abstract]`
19. Bach et al. *Dashboard Design Patterns* — pattern catalogue (companion site).
    https://dashboarddesignpatterns.github.io/patterns.html `[fetched]`
20. Datawrapper Academy. *What to consider when creating choropleth maps.*
    https://www.datawrapper.de/academy/what-to-consider-when-creating-choropleth-maps `[fetched]`
21. *Choropleth Maps: Critical Reflections on the Frequently Used Representation Method.*
    KN – Journal of Cartography and Geographic Information (2025).
    https://link.springer.com/article/10.1007/s42489-025-00203-2 `[search-summary]`
22. Data-to-Viz. *Cartogram* — area bias in choropleths.
    https://www.data-to-viz.com/graph/cartogram.html `[search-summary]`

**Internal**

23. `docs/redesign/audit-zz-lead-observations.md` — rendered-page evidence, 10.08.2026 `[repo]`
24. `docs/redesign/research/attention-and-load.md` — sibling brief (Cowan-4, F-pattern, WCAG 2.2.2) `[repo]`
25. `lib/regions.ts` — 14 geographic rows + `Республика муассасалари` + `Марказий аппарат` `[repo]`

---

## EXEMPLARS DISSECTED

### 1. Our World in Data (Grapher) [10]

- **Landing screen leads with**: one chart, one message-title, one entity set. Not a KPI grid.
- **Figures on first screenful**: effectively zero standalone numbers — the chart *is* the figure.
- **Drilldown**: three co-equal view buttons in the upper-left (**chart / map / table**) over the
  *same* selected data, plus an "Edit countries and regions" entity picker. Clicking a country on
  the map navigates to that country's chart view. Drilldown is a *change of view*, not a new page.
- **Many rows**: the table tab, with "improved contrast between rows", consistent alignment,
  re-sortable columns, and summary statistics.
- **Device worth stealing**: **"Learn more about this data"** — provenance is a single link that
  opens an overlay, so sources are one click away instead of grey dust in a footer. Also
  **"Align axis scales"** as an explicit toggle: the product admits that comparability is a choice
  and lets the reader make it, rather than silently picking one.

### 2. WHO data.who.int indicator page [11][12]

- **Landing screen leads with**: the indicator name in full with its unit baked in — *"Density of
  physicians (per 10 000 population)"* — plus a provenance badge, "Official estimate", dated
  30 April 2025.
- **Figures on first screenful**: none as a headline. The title, the estimate status and the date
  come before any number.
- **Drilldown**: indicator → country, via a separate countries portal; coverage is stated up front
  (195 countries, 1989–2020).
- **Many rows**: raw CSV download rather than an on-page mega-table.
- **Device worth stealing**: the **status + as-of stamp adjacent to the title**, and the unit inside
  the metric name. WHO's own principles [11] name this: *Realistic* — "transparent presentation of
  data coverage, scope, precision, and provenance". Six principles in total: Straightforward,
  On Point, Realistic, International, Accessible, Responsive.

### 3. NHS England Digital — NHS Workforce Statistics [15]

- **Landing screen leads with**: a single sentence of the form *"756,442 FTE in December 2025, which
  is 2.7% (20,054) more than in December 2024."* Level, direction, magnitude in both relative and
  absolute form, and the comparison period — in one sentence.
- **Figures on first screenful**: about four (level, % change, absolute change, period).
- **Drilldown**: publication → interactive report → data files (headcount *and* FTE, monthly back to
  Sept 2009), with scope stated as an exclusion ("excluding primary care staff").
- **Many rows**: pushed to downloadable data files; the on-page report carries the summary.
- **Device worth stealing**: **the change is always given twice — percentage and absolute count.**
  "2.7% more" alone is unactionable; "(20,054)" is what a minister can order staffed.

### 4. Eurostat Statistics Explained — physicians [14]

- **Landing screen leads with**: a stated fact — *"There were an estimated 1.98 million practising
  physicians across the EU in 2023."*
- **Figures on first screenful**: one headline, then the first chart.
- **Drilldown**: narrative → chart by specialty → per-100 000 ratios → database codes
  (e.g. `hlth_rs_prs2`) → Excel download. Rankings are stated in prose with both ends named
  (Austria 551 per 100 000 highest, Finland 288 lowest), not left for the reader to find.
- **Many rows**: full member-state tables sit below the narrative with footnotes on
  country-specific methodology.
- **Device worth stealing**: **absolute and population-normalised versions of the same metric are
  shown side by side, and the text says they rank differently.** That is exactly the
  region-size trap this dashboard has.

### 5. OECD Health at a Glance — country dashboards [16]

- **Landing screen leads with**: a matrix of countries × indicators, each cell classified into
  **three colour-coded groups** relative to the OECD average, with blue marking "close to the
  average". Explicitly excluded from the good/bad treatment: the *health system capacity and
  resources* dashboard, "where indicators cannot easily be classified as showing better or worse
  performance".
- **Drilldown**: dashboard → per-country chapter.
- **Device worth stealing**: **a three-band classification against a stated reference value, plus
  the discipline of refusing to classify indicators that have no good direction.** That refusal is
  as important as the classification.

### 6. Bach et al., *Dashboard Design Patterns* [18][19]

Eight pattern groups from a systematic review of 144 dashboards: **Data Information**,
**Meta Information**, **Visual Representations**, **Interactions**, **Screenspace**, **Structure**,
**Page Layout**, **Colour**. Directly relevant named patterns: *Thresholds* ("judgements
categorising data as good, bad, or neutral"), *Update information*, *Data source*, *Disclaimer*,
*Signature charts* vs *Detailed charts*, *Screenfit* vs *Overflow* vs *Detail-on-demand*,
*Hierarchical* structure, *Stratified layouts*, and colour as *Semantic* vs *Data Encoding* vs
*Distinct*. **Device worth stealing**: the vocabulary itself — naming which colour pattern a screen
is using makes "this colour is decorative" a reviewable defect rather than a matter of taste.

---

## RULES

Each rule is written so a reviewer can hold it against a screenshot and say *obeyed* or *violated*.

1. **Give every chart and every panel a title that states the finding in ten words or fewer, and put
   the metric name, geography and period in a separate smaller subtitle beneath it.** A reader who
   knows the message before decoding the chart reads faster and misreads less. [7][8]

2. **Never put metadata (period, geography, units, "as of" date) in the title line; it belongs in the
   subtitle or the footnote.** Mixing message and metadata makes the title too long to scan and
   forces the reader to parse before they can decide whether to care. [8]

3. **State every change twice — as a percentage and as an absolute count — in the same sentence,
   with the comparison period named.** "Down 2.7%" is not an order anyone can give; "2.7%
   (20,054 posts)" is. [15]

4. **Sort every ranked list, bar chart and regional table by the metric it ranks, worst first; never
   alphabetically, and never by region code.** Sorting by name hides the finding the ranking exists
   to deliver; the only permitted exception is a genuinely natural order such as age band or time.
   [1][2][5]

5. **Cap the count of independent headline figures visible before the first scroll at four, and give
   exactly one of them the largest type on the page.** Working-memory capacity is around four
   chunks, and equal loudness across a KPI row means nothing is heard. [3][24][23 §5]

6. **Never break the numerical axis on a bar chart — bars start at zero. If a line chart's axis is
   broken, draw a break symbol and label it.** A truncated bar lies about proportion, which is the
   one thing bars encode. [1][2]

7. **Show at most four lines on a line chart and at most four categories in a stacked bar; anything
   beyond that must become small multiples.** Past four, the chart costs more attention to decode
   than it returns. [1][2][4]

8. **Delete legends. Label lines, bars and map bands directly, in black or dark grey text.** A legend
   forces a colour-matching round trip and fails outright for colour-blind readers and greyscale
   printouts. [1][2][4]

9. **Use at most four categorical colours, and only where the categories genuinely differ in kind;
   quantities must use a single-hue sequential ramp running light to dark.** Colour spent on
   decoration is colour that can no longer signal. [4][19 — *Colour: Semantic vs Data Encoding*][23 §3]

10. **Do not use red–amber–green.** The Analysis Function states plainly that it is "not possible to
    choose red, amber and green shades that have enough contrast" for colour-blind readers; status
    must carry a text or shape label as well as colour. [4]

11. **Verify 3:1 contrast between any two adjacent chart colours and 4.5:1 for any text on its
    background, and check every chart in greyscale before shipping.** These are WCAG 1.4.11 and
    1.4.3 thresholds, measurable with a contrast checker, not matters of taste. [4]

12. **Colour a choropleth only with a rate or a percentage, never with a count.** Absolute counts on
    a choropleth encode population and area, not the phenomenon. [20][21][22]

13. **Print the numeric endpoints of every map colour ramp in its key, adjacent to the map.** Where
    the national spread is narrow, a full-range ramp exaggerates it; stating the endpoints is what
    makes a relative ramp honest rather than misleading. [20][23 §3]

14. **Pair every map with a bar chart or table of the same metric, sorted worst first, on the same
    screen.** Area bias means a small high-need region is invisible on a map and top of a sorted
    list; the two together are honest, either alone is not. [20][21][22]

15. **Show one variable per map.** Readers cannot perceive two encodings in one polygon. [20]

16. **Print the denominator beside every percentage — "74.0% (376 041 of 508 210)".** A percentage
    without its base cannot be checked, and this product's users are asked to act on the base, not
    the ratio. [11 — *Realistic*][14]

17. **Draw the target or normative threshold as an explicit line or band on any chart of a metric that
    has one, and extend the axis to include it.** A 91.3% best-in-country reads as success unless
    the 100% norm is on the same picture. [19 — *Thresholds*][16][23 §3]

18. **Classify performance into at most three named bands against a stated reference value, and state
    the reference value on screen; if a metric has no good direction, do not band it at all.** OECD
    bands against the OECD average and explicitly refuses to band its capacity-and-resources
    indicators. [16]

19. **Right-align every numeric column, fix the decimal places per column, and use a thousands
    separator.** Units must sit above units and tens above tens or the column cannot be scanned. [1][5]

20. **Order table rows by subject-matter logic or by a column statistic — never alphabetically — and
    never insert blank rows or columns for spacing.** Blank rows break screen-reader traversal;
    alphabetical order buries the finding. [5]

21. **Any table longer than about fifteen rows must paginate or virtualise within its own container,
    and the page body must never scroll horizontally.** Tables that spill off screen are not read.
    [3][5]

22. **Make sortable column headers real `<button>` elements inside `<th>`, set `aria-sort` to
    `ascending` or `descending` on the sorted column only, and render a visible sort arrow.** A
    sorted column with no visible indicator is a silent lie about order. [9]

23. **Render every figure at its true value on first paint. No count-up animation, no entrance
    transition that starts at opacity 0, and no content gated behind an IntersectionObserver.**
    The live build currently renders "0.0% — 0 of 3 886 organisations connected" for the first
    second of every visit, which is a false statement about the country in the largest type on the
    page, and it makes screenshots and print exports come out blank. [23 §1, §2][24]

24. **Attach source, as-of date and coverage to each panel, inside the panel, not in a page footer;
    make any caveat that changes how a number should be read a visible note beside the number.**
    Caveats set as footer dust are not read, and the product then carries the risk of having
    "disclosed" something nobody saw. [11][12][19 — *Data source / Update information / Disclaimer*][23 §6]

25. **Render missing data as an explicit "no data" token, visually distinct from zero, and never join
    a line across a gap — not even with a dashed line.** Joining points "implies we know something
    about the data" that we do not. [1]

26. **Make the drilldown target the data element itself: clicking a region in the map or a row in the
    ranked table opens that region's page.** Navigating by a separate dropdown costs clicks and
    breaks the link between "this is the bad one" and "show me this one". [10][3 — "limit the number
    of clicks"]

27. **On every region page, show the national value for the same metric on the same chart, as a
    reference line or marker.** A region's number is meaningless to a minister without the
    comparator; OECD's whole dashboard is built on this. [16][14]

28. **Give all small multiples the same numerical scale.** Independent scales make a panel grid look
    comparable while being incomparable. [2]

29. **Put chart titles, subtitles, sources and footnotes in real DOM text nodes outside the canvas,
    never inside the ECharts render.** Text baked into a canvas cannot be selected, translated,
    resized to 200%, read by a screen reader, or pasted into a Word report. [2][3]

30. **Make every interactive element keyboard-focusable with a visible focus indicator, and verify the
    page at 200% zoom with no loss of content.** [3]

---

## APPLIED TO THIS PRODUCT

- **`components/motion/AnimatedNumber.tsx` and `components/motion/Reveal.tsx` must go** (rule 23).
  These two files are why the audit found `/` and `/tarkib` rendering blank above the fold and the
  hero reading "0" connected organisations. Every other rule in this brief is unenforceable while
  content is invisible on first paint.

- **`components/OverviewHero.tsx`, `components/StatTile.tsx`, `components/NationalBar.tsx`,
  `components/ReadinessRing.tsx`** carry rules 1, 2, 3, 5, 16, 17. The overview hero should lead
  with one finding sentence in the NHS pattern (level + % change + absolute change + period), and
  the tile row must be cut to four figures with one dominant.

- **The four map components — `components/UzMap.tsx`, `completion/CompletionMap.tsx`,
  `pension/PensionMap.tsx`, `tarkib/TarkibMap.tsx`, `vakansiya/VakansiyaMap.tsx`** — carry rules
  12, 13, 14, 15. Each must colour a rate only, print its ramp endpoints in the key, show one
  variable, and sit beside a worst-first ranked list of the same metric. With 14 geographic rows
  plus two non-geographic buckets (`lib/regions.ts`), the ranked list is short enough to show whole.

- **`components/OrgTable.tsx`** is the 3 886-organisation table and carries rules 4, 19, 20, 21, 22.
  It currently filters and searches but the sort/pagination contract needs the ARIA treatment and a
  visible total-row count.

- **`components/tarkib/TarkibTable.tsx`, `DistrictTable.tsx`, `CatsTable.tsx`, `GapsTable.tsx`,
  `completion/CompletionRegionTable.tsx`, `ConnectionRegionTable.tsx`,
  `pension/PensionTable.tsx`, `vakansiya/VakansiyaTable.tsx`** — the audit found a 9-column ×
  15-row regional table with no dominant column. Rules 4, 17, 18, 19 apply: sort worst-first,
  band at most one column against a stated threshold, right-align every number.

- **`components/Chart.tsx` and `lib/echarts.ts`** are the single choke point for rules 6, 7, 8, 9,
  11, 25, 28, 29. Enforce them once here — axis-from-zero for bar series, legend disabled by
  default, gridline cap, a single sequential ramp plus a small semantic status set, `connectNulls:
  false`, and titles rendered as sibling DOM rather than `option.title`.

- **The four region routes — `app/hududlar/[region]`, `app/toldirilish/[region]`,
  `app/tarkib/[region]`, `app/pensiya/[region]`** — carry rules 26 and 27: reachable by clicking
  the map polygon or the table row, and each showing the national comparator inline.

- **`lib/i18n/uz.ts` + `lib/i18n/ru.ts`** are affected structurally by rules 1, 2 and 16: a
  message-title and a metadata-subtitle are two string keys, not one, and both files must gain them
  in lockstep or the TypeScript build fails.

- **`components/AttentionStrip.tsx`, `components/LiveFeed.tsx`, `components/LiveStatus.tsx`,
  `components/Nav.tsx`** — rules 5 and 23. The audit found a masthead clock rendering `--:--:--`
  and a gold-highlighted nav pill asserting an importance the content does not justify
  (`Nav.tsx` sets `highlight: true` on `/toldirilish`).

---

## TRADE-OFFS AND DISAGREEMENTS

**1. Exploration (OWID) versus narrative (NHS, Eurostat, Analysis Function).**
OWID's Grapher is built for a curious reader with time; its default view is a chart with pickers,
and provenance is behind a link [10]. The Analysis Function tells dashboard authors to use an
"inverted pyramid structure, with your most important headline content up front" and to "limit the
number of clicks" [3]. Our reader is a minister in a meeting.
**Recommendation:** narrative-first. Lead every page with a stated finding; keep exploration
controls, but never as the thing that must be operated before a number appears.

**2. "Use at most four categorical colours" [4] versus 14 regions.**
The rule is not satisfiable if regions are a colour dimension.
**Recommendation:** regions are never a colour dimension. Encode region by *position* in a sorted
bar chart or table and by *label*. Reserve colour for one sequential quantity ramp and one small
semantic status set. This resolves the conflict rather than compromising it.

**3. "Bars must start at zero" [1][2] versus a national spread of roughly one percentage point.**
The connection fill-rate spread across regions is narrow enough that a zero-based bar chart makes
all 14 regions look identical, which is *true* but useless; the map's relative ramp makes them look
dramatically different, which is *useful* but exaggerated.
**Recommendation:** obey rule 6 for the bar chart (zero-based, so nobody is misled about level) and
add a second, clearly separate deviation view — each region's difference from the national value,
zero-centred, which is a legitimate zero-based chart of a different quantity. Keep the map's
relative ramp and keep rule 13's stated endpoints; do not delete that key.

**4. Maps mislead by area [20][21][22], but leadership expects a map of Uzbekistan.**
Toshkent shahri is politically and numerically large and cartographically tiny; Qoraqalpogʻiston is
the reverse. Deleting the maps would be defensible on evidence and indefensible in the room.
**Recommendation:** keep the maps, demote them below or beside the sorted ranking (rule 14), and
never let the map be the only place a region's rank can be read. Do not build a cartogram: [22]
notes cartograms require geographic familiarity, and a distorted Uzbekistan in a ministry deck
would cost more credibility than it buys.

**5. "Paginate large tables" [3][5] versus the screenshot-into-Word workflow.**
The audit records that leadership's actual workflow is to screenshot a panel and paste it into a
report [23]. Pagination guarantees an incomplete paste.
**Recommendation:** default to the worst *N* rows with an explicit "show all" that renders the full
table in one continuous block (and a print stylesheet that does the same), plus the existing CSV
export. Pagination applies to `OrgTable`'s 3 886 rows, where no one is pasting the whole thing
anyway; the 14–17-row regional tables should never paginate.

**6. "Provide a data download for each chart" [2] versus a password-gated internal tool.**
The Analysis Function rule assumes public statistical publications.
**Recommendation:** adopt the intent, not the letter — one CSV export per screen rather than per
chart. The accessibility rules (11, 22, 29, 30) carry over unchanged; being behind a login does not
change who is reading.

**7. Finding-sentence titles (rule 1) versus DATA HONESTY.**
A title that states a finding is a claim about live data. Hand-written prose goes stale silently and
would then be a fabricated number in the largest type on the page — the exact failure mode of
`AnimatedNumber` today.
**Recommendation:** generate every finding sentence from the dataset through a fixed template with
the figures interpolated, in both `uz.ts` and `ru.ts`. If a sentence cannot be templated from real
data, ship the metric name as the title and no finding — never invent the finding.

**8. Contrast ratios [4][11] assume a light background.**
Both the audit screenshots and the memory of the sibling prototype describe a dark chrome. The
Analysis Function's tested palettes and its 3:1 / 4.5:1 numbers are stated as ratios, so they remain
valid on dark, but the *specific* recommended hues are not.
**Recommendation:** keep the ratio thresholds as the acceptance test (rule 11) and re-derive the
palette against whichever surface the redesign settles on; do not copy the Analysis Function's hex
values onto a dark surface and assume they still pass.
