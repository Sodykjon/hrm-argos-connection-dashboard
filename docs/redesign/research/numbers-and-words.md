# Numbers and words: presenting figures and writing copy for ministry leadership

Research brief for the `redesign/clarity` pass on HRM ARGOS.
Web access was available; every claim below is sourced. Claims I could not source are marked **UNVERIFIED**.
Scope: the numeric layer (rounding, separators, alignment, denominators, comparators, change, forecast, uncertainty) and the verbal layer (headlines, metric labels, plain language, microcopy, caveats).

---

## SOURCES

1. ONS Content Style Guide — Rounding. https://service-manual.ons.gov.uk/content/numbers/rounding
2. ONS Content Style Guide — Percentages and percentage points. https://service-manual.ons.gov.uk/content/numbers/percentages
3. ONS Content Style Guide — Numbers (index). https://service-manual.ons.gov.uk/content/numbers
4. UK Government Analysis Function — *Data visualisation: tables*. https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-tables/
5. UK Government Analysis Function — *Data visualisation: charts*. https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/
6. UK Government Analysis Function — *Accessible charts: a checklist of the basics*. https://analysisfunction.civilservice.gov.uk/policy-store/charts-a-checklist/
7. UK Government Analysis Function — *Writing about statistics*. https://analysisfunction.civilservice.gov.uk/policy-store/writing-about-statistics-2/
8. UK Government Analysis Function — *Communicating quality, uncertainty and change*. https://analysisfunction.civilservice.gov.uk/policy-store/communicating-quality-uncertainty-and-change/
9. UK Analysts' Uncertainty Toolkit — ch. 6, *Presenting and communicating uncertainty*. https://analystsuncertaintytoolkit.github.io/UncertaintyWeb/chapter_6.html
10. UK Statistics Authority — Code of Practice for Statistics, V3 *Clarity and insight*. https://code.statisticsauthority.gov.uk/the-code/value/v3-clarity-and-insight/ (index page reachable; the numbered-practice sub-page 404'd at time of writing — V3 wording below is taken from the Code PDF: https://code.statisticsauthority.gov.uk/wp-content/uploads/2018/02/Code-of-Practice-for-Statistics.pdf)
11. Habibzadeh F., *How to report the results of public health research*, Journal of Public Health and Emergency. https://jphe.amegroups.org/article/view/4270/html
12. MDN — `font-variant-numeric`. https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric
13. Unicode CLDR — Number symbols chart (v47). https://www.unicode.org/cldr/charts/47/by_type/numbers.symbols.html — cross-checked locally against ICU via `Intl.NumberFormat` for `ru-RU`, `uz-Cyrl-UZ`, `uz-UZ` (all: group = U+00A0, decimal = U+002C).
14. Wikipedia (RU) — Десятичный разделитель, incl. ГОСТ 8.417-2002 and ISO 31-0 on group separators. https://ru.wikipedia.org/wiki/Десятичный_разделитель
15. Nielsen Norman Group — *Inverted Pyramid: Writing for Comprehension*. https://www.nngroup.com/articles/inverted-pyramid/
16. Nielsen Norman Group — *Error Message Guidelines*. https://www.nngroup.com/articles/error-message-guidelines/
17. Nielsen Norman Group — *Designing Empty States in Complex Applications: 3 Guidelines*. https://www.nngroup.com/articles/empty-state-interface-design/
18. GOV.UK Design System — Error message component. https://design-system.service.gov.uk/components/error-message/
19. Digital.gov — *Principles of plain language* (Federal Plain Language Guidelines). https://digital.gov/guides/plain-language/principles
20. Datawrapper blog — Lisa Charlotte Muth, *What to consider when using text in data visualizations*. https://www.datawrapper.de/blog/text-in-data-visualizations
21. Datawrapper Academy — *How to transform your data and divide and round numbers* (significant-digit rounding). https://academy.datawrapper.de/article/103-options-to-change-number-formats-divide-round-prepend-append
22. W3C — Understanding WCAG 2.2, SC 1.4.1 *Use of Color*. https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
23. A.S.C. Ehrenberg, *Rudiments of Numeracy*, Journal of the Royal Statistical Society Series A, 140(3), 1977, 277–297 — origin of the two-effective-digits rule. Primary text is paywalled (JSTOR 2344922 returned 403); the rule as used here is restated by S1 ("round the numbers for comparison to two effective digits") and discussed at https://www.edwardtufte.com/bboard/q-and-a-fetch-msg?msg_id=0001Gb
24. GIJN — *Data Don'ts: Expert Tips to Avoid Misleading Audiences With Numbers*. https://gijn.org/stories/data-reporting-donts-tips-avoid-misleading-numbers/

