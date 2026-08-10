# Quantitative encoding and chart selection — HRM ARGOS

Research brief for the `redesign/clarity` rebuild. Scope: how to encode a filled-versus-vacant
ratio, a 14/15/17-row regional ranking, a part-to-whole composition of staff categories, an
age/seniority distribution, a geographic pattern, and a shortfall per specialty.

Web access **was** available. Every source below was reached; where a fetch was blocked or the
PDF would not parse, that is stated on the source line and the claim drawn from it is marked
`[secondary]`. Nothing here is cited from memory alone without such a mark.

---

## SOURCES

1. **Cleveland, W.S. & McGill, R. (1984). "Graphical Perception: Theory, Experimentation, and
   Application to the Development of Graphical Methods."** *JASA* 79(387), 531–554.
   DOI 10.1080/01621459.1984.10478080 — https://www.tandfonline.com/doi/abs/10.1080/01621459.1984.10478080
   PDF mirror attempted: http://faculty.washington.edu/aragon/classes/hcde511/s12/readings/cleveland84.pdf
   — *fetched but the PDF text layer did not extract; the ordered list of elementary perceptual
   tasks below is taken from search-result summaries and corroborated by source 2 and 3.*
   `[secondary for the exact ordering]`
2. **Heer, J. & Bostock, M. (2010). "Crowdsourcing Graphical Perception: Using Mechanical Turk to
   Assess Visualization Design."** CHI 2010. https://dl.acm.org/doi/10.1145/1753326.1753357
   — replicates Cleveland–McGill and extends it to rectangular and circular area. `[secondary —
   consulted via abstract and search summaries, not full text]`
3. **UK Government Analysis Function — "Data visualisation: charts."**
   https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/
   — *fetched in full.* The single richest prescriptive source here, and the most relevant
   precedent: it is a national-statistics-office rulebook for exactly this audience.
4. **UK Government Analysis Function — "Data visualisation: colours in charts."**
   https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-colours-in-charts/
   — *fetched in full.*
5. **ONS Service Manual — "Simple comparisons: Bar chart."**
   https://service-manual.ons.gov.uk/data-visualisation/chart-types/bar-charts — *fetched in full.*
6. **Datawrapper Academy — "What to consider when creating choropleth maps."**
   https://www.datawrapper.de/academy/what-to-consider-when-creating-choropleth-maps
   — *fetched in full.*
7. **Axis Maps — "Choropleth Maps" (Cartography Guide).** https://www.axismaps.com/guide/choropleth
   — *fetched in full.* Source for classification methods and the 3–7 class range.
8. **Correll, M., Bertini, E. & Franconeri, S. (2020). "Truncating the Y-Axis: Threat or Menace?"**
   CHI 2020, honourable mention. arXiv: https://arxiv.org/abs/1907.02035 (PDF
   https://arxiv.org/pdf/1907.02035 — *fetched, partial extraction*).
   ACM: https://dl.acm.org/doi/10.1145/3313831.3376222 (403 to automated fetch).
9. **Skau, D. & Kosara, R. (2016). "Arcs, Angles, or Areas: Individual Data Encodings in Pie and
   Donut Charts."** *Computer Graphics Forum* 35(3).
   https://onlinelibrary.wiley.com/doi/abs/10.1111/cgf.12888
   and **Kosara, R. & Skau, D. (2016) "Judgment Error in Pie Chart Variations,"** EuroVis Short
   Papers, https://eagereyes.org/publications/Kosara-EuroVis-2016 `[secondary — abstracts and the
   authors' own summary pages, not full text]`
10. **Bateman, S. et al. (2010). "Useful Junk? The Effects of Visual Embellishment on Comprehension
    and Memorability of Charts."** CHI 2010. https://dl.acm.org/doi/10.1145/1753326.1753716
    PDF mirror: https://sites.stat.columbia.edu/gelman/communication/Bateman2010.pdf
    `[secondary — findings taken from abstract/summary]`
