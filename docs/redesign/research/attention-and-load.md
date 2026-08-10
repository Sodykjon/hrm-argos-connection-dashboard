# Attention and load: rules for a dense analytical screen

Research brief for the `redesign/clarity` rebuild of HRM ARGOS.
Scope: cognitive load, visual hierarchy, and the sequencing of attention.
Audience for the *output*: implementers. Audience for the *product*: ministry leadership.

Web access **was** available. Sources below are marked `[fetched]` where I read the page
in this session, `[search-summary]` where I only obtained the search engine's extract of
it, and `[pdf-unreadable]` where the URL is correct and the work is real but the PDF text
could not be extracted, so the claim rests on the published abstract/secondary summaries.
Claims I could not source at all are marked **UNVERIFIED** inline. No citation here is
invented; every URL was returned by a search or fetch in this session.

---

## SOURCES

1. Sweller, J., van Merriënboer, J., Paas, F. (2019). *Cognitive Architecture and
   Instructional Design: 20 Years Later.* Educational Psychology Review 31, 261–292.
   DOI 10.1007/s10648-019-09465-5 — record: https://eric.ed.gov/?id=EJ1217401 ;
   PDF: https://leadinglearner.me/wp-content/uploads/2019/02/sweller2019_article_cognitivearchitectureandinstru.pdf
   `[pdf-unreadable]` — the 2019 revision's status of *germane load* is taken from the
   abstract and secondary summaries, not from a verbatim quote.
2. Cowan, N. (2001). *The magical number 4 in short-term memory: a reconsideration of
   mental storage capacity.* Behavioral and Brain Sciences 24(1), 87–114.
   https://www.cambridge.org/core/services/aop-cambridge-core/content/view/44023F1147D4A1D44BDC0AD226838496/S0140525X01003922a.pdf/the-magical-number-4-in-short-term-memory-a-reconsideration-of-mental-storage-capacity.pdf
   `[pdf-unreadable]` — capacity figure (~4 chunks) confirmed via abstract and [3].
3. *Modelling Working Memory Capacity: Is the Magical Number Four, Seven, or Does it
   Depend on What You Are Counting?* Journal of Cognition (2024).
   https://journalofcognition.org/articles/10.5334/joc.387 `[search-summary]` —
   reconciles Miller-7 and Cowan-4: 4 is the limit **when chunking is prevented**,
   7 when chunking is unrestricted.
4. Nielsen Norman Group. *F-Shaped Pattern of Reading on the Web: Misunderstood, But
   Still Relevant.* https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/
   `[fetched]`
5. Nielsen Norman Group. *Text Scanning Patterns: Eyetracking Evidence.*
   https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/ `[fetched]`
6. Healey, C. *Perception in Visualization* (NC State).
   https://www.csc2.ncsu.edu/faculty/healey/PP/ `[fetched]`
7. Healey, C. & Enns, J. (2012). *Attention and Visual Memory in Visualization and
   Computer Graphics.* IEEE TVCG.
   https://www.researchgate.net/publication/51520726_Attention_and_Visual_Memory_in_Visualization_and_Computer_Graphics
   `[search-summary]`
8. Shneiderman, B. (1996). *The Eyes Have It: A Task by Data Type Taxonomy for
   Information Visualizations* — the Visual Information-Seeking Mantra.
   https://infovis-wiki.net/wiki/Visual_Information-Seeking_Mantra `[search-summary]`
9. Nielsen, J. *Progressive Disclosure.*
   https://www.nngroup.com/articles/progressive-disclosure/ `[fetched]`
10. Nielsen Norman Group. *Gestalt Principle: Proximity.*
    https://www.nngroup.com/articles/gestalt-proximity/ `[fetched]`
11. Cleveland, W. & McGill, R. (1984). *Graphical Perception: Theory, Experimentation,
    and Application to the Development of Graphical Methods.* JASA 79(387).
    http://snoid.sv.vt.edu/~npolys/projects/safas/science.pdf `[search-summary]`
12. W3C. *Understanding SC 2.2.2: Pause, Stop, Hide* (WCAG 2.2, Level A).
    https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html `[fetched]`