---

## RULES

Each rule is checkable by looking at one screen, or by grepping the repo. Justification follows in one sentence, with the source in brackets.

### A. Rounding and precision

**1. Round every figure that a reader is meant to compare to two effective digits — the first two digits that actually vary across the compared set — and never show more precision than that in a headline tile.**
Two effective digits is the level at which people can hold and mentally subtract numbers; more digits measurably slow comparison without adding decision value. [S1, S23]

**2. Show percentages to at most one decimal place anywhere on screen, and to zero decimal places in any tile, badge or map label whose type size is ≥ 1.5rem.**
Rounding must be "chosen according to the intended use… always use the lowest level possible for the intended user", and a minister reading a KPI tile needs the magnitude, not the tenth. [S1]

**3. Use the identical number of decimal places for every value in one column, one series or one row of tiles — including trailing zeros, so `10,0%` not `10%` when its neighbours are `6,4%`.**
"Use the same number of decimal places for a sequence of percentages"; a ragged decimal count breaks the digit-column alignment that makes scanning possible. [S2, S4]

**4. Write values below one with a leading zero: `0,8%`, never `,8%` or `.8%`.**
Explicit AF table rule — "start numbers of less than one with a zero, not a point" — and a bare separator is easily read as a stray mark. [S4]

**5. Round a projected or estimated value more coarsely than a measured one, and never carry a decimal on a projection whose method error exceeds that decimal.**
Present "40% rather than 38.7% if the overall uncertainty is greater than one percentage point"; matching precision to measurement precision is the cheapest anti-overclaiming device. [S9]

### B. Locale, separators and glyphs

**6. Separate thousands with a non-breaking space (U+00A0) and mark decimals with a comma, in both the Uzbek-Cyrillic and Russian builds; never emit `,` or `.` as a group separator.**
CLDR/ICU gives group = U+00A0, decimal = U+002C for `uz-Cyrl-UZ`, `uz-UZ` and `ru-RU` alike; ISO 31-0 and the Russian ГОСТ practice likewise use a space group separator and a comma decimal. [S13, S14]

**7. Implement every number-to-string conversion in `lib/format.ts` and nowhere else: no component may call `.toFixed()`, `.toLocaleString()` or `String(n)` on a value that reaches the DOM.**
A single formatter is the only way to guarantee rule 6 holds in both languages and stays server/client deterministic; this rule is grep-checkable in CI. [house rule; enforcement of S13]

**8. Bind a number to its unit or symbol with a non-breaking space or no space at all, so that `3 886 ташкилот`, `66,9%` and `+2,1 фоиз банди` can never wrap between the digits and the word.**
A number orphaned from its unit at a line break is a different statement; the % symbol takes no space between it and the number in this house style. [S2]

**9. Apply `font-variant-numeric: tabular-nums` to every number that sits in a table column, a vertically stacked list, a value that updates in place, or a chart axis.**
Tabular figures are fixed-width so units sit under units and tens under tens; proportional figures make a column of numbers physically un-scannable and make a counting animation jitter. [S12, S4]

