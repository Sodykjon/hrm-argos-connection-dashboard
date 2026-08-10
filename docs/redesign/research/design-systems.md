# Government and enterprise design-system practice

Research brief for the HRM ARGOS redesign (`redesign/clarity`).
Web access was available. Every rule below carries a source reference in brackets. Where a rule is my extension rather than a quotation, it says so in the justification — nothing here is attributed to a system that did not say it.

Two systems named in the brief could not be retrieved as primary text: **atlassian.design** returned HTTP 404 to every component-documentation URL tried (`/components/table/usage`, `/components/metric/examples`) and its docs are not published as fetchable markdown; **m3.material.io** is client-rendered and returns only a page title to a fetcher. For Material 3 I therefore used the published token source (`_md-sys-typescale.scss` in `material-components/material-web`), which is the same data the docs render. **No rule below rests on Atlassian**, and any Atlassian claim you may have expected is absent rather than invented.

Carbon's public docs are Gatsby-rendered and unfetchable; its *source* MDX is public on GitHub and is what I read. URLs below give the human page plus, where relevant, the raw file.

---

## SOURCES

**IBM Carbon Design System** (source MDX: `github.com/carbon-design-system/carbon-website/tree/main/src/pages`)

1. *Data visualization — Axes and labels*. https://carbondesignsystem.com/data-visualization/axes-and-labels/ · raw: `src/pages/data-visualization/axes-and-labels/index.mdx`
2. *Data visualization — Chart anatomy*. https://carbondesignsystem.com/data-visualization/chart-anatomy/ · raw: `src/pages/data-visualization/chart-anatomy/index.mdx`
3. *Data visualization — Legends*. https://carbondesignsystem.com/data-visualization/legends/ · raw: `src/pages/data-visualization/legends/index.mdx`
4. *Data visualization — Color palettes*. https://carbondesignsystem.com/data-visualization/color-palettes/ · raw: `src/pages/data-visualization/color-palettes/index.mdx`
5. *Data visualization — Dashboards*. https://carbondesignsystem.com/data-visualization/dashboards/ · raw: `src/pages/data-visualization/dashboards/index.mdx`
6. *Components — Data table, Usage*. https://carbondesignsystem.com/components/data-table/usage/ · raw: `src/pages/components/data-table/usage.mdx`
7. *Components — Data table, Style*. https://carbondesignsystem.com/components/data-table/style/ · raw: `src/pages/components/data-table/style.mdx`
8. *Patterns — Empty states*. https://carbondesignsystem.com/patterns/empty-states-pattern/ · raw: `src/pages/patterns/empty-states-pattern/index.mdx`
9. *Patterns — Loading*. https://carbondesignsystem.com/patterns/loading-pattern/ · raw: `src/pages/patterns/loading-pattern/index.mdx`
10. *Patterns — Status indicators*. https://carbondesignsystem.com/patterns/status-indicator-pattern/ · raw: `src/pages/patterns/status-indicator-pattern/index.mdx`
11. *Patterns — Overflow content*. https://carbondesignsystem.com/patterns/overflow-content/ · raw: `src/pages/patterns/overflow-content/index.mdx`
12. *Patterns — Notifications*. https://carbondesignsystem.com/patterns/notification-pattern/ · raw: `src/pages/patterns/notification-pattern/index.mdx`
13. *Elements — Spacing*. https://carbondesignsystem.com/elements/spacing/overview/ · raw: `src/pages/elements/spacing/overview.mdx`
14. *Elements — Typography, Type sets*. https://carbondesignsystem.com/elements/typography/type-sets/ · raw: `src/pages/elements/typography/type-sets.mdx`

**Shopify Polaris** (source MDX: `github.com/Shopify/polaris/tree/main/polaris.shopify.com/content`)

15. *Components — Data table*. `content/components/tables/data-table.mdx`
16. *Components — Index table*. `content/components/tables/index-table.mdx`
17. *Design — Data visualizations*. `content/design/data-visualizations.mdx`
18. *Design — Using color*. `content/design/colors/using-color.mdx`
19. *Design — Layout: Density*. `content/design/layout/density.mdx`
20. *Components — Empty state*. `content/components/layout-and-structure/empty-state.mdx`