13. IBM Carbon Design System. *Data visualization — Color palettes.*
    https://carbondesignsystem.com/data-visualization/color-palettes/ and
    https://v10.carbondesignsystem.com/data-visualization/color-palettes/ `[fetched, v10]`
14. Shixie (IBM). *Color palettes and accessibility features for data visualization.*
    https://medium.com/carbondesign/color-palettes-and-accessibility-features-for-data-visualization-7869f4874fca
    `[search-summary]` — source of the "minimum 3.5:1 contrast for data-vis colour"
    figure quoted below; note this is **below** the WCAG text minimum and applies to
    chart marks, not labels.
15. GOV.UK Design Notes. *One thing per page.*
    https://designnotes.blog.gov.uk/2015/07/03/one-thing-per-page/ and GOV.UK Design
    System *Question pages* https://design-system.service.gov.uk/patterns/question-pages/
    `[search-summary]`
16. Bateman, S. et al. (2010). *Useful Junk? The Effects of Visual Embellishment on
    Comprehension and Memorability of Charts.* CHI 2010.
    https://sites.stat.columbia.edu/gelman/communication/Bateman2010.pdf `[search-summary]`
17. Elavsky, F. (2025). *Minimalism and the absurdity of the data-to-ink ratio.*
    https://www.frank.computer/blog/2025/04/data-to-ink.html `[search-summary]`
18. Liu, W., Gori, J., Rioul, O., Beaudouin-Lafon, M., Guiard, Y. *How Relevant is
    Hick's Law for HCI?* CHI 2020.
    https://perso.telecom-paristech.fr/rioul/publis/202001liugoririoulbeaudouinlafonguiard.pdf
    `[pdf-unreadable]` — the Landauer–Nachbar / visual-search caveat below is
    corroborated by the search extract of this paper, not a verbatim quote.
19. Laws of UX. *Hick's Law.* https://lawsofux.com/hicks-law/ `[fetched]` — note this
    popular restatement gives **no equation and no caveats**; see Trade-offs §4.
20. Nielsen, J. *Response Times: The 3 Important Limits.*
    https://www.nngroup.com/articles/response-times-3-important-limits/ `[fetched]`
21. *Revisiting von Restorff's early isolation effect.* Memory & Cognition (2017).
    https://link.springer.com/article/10.3758/s13421-016-0651-6 and *What explains the
    von Restorff effect?* JML. https://www.sciencedirect.com/science/article/abs/pii/S0749596X17300864
    `[search-summary]`
22. W3C WCAG 2.2 SC 1.4.1 *Use of Color* (Level A) and SC 1.4.3 *Contrast (Minimum)*
    (AA, 4.5:1 text) / SC 1.4.11 *Non-text Contrast* (AA, 3:1).
    https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html —
    **not fetched this session**; cited as the normative standard the team already
    targets. Verify thresholds against the spec before relying on the exact numbers.

Repo artefacts consulted directly (not web sources): `app/page.tsx`,
`app/globals.css` (`@theme` block), `components/StatTile.tsx`,
`components/AttentionStrip.tsx`, `components/NationalBoard.tsx`, `components/Nav.tsx`,
`components/LiveFeed.tsx`, `components/motion/Reveal.tsx`, `lib/i18n/uz.ts`, and the
component/route listing.

---

## RULES

Each rule is written so that a reviewer holding a screenshot can say "obeyed" or
"violated" without asking the author what they meant.

### A. Load

**1. Each screen must have exactly one headline figure, rendered at a font size at
least 2.5× the body size, and it must be the answer to the question named in the
`<h1>`.** Intrinsic load is set by the task; everything the reader must do to *find*
the answer is extraneous load and is removable by design. [1]
*Check: measure the two font sizes; read the h1; ask whether the biggest number answers it.*

**2. No screen may require the reader to hold more than four separate values in mind
simultaneously to interpret its headline figure.** Working-memory capacity is ~4 chunks
when the material cannot be chunked from prior knowledge; 7 only applies when chunking
is unrestricted, which is not true of unfamiliar administrative statistics. [2][3]
*Check: count the values a reader must carry from one part of the screen to another —
e.g. "read the target from the legend, the region's value from the map, the national
average from the KPI row, and the date from the header" = 4, at the limit.*

