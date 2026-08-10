# Accessibility and legibility for dense numeric interfaces

Research brief for the HRM ARGOS redesign (`redesign/clarity`).
Web access was available; every claim below is sourced. Claims I could not source are marked **UNVERIFIED**.
Scope: the non-negotiable floor. Anything here that the redesign violates is a defect, not a taste disagreement.

Contrast figures quoted for this product's own palette were computed from `app/globals.css` using the WCAG 2.x relative-luminance formula (script: scratchpad, sRGB, no antialiasing correction). They are reproducible, not estimates.

---

## SOURCES

1. W3C, *Web Content Accessibility Guidelines (WCAG) 2.2* (W3C Recommendation) — normative text of all success criteria. https://www.w3.org/TR/WCAG22/
2. W3C, *Understanding SC 2.5.8 Target Size (Minimum)* — 24×24 CSS px rule, spacing exception, inline/essential exceptions. https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
3. W3C, *Understanding SC 1.4.10 Reflow* — 320 CSS px / 400% zoom at 1280px, and the explicit data-table exception. https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
4. W3C, *Understanding SC 1.4.13 Content on Hover or Focus* — dismissible / hoverable / persistent. https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html
5. W3C WAI, *Tables Tutorial* — `<th>` vs `<td>`, `scope`, `headers`/`id`, captions, "tables are not for layout". https://www.w3.org/WAI/tutorials/tables/
6. Highcharts, *10 Guidelines for DataViz Accessibility* — text summary, accessible data table, 3:1 non-text / 4.5:1 text, patterns and dash styles, keyboard operability, `prefers-reduced-motion`. https://www.highcharts.com/blog/article/10-guidelines-for-dataviz-accessibility/
7. Highcharts, *Accessibility module* documentation — what a production-grade accessible chart layer actually provides (text description, keyboard navigation, ARIA on chart elements, data-table export). https://www.highcharts.com/docs/accessibility/accessibility-module
8. Nielsen Norman Group, *Dark Mode vs. Light Mode: Which Is Better?* — synthesis of Piepenbrock et al. (2013), Dobres et al. (MIT AgeLab, 2017), Legge (1985), Aleman et al. (2018), plus NN/g's own recommendation. https://www.nngroup.com/articles/dark-mode/
9. *Dark Mode or Light Mode? Exploring the Impact of Contrast Polarity on Visualization Performance Between Age Groups* (arXiv 2409.10841) — 134 participants, bar/line/scatter, two tasks, younger adults vs 60+. https://arxiv.org/html/2409.10841v1
10. Type.today, *Cyrillic on Google Fonts: Humanist Sans* — expert review series on Cyrillic-specific legibility failures (letterform homogeneity, apertures, x-height, spacing holes, Лл/Дд contrast distribution). https://type.today/en/journal/humanist
11. Google Fonts specimen + Paratype background for *Golos Text* (Korolkova & Kuzmin, 2019; commissioned for state and social-service websites; 30+ Cyrillic-based minority languages). https://fonts.google.com/specimen/Golos+Text
12. Okabe & Ito, *Color Universal Design* qualitative 8-colour palette (popularised by Wong, *Nature Methods*, 2011) — de-facto standard for colour-vision-deficiency-safe categorical encoding; explicitly **not** a sequential ramp. https://easystats.github.io/see/reference/scale_color_okabeito.html
13. Apache ECharts 5 release notes — built-in accessibility features: auto-generated DOM description, `decal` patterns for non-colour series differentiation, high-contrast theme. https://echarts.apache.org/handbook/en/basics/release-note/v5-feature/
14. Deque, *How to make interactive charts accessible*. https://www.deque.com/blog/how-to-make-interactive-charts-accessible/
15. The A11Y Collective, *The Ultimate Checklist for Accessible Data Visualisations*. https://www.a11y-collective.com/blog/accessible-charts/
16. Repo primary source: `app/globals.css`, `components/Chart.tsx`, `components/UzMap.tsx`, `lib/echarts.ts`, `components/*Table.tsx` (read directly, 10.08.2026).

---

## RULES

### A. Contrast — text