**GOV.UK**

21. *Design System — Question pages* ("one thing per page"). https://design-system.service.gov.uk/patterns/question-pages/
22. *Design System — Table*. https://design-system.service.gov.uk/components/table/
23. *Design System — Error message*. https://design-system.service.gov.uk/components/error-message/
24. *Design System — Error summary*. https://design-system.service.gov.uk/components/error-summary/
25. *Design System — Colour*. https://design-system.service.gov.uk/styles/colour/
26. *Content guidance — Use clear language*. https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/
27. *Content guidance — Create a clear structure*. https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-structure/
28. *A to Z style guide*. https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/
29. *Service Manual — Making your service look like GOV.UK*. https://www.gov.uk/service-manual/design/making-your-service-look-like-govuk
30. Tim Paul, *One thing per page*, GDS Design Notes, 3 July 2015 (incl. the author's comment that no quantitative data exists). https://designnotes.blog.gov.uk/2015/07/03/one-thing-per-page/

**U.S. Web Design System**

31. *Design principles*. https://designsystem.digital.gov/design-principles/
32. *Components — Table*. https://designsystem.digital.gov/components/table/
33. *Components — Typography*. https://designsystem.digital.gov/components/typography/

**Material Design 3**

34. Type-scale token values, `tokens/versions/v0_192/_md-sys-typescale.scss`, `material-components/material-web`. https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-typescale.scss

**This repository**

35. Repo primary source, read 10.08.2026: full `app/` + `components/` + `lib/` file list, `app/globals.css`, `data/`, `docs/redesign/`.

---

## RULES

Each rule is written so a reviewer can hold a screenshot next to it and say pass or fail.

### Page structure

**1. Write each route's `<h1>` as the single question that route answers; if the honest `<h1>` needs the word "and", split the route.**
GOV.UK's question-page pattern requires that the heading "relate specifically to the information being asked for on the current page, not any higher-level section," and one-thing-per-page exists so users "focus on the specific question and its answer." [21][30]

**2. No two routes in the product may render the same `<h1>` string.**
GOV.UK states plainly: "Do not reuse the same heading across multiple pages." Duplicate headings are the observable symptom of a route that has not decided what it is for. [21]

**3. Place the page's single most important figure in the top-left region of the main column, and give it both the largest type size and the highest text contrast on the page.**
Carbon's dashboard guidance: "The most important data should have the highest contrast and occupy the largest area," following the F-shaped reading pattern. This is checkable by measuring two numbers on a screenshot. [5]

**4. Show no more than six colour-coded status indicators in a single viewport; anything beyond that renders as plain text.**
Carbon: "having more than five or six indicators can overwhelm users and make it harder for them to focus," and "Avoid using status indicators when no user action is required… Instead, use plain text." [10]

**5. Give the primary data table of a page more horizontal space than any other element on that page, and never place a table inside a container narrow enough to force truncation.**
Carbon: "consider giving your data table the most width on the page… Avoid placing data tables inside data tables or smaller containers where the information can feel cramped or needs truncation." [6]

### Plain language for a public-sector audience

**6. Split every sentence longer than 25 words, and every paragraph longer than 5 sentences.**
GOV.UK content guidance states both limits as rules: "Try to split up sentences that are over 25 words long" and "Paragraphs should have no more than 5 sentences each." Both are countable. [26]

**7. Use sentence case for every page title, section heading, chart title, column header, KPI label and button; the only capitals are the first letter and proper nouns.**
GOV.UK: "Always use sentence case, even in page titles and service names." Carbon and Polaris both repeat it for table titles and column titles. [28][6][15]

**8. Expand every abbreviation in full the first time it appears on a page, and use none at all inside chart legends, axis labels or chart titles.**
GOV.UK: "The first time you use an abbreviation on a page, explain it in full." Carbon adds specifically: "Use clear language and avoid acronyms in legends. This also applies to titles and axis labels." [28][3]

**9. Put the point in the first five words of every heading, card label and list item.**
GOV.UK requires headings to be "frontloaded — put the most important information first," because "most people will only read 20 to 28% of text on a webpage." [27]

**10. Write every error message as "what happened + what to do", and ban these words from user-facing copy: "error", "invalid", "valid", "failed", "please", "sorry", "oops", and any error code.**
GOV.UK's error-message rules forbid technical jargon, "'please' because it implies a choice", "'sorry' because it does not help fix the problem", "'valid' and 'invalid' because they do not add anything", and humorous language like "oops". [23]

**11. Label every action control as verb + noun ("Ҳисоботни юклаб олиш"), never a bare noun and never a bare verb, except for Save / Close / Cancel / OK.**
Polaris: "buttons should always lead with a strong verb… use the {verb}+{noun} format on buttons except in the case of common actions like Save, Close, Cancel, or OK." [20]

**12. Write numbers as numerals with a thousands separator, put `%` directly against the numeral, and express every range with "to" rather than a hyphen or dash.**
GOV.UK style: numerals for numbers, commas above 999, "Always use % with a number," and "Use '500 to 900' and not '500-900' (except in tables)." [28]

### Data tables

**13. Right-align every numeric column and its header; left-align every text column and its header; centre-align nothing.**
Polaris states this as a closed list — "Numerical = Right aligned / Textual data = Left aligned / Align headers with their related data / Don't center align" — and GOV.UK repeats it: "When comparing columns of numbers, align the numbers to the right in table cells." [15][22]

**14. Put the unit or currency symbol in the column header and remove it from every cell in that column.**
Polaris: headers should "Include units of measurement symbols so they aren't repeated throughout the columns"; column content should "Not include units of measurement symbols (put those symbols in the headers)." Its example is `Temperature °C` versus `Temperature`. [15]

**15. Render every cell in a numeric column with the same number of decimal places.**
Polaris: "Keep decimals consistent. For example, don't use 3 decimals in one row and 2 in others." A mixed column is a visual lie about precision. [15]

**16. Wrap the identifying (first) column to at most two lines with a `title` tooltip; never end-truncate it with an ellipsis.**
Polaris: "Wrap instead of truncate content. This is because if row titles start with the same word, they'll all appear the same when truncated." Carbon permits truncation of long names only with a browser tooltip on hover, and forbids it outright "on page headers, titles, labels, error messages, validation messages, or notifications." [15][11][6]

**17. Use one row height for the header row and every body row of the same table, and one density setting across every table in the product.**
Carbon: "The column header row should always match the row size of the table" and shows this as an explicit do/don't. Polaris warns against mixing densities: "Suddenly change density… Always offer the most condensed option possible instead." Carbon's row heights are xs 24px, sm 32px, md 40px, lg 48px, xl 64px — xl only when rows are expected to hold two lines. [6][7][19]

**18. Separate rows with exactly one device — hairline borders or zebra fill — and use the same one in every table on the site.**
Carbon's default row style carries `border-bottom: $border-subtle`, with `$layer-accent` zebra as an *optional* modifier; USWDS offers striping as a variant that "can improve readability"; GOV.UK ships hairlines only. All three treat it as one choice, not two stacked. See Trade-offs for which to pick here. [7][32][22]

**19. Give every table a visible caption that states what the rows have in common, plus the row count and the sort currently applied.**
GOV.UK: "Use the `<caption>` element to describe a table in the same way you would use a heading. A caption helps users find, navigate and understand tables." Carbon: "The table title should make it clear to the user what the data has in common and what purpose it serves in the UI." The row-count and sort part is my extension, made testable because both systems require the caption to explain the data and neither sort nor count is otherwise recoverable from a screenshot. [22][6]

**20. Sort every ranked list and table by the metric it ranks, worst value first, and never alphabetically by default.**
This is an extension, not a quotation. It follows directly from Carbon's dashboard rule to "Prioritize data by importance, then create a clear visual hierarchy" — an alphabetical default puts an accident of orthography at the top of the hierarchy. Polaris supports it indirectly by requiring sort controls "especially if different merchant tasks benefit from different sort orders." Testable: the first data row must be the worst performer. [5][16]

**21. If a table scrolls horizontally at 1280px, freeze the identifying first column; if it holds more than 50 rows, paginate it and make the header sticky.**
Polaris fixes first columns "when the table contains many columns and it would benefit the merchant to see a set number of columns when scrolling to the right", and paginates "when the current list contains more than 50 items." USWDS: "Sticky table headers keep tabular data in context by sticking table headers to the top of the page as the user scrolls." [15][16][32]

**22. Use `<table>` only for tabular data, with `<th scope="col">` / `<th scope="row">` — never for page layout, and never as a list of links to detail pages.**
GOV.UK: "Never use the table component to layout content on a page. Instead, use the grid system," plus the `scope` requirement. Polaris routes actionable link lists away from tables entirely: a data table is "Not to be used for an actionable list of items that link to details pages." [22][15][32]

### KPI / metric cards

**23. Put exactly one number on a KPI card, with one short label naming its unit, and at most one comparison value; move everything else off the card.**
Carbon defines the KPI/big-number element as "a number with a single word description," e.g. "15,250 browsers", "$1.3M revenue", "Total 450". Carbon's dashboard guidance adds "Limit the number of metrics… strip away anything that could distract a user." [2][5]

**24. Render every delta or trend with an explicit `+`/`−` sign or a directional caret or arrow, in addition to any colour.**
Carbon is unambiguous about differential indicators: they "must have either a '+' or '-' sign, a caret, or an arrow icon to indicate positive or negative values." Colour alone fails. [10]

**25. Encode every status with at least three of: symbol, shape, colour, text label.**
Carbon: "There are four basic elements that comprise Carbon status indicators… And for WCAG compliance, at least three of these elements must be present." A coloured dot with no label is two at best. [10]

### Empty, loading and error states

**26. Design three distinct states for every data region — "no data yet", "loaded and the value is genuinely zero", and "could not load" — with three different messages; never let one stand in for another.**
Carbon separates no-data, user-action and error-management empty states with different goals and different levels of detail. Conflating them is the single most common way a dashboard reports a broken pipeline as a real zero. [8]

**27. Give every empty state a title written as a positive statement, a body sentence naming the next action, at most one primary action, and left-aligned block layout.**
Carbon's anatomy requires title ("Where possible, write this as a positive statement"), body ("Explain clearly the next action"), and states "Empty state elements should be left-aligned as a block." Polaris: "Use only one primary call-to-action button." [8][20]

**28. Use skeletons only for containers and data components (tables, cards, tiles, charts); never skeleton a modal, toast, dropdown, overflow menu, button or input.**
Carbon: "Only use skeleton states on container-based components like tiles and structured lists or data-based components like data tables and cards… Never represent toast notifications, overflow menus, dropdown items, modals, and loaders with skeleton states." [9]

**29. Show a page-level error summary at the top of `<main>`, above the `<h1>`, whenever anything on the page failed to load — even a single failure — and prefix the document `<title>` accordingly.**
GOV.UK: "Put the error summary at the top of the `main` container… above the `<h1>`," "Always show an error summary when there is a validation error, even if there's only one," and add an error prefix to the page title. [24]

### Charts

**30. Start the numeric axis at zero for every bar, column, stacked and area chart; crop it only on line and scatter charts.**
Carbon: "Always start numerical axes at zero for part-to-whole and comparisons charts, such as bar and area chart. Truncating the Y axis can distort the perception," while "Line charts and scatter plots are less sensitive to this distortion." [1]

**31. Never draw a line across a period with no data; break the series and label both the start and the end of the gap.**
Carbon: "Never interpolate between periods when data is unavailable. Always label both the start and end point during which data is not available." This is the charting form of the data-honesty rule. [1]

**32. Keep axis tick increments constant across a whole axis; if the range must be compressed, draw an explicit axis break rather than a variable tick.**
Carbon: "Never change axis ticks increments to accommodate data availability. If any form of axis compression is required, use the provided axis break styling." [1]

**33. Remove the legend from any chart with a single data series, and label series directly on the plot whenever there is room.**
Carbon: "When possible, avoid using a legend and label data representations directly… Your chart doesn't need a legend if it only presents one data category." [3]

**34. Paint every bar of a single-series bar or column chart in the same colour, and assign each named series the same colour on every chart in the product.**
Polaris: "Use one color for all bars… Don't use multiple colors for the bars." Carbon: "Always use consistent colors for each data set within a dashboard." Both are directly checkable across two screenshots. [17][5]

**35. Apply the categorical palette strictly in its defined order, and never substitute a gradient for a sequential scale.**
Carbon: "The colors of this palette should be applied in sequence strictly as described below," and "Gradients should not be used to represent any meaningful progression or divergence. Never use a gradient in place of a sequential palette." [4]

**36. Place every legend in the same position relative to its plot on every chart of the product; for map overlays, give the legend an 80% opaque background.**
Carbon: "All charts should use the same layout and spacing, and have legends in the same position relative to the charting area," and for geospatial overlays, "the legend has a background opacity of 80% of the chart's background color." [5][3]

### Colour discipline

**37. Reserve red, orange, yellow and green for status only; if a red pixel on the screen does not mean "bad", delete it or recolour it.**
Carbon's alert palette is defined by meaning: "red represents danger or error; orange represents a serious warning; yellow represents a regular warning, and green represents normal or success." GOV.UK enforces the same discipline structurally: "Only use the variables in the context they're designed for," with green "for success messages", red "for error messages", and yellow "Only… to indicate which element is focused on." [4][25]

**38. Use the focus colour for focus and nothing else, on any element.**
GOV.UK: yellow `#ffdd00` — "Only use this colour to indicate which element is focused on." A focus colour that also decorates a card stops being a focus signal. [25]

**39. When several statuses are rolled up into one indicator, paint the roll-up with the highest-attention colour among its children.**
Carbon: "When multiple statuses are consolidated, use the highest-attention color to represent the group. For example, if the statuses of underlying components are green, yellow, and red, the consolidated indicator should be red." [10]

### Typography and spacing

**40. Draw every margin, padding and gap from a single scale of multiples of 2, 4 and 8 px; any value off the scale is a defect.**
Carbon's spacing scale is exactly this — 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160 px — and it "complements the 2x Grid and typography scale by using multiples of two, four, and eight." [13]

**41. Set running body text at an effective 16px minimum and constrain its measure to 45–90 characters, targeting 66.**
USWDS: "Use at least an effective size of 16px", with measure tokens spanning "45–90 characters" and 66 as the target for long text. Note Carbon's *productive* set uses a 14px base for dense product UI — see Trade-offs. [33][14]

**42. Use a fixed (non-fluid) heading scale for any type inside a card or container.**
Carbon: "The productive type set uses fixed headings. Product pages have a higher density of information housed inside containers for space efficiency, and in these situations fixed type styles are a must," and explicitly, "Do not use these [fluid] styles inside a container." [14]

**43. Build the type scale from a small closed set of named roles with fixed size/line-height/weight triples, and use no size that is not one of them.**
Material 3 ships exactly 15 roles with hard values — e.g. `body-medium` 0.875rem/1.25rem regular, `title-medium` 1rem/1.5rem medium, `label-small` 0.6875rem/1rem medium, `display-large` 3.5625rem/4rem regular. Carbon does the same via type tokens. The testable form: every `font-size` in the stylesheet resolves to a named token. [34][14]

---

## APPLIED TO THIS PRODUCT

Based on the repo file list (35 route/component/lib files under `app/` and `components/`, read 10.08.2026):

- **`app/page.tsx` + `components/OverviewHero.tsx`, `NationalBoard.tsx`, `NationalBar.tsx`, `AttentionStrip.tsx`, `StatTile.tsx`** — Rules 1–4, 23–25 bite hardest here. The overview currently carries a hero, a national board, a bar, an attention strip and stat tiles; the metric-count cap (4) and the one-number-per-card rule (23) will force a decision about which single figure is the page's answer and which move to `/toldirilish`, `/tarkib`, `/vakansiya`.
- **`components/completion/CompletionTable.tsx`, `CompletionRegionTable.tsx`, `components/OrgTable.tsx`, `ConnectionRegionTable.tsx`** — Rules 13–22. These are the tables a minister actually reads: numeric right-alignment, `%` in the header not the cell, consistent decimals, worst-first default sort, a caption naming row count and sort, frozen first column for organisation names, and wrapping rather than truncating those names (ARGOS organisation names routinely exceed any sane column width).
- **`components/tarkib/GapsTable.tsx`, `CatsTable.tsx`, `DistrictTable.tsx`, `TarkibTable.tsx`, `SpecExplorer.tsx`, `components/vakansiya/VakansiyaTable.tsx`, `components/pension/PensionTable.tsx`** — Rules 17–21. Six independent table implementations across four feature folders is the density/row-height consistency risk that rule 17 exists to catch; audit all seven against one row height and one row-separation device.
- **`components/Chart.tsx` + `lib/echarts.ts`** — Rules 30–36 belong in the shared wrapper, not in each call site. Zero baseline for bar/column series, `connectNulls: false` plus explicit gap labelling, one fixed legend position, single-colour single-series bars, and a locked categorical sequence should be enforced in `lib/echarts.ts` so no page can opt out.
- **`components/UzMap.tsx`, `completion/CompletionMap.tsx`, `pension/PensionMap.tsx`, `tarkib/TarkibMap.tsx`, `vakansiya/VakansiyaMap.tsx`** — Rules 35–36 and the existing house rule about the choropleth key. Four maps share one geography; they must share one sequential ramp construction and one legend treatment (80% opaque overlay), and the key stating the ramp endpoints stays.
- **`app/globals.css` (`@theme`)** — Rules 37–38, 40, 43. The token set already separates status (`--color-ul`, `--color-un`, `--color-warn`, `--color-goal`, `--color-och`) from brand (`--color-sov`), which is the right shape; the violations to hunt are decorative uses of status colour — notably `.glow-ul` / `.glow-un` text-shadows — and any `font-size` or spacing value in components that is not a token.
- **`lib/i18n/uz.ts` + `lib/i18n/ru.ts`** — Rules 6–12 are enforceable here and nowhere else, because this file is the source of truth for every string. A test over `UZ`/`RU` can assert: no string exceeds 25 words; no button label is a bare noun; no string contains the banned error vocabulary; every metric label names its unit. This is the cheapest high-yield check in the whole redesign.
- **`components/StatusPill.tsx`, `ReadinessRing.tsx`, `LiveStatus.tsx`, `LiveFeed.tsx`** — Rule 25 (three of four encodings) and rule 4 (six-indicator cap). A pill or ring that carries colour + text is at two; add a shape or symbol, or accept that it fails.
- **`app/not-found.tsx`, `app/api/*/route.ts` consumers, `components/completion/CompletionBoard.tsx`** — Rules 26–29. The site reads fresh per request from Upstash Redis KV, so "KV unreachable" is a real, reachable state that must not render as 0%. Three states, three messages, error summary above the `<h1>`.
- **`components/pension/PensionForecast.tsx`, `components/completion/CompletionTrend.tsx`, `components/TrendChart.tsx`, `components/motion/AnimatedNumber.tsx`** — Rules 31–32 plus the repo's data-honesty rule. Any interpolated or projected segment must be visually broken from observed data and labelled; an animated count-up must never make a modelled figure look measured.

---

## TRADE-OFFS AND DISAGREEMENTS

**1. "One thing per page" versus a leadership dashboard that exists to answer three questions.**
GOV.UK's own evidence for one-thing-per-page is thin: the author of the original post conceded in the comments, "I wish we had some easy-to-share quant data on this as well, but I'm not aware of any" [30], and the pattern page itself allows grouping "particularly for internal government services requiring quick task switching" [21] — which describes a minister opening a dashboard in a meeting exactly. **Recommendation:** apply rule 1 strictly to `/toldirilish`, `/tarkib`, `/pensiya`, `/vakansiya`, `/ulanmaganlar`, `/trend` and every `[region]` route; treat `app/page.tsx` as the licensed exception — a router whose job is to route, carrying one headline figure per question and a link, not a fourth analysis.

**2. Zebra striping versus hairlines — the authorities genuinely disagree.**
USWDS endorses striping ("can improve readability by visually grouping row content") [32]; GOV.UK ships hairline-separated tables with no striping option [22]; Carbon makes hairlines the default and zebra an opt-in modifier [7]. **Recommendation:** hairlines, not zebra, for this product. On the dark `--color-paper`/`--color-surface` palette a zebra stripe subtle enough to be tasteful is invisible on a projector, and one strong enough to be visible reads as a selected row. Rule 18 is satisfied either way; pick hairlines and enforce it.

**3. No system in this set states a maximum column count. Carbon states a minimum.**
Carbon: "Tables require three or more columns" [7]. Polaris says only "Minimize clutter by only including values that supports the data's purpose" [15]. If an implementer asks "how many columns is too many", the honest answer is that none of the six systems answers it. **Recommendation:** adopt an operational test instead of a number — every column must be either (a) the row identifier, (b) the metric named in the page's `<h1>` question, or (c) a figure the reader needs to check that metric (its numerator or denominator). Anything else moves to the region detail route. This also fixes rule 22's tension with our natural two-column region tables (region, %): adding the count that makes the percentage checkable satisfies Carbon's three-column minimum *and* the repo's data-honesty rule at the same time.

**4. USWDS's 16px body minimum versus Carbon's 14px productive base.**
USWDS is a public-information system and mandates 16px [33]; Carbon's productive type set is 14px precisely because product pages are dense [14]. This product is both — a government-facing information surface *and* a dense operations tool. **Recommendation:** 16px for prose, labels and anything a minister reads once; 14px permitted only inside data-table cells and chart tick labels, where the reader is scanning a column rather than reading a line. Do not repeat the mistake recorded for `ssv-hrm-platform`, where a 14px rem base made every specified pixel value unreachable — keep the rem base at 16 and set 14px explicitly where it is wanted.

**5. GOV.UK's 25-word sentences and the "reading age 9" target are English-language metrics.**
Uzbek is agglutinative; a single Uzbek Cyrillic word can carry what English needs four words for, so a 25-word Uzbek sentence is substantially longer than a 25-word English one, and English readability formulas (Flesch, etc.) return meaningless numbers for Cyrillic Uzbek. **Recommendation:** keep rule 6 as a lint threshold because a threshold that is slightly wrong still catches the runaway sentences, but never report a "reading age" figure for `uz.ts`, and have a native reader review the RU/UZ strings. Mark any claim about Uzbek readability as unverified — I found no authority for it.

**6. Carbon's "single word description" for a KPI is unattainable in Uzbek Cyrillic.**
"Тўлдирилиш даражаси" is already two words before any unit. **Recommendation:** relax rule 23 to "one label of at most five words, containing no verb and no clause". The intent — that a KPI card carries a number and a name, not a sentence — survives; the word count does not.

**7. Polaris's bar-chart limits collide with a fixed 17-region geography.**
Polaris says don't use a horizontal bar chart "when the number of data points can exceed 6. In this case, use a table" [17], and requires bar width ≈ 2× the gap. Uzbekistan has 17 regions and that number is not negotiable; a 17-row table is also the correct artefact, but it is not a comparator you can read across a meeting room. **Recommendation:** override Polaris here. Keep the 17-bar horizontal chart (horizontal, so the region labels are readable and the bar-to-gap ratio is achievable in vertical space), sort it worst-first per rule 20, and offer the table alongside it rather than instead of it. Record this as a deliberate deviation, which is exactly what GOV.UK's service manual asks teams to do when a standard pattern does not meet the need [29].

**8. The current visual language versus the colour-discipline rules.**
`app/globals.css` paints radial aurora gradients, glass panels with `backdrop-filter`, and `text-shadow` glows keyed to the status colours (`.glow-ul`, `.glow-un`). Rule 37 forbids status colour used decoratively, and Carbon's layering model assumes flat, opaque surfaces so that contrast is computable. Rule 35 also forbids gradients standing in for meaning. **Recommendation:** keep the dark theme — it is a defensible choice for a room with a projector and it is what the audience has already seen — but retire the glows and the aurora. A green glow around a good number is status colour spent on decoration, and the peer accessibility brief in this same folder already shows the `.card` gradient breaks the contrast maths for `--color-ink-faint`. Flat surfaces make both problems go away at once.