**3. Any comparison the reader would otherwise perform mentally must be pre-computed
and displayed as its own number.** Requiring mental arithmetic (percent of total, gap to
target, change since last snapshot) converts a display into a task and is textbook
extraneous load. [1]
*Check: if the screen shows `4 312` and `5 001` and the point is the shortfall,
`−689` must be on screen.*

**4. Repeat no label more than once per visual group.** Redundant text is elements the
eye must process and reject. [1]
*Check: scan a card for the same word appearing in the title, the value suffix and the hint.*

**5. Never show a zero where the true state is "no data".** A fabricated zero is a false
number, and the reader cannot distinguish "nothing happened" from "nothing was reported".
Repo constraint (DATA HONESTY), consistent with [1]'s extraneous-load argument that
ambiguity must be resolved by the design, not the reader.
*Check: every numeric cell that can be empty has a distinct em-dash/"маълумот йўқ" state.*

### B. Preattentive encoding and hierarchy

**6. Encode the primary quantity by position or length; never by area, colour
saturation, or shading alone.** Cleveland & McGill's ranking puts position along a common
scale first, length second, and shading/saturation last in accuracy. [11]
*Check: for the main metric on the screen, name the visual channel. If the answer is
"the fill colour of a shape", the rule is violated.*

**7. Where colour must carry a quantity (choropleths), a numeric label or a legend
showing the ramp's actual endpoint values must be visible without hover.** Colour is the
least accurate quantitative channel [11], and this dashboard's national spread is
narrow enough that the ramp is relative, not absolute.
*Check: screenshot the map with no pointer on it — can you state what the darkest colour means numerically?*

**8. Use at most 6 simultaneously-distinguishable categorical colours in one chart;
beyond 6, switch to a monochromatic ramp, direct labels, or small multiples.** Carbon
supplies a 14-step categorical sequence but curates it for neighbour contrast; a busy
layout does not preserve that separation. [13]
*Check: count distinct hues in the chart's legend.*

**9. Reserve the status hues (`--color-un` red, `--color-ul` green, `--color-warn`,
`--color-goal`) for status only. A red pixel on a screen must always mean "below
target".** Hue dominates form in preattentive search, so a decorative red steals
attention from a real alarm. [6][7][13]
*Check: find every red element on the screen and confirm each denotes a failing value.*

**10. Colour must never be the sole carrier of a status distinction; pair it with text,
a glyph, or position.** WCAG SC 1.4.1, and the practical reality of a projector in a
ministry meeting room. [22]
*Check: convert the screenshot to greyscale — is every status still readable?*

**11. Chart marks and non-text UI boundaries must reach 3:1 contrast against their
background; text must reach 4.5:1.** [22]; Carbon's data-vis palettes are stated to
target a 3.5:1 minimum for chart colour [14].
*Check: run a contrast checker on the smallest chart mark and the faintest text token
(`--color-ink-faint: #7086a4` on `--color-paper: #081222`).*

**12. Exactly one element per viewport may use isolation (a unique hue, a unique size
jump, or a unique background) to break the visual rhythm.** The von Restorff effect only
works while the isolate is genuinely singular; two isolates cancel each other. [21]
*Check: count elements that differ in kind from their neighbours in the first screenful.*

### C. Sequencing attention

**13. Place the single most important figure in the upper-left region of the content
column, before any chart, filter, or navigation aid.** In left-to-right scanning, "text
on the left and towards the top of the page is read more than text on the right or
towards the bottom." [5]; NNG's first F-pattern recommendation is to put the most
important points in the first two paragraphs. [4]
*Check: does anything visually heavier than the headline figure appear above or left of it?*

**14. Every section must open with a heading that is visibly heavier than its body text
and whose first three words carry the finding, not the category.** The layer-cake
pattern — fixating headings, then reading only the chosen section — is "by far the most
effective way in which users can scan pages", and it only occurs when headings are
distinguishable. [4][5]
*Check: read only the headings top to bottom. Do you get a briefing, or a table of contents?*

**15. Rank every ordered list by the metric it ranks, worst first; never alphabetically
and never by administrative code.** Primacy and recency mean the first and last entries
are the ones retained [21]; if the order is alphabetical, the retained entries are
arbitrary.
*Check: read row 1 of every table and list. Is it the worst performer?*