**10. Right-align every numeric table column *and its header*; left-align text columns; never centre a number.**
"Right align the figures and the column headings" so that place values stack — this is the whole mechanism by which a table supports comparison. [S4, S6]

### C. Denominators, rates and honesty

**11. Never display a percentage without its denominator being visible in the same component — as a second line, a `n / N` pair, or a column.**
Showing numerator and denominator lets the reader judge whether the rate rests on 4 organisations or 4 000, which a bare percentage conceals. [S11, S24]

**12. Suppress the percentage entirely and print `n / N` when the denominator is below 20.**
"When the denominator is less than 20, it is better not to report percentages at all, as they are easily misleading" — 1 of 3 must not be allowed to render as 33,3%. [S11]

**13. Round percentages to whole numbers when the denominator is below 100.**
Below 100, one unit of the numerator moves the percentage by more than one point, so a decimal place is fabricated precision. [S11]

**14. Pair every rate with its absolute count in the same visual unit, at the same moment — the rate as the primary figure, the count as the secondary line.**
"Уланиш даражаси 94%" and "232 ташкилот уланмаган" answer different questions ("how bad" vs "how much work"), and leadership needs both to issue an instruction. [S8, S24]

**15. Distinguish a true zero from missing data in both the value and the colour: a cell with no data must read as `—` (or an explicit "маълумот йўқ"), never as `0` and never as the bottom of the colour ramp.**
Rendering absent data as zero manufactures a finding and will be acted on; the Code requires that quality limitations be visible where the figure is. [S8, S10]

### D. Meaning: comparators, change and forecast

**16. Give every headline figure exactly one explicit comparator on screen — a target, the prior period, a national average, or a rank — and label which one it is.**
"Do not report on changes without discussing the context"; an uncompared number cannot answer "is this bad?", which is one of the three questions this audience opens the dashboard to ask. [S7, S10]

**17. Sort every ranked list, table and bar chart by the metric it ranks, worst first; never alphabetically, and never by an internal ID.**
Order categories by "statistical ranking" or subject-matter logic rather than alphabetically — alphabetical order hides the very outliers a ranking exists to surface. [S4]

**18. Print an explicit sign on every change value, negative as well as positive: `+2,1` and `−2,1`; never hardcode a `+` in a format string.**
A change component that can only render a rise is a component that lies whenever the number falls. [S8]

**19. Use "фоиз банди" / "процентный пункт" for the difference between two percentages, and reserve `%` for the relative change; never use them interchangeably.**
"A value of 10% falling by 1 percentage point becomes 9%", whereas a 1% fall gives 9,9% — the two are different statements and mixing them is a reporting error. [S2]

**20. Describe a change smaller than a stated threshold as "broadly stable" (e.g. "деярли ўзгармаган"), print the threshold next to it, and do not draw a direction arrow for it.**
Emphasise phrases such as "broadly stable" and "indicative, rather than definitive" for movement within normal variation, rather than narrating noise as a trend. [S8]

**21. Mark every projected value so the distinction survives a screenshot: a different fill treatment *and* an asterisk or word in the axis label *and* a method note; measured and projected values must never share one style.**
Colour or opacity alone fails colour-vision-deficient readers and fails a black-and-white printout, and SC 1.4.1 forbids colour as the sole carrier of a distinction. [S22, S9]

**22. Present a forecast as a range, or as a point with its assumption stated in the same sentence; never as a bare single number.**
"Presenting a single figure is best avoided as it can give a misleading impression of precision", and ranges make decision-makers treat the number as uncertain. [S9]

**23. Place the source, the "as of" date and the method caveat in body text adjacent to the figure — never only in a tooltip, a hover, an image, or the page footer.**
Titles, source information and footnotes must live in body text to be accessible and to be read; critical quality warnings must not be relegated to appendices. [S6, S8]

**24. Write every caveat as a sentence that says what it changes about the reading, and ban vague cautions — no "care must be taken", "маълумот тахминий" without a number, or "for indicative purposes only".**
Readers cannot act on an unsupported warning, so a caveat that does not name its consequence is decoration; naming the consequence is also what makes it read as candour rather than defensiveness. [S8]