11. **Few, S. "Common Pitfalls in Dashboard Design."** Perceptual Edge white paper.
    https://www.perceptualedge.com/articles/Whitepapers/Common_Pitfalls.pdf
    — *fetch blocked by the site's bot check (Cloudflare interstitial).* The thirteen pitfalls are
    cited `[secondary]` from search summaries and the book *Information Dashboard Design*
    (O'Reilly, ISBN 9780596100162).
12. **Few, S. "Bullet Graph Design Specification"** (rev. 2013).
    https://www.perceptualedge.com/articles/misc/Bullet_Graph_Design_Spec.pdf — *fetch blocked by
    the same bot check.* Specification details cited `[secondary]` via
    https://www.betterevaluation.org/tools-resources/bullet-graph-design-specification and
    https://en.wikipedia.org/wiki/Bullet_graph
13. **Song, H. & Szafir, D.A. (2018). "Where's My Data? Evaluating Visualizations with Missing
    Data."** IEEE VIS 2018. https://cmci.colorado.edu/visualab/papers/song_VIS_2018.pdf
    — *fetched; PDF text layer did not extract.* `[secondary]` — the study tested seven treatments
    of missing values in bar charts (highlight / downplay ×3 / annotate ×2 / remove).
14. **Financial Times, "Visual Vocabulary"** (chart-doctor repository).
    https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary — *fetched.*
    Cited by source 3 as its recommended chart-selection tool.
15. **IBM Carbon Design System — data visualization: chart types, chart anatomy, colour palettes.**
    https://carbondesignsystem.com/data-visualization/chart-anatomy/ ,
    https://carbondesignsystem.com/data-visualization/color-palettes/ — *fetched; the anatomy page
    returned truncated content.* `[secondary]` for the categorical-sequence and
    monochromatic-palette rules.
16. **Modifiable Areal Unit Problem** — https://en.wikipedia.org/wiki/Modifiable_areal_unit_problem
    and Gimond, M., *Intro to GIS and Spatial Analysis*, ch. 6 "Pitfalls to avoid",
    https://mgimond.github.io/Spatial/pitfalls-to-avoid.html
17. **The repository's own bundled datasets**, read directly and used for every number quoted in
    the "Applied" section: `data/seed-snapshot.json`, `data/seed-completion.json`,
    `data/seed-kadrlar.json`, `data/tarkib-2026-08-03.json`, `data/mutaxassislik-2026-08-03.json`.

---

## RULES

Each rule is written so that a reviewer looking at a rendered screen can say "obeyed" or
"violated" without asking the implementer what they intended.

### A. Choice of visual encoding

**1. Encode any quantity the reader must compare across categories as position along a common
scale or as bar length; never as angle, slice area, circle area, or colour lightness alone.**
*Check:* for every chart on the screen, name the visual channel carrying the number. If the answer
is "angle", "area" or "colour", it fails unless a rule below explicitly permits it (maps: rule 14).
*Why:* Cleveland–McGill ordered the elementary perceptual tasks by measured accuracy —
position on a common scale > position on identical non-aligned scales > length > direction >
angle > area > volume > shading > colour saturation — and Heer & Bostock replicated it and placed
rectangular and circular area low as well. [1 `[secondary for ordering]`, 2]

**2. Never render a pie chart or a donut chart anywhere in this product.**
*Check:* grep the codebase for ECharts `type: "pie"`; the only permitted survivor is a
single-value progress ring that also prints its own number at ≥24px inside it (rule 3).
*Why:* pies and donuts put the comparison on angle/arc/area, the bottom half of the accuracy
ranking [1]; Skau & Kosara found angle is in fact the *least* important cue readers use, meaning
the encoding designers think they are providing is not the one being read [9]; and the UK
Government Analysis Function tells public-sector analysts to avoid them because sectors are read
by colour-matching to a key, failing WCAG 1.4.1 [3, 4].

**3. A ring or gauge may display exactly one percentage and must print that percentage as text
inside or beside it; it may never carry a second series or a comparison.**
*Check:* count the arcs. More than one data arc = violation. No printed number = violation.
*Why:* Skau & Kosara found a donut is about as accurate as a pie, i.e. equally poor for
comparison, but a single-value ring used as a KPI ornament costs nothing when the number is
present [9]; Few's replacement for gauges is the bullet graph precisely because gauges waste space
without adding comparison [12 `[secondary]`].

**4. Show a part-to-whole composition as a single 100 %-wide stacked bar with at most four named
segments plus one aggregated "boshqa/прочие" segment; anything with more parts becomes a sorted
bar chart of the parts.**
*Check:* count coloured segments in any stacked bar. ≥6 named segments = violation.
*Why:* the Analysis Function caps stacked bars at four categories per stack and clustered bars at
four bars per cluster, and caps categorical colour at four [3, 4]; beyond that, only the bottom
segment sits on a common baseline, so every other segment is read by length on a shifting
baseline, which drops it a rank in the Cleveland–McGill order [1].

**5. Express a filled-versus-vacant ratio as one bar drawn against a full-width track
representing the establishment (штат), with the vacant remainder visibly rendered, and print both
absolute counts next to it.**
*Check:* can the reader see the size of the hole, not just the percentage? If the widget shows
only "93.9 %", it fails.
*Why:* this is Few's bullet-graph geometry — a featured measure inside a quantitative scale, on a
single linear axis — which he introduced specifically to replace percentage gauges on dashboards
[12 `[secondary]`]; and Few lists "expressing measures indirectly" and "supplying inadequate
context" among the thirteen pitfalls [11 `[secondary]`].

### B. Ranking, ordering and sorting

**6. Sort every ranked list, bar chart and default table view by the metric it ranks, worst
first; never alphabetically, never by the order of the source file, never by region code.**
*Check:* read the first row. If it is not the worst performer on the metric named in the column
header, it fails.
*Why:* ONS states categories should follow a logical order, typically largest to smallest [5]; the
Analysis Function says rank bars by value unless a natural order exists [3]. Sorting is the
cheapest readability gain available: it converts an unordered lookup into a shape you can read in
one saccade, at zero ink cost.

**7. Do not sort a distribution that has a natural order (age bands, seniority bands,
qualification tiers, calendar time). Keep the natural order and say so in the axis.**
*Check:* an age-band chart whose bars descend by size is a violation.
*Why:* the Analysis Function's exception to rank-ordering is exactly "unless a natural order
exists (age, time)" [3]; re-sorting destroys the shape of the distribution, which is the message.

**8. When a chart and a table show the same ranked data on one screen, they must use the same
sort direction.**
*Check:* compare the top row of the table with the top bar of the chart.
*Why:* Few's pitfall list includes arranging data poorly and misusing/overusing variety;
inconsistent ordering forces a re-read [11 `[secondary]`].

### C. Axes, baselines and scale

**9. Every bar chart's quantitative axis starts at zero. No exceptions, no "broken axis" glyph, no
zoomed bar.**
*Check:* read the first axis label. If it is not 0, it fails.
*Why:* the Analysis Function calls this non-negotiable — "never break the numerical axis" on bar
charts — and instructs you to switch to a Cleveland dot plot if zero prevents the story [3]; ONS
says the same [5]; Correll et al. found the exaggeration of effect size persists *even when
explicit visual cues signal the truncation*, so a warning glyph does not buy back the honesty [8].

**10. A line or area chart may use a truncated y-axis only if (a) the marks are lines/points, not
bars or filled columns anchored to the axis, (b) the axis minimum is printed as a tick label, and
(c) the truncation is justified in a code comment or caption.**
*Check:* is the lowest gridline labelled with its actual value?
*Why:* Correll et al. explicitly declines the blanket ban for non-bar types, finding truncation
"can be beneficial as well as harmful depending on communicative and analytic intent", while
confirming the perceptual exaggeration is real [8]. Labelling is the minimum mitigation; do not
pretend it is a full one.

**11. Never use a second y-axis. If two measures must be compared, draw two charts stacked with
aligned x-axes, or index both to a common base.**
*Check:* count y-axes per plot area. Two = violation.
*Why:* the Analysis Function says dual axes are easily misinterpreted and subject to
manipulation, and recommends presenting the datasets separately with their own axes and
annotation [3].

**12. In a set of small multiples, every panel shares an identical y-axis range and, for maps, an
identical colour ramp and identical class breaks; state the shared scale once, above the grid.**
*Check:* pick the panel with the smallest values and the one with the largest; their axis labels
must be identical strings.
*Why:* the Analysis Function calls an identical y-axis across panels "essential" for small
multiples [3]; a shared scale is the entire mechanism by which small multiples answer "compared to
what?" [14].

**13. Cap gridlines at ten per axis, render them in light grey, and never draw a gridline that no
label explains.**
*Check:* count horizontal gridlines.
*Why:* the Analysis Function recommends a maximum of ten light-grey gridlines — too many clutter,
too few make the axis useless [3, 4].

### D. Maps and geography

**14. A choropleth may only be filled with a rate, share or index — never a count, never a
headcount, never an organisation count.**
*Check:* read the legend unit. If it is "ta", "человек" or "orgs", it fails; switch to a
proportional-symbol map.
*Why:* Axis Maps states data must be standardised to rates or ratios and that raw counts must
never be mapped this way [7]; Datawrapper says choropleths work best for relative data [6]. Larger
regions accumulate more of anything, so a count map is a population map wearing a disguise.

**15. Every choropleth legend prints the numeric value at both ends of the ramp, and, when the
ramp is fitted to the observed data rather than to 0–100 %, prints the words that say so.**
*Check:* can a reader who never hovers a region state the highest and lowest value on the map?
*Why:* Datawrapper requires the legend to show lowest and highest values plus intermediate stops
[6]. This is the load-bearing rule for this product: several of its maps fit the ramp to
`min…max` of the observed shares, which makes a narrow spread look like a crisis. The endpoint
labels are what keep a relative ramp honest.

**16. If the spread between the best and worst region on the mapped metric is under 5 percentage
points, the map may not be the only or primary display of that metric on the screen; a sorted bar
chart or ranked table of the same metric must be visible without scrolling.**
*Check:* compute `max − min` from the dataset; if < 5 pp, look for the ranked list.
*Why:* an unclassed or min–max-fitted ramp will render a 1 pp spread as full-saturation contrast.
Datawrapper's guidance to choose the number of stops so as to "reveal patterns without
exaggerating differences" is the same point [6]; Axis Maps warns that natural-breaks solutions are
dataset-specific and therefore non-comparable [7].

**17. Use a sequential single-hue ramp by default. Use a diverging ramp only when the metric has a
meaningful, stated midpoint (a target, a national average, zero change); when diverging, the
midpoint colour is the lightest and both extremes are the darkest.**
*Check:* is there a labelled midpoint in the legend? If not, the ramp must be sequential.
*Why:* Datawrapper and Axis Maps both restrict diverging schemes to data with two directions from
a centre, and specify light centre / dark extremes [6, 7].

**18. Fix the class breaks for any metric that appears on more than one map or on more than one
date, and reuse them; never let the classifier re-fit per snapshot.**
*Check:* load two snapshots and compare the legends. Different break values = violation.
*Why:* Axis Maps notes natural breaks produce a unique solution per dataset, which is "problematic
when comparing maps across time series", and recommends manual classification when
standardisation across maps is needed [7].

**19. Use between three and seven classes if the ramp is classed; if it is continuous, still print
at least three reference values on the legend bar.**
*Check:* count the legend swatches.
*Why:* Axis Maps gives 3–7 as the safe default [7]; Datawrapper asks for lowest, highest and 2–4
intermediate colours at consistent intervals [6].

**20. Never let a map be the sole evidence for a claim about which regions are worst; pair it with
a ranked list on the same screen.**
*Check:* is there a ranked list within the same viewport?
*Why:* large regions dominate visually regardless of value (area-size bias), and any conclusion
drawn from aggregated areal units is contingent on how those units were drawn — the modifiable
areal unit problem, with both scale and zoning effects [16]; Datawrapper suggests cartograms as a
partial fix but warns they make regions hard to recognise [6].

### E. Labelling, colour and legends

**21. Direct-label every series, segment and bar whose label physically fits; use a legend only
when direct labelling is geometrically impossible, and when a legend is unavoidable, order its
entries in the same order as the data.**
*Check:* does reading a value require moving the eye to a key and matching a colour? If yes, it
fails wherever the label would have fitted.
*Why:* the Analysis Function says to avoid legends where possible because they rely on colour
matching and fail WCAG 1.4.1, to label lines directly at their ends, and — when a legend is
forced — to match legend order to data orientation and say so above the chart [3, 4].

**22. Colour may never be the only channel carrying a meaning; every colour-coded state also
carries a text label, a value, or a shape/position difference.**
*Check:* render the screen in greyscale. Is any fact now unrecoverable?
*Why:* WCAG 1.4.1 as applied by the Analysis Function: "colour is not used as the only visual
means of conveying information" [4].

**23. Use at most four categorical colours in one chart; put everything else in a neutral grey.
For focus/highlight charts, exactly one element is coloured and the rest are grey.**
*Check:* count distinct hues carrying data meaning.
*Why:* the Analysis Function caps categorical palettes at four and prescribes the focus-chart
pattern of one dark accent against light grey [4]; Carbon likewise requires the categorical
sequence be applied in a fixed order chosen to maximise neighbour contrast [15 `[secondary]`].

**24. Round every percentage on screen to at most one decimal place, and every headcount to a
whole number; never display a stavka figure such as 476029.55 unrounded.**
*Check:* scan for a value with two or more decimals.
*Why:* Few lists "displaying excessive detail or precision" among the thirteen dashboard pitfalls
[11 `[secondary]`]; the underlying `.55` fractional stavka is real data but false precision on a
leadership screen.

**25. Give every chart a headline title that states the finding in a sentence, plus a subtitle
naming the metric, the geography and the date; both are HTML text outside the chart canvas, not
pixels inside it.**
*Check:* can you read the title with images/canvas disabled?
*Why:* the Analysis Function requires a headline title carrying the message and a statistical
subtitle with description, geography and time period, placed in body text rather than inside the
image for WCAG 1.4.5 [3]; and "if you cannot write down the message your chart is giving in a few
sentences, you should think again" [3].

### F. Benchmarks, targets, and missing data

**26. When a target or normative threshold exists, draw it inside the chart as a labelled
reference line or a distinct marker perpendicular to the bars, with its numeric value printed;
never communicate a target only by colouring bars red/green.**
*Check:* is the threshold's number visible on the chart?
*Why:* this is the bullet graph's comparative-measure marker — a thin line perpendicular to the
featured bar, sitting inside two-to-five qualitative range bands [12 `[secondary]`]; colour alone
would also violate rule 22 [4].

**27. Qualitative "good/acceptable/bad" bands, if used, are rendered as background bands in
shades of a single neutral hue behind the data mark, never as the colour of the data mark
itself, and are limited to three bands with stated numeric boundaries.**
*Check:* are the band boundaries numbered?
*Why:* the bullet-graph specification puts ranges in the background as greyscale or single-hue
bands so the featured measure stays the most salient mark, and allows two to five ranges
[12 `[secondary]`].

**28. Render "no data" as an explicitly labelled distinct state — a neutral grey fill or hatch on
maps, an annotated gap on charts, an em-dash in tables — never as zero, never as a blank cell,
never by silently dropping the row.**
*Check:* find a region or organisation with no submission. Does the screen distinguish it from one
that submitted a genuine 0 %?
*Why:* Song & Szafir tested seven treatments of missing values and found the treatment materially
changes users' judgements and trust, so the choice cannot be left implicit [13 `[secondary]`]; a
missing value rendered as 0 is a fabricated number, which the project's data-honesty rule forbids
outright.

**29. Never join a line across a gap in the time series, not even with a dashed segment; break the
line and annotate the break.**
*Check:* look for a straight segment spanning a period with no snapshot.
*Why:* the Analysis Function states explicitly: do not join data points across discontinuities,
even with dashed lines; mark the break with annotation or show individual points [3].

**30. State the denominator wherever an average or a share is shown, and show the count of
zero/no-data units alongside any average that they influence.**
*Check:* does the screen show "48.9 %" without also showing how many organisations that average
covers and how many of them are at 0 %?
*Why:* "supplying inadequate context for the data" is Few's second pitfall [11 `[secondary]`], and
an average over a population containing a fifth at exactly zero is a different statement from the
same average over a smooth distribution.

### G. Ink, decoration and the limits of minimalism

**31. No data mark carries a gradient fill, a 3-D extrusion, a bevel, a drop shadow, or a
decorative texture. Ornament that is *not* on a data mark — an icon in a card header, a rule, a
sparkline in a table — is permitted.**
*Check:* inspect the fill of every bar, arc and area for a gradient or shadow.
*Why:* Tufte's data-ink argument correctly forbids decoration that distorts the encoded quantity
(a gradient changes perceived length and lightness; a 3-D bar changes perceived height). But
Bateman et al. found embellished charts were read no less accurately than plain ones and were
recalled significantly better after two to three weeks, so the maximal reading of "erase non-data
ink" is not supported [10 `[secondary]`]. The testable line is: strip ornament *from the
quantitative mark*; keep it in the frame.

---

## APPLIED TO THIS PRODUCT

Numbers below are read from the bundled datasets in `data/`, not estimated.

- **`components/pension/PensionDonut.tsx`** and **`components/ReadinessRing.tsx`** both use
  ECharts `type: "pie"` with `radius: ["73%","93%"]`. `ReadinessRing` is a single-value ring and
  survives under rule 3 provided its percentage is printed at KPI size. `PensionDonut` splits
  pension-exposure into parts and must become a stacked 100 % bar or a sorted bar pair
  (rules 2, 4).
- **`components/tarkib/CompositionStack.tsx`** is already the right form — a 100 % stacked bar,
  direct-labelled with both count and share, "rest" aggregated. It carries five coloured segments
  from six `cats`; under rules 4 and 23 the count of *named, coloured* segments should come down
  to four plus grey, or the fifth must be demoted to grey. The direct labelling under the bar is
  exactly rule 21 and should be treated as the house pattern for every other legend on the site.
- **The five choropleths — `components/UzMap.tsx`, `completion/CompletionMap.tsx`,
  `pension/PensionMap.tsx`, `tarkib/TarkibMap.tsx`, `vakansiya/VakansiyaMap.tsx`** — split into
  two families that currently disagree. `UzMap` and `CompletionMap` hard-code `visualMap.min: 0,
  max: 100`; the other three fit the ramp to the observed `min…max` (see `rampOf` in
  `lib/pension-metrics.ts` and `TarkibMap.tsx:33-39`). Rules 15, 16, 18 and 19 apply hardest here:
  the fitted ramps must carry endpoint values in the key, and each map needs its sorted table on
  the same screen. All five map rates, so rule 14 is already satisfied.
- **`components/TrendChart.tsx`** floors its y-axis to the nearest 5 below the observed minimum
  (`min: ({min}) => Math.max(0, Math.floor((min-3)/5)*5)`, `max: 100`). Because the mark is a
  smoothed line and area rather than bars, and the axis labels sit on every gridline, this is the
  permitted case under rule 10 — not a violation. The existing code comment is the required
  justification. `components/completion/CompletionTrend.tsx` uses a full 0–100 axis and is safe.
- **The regional rank surfaces — `NationalBoard.tsx`, `ConnectionRegionTable.tsx`,
  `completion/CompletionRegionTable.tsx`, `completion/CompletionBoard.tsx`, `AttentionStrip.tsx`,
  `tarkib/TarkibBoard.tsx`, `tarkib/DistrictTable.tsx`, `vakansiya/VakansiyaBoard.tsx`,
  `pension/PensionBoard.tsx`** — all already sort by the metric (mostly worst-first), which
  satisfies rule 6. The residual risk is rule 8: `LiveFeed.tsx` sorts *descending*
  (`b.percent - a.percent`) while `NationalBoard` sorts ascending on the same metric, so two
  components on the same route can lead with opposite regions.
- **`components/tarkib/GapsTable.tsx` and `components/tarkib/SpecExplorer.tsx`** carry the
  shortfall-per-specialty question over `data/mutaxassislik-2026-08-03.json` (the doctor
  aggregate alone spans 72.5 % занятость in Сирдарё to 95.2 % in Андижон — a 22.7 pp spread, wide
  enough to map honestly under rule 16). Shortfall is a deficit against an establishment figure,
  so it is the natural home for the bullet-graph/reference-line treatment of rules 5 and 26.
- **Age and seniority**: `data/tarkib-2026-08-03.json` gives `yosh` as five ordered bands
  (63 370 / 180 895 / 160 123 / 110 257 / 30 029) and `staj` as four. `components/pension/
  PensionAgeChart.tsx` and `components/tarkib/BandBars.tsx` must keep natural order and must not
  re-sort by size (rule 7), and should use a sequential single-hue ramp rather than four
  categorical colours (rules 17, 23).
- **Missing-data honesty is the sharpest live issue.** `data/seed-completion.json` reports
  `orgCount: 1721`, `avg: 0.4887`, `zeroCount: 343`, `below50: 907`. One organisation in five is
  at exactly 0 %, and it is not knowable from the current display whether those are true zeros or
  non-submissions. Rules 28 and 30 require the zero/no-data count to sit next to the 48.9 %
  wherever that average appears — `CompletionBoard.tsx`, `CompletionDistribution.tsx`, the
  overview hero — and require map polygons for regions with no data to be visually distinct from
  low-value polygons.
- **`components/StatTile.tsx` / `components/OverviewHero.tsx` / `components/NationalBar.tsx`**
  carry the headline numbers (connection 66.9 % of 3 886 organisations; national fill 93.9 %,
  doctors 88.1 %). Rules 5, 24 and 30 apply: show the remainder, not only the percentage; round
  `476029.55`; state the denominator.
- **`lib/i18n/uz.ts` / `ru.ts`** are where rules 15, 25, 26 and 28 become real work — every axis
  endpoint caption, ramp-scope disclaimer, threshold label and "маълумот йўқ" state needs a string
  key in both files with identical shape, or the build breaks.

---

## TRADE-OFFS AND DISAGREEMENTS

**Tufte's data-ink versus Bateman's "useful junk."** Tufte's rule, taken maximally, would strip
the icons, card chrome and colour accents that make this dashboard legible to a minister who
opens it twice a month. Bateman et al. found embellished charts were read as accurately as plain
ones and remembered significantly better weeks later [10]. *Recommendation:* apply data-ink
reduction only to the quantitative mark itself (rule 31) — no gradients, shadows or 3-D on bars,
arcs or areas — and treat the surrounding frame as a legitimate place for memorable, branded
chrome. Do not use Bateman to justify a decorated bar.

**"Always start at zero" versus Correll et al.** The Analysis Function states the zero baseline
for bars without exception [3]; Correll et al. show the rule is genuinely about bars and that for
line charts truncation is sometimes the honest choice, while also showing that truncation cues do
*not* rescue perception [8]. *Recommendation:* absolute prohibition for bars (rule 9); permitted
for lines under labelled conditions (rule 10). This ratifies the existing `TrendChart` behaviour
rather than forcing a 0–100 axis that would render the 66.9 % → 83.4 % connection climb as flat.

**Absolute versus data-fitted colour ramps on the maps.** `CompletionMap` and `UzMap` use an
absolute 0–100 ramp: unimpeachable, but when the national spread is narrow it paints seventeen
regions the same colour and the map says nothing. The other three maps fit the ramp to observed
min–max: readable, but it manufactures apparent contrast. Datawrapper's guidance ("reveal patterns
without exaggerating differences") does not resolve which side to err on [6].
*Recommendation:* keep the fitted ramp — a map nobody can read is not honest, it is just useless —
and make the endpoint key mandatory and non-removable (rule 15), with a ranked list beside it
(rules 16, 20). Where the metric is compared across dates, freeze the breaks (rule 18) even though
that costs contrast on individual snapshots.

**Few's single-screen rule versus this product's routed IA.** Few's first pitfall is exceeding the
boundaries of a single screen, and he treats navigation to other screens as a design failure
[11 `[secondary]`]. This dashboard has seven top-level routes (`/`, `/toldirilish`, `/hududlar`,
`/tarkib`, `/vakansiya`, `/pensiya`, `/trend`, `/ulanmaganlar`) plus per-region sub-routes.
*Recommendation:* do not collapse the routes. Reinterpret the rule per-route: each route must
answer its own question above the fold on a 1366×768 laptop, with drill-down below. Few's concern
was fragmenting *one* monitoring picture; here the routes are genuinely different questions.

**The four-colour cap versus six staff categories.** `data/tarkib-2026-08-03.json` carries six
`cats` (vrach, orta, kichik, boshqa, notibbiy, provfarm) and `CompositionStack` already merges two
of them. The Analysis Function's cap of four categorical colours [4] cannot hold if leadership
insists on seeing all six named. *Recommendation:* four coloured + one grey "boshqa" in the
stacked bar, with the full six-way breakdown available as a sorted bar chart or table on the
region page, where each bar can be direct-labelled and colour carries nothing.

**WCAG text alternatives versus the "no clutter" instinct.** WCAG 1.1.1 as applied by the Analysis
Function makes a table or text description mandatory for every chart, not optional [3].
*Recommendation:* declare the ranked table that already exists on each route to be the formal text
alternative for that route's map and charts, link them with `aria-describedby`, and stop treating
the table as a redundant second copy — it is the accessible primary.

**Rule 16's 5 pp threshold is a judgement call, not a sourced constant.** No source I reached
specifies a numeric spread below which a choropleth should be demoted. I set 5 pp because it is
roughly the width at which a seven-class ramp gives each class under one percentage point, i.e.
where classification noise starts to exceed signal. Implementers should treat the number as
tunable; the *requirement* that a narrow-spread map be accompanied by a ranked list is not.