**16. When a list is truncated, the visible rows must be the extremes of the ranking,
and the truncation must state how many rows are hidden.** Serial position guarantees the
visible head is what is remembered; hiding the count hides the denominator. [21]
*Check: does the "show all" control state a number?*

**17. The last block on every analytical screen must name what to do and who must do
it.** Recency makes the final item disproportionately retained; wasting that slot on a
footer or a decorative link discards it. [21]
*Check: what is the last content block? If it is a link grid, the rule is violated.*

**18. Follow overview → filter → detail in the DOM order of the page: national figure
first, regional breakdown second, per-organisation rows last.** Shneiderman's mantra:
"overview first, zoom and filter, then details-on-demand." [8]
*Check: read the page source order; it must match, because that is also the screen-reader
and mobile order.*

**19. No information required to answer the screen's headline question may live only in
a tooltip, a hover state, or an expanded row.** Details-on-demand is for detail, not for
the answer. [8][9]
*Check: hide all hover states (screenshot with pointer off-screen). Is the headline
question still answerable?*

**20. Any control not needed for the screen's primary task must be one click away behind
a visible, noun-labelled trigger — not an icon alone, and not hidden behind hover.**
Progressive disclosure requires "visible, well-labeled controls with strong information
scent"; it fails when the path to the secondary display is not obvious. [9]
*Check: list the controls in the first screenful; each must be needed for the primary task.*

### D. Grouping, chrome and cost

**21. Group by whitespace first; add a border or a card only when whitespace alone
cannot express the grouping.** Proximity "can overpower competing visual cues such as
similarity of color or shape", and is NNG's preferred grouping mechanism over enclosure. [10]
*Check: for each border on the screen, ask what would break if it were deleted. If the
answer is "nothing", delete it.*

**22. Never nest a card inside a card.** Two levels of enclosure produce two competing
common-region cues and defeat proximity. [10]
*Check: search the markup for a `.card` descendant of a `.card`.*

**23. Whitespace between groups must be at least 1.5× the whitespace inside a group.**
Proximity is judged relatively; equal gaps produce no grouping at all. [10]
*Check: measure the two gaps in the screenshot.*

**24. Use at most one elevation level (one shadow token) per screen, and no shadow may
be visually weaker than the border it accompanies.** Every shadow is an extraneous
visual element competing for the same preattentive luminance channel that the data needs. [1][6]
*Check: count distinct `box-shadow` values rendered on one screen.*

**25. No glow, blur, or luminance halo may be applied to text or to a number.**
Luminance is the strongest preattentive channel [6]; spending it on decoration around a
figure both reduces legibility and mis-signals importance.
*Check: search for `glow-`, `text-shadow`, `filter: blur` on text nodes.*

**26. Any animation that moves, loops, or auto-updates while the reader is reading must
have a visible pause/stop control, or must stop within five seconds.** WCAG 2.2.2
(Level A): "for any moving, blinking or scrolling information that (1) starts
automatically, (2) lasts more than five seconds, and (3) is presented in parallel with
other content, there is a mechanism for the user to pause, stop, or hide it." Honouring
`prefers-reduced-motion` alone does **not** satisfy this. [12]
*Check: load the page, do not touch anything, wait six seconds. Is anything still moving?
Is there a pause button?*

**27. Entrance animations must complete within 200 ms and must not stagger content that
is already above the fold.** 0.1 s is "the limit for having the user feel that the
system is reacting instantaneously" [20]; staggering above-the-fold content delays the
headline figure for no informational gain.
*Check: read the `duration` and `staggerChildren` values; watch the first paint.*

**28. Use at most two type families and at most four type sizes per screen.** Each extra
size is an extra hierarchy level the reader must rank, and beyond ~4 levels the ranking
stops being perceptible. **UNVERIFIED** as a specific numeric threshold — the direction
follows from [1] and [6], the number 4 is a working convention, not a sourced finding.
*Check: count distinct font-size values in the rendered screen.*

**29. Cap the top-level navigation at two labelled groups and route everything else
through in-page links.** Reducing choices helps, but the mechanism is visual search and
categorisation, not Hick's decision time: Hick's law does not apply to scanning an
unordered list, where search is linear, and hierarchical grouping is what makes the
search logarithmic. [18][19]
*Check: count top-level destinations and confirm each sits under a visible group caption.*