### E. Copy

**25. Give every chart and panel two titles: a headline that states the finding in plain words, and a subtitle that gives the formal statistical description — measure, geography, date.**
The AF pattern is exactly this pair ("Increase in number of people living alone" over "Figure 1: Number of people living in one person households, England, 1991 to 2021"), and "if you cannot write down the message your chart is giving in a few sentences, you should think again about the chart". [S5, S20]

**26. Front-load: the first sentence of every page and every panel must contain the number and the verdict, before any method, definition or navigation text.**
Inverted-pyramid structure means "the most important information… is presented first" and it demonstrably improves comprehension for readers who stop early — this audience always stops early. [S15, S7]

**27. Label every metric by what it means to the reader, not by its source-system column name; if the system name is needed for traceability, put it in the source note only.**
The AF worked example replaces "Gross weekly pay in the bottom income decile was below £276" with "One in ten full-time employees earned less than £276 per week"; use the audience's words, not the agency's. [S7, S19]

**28. Keep UI sentences to 20 words or fewer, use active voice, and cap any summary at six bullets of one sentence each.**
"Aim for 15 to 20 words per sentence" and "up to six bullet points each no longer than one sentence"; active voice makes it clear who must do what. [S7, S19]

**29. Strip evaluative adverbs and intensifiers from data copy — no "фақат", "жуда оз", "сезиларли", "significantly" unless it names a stated statistical test.**
Value judgments such as "relatively strong rate", "very few" and "only" are flagged as partiality and sensationalism in official statistical writing. [S7]

**30. Every empty state must name the filter or condition that produced it and offer one link that resolves it — never render a bare "маълумот топилмади".**
An empty state should communicate system status, explain what could appear there, and give a direct pathway to the key task. [S17]

**31. Write every error message as (a) what happened, (b) what to do, in plain language; ban error codes, "хатолик юз берди" alone, and the words "please"/"sorry"/"invalid"/"illegal".**
Generic messages like "An error occurred" are unhelpful; avoid technical jargon and negative or blaming language, and always give the remedy. [S18, S16]

**32. Keep footnote markers out of data cells — attach them to the title, the column heading or the row label.**
Footnotes should be avoided where possible, and a marker inside a cell destroys the digit alignment that rule 10 buys. [S4]

---

## APPLIED TO THIS PRODUCT