**1. Every string rendered at under 18.66px regular or 14px bold must measure ≥ 4.5:1 against the colour actually painted behind it, including gradient and glass surfaces at their lightest point.**
WCAG 2.2 SC 1.4.3 (AA) sets 4.5:1 for normal text and 3:1 only for large text [1]. Measuring against the token `--color-paper` is not enough here because `.card` paints a translucent gradient on top of it — the effective background is lighter, so the ratio is lower than the token pair suggests. In this repo `--color-ink-faint` (#7086a4) measures 5.03:1 on `--color-paper` but only **3.85:1 on the `.card` gradient top stop (#152a4a)** — a failure wherever faint ink sits on a card. [1][16]

**2. Never use a colour lighter than #a7bad6 (`--color-ink-soft`) for any number, unit, label or footnote that a reader is expected to act on; reserve `--color-ink-faint` exclusively for decorative rules and disabled states that duplicate an available text label.**
`--color-ink-soft` clears 4.5:1 on all three surfaces (9.50 / 8.28 / 7.28); `--color-ink-faint` clears it on none of them reliably. A three-step ink ramp where the third step is unreadable is a two-step ramp with a bug. [1][16]

**3. Status colours used as *text* must be re-measured on the surface they sit on and swapped for a lighter tint if below 4.5:1; status colours used only as *fills or dots* need 3:1.**
SC 1.4.3 governs text; SC 1.4.11 Non-text Contrast (AA) governs "graphical objects required to understand the content" at 3:1 [1]. Here `--color-och` (#7488a6) is 3.98:1 on card — fine as a dot, failing as a word. `--color-un` (#ff5a63) is 4.72:1 on card — passing, but with no margin, so any darkening of the card breaks it. [1][16]

**4. Delete `text-shadow` glow from any element containing digits or letters.**
The `.glow-ul / .glow-un / .glow-sov / .glow-goal` utilities halo glyph edges, which is precisely the halation artefact that degrades small-text legibility on dark backgrounds for readers with astigmatism [8]. Glow also makes the rendered contrast unmeasurable by any automated checker, so the number can no longer be proven compliant. [8][16]

**5. Do not paint text with a gradient fill (`background-clip: text`).**
`.text-grad` and `.text-grad-ul` give a single glyph two different luminances top to bottom, so there is no single contrast ratio to test and the bottom of the glyph is always the weakest point; SC 1.4.3 requires the presentation of the text to meet the ratio, not its brightest part [1]. Testable: no rule in the stylesheet may combine `background-clip: text` with `color: transparent`. [1][16]

### B. Contrast — non-text, and the colour-only prohibition

**6. Every chart element a reader must perceive to read the chart — bar fills, line strokes, map region fills, the boundaries between adjacent map regions, legend swatches, axis lines that carry a threshold — must measure ≥ 3:1 against its own background and ≥ 3:1 against any adjacent element of a different meaning.**
SC 1.4.11 (AA) [1], restated for charts by Highcharts guideline 3 [6]. `--color-line` (#223b5e) measures **1.44:1 on `--color-surface`** — usable as a decorative table rule (WCAG exempts table borders when the structure is understood without them) but *not* usable as a chart gridline that a reader is meant to read a value against. [1][6][16]

**7. Encode every categorical or status distinction with a second, non-colour channel — a shape, a decal/hatch pattern, a dash style, a direct text label, or an icon — and make that second channel visible in the legend as well as in the mark.**
SC 1.4.1 Use of Color (Level A): colour must not be the only visual means of conveying information [1]. Highcharts guideline 4 names the acceptable substitutes; ECharts ships `aria.decal` for exactly this and it is off by default [6][13].

**8. Choose sequential/diverging ramps by luminance, not hue, and verify the ramp is monotonic in luminance; never use a qualitative palette (Okabe-Ito or otherwise) as a low→high scale.**
Okabe-Ito colours are engineered to be maximally *different*, not stepwise ordered; using three of them as low/medium/high is a documented misuse [12]. A luminance-monotonic ramp survives greyscale printing and all three common colour-vision deficiencies.

**9. Label every choropleth with a legend that states its endpoint values numerically, and state the actual spread when the spread is narrow.**
A relative ramp over a 1pp national spread looks like a catastrophe map unless the key says so; the key stating its endpoints is what makes the map honest. Testable: the map component renders both endpoint numbers as text. (Product-specific standing decision, consistent with the "do not rely on colour alone" requirement [1].)

**10. Status must always carry a word, never only a pill colour.**
Ulangan / Ulanmagan / O'chirilgan must each render their Cyrillic label adjacent to or inside the pill; a green dot and a red dot are indistinguishable to a deuteranope and invisible in a printed board pack. SC 1.4.1 [1].

### C. Focus, keyboard and targets

**11. Every element that responds to a click must be reachable by Tab and activatable by Enter/Space, and must be a `<button>`, `<a href>`, or an element with an explicit `role` + key handler — canvas hit-testing does not count.**
SC 2.1.1 Keyboard (Level A) [1]. `components/UzMap.tsx` currently navigates via `chart.on("click", …)` on a canvas-rendered ECharts instance exposed as a single `role="img"` div: the 17 regions are mouse-only. [1][16]

**12. Render a visible focus indicator with ≥ 3:1 contrast against both the focused control and the adjacent background, at least 2 CSS px thick, on every focusable element — and never remove it with `outline: none` without an equivalent replacement.**
SC 2.4.7 Focus Visible (AA) requires the indicator; SC 2.4.13 Focus Appearance (AAA) supplies the testable 2px / 3:1 geometry that is worth adopting as the house floor [1]. Current `:focus-visible { outline: 2px solid var(--color-sov) }` is 7.28:1 on surface and passes — keep it, and audit for local overrides.

**13. No sticky header, sticky table head, footer bar or toast may entirely cover a focused element; scroll-into-view must account for sticky offsets.**
SC 2.4.11 Focus Not Obscured (Minimum), AA [1]. Directly at risk in `CompletionTable.tsx` and `OrgTable.tsx`, both of which use `sticky top-0 z-10` on `<thead>`.

**14. Every pointer target must be ≥ 24×24 CSS px, or else have 24 CSS px of clear spacing measured as non-intersecting 24px-diameter circles centred on each target.**
SC 2.5.8 (AA), with exceptions only for inline targets constrained by line-height, essential presentations, user-agent-controlled sizing, and duplicated controls elsewhere on the page [1][2]. Sort-header click zones, pagination chips, language toggle and map enclave markers are the usual offenders.

**15. Provide a keyboard-operable equivalent for every map and ranked-list interaction: a focusable list of regions in the same order and with the same values as the map, where activating an entry does what clicking the region does.**
SC 2.1.1 [1]; this is also the pattern Highcharts' accessibility module implements as chart keyboard navigation [7]. The equivalent list satisfies the "equivalent control" exception in 2.5.8 [2] and doubles as the chart's data table (rule 18).

**16. Any tooltip or hover card must be dismissible with Escape without moving the pointer, must remain visible while the pointer travels onto it, and must persist until dismissed or the trigger is left.**
SC 1.4.13 (AA), all three conditions [1][4]. ECharts' default `trigger: 'item'` tooltip satisfies none of them out of the box — it vanishes on pointer-out and ignores Escape. [4][16]

**17. Never place information only in a tooltip.**
Anything a minister must read to answer "where is it bad" must exist in the table or on the mark. A hover-only figure is unavailable on touch, to keyboard users, and in print. [1][6]

### D. Tables and charts as data

**18. Every `<table>` must have a `<caption>` naming what the table counts and as of when, and every header cell must be `<th>` with an explicit `scope="col"` or `scope="row"`.**
W3C WAI Tables Tutorial: header cells marked with `<th>`, `scope` to define direction, caption "useful in most situations" [5]; SC 1.3.1 Info and Relationships (A) requires the structure to be programmatically determinable [1]. **Currently zero of the 11 table components in `components/` emit a `<caption>` or a single `scope` attribute.** [5][16]

**19. Every chart must be accompanied by (a) a one-sentence text summary that states the finding, not the chart type, and (b) access to the underlying numbers as a real HTML table — visible, or in a `<details>` disclosure adjacent to the chart.**
Highcharts guidelines 1 and 2 [6]; the accessibility module ships both as first-class features [7]. `aria-label="Ulanish xaritasi"` describes the object, not the data, and is not a text alternative in the SC 1.1.1 sense. [6][7][16]

**20. `aria-label` on a chart container must state the top-line finding and its value ("Ulanish 78,4% — eng past Хоразм 61,2%"), never merely the chart's title.**
A label that repeats the visible heading gives a screen-reader user strictly less than a sighted user has. [6][14][15]

**21. Sort every ranked list and every table by the metric it ranks, worst first; never alphabetically, and never by internal ID.**
The audience opens this dashboard to find where it is bad; an alphabetical list forces them to scan all 17 regions to answer that. Testable: the default sort key of every table equals the metric named in its worst-first column header. (Product rule; consistent with Highcharts guideline 7 "prefer simple, familiar visualisations" [6].)

**22. Do not hide data columns at narrow widths; move them below the row or make the table horizontally scrollable inside its own container instead.**
SC 1.4.10 Reflow explicitly exempts data tables from the no-two-dimensional-scrolling requirement, so horizontal scroll on the table is *permitted*; dropping columns is loss of information, which is not [3]. `CompletionTable.tsx` currently uses `hidden md:table-cell` / `hidden sm:table-cell` on real data columns. [3][16]

**23. Everything except the data table itself must reflow to 320 CSS px wide (1280px at 400% zoom) with no horizontal page scroll: headings, filters, pagination, legends, KPI tiles.**
SC 1.4.10 (AA); the tutorial is explicit that headings, search fields and pagination controls are *not* covered by the table exception [3].

**24. Format every figure with tabular (monospaced) numerals, a consistent decimal count per column, right alignment, and the locale's group separator; never mix "78,4%" and "78.4%" on one screen.**
Digit-width consistency is what lets a reader compare two rows without reading them. The repo already has the `.tnum` utility — the rule is that no numeric cell may omit it. [16]

### E. Motion

**25. Under `prefers-reduced-motion: reduce`, disable — not merely shorten — every looping, autoplaying or attention-seeking animation: marquee, aurora, pulse, blink, shimmer, spinning gradient border, and animated number count-ups.**
Highcharts guideline 9 [6]; SC 2.3.3 Animation from Interactions (AAA) as the ceiling and SC 2.2.2 Pause, Stop, Hide (A) as the floor for anything that auto-moves for more than 5 seconds [1]. The current block sets `animation-duration: 0.001ms` globally, which stops motion but leaves infinite-iteration animations technically running; `.live-dot`, `.blink` and the `.syncing` shimmer are not individually neutralised, and `AnimatedNumber` count-ups are JS-driven and unaffected by CSS at all. [1][6][16]

**26. Any continuously moving element that carries information must have a visible pause control regardless of the media query.**
SC 2.2.2 Pause, Stop, Hide (Level A): auto-moving content lasting more than five seconds needs a mechanism to pause it [1]. `.marquee-track` pauses on hover only — unreachable by keyboard and by touch. [1][16]

### F. Polarity and Cyrillic legibility

**27. For prolonged reading of dense small numerals, default to positive polarity (dark text on a light background); if a dark theme ships, ship it as a user-selectable alternative, not as the only option.**
Piepenbrock et al. (2013) found a positive-polarity advantage across visual-acuity and proofreading tasks that **increased linearly as font size decreased** — i.e. it is largest exactly where this product lives, in 11–13px tabular figures; the proposed mechanism is pupil constriction under higher display luminance producing a sharper retinal image [8]. Dobres et al. (MIT AgeLab, 2017) found the light-mode advantage in glanceable reading at simulated night, with no significant polarity effect in simulated daylight — ambient light moderates the effect [8]. NN/g's recommendation is to allow dark mode but not default to it for general audiences and long-form reading [8]. Counter-evidence is real and must be stated: a 134-participant study of *visual-analysis* tasks on bar/line/scatter charts found no consistent polarity difference and no age interaction (arXiv 2409.10841) [9], and Legge (1985) found better reading rates in dark mode for readers with cloudy ocular media [8]. The synthesis: charts are polarity-neutral, dense small text is not.

**28. Set the smallest sustained reading size at 13px / 0.8125rem or larger, and never below 12px for any figure a decision rests on; uppercase Cyrillic micro-labels below 12px are prohibited.**
The positive-polarity penalty grows as size shrinks [8]; on a dark theme the penalty compounds. The `.eyebrow` utility is currently `0.66rem` ≈ **10.6px, uppercase, letter-spaced, in `--color-ink-faint`** — small, low-contrast and all-caps simultaneously, which is three legibility taxes on one label. [8][16]

**29. Do not apply negative letter-spacing to Cyrillic body or tabular text; set body tracking to 0 and only ever tighten large display headings.**
Cyrillic's legibility problem is letterform homogeneity — long runs of similar vertical-stem forms (ш щ ц п н и) that rely on the counters and inter-letter space to stay distinguishable; expert Cyrillic type review repeatedly cites spacing tightness and "holes"/uneven rhythm as the failure mode [10]. The stylesheet currently applies `letter-spacing: -0.006em` to `body` and `-0.01em` inside `.tnum` — negative tracking on the exact text that most needs its counters open. [10][16]

**30. Keep a Cyrillic-native typeface with a large x-height and open apertures for all UI text, and verify that the chosen mono/tabular face actually contains Cyrillic before using it for any Cyrillic string.**
Cyrillic legibility "demands intentional, differentiated design — not merely applying Latin logic to Cyrillic forms"; large lowercase and open apertures are the cited reason PT Sans works at small sizes [10]. Golos Text is a correct choice: Korolkova & Kuzmin / Paratype, commissioned for state and social-service websites, 30+ Cyrillic-based minority languages, screen-optimised [11]. The risk is `.tnum`, which forces IBM Plex Mono onto Cyrillic-adjacent strings — Plex Mono's Cyrillic coverage must be confirmed or the utility restricted to digits only, or the browser silently falls back mid-string and the tracking breaks. **UNVERIFIED: IBM Plex Mono's Cyrillic subset as served by `next/font/google` with this project's subset configuration — check `app/layout.tsx` and the served woff2.** [11][16]

---

## APPLIED TO THIS PRODUCT

- **`components/UzMap.tsx`, `components/completion/CompletionMap.tsx`, `components/pension/PensionMap.tsx`, `components/vakansiya/VakansiyaMap.tsx`** — the largest single gap. All are canvas-rendered ECharts geo charts exposed as one `role="img"` div, with navigation wired to `chart.on("click")`. Rules 11, 15, 19, 20: they need a focusable, worst-first region list beside each map that is both the keyboard equivalent and the chart's data table. Rule 9: each needs a numeric endpoint key.
- **`components/Chart.tsx` + `lib/echarts.ts`** — the single choke point where compliance can be bought cheaply. `lib/echarts.ts` registers `CanvasRenderer` only and never enables `aria`. Adding `SVGRenderer` and `aria: { enabled: true, decal: { show: true } }` [13] buys rules 7, 19 and part of 11 for every chart at once. `Chart.tsx`'s `ariaLabel` prop must be re-specified per rule 20 to carry a finding, and every call site audited.
- **The 11 table components** (`ConnectionRegionTable`, `OrgTable`, `CompletionTable`, `CompletionRegionTable`, `PensionTable`, `CatsTable`, `DistrictTable`, `GapsTable`, `TarkibTable`, `SpecExplorer`, `VakansiyaTable`) — zero captions, zero `scope` attributes across all of them. Rules 18, 21, 22, 24 apply uniformly; this is best fixed by extracting one `DataTable` primitive that cannot be constructed without a caption and column scopes.
- **`app/globals.css` `@theme` block** — rules 1–6 land here. `--color-ink-faint` fails 4.5:1 on cards (3.85:1); `--color-och` fails as text (3.98:1); `--color-line` at 1.44:1 cannot serve as a chart gridline; `.glow-*`, `.text-grad*` and the `.eyebrow` size/tracking/colour combination are stylesheet-level deletions, not per-component fixes.
- **`components/completion/CompletionTable.tsx` and `components/OrgTable.tsx`** — sticky `<thead>` plus `hidden sm:table-cell` / `hidden md:table-cell` data columns: rule 13 (focus obscured by the sticky head) and rule 22 (columns dropped rather than scrolled) in the same two files.
- **`components/StatTile.tsx`, `components/OverviewHero.tsx`, `components/motion/AnimatedNumber.tsx`, `components/LiveFeed.tsx`, `components/ReadinessRing.tsx`** — the KPI surface. Rules 4, 5 (glow and gradient on the hero figures), 24 (tabular numerals everywhere), 25 (`AnimatedNumber` count-ups are JS and ignore the reduced-motion CSS block; `LiveFeed`'s marquee needs a real pause control per rule 26).
- **`components/StatusPill.tsx`, `components/LiveStatus.tsx`** — rules 7 and 10: ulangan/ulanmagan/o'chirilgan must not be distinguishable by hue alone, and `--color-och` as a text colour needs a lighter tint.
- **`lib/i18n/uz.ts` / `lib/i18n/ru.ts`** — every new string this brief demands (table captions, chart finding-summaries, data-table disclosure labels, pause-control labels, map-equivalent list headings) must be added to both files with identical shape or the TypeScript build fails. Budget for this: rules 18–20 alone add roughly one caption plus one summary per chart and table.
- **`app/toldirilish`, `app/hududlar/[region]`, `app/tarkib`, `app/vakansiya`, `app/pensiya`** — every screen pairs a map with a ranked table, so rules 15, 19 and 21 repeat five times. Fix the pattern once.

---

## TRADE-OFFS AND DISAGREEMENTS

**1. Dark theme versus the polarity literature — the sharpest conflict.**
The whole product is a dark "operations-room" theme (`color-scheme: dark`, navy gradients, glass cards, glow) rendering dense small Cyrillic numerals. Piepenbrock's positive-polarity advantage grows as font size shrinks [8], which is the worst possible interaction for a table of 11px percentages. But the arXiv study found no polarity effect for chart-reading tasks [9], and the ambient-light finding [8] cuts both ways: a laptop in a bright ministry meeting room is closer to Dobres' "simulated daylight" condition where polarity did not matter. **Recommendation:** do not throw the dark theme away — it is the product's identity and the chart evidence does not condemn it. Instead (a) raise the small-text floor to 13px, (b) delete glow and gradient text so dark-mode halation is not manufactured on purpose, (c) lift the ink ramp so the third step is still ≥ 4.5:1, and (d) ship a light theme as a genuine, remembered user choice — which is precisely NN/g's recommendation, "allow dark-mode toggling but don't default to it," inverted to "allow light-mode toggling," and defensible only because this audience reads in lit rooms.

**2. Charts as canvas versus charts as accessible objects.**
ECharts' `CanvasRenderer` produces one opaque bitmap: no per-datapoint semantics, no keyboard focus, no text alternative beyond the container label [16]. `SVGRenderer` plus `aria.enabled` gives DOM nodes and a generated description [13], but ECharts' generated descriptions are mechanical ("chart of type bar with 17 data points") and its SVG output is heavier for a 17-region choropleth. Highcharts' accessibility module is materially better here — full keyboard navigation of series and points, ARIA on chart elements, built-in data-table export [7] — and is the reason its guidelines read as achievable rather than aspirational. **Recommendation:** stay on ECharts (swapping charting libraries mid-redesign is not proportionate), switch to `SVGRenderer`, enable `aria` + `decal`, and treat ECharts' auto-description as a fallback only — the real text alternative is the hand-written finding sentence (rule 20) plus the adjacent HTML table (rule 19). Do not pretend `aria.enabled` alone discharges the obligation.

**3. Tables: WCAG permits horizontal scroll; ministers on a laptop hate it.**
SC 1.4.10 exempts data tables from the reflow requirement [3], so column-dropping is not required by any standard — but dropping columns silently deletes information from the smaller viewport, which is worse than a scrollbar. **Recommendation:** never drop; scroll the table inside its own container, freeze the first (name) column, and make the horizontal overflow visibly affordanced. If a column is droppable at 640px, it was never load-bearing and should be cut at every width.

**4. 24×24 target size versus information density.**
Rule 14 fights the whole premise of a dense monitoring board — sort carets, per-row action chips and map enclave markers all want to be small. WCAG's own escape hatches are the spacing exception and the "equivalent control elsewhere on the page" exception [2]. **Recommendation:** make whole table *rows* the target rather than adding small in-row controls, and let the keyboard-equivalent region list (rule 15) serve as the compliant equivalent for the map's tiny enclave markers rather than inflating the markers and wrecking the map.

**5. Focus Appearance (2.4.13) is AAA, not AA.**
Adopting its 2px / 3:1 geometry as a hard floor (rule 12) exceeds the AA obligation. **Recommendation:** adopt it anyway. It is the only version of "focus visible" that can be checked by looking at a screen; plain SC 2.4.7 is untestable in practice, and this codebase already satisfies the stricter version, so the cost is zero and the benefit is a rule an implementer cannot argue with.

**6. Reduced motion versus "live operations room".**
The aurora, the spinning gradient border, the marquee and the pulsing live dot are doing real communicative work — they say *this data is live*. Rule 25 kills them for a subset of users. **Recommendation:** replace the motion channel with a text channel that is always present ("Янгиланди: 10.08.2026, 09:14") so that removing motion removes decoration only, never information — and neutralise each looping animation explicitly by name rather than relying on the blanket `animation-duration: 0.001ms` override, which leaves infinite animations running at high frequency.

**7. Cyrillic tracking versus the designer's eye.**
Negative letter-spacing makes Latin UI text look crisper and is a near-universal modern default; on Cyrillic it attacks the counters that separate ш from щ and и from н at small sizes [10]. **Recommendation:** `letter-spacing: 0` on `body` and on `.tnum`; keep negative tracking only on headings ≥ 24px, where the homogeneity problem does not bite. This will make the interface look very slightly wider and less fashionable. Accept it.