**30. Numbers that will be compared vertically must be rendered in tabular figures,
right-aligned, with identical decimal precision within a column.** Misaligned digits
force a serial character-by-character comparison instead of a preattentive length
comparison. [6][11]
*Check: put a ruler on the decimal points of a column.*

---

## APPLIED TO THIS PRODUCT

- **`app/page.tsx` violates Rule 13 and Rule 17 today.** The first element after the
  `<h1>` is `<LiveFeed>` — a moving ticker — and the last elements are a two-up grid of
  quick links. The most retained slots on the page (top-left, and last) are spent on
  decoration and navigation rather than on the readiness figure and on the required
  action. Recommendation: `OverviewHero` first, `AttentionStrip` (the three worst
  regions) promoted to second, quick links removed or folded into `Nav`.

- **`components/LiveFeed.tsx` is a WCAG 2.2.2 Level A failure (Rule 26).** It is an
  infinite CSS marquee with no pause control; pausing on hover and stopping under
  `prefers-reduced-motion` does not satisfy the success criterion, which requires a
  mechanism. It also fails Rule 3 — it shows every region's percent with no comparison,
  in an order the reader cannot control, scrolling past before it can be read. This
  component should be deleted rather than fixed: it carries no information that
  `NationalBoard`'s ranked list does not carry better and statically.

- **`components/StatTile.tsx` and `app/globals.css` violate Rules 24 and 25.** Each tile
  carries a gradient top-rule, a `.card` gradient background, `backdrop-filter: blur`, a
  two-part `--shadow-card`, an accent dot, and `glow-sov`/`glow-ul`/`glow-un` text
  shadows on the figure itself. The `body::before` aurora adds an animated blurred
  luminance field behind everything. That is four decorative uses of the luminance
  channel competing with the data. Recommendation: one flat surface token, one border,
  no glow on numerals, aurora removed.

- **`components/NationalBoard.tsx` is the closest thing on the site to a correct
  implementation of Rules 15 and 18** — it sorts ascending by `percent` (worst first) and
  pairs a map overview with a ranked detail list. Two gaps: the colour ramp has no
  visible numeric endpoints (Rule 7) — and given that the national spread is ~1 pp, the
  ramp is relative and the key is what makes it honest — and the `max-h-[420px]` scroll
  container hides rows without stating how many (Rule 16).

- **`components/AttentionStrip.tsx` is the right idea in the wrong position.** It
  correctly isolates the three worst regions (Rules 12, 15) but sits fifth on the page,
  below the map. This is the block that answers "where is it bad" and it should be the
  first thing under the hero. Its percent badge encodes the value twice (colour + number)
  which satisfies Rule 10.

- **The five near-duplicate map components** (`UzMap.tsx`, `completion/CompletionMap.tsx`,
  `pension/PensionMap.tsx`, `tarkib/TarkibMap.tsx`, `vakansiya/VakansiyaMap.tsx`, ~1 100
  lines combined) must be made to share one ramp-and-legend contract, or Rule 9 breaks
  across screens: the same red will mean "unconnected", "low completion", "high pension
  exposure" and "high vacancy" with different ramps and different polarity.

- **`components/tarkib/SpecExplorer.tsx` (590 lines) is the main Rule 19/20 risk.** It is
  the largest component in the repo and the most likely to have put the answer inside a
  filter interaction. It needs an audit: what does this screen assert when no filter has
  been touched?

- **`components/Nav.tsx` mostly satisfies Rule 29** (two captioned groups, seven
  destinations) but violates Rule 9: `/toldirilish` is permanently rendered in
  `--color-goal` gold with a `0 0 14px` glow and a glowing dot. A nav item that is always
  highlighted is not an isolate (Rule 12) — it is a second permanent status colour whose
  meaning is "we care about this tab", which competes with the red used for failing data.

- **`components/motion/Reveal.tsx` violates Rule 27** at its call sites in `app/page.tsx`:
  `duration: 0.5` with `staggerChildren: 0.07` on the KPI `RevealGroup`, which is above
  the fold. The fourth KPI tile therefore finishes arriving ~710 ms after the first — well
  past the 1 s flow-of-thought limit for a figure the reader opened the page to see. [20]