- **`lib/format.ts` is the single point of failure for rules 2–9.** `fmtInt` currently uses **U+202F (narrow no-break space)** while the constant is named `NBSP`; CLDR/ICU for `uz-Cyrl-UZ`, `uz-UZ` and `ru-RU` all specify **U+00A0**. Change the character, fix the constant name, and add a unit test asserting the codepoint. `fmtPct` hardcodes `digits = 1` — it needs the denominator-aware behaviour of rules 12–13 (a `fmtRate(n, N)` that returns `n / N` below 20 and a whole-percent below 100).
- **`components/TrendChart.tsx` violates rule 18 asymmetrically.** `deltaPts` is computed for the whole window, but the annotation is drawn only when `grew = deltaPts > 0.5`, and `S.trend.deltaPts` in `lib/i18n/uz.ts:161` is `` `+${n} фоиз банди` `` with a literal plus. A decline currently renders as silence. Make the sign a function of the value and render the annotation in both directions; keep the ±0,5 pt dead band but label it per rule 20 ("деярли ўзгармаган") instead of suppressing it.
- **`components/StatTile.tsx` + `components/motion/AnimatedNumber.tsx`.** The tile already sets `.tnum` (rule 9 — good) and `AnimatedNumber` respects reduced motion. But `AnimatedNumber` re-implements formatting inline (`v.toFixed(1).replace(".", ",")`), which is exactly the duplication rule 7 forbids and the place a locale fix will be missed. Route it through `fmtPct`/`fmtInt`. Separately, `StatTile` has no comparator slot — rule 16 says every headline figure needs one (target, prior snapshot, or national average); the tile API should require it.
- **`components/AttentionStrip.tsx` is close to correct and worth using as the pattern.** It sorts worst-first (rule 17), pairs the rate badge with `ulanmagan / total` (rules 11 and 14), and uses `.tnum`. Two gaps: the 3 worst regions are chosen without a denominator floor, so a small republic-level grouping with a tiny `total` can win the "worst" slot on a meaningless percentage (rule 12); and the percentage is carried by `rampColor` alone inside the badge, which needs a non-colour cue per rule 21/SC 1.4.1.
- **`components/pension/PensionForecast.tsx` and `lib/pension-metrics.ts` are the highest-risk surface for rules 5, 21 and 22.** The code comment already states the right principle ("a guess presented as a fact is the one failure this dashboard cannot afford"), and the `+5 йил*` / `+10 йил*` labels plus `forecastFootnote` implement rule 21 well. What is missing is rule 22 — the projected bars are single values, and the method (uniform spread of the 50–60 band) supports a range. Render the two estimate bars as ranges or add explicit error whiskers, and round them to whole percent per rule 5.
- **Every table component (`OrgTable`, `completion/CompletionRegionTable`, `tarkib/GapsTable`, `tarkib/DistrictTable`, `tarkib/CatsTable`, `vakansiya/VakansiyaTable`, `pension/PensionTable`).** `CompletionRegionTable` and `GapsTable` already right-align headers and cells with `.tnum` (rule 10). Audit the rest for: right-aligned *headers* as well as cells, equal decimal count per column (rule 3), the ЖАМИ row at the bottom in bold (present in `CompletionRegionTable`), and a `—` for missing rather than `0` (rule 15).
- **All map components (`UzMap`, `CompletionMap`, `PensionMap`, `VakansiyaMap`, `TarkibMap`) plus `lib/format.ts:rampColor`.** The ramp is relative (recorded elsewhere: the national connection spread is ~1 pp), so every map must keep its key stating the endpoints — that key *is* the rule-16 comparator and the rule-24 caveat, and removing it makes the map dishonest. Region tooltips must carry the absolute count next to the percentage (rule 14) and a `—` for regions with no data (rule 15).
- **`lib/i18n/uz.ts` / `lib/i18n/ru.ts` are where rules 25–29 live or die.** The source notes at `uz.ts:321`, `:388`, `:398`, `:519`, `:521` are already model rule-23/24 caveats — specific, quantified, consequence-naming. Apply rule 25 to every panel: audit the `*Title` / `*Hint` pairs (e.g. `overview.mapTitle` "Ҳудудлар бўйича уланиш даражаси") and convert the title to a finding where the finding is stable, leaving the descriptive text as the subtitle. Every string added on either side must land in both files identically-shaped or the build breaks.
- **`components/StatusPill.tsx` and status colours in `lib/format.ts:statusMeta`.** Statuses already carry text labels, which satisfies SC 1.4.1 (rule 21) — keep it that way; do not "clean up" a pill into a bare dot.
- **`app/admin/page.tsx`, `app/api/upload/route.ts` and `app/not-found.tsx`** are the natural homes for rules 30–31. The admin upload path is the one place a non-technical user hits an error, and `not-found.tsx` currently says "Сўралган ҳудуд ёки саҳифа мавжуд эмас" — correct in tone, but it should also offer the resolving action per rule 30.

---

## TRADE-OFFS AND DISAGREEMENTS

**1. Thousands separator: comma (AF) vs space (CLDR/ISO/ГОСТ).** The UK Analysis Function tables and charts guidance says "use commas to separate thousands" [S4, S6]. That is an English-locale rule and it is wrong for this product: CLDR/ICU gives U+00A0 for `uz-Cyrl-UZ` and `ru-RU`, and a comma in these locales reads as a decimal point [S13, S14]. **Recommendation: follow CLDR. Take the AF documents for their structural rules (alignment, ordering, footnotes) and never for their locale rules.**