- **Table components** (`ConnectionRegionTable`, `CompletionRegionTable`, `OrgTable`,
  `PensionTable`, `VakansiyaTable`, `TarkibTable`, `DistrictTable`, `GapsTable`,
  `CatsTable`) all need the Rule 15/16/30 pass: default sort = worst first on the
  screen's metric, truncation states the hidden count, and numerals are tabular with
  fixed precision per column. `CompletionRegionTable` already sorts ascending by `avg`;
  `OrgTable` has no sort call and should be checked first.

---

## TRADE-OFFS AND DISAGREEMENTS

**1. Minimalism versus memorability — Tufte against Bateman.** The data-ink argument says
strip everything non-data; Bateman et al. (CHI 2010) found embellished charts were
recalled better in both short and long term, and later work re-asserted that chartjunk is
not always harmful [16], while practitioners argue the ratio was never empirically
grounded as a design law [17]. **Recommendation: side with minimalism here, and note
why.** Bateman's advantage is in *recall of a chart seen once and never revisited*. This
dashboard's users re-open the same screens weekly and read them under time pressure in a
meeting; comprehension speed matters and memorability of the chart-as-object does not.
The embellishment budget should be spent on one thing only — making the worst regions
unmistakable.

**2. "Overview first" versus the returning expert.** Shneiderman's mantra [8] is optimised
for exploration by someone who does not yet know the data. A deputy minister who opens
this dashboard every Monday already knows the national figure and wants their region.
**Recommendation: keep overview-first as the default page order (Rule 18), but make the
region a first-class URL** — `app/hududlar/[region]` already exists — and treat those
pages as full peers of the national one, not as drill-down leaves. The mantra should not
be read as "everyone must pass through the overview".

**3. The four-chunk limit versus a ministry table with 3 900 organisations.** Rule 2 does
not mean fewer rows. Cowan's limit is on what must be held in *working memory*, not on
what may be present on screen [2][3]; a sorted table is an external memory that costs
nothing to hold. **Recommendation: never reduce row counts to "reduce cognitive load" —
reduce the number of things the reader must carry *between* regions of the screen.** A
1 700-row table with one ordering principle is lighter than four KPI tiles that must be
cross-multiplied.

**4. Hick's law is routinely misapplied and the popular sources make it worse.** The Laws
of UX restatement [19] gives no equation and lists no conditions of applicability;
Liu et al. [18] and the Landauer–Nachbar line of work show that finding an item in an
unordered menu is a linear *visual search*, not a logarithmic *decision*. **Recommendation:
justify navigation simplification by search cost and labelling quality, not by "Hick's
law". Practically: grouping and good labels beat cutting items.** Do not delete a useful
destination from `Nav.tsx` in the name of a law that does not apply to it.

**5. Dark theme versus contrast and colour honesty.** The current `@theme` is committed to
a dark palette with saturated, glowing signal colours (`--color-un: #ff5a63`,
`--color-ul: #2fd07a`). Saturated hues on near-black are the condition under which hue
interference with form is strongest [6], and the faint text tokens
(`--color-ink-faint: #7086a4`) are the most likely Rule 11 failures. **Recommendation: keep
the dark theme — it is the product's identity and the audience projects it in rooms with
the lights down — but de-saturate the non-signal palette, drop the glows, and audit
`ink-faint` and every chart mark against 4.5:1 / 3:1 before shipping.** If a token cannot
pass, it is not a subtle token, it is an unreadable one.

**6. Rule 26 versus the product's "liveness" ambition.** `LiveFeed` and the aurora exist to
make the dashboard feel live. That is a real goal — a ministry dashboard that looks static
gets treated as a stale report. **Recommendation: express liveness through a timestamp and
a per-load delta ("+14 ташкилот 24 соатда"), not through perpetual motion.** A number that
changed since last week is more convincing evidence of liveness than a marquee, and it
costs no attention budget.

**7. GOV.UK "one thing per page" [15] versus an executive dashboard.** That guidance is
about transactional forms, and GOV.UK itself notes internal/expert services may group.
**Recommendation: do not split these screens further.** Apply the spirit — one *question*
per screen — while keeping the supporting evidence on the same page. `/toldirilish`,
`/pensiya`, `/vakansiya` and `/tarkib` are already the right granularity: one question each.