**2. Space before the percent sign in Russian.** ICU renders `ru-RU` percent as `66,9 %` (space before the sign); ONS house style and the current codebase both use `66,9%`. Two separate formatters for one number is a maintenance trap and looks like a bug in side-by-side language screenshots. **Recommendation: keep the no-space form in both languages, and record the deliberate deviation from CLDR in a comment in `lib/format.ts`.** The cost is a minor typographic-convention violation; the benefit is one formatter and identical layout across the ЎЗ/РУ toggle.

**3. Two effective digits (rules 1–2) vs. the ~1 pp national spread.** Ehrenberg/ONS rounding would flatten the connection-rate ranking into a wall of identical numbers, because the real spread between regions is about one percentage point. Rounding to whole percent would make the ranking look arbitrary; keeping one decimal implies precision the daily snapshot may not have. **Recommendation: for connection rate specifically, keep one decimal in tables and rankings but show whole percent in the tiles and on the map, and state the spread explicitly in the key ("енг паст 93,4% — енг юқори 94,6%"). Do not solve this by adding a second decimal.**

**4. Denominator suppression (rules 12–13) vs. completeness of the regional table.** Republic-level and small groupings can have a `total` under 20; suppressing their percentage puts a hole in an otherwise uniform column, and leadership dislikes holes. **Recommendation: suppress anyway, and render `n / N` in the cell rather than a blank.** A visible `3 / 7` is more informative than `42,9%` and does not read as missing data. If the ЖАМИ row must stay numeric, it always will — it aggregates a large denominator.

**5. Headline-as-finding titles (rule 25) vs. server-rendered, data-driven pages.** The AF two-title pattern assumes a human writes the headline for a fixed publication. Here the data changes daily and the panel titles are static i18n strings — a hardcoded "Уланиш даражаси ошди" becomes a lie the day it falls. **Recommendation: make the finding a computed subtitle or annotation (a function in `uz.ts` taking the value, like the existing `region.rankOf`), and keep the static string descriptive.** Do not hand-write findings into i18n constants. Where the finding is genuinely stable — "Уланмаган ташкилотларнинг X% и учта ҳудудда" — compute it.

**6. Comparator on every tile (rule 16) vs. what the data can actually supply.** Some datasets in this repo are single snapshots with no prior period stored, and there is no official target for several metrics. Inventing a target or a "vs last month" would violate the project's data-honesty rule outright. **Recommendation: where a prior snapshot exists (the completion/connection trend does), use it; where a decree target exists (100% connection by 15.08, 100% completion by 15.09), use it; where neither exists, use rank-within-17-regions, which is always computable — and where even that is meaningless, ship the tile with no comparator rather than a fabricated one.**

**7. Counting animations (`AnimatedNumber`) vs. reading precision.** NN/g's error and empty-state work does not address this and I found no direct study; **UNVERIFIED** whether count-up animation harms comprehension of a KPI. What is defensible from sources here is narrower: the animated value must be tabular (rule 9, [S12]) or it jitters, and motion must respect `prefers-reduced-motion`, which the component already does. **Recommendation: keep the animation, but cap it at ~600 ms and never animate a projected or caveated figure — motion reads as confidence, and rule 21 says a projection must not look like a measurement.**

**8. Footnote avoidance (rule 32, [S4]) vs. this product's dense source notes.** AF says avoid footnotes; this dashboard's source notes (`uz.ts:398`, `:519`, `:521`) are long and genuinely necessary — they document real data traps in the ministry's own files. **Recommendation: keep them, but promote them out of footnote position into a labelled "Манба ва усул" block directly beneath the panel, per rule 23.** The AF objection is to markers cluttering data cells and to burying warnings, not to documenting method.
