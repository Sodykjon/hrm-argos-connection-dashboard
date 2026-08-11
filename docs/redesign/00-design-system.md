# HRM ARGOS — design system (the constitution)

Branch `redesign/clarity`. Supersedes every visual decision in `app/globals.css` as committed.
Every later spec and every implementer obeys this document. Where it says a value, that is the value.

Grounded in: `docs/redesign/audit-*.md` (7 route/shell audits + lead observations),
`docs/redesign/research/*.md` (6 briefs), `app/globals.css`, `app/layout.tsx`, `lib/format.ts`,
`lib/echarts.ts`, and the figures pinned in `docs/redesign/audit-data.md §4`.
Citations of the form [enc-14] = `research/encoding.md` rule 14; [att-] attention-and-load;
[a11y-] accessibility; [ds-] design-systems; [num-] numbers-and-words; [ex-] exemplars;
[audit-…] the audit files.

---

## 1. THE ONE-LINE BRIEF

**HRM ARGOS is the Ministry of Health's standing answer to three questions a minister asks in a
meeting — where is it bad, how bad is it, and what must I order done — and the single job of its
interface is to have already done the analysis, so that reading is recognition rather than work.**

Reader: minister, deputy ministers, HR boshqarma heads, regional health-administration chiefs.
Non-technical, time-poor, on a laptop, often projecting, reading Uzbek Cyrillic, screenshotting
panels into Word for the minister's folder. Not analysts. Not exploring.

---

## 2. DECISIONS AND REJECTIONS

### The anti-default check

A competent designer handed this brief reaches, by reflex, for: a **dark "command centre"** shell;
a **4-up KPI card row** of same-weight tiles; **gradient-accented glass cards** with soft shadows;
a **choropleth as the hero**; a **donut** for composition and a **ring gauge** for the headline
percentage; **red-amber-green** status; **Inter**; a **12-column card grid**; **count-up numbers and
staggered fade-ins**; a **sidebar**; **tooltips carrying the real numbers**; **caveats in the footer**.

That is a description of the product as it stands today. Every one of those defaults is refused
below, and each refusal names what replaces it. The through-line: *the reflex defaults all optimise
for how a dashboard looks in a screenshot of itself; this one optimises for a decision taken in
eleven seconds by someone who did not want to open it.*

| # | Reflex default | This system instead |
|---|---|---|
| 1 | Dark operations-room canvas | Navy chrome, light content canvas (D1) |
| 2 | KPI tile row, 4 same-weight cards | One governing figure + at most three compared facts, no cards (D2, D6) |
| 3 | Ring gauge / donut for the headline | One ruled establishment bar, reused at every zoom (D3) |
| 4 | Red-amber-green ramp | One blue = what exists; vacancy = unpainted; one alarm; green only at target (D4) |
| 5 | Choropleth as hero | Ranked list is primary and is the accessible text alternative; map illustrates it (D8) |
| 6 | Metric name + number as the page opener | A computed sentence stating the finding, with its benchmark (D5) |
| 7 | Inter / Geist | Golos Text + PT Serif + IBM Plex Mono, all Cyrillic-native (D9, D10) |
| 8 | Staggered entrance choreography | Zero load choreography; true values at first paint (D11) |
| 9 | Tooltips carry the numbers | Nothing needed to answer the page's question may live in a hover (Q-floor) |
| 10 | Caveats in the footer | Caveats attached to the panel they qualify; the last band is the order (D7, D12) |

### The decisions

**D1 — The canvas is light; the navy is chrome.**
Header, nav and footer are ministry navy `#0E2A52`. Everything from `<main>` inward is a cool
office-paper ground `#F1F4F8` with white panels.
*Reasoning:* this product's core artefact is a 15-row × 9-column table of 13–14px Cyrillic numerals
and a classed choropleth. Positive polarity's reading advantage **grows as type shrinks** — it is
largest exactly where this product lives [a11y-27, citing Piepenbrock 2013]. Light also survives the
real workflow, which is pasting a panel into a Word report [audit-zz §1]. Navy chrome keeps the
identity and gives the page a frame that reads as an instrument, not a document.
*Rests on:* [a11y-27], [a11y-1] (the dark `.card` gradient already breaks `ink-faint` to 3.85:1),
[a11y-6] (`--color-line` is 1.44:1 — unusable as a gridline), [ex-8].
*Rejected:* keeping the dark theme, which three of the six briefs recommended keeping
[att-tradeoff-5, a11y-tradeoff-1, ds-tradeoff-8]. All three defend it as *identity* and then list the
conditions under which it is acceptable — and each condition (de-saturate, delete glow, lift the ink
ramp, raise the floor to 13px, flatten the surfaces) is a repair to a substrate that fights the
content. [a11y-27] itself concludes "charts are polarity-neutral, dense small text is not"; this
product is mostly dense small text. Chrome navy discharges the identity argument at zero legibility
cost.

**D2 — One governing figure per screen; at most three compared facts; no KPI tiles.**
Exactly one figure per route is set at `figure-xl` and it answers the `<h1>`. Below it, at most
three facts, each carrying its own comparator. There is no tile component.
*Rests on:* [att-1], [att-12] (two isolates cancel), [ex-5], [ds-23], [audit-overview §4.4] (the
national rate is stated six times), [audit-vakansiya §4.1] (three of four tiles are verbatim repeats
of the hero), [audit-pensiya §4.2].
*Rejected:* the 4-up `StatTile` row on every route. It gave a denominator that never changes the same
card, size and glow as the one number that implies an action [audit-shell §4.12].

**D3 — One instrument, the Штат чизғичи, reused unchanged at every zoom.**
Specified in §3. National, regional, district, per-specialty, and as a table cell — identical
geometry, identical states.
*Rests on:* [enc-5] (bullet-graph geometry: featured measure inside a quantitative scale, the hole
visible, both counts printed), [enc-26] (threshold as a labelled perpendicular marker), [enc-1]
(length on a common scale), [att-6].
*Rejected:* `ReadinessRing` and `PensionDonut` [enc-2, enc-3]; and the six mutually incompatible bar
normalisations found across `/tarkib` — divided by best region, by largest gap, by largest band, by
1.2 fixed — where "a full bar never means full" [audit-tarkib §4.3].

**D4 — Colour carries exactly one meaning, and vacancy is the absence of ink.**
One blue for what exists. Vacancy is never painted. One alarm red, used only when a *stated*
threshold is breached, at most three marks per screen. Green only where a stated target is met.
Everything else is ink, paper or line.
*Rests on:* [enc-22], [enc-23], [att-9], [ds-37], [ex-9], [ex-10] (the Analysis Function states RAG
cannot reach contrast for colour-blind readers).
*Rejected:* `lib/format.ts:rampColor()` and the five hard-coded `RAMP` arrays, which currently colour
the same value two measurably different colours 40px apart [audit-overview §4.7, audit-tarkib §4.1];
and the four incompatible threshold schemes for "таъминланиш" on one route [audit-tarkib §4.2]; and
green as the fill of a bad number [audit-vakansiya §4.2, audit-pensiya §4.1, audit-toldirilish §4.1].

**D5 — Every screen opens with its conclusion, and the conclusion is computed, never written.**
Band 1 is one sentence in plain Uzbek carrying the governing figure and its benchmark. It is produced
by a function in `lib/i18n/uz.ts` taking the live values, exactly like the existing `region.rankOf`.
*Rests on:* [num-25], [num-26], [ex-1], [ex-tradeoff-7], [att-14], [audit-zz §4].
*Rejected:* a hand-written finding string. A static «Уланиш даражаси ошди» becomes a fabricated claim
the day it falls — the same failure class as `AnimatedNumber` printing "0 организаций подключено"
[audit-zz §2]. Where a finding cannot be templated from real data, the metric name ships as the title
and no finding is asserted.

**D6 — Fixed six-band reading grammar on every analytical route.**
Head → Хулоса → Уч далил → Қаерда → Тафсилот → Топшириқ. Same order, same components, same rhythm.
*Rests on:* [att-18] (overview → filter → detail in DOM order), [att-14], [ds-1], [ex-1].

**D7 — OVERTURNED: the action block is last; caveats sit against the numbers they qualify.**
The lead's grammar ends the page with "what this does not tell you". It does not.
*Why:* [att-17] is explicit and checkable — "the last block on every analytical screen must name what
to do and who must do it", because recency makes the final block disproportionately retained. And
[num-23] is equally explicit that source, as-of date and method caveats belong *adjacent to the
figure*, "never only in a tooltip, a hover, an image, or the page footer" — which is precisely the
failure the audits found four times, caveats as "grey dust at the bottom" carrying load-bearing facts
nobody reads [audit-tarkib §4.9, audit-vakansiya §4.10, audit-zz §6]. Exiling the caveats to the last
band would re-commit that error *and* burn the recency slot. So: each panel carries its own
«Манба ва усул» note in body-size ink-2 directly beneath it; the page-level
«Бу маълумот нимани кўрсатмайди» closes band 4 (Тафсилот); band 5 (Топшириқ) is last and names the
units, the counts, the deadline and the export.

**D8 — The ranked list is primary; the map illustrates it.**
On every route the ranked worst-first list is the decision object and the formal text alternative for
the map, linked by `aria-describedby`. The map may never be the sole evidence for a claim about which
region is worst, and where the observed spread is under 15 pp the map is placed *below* the list.
*Rests on:* [enc-16], [enc-20], [ex-14], [a11y-15], [a11y-19] (the ranked table is the accessible
primary, not a redundant second copy), [audit-vakansiya §4.5] ("the map can only tell you rank, which
the list already tells you, in order, with the numbers attached").
*Rejected:* deleting the maps, which the evidence would support and the room would not [ex-tradeoff-4].

**D9 — Three faces, three jobs — and mono never sets a Cyrillic word.**
IBM Plex Mono for digits, units, `%`, dates and codes. Golos Text for every word of interface and
prose. PT Serif for the conclusion sentence and section titles.
**Partially OVERTURNS** the lead's thesis 6, which put *captions* in Plex Mono.
*Why:* the existing `.eyebrow` is Plex Mono at 0.66rem ≈ 10.6px, uppercase, `letter-spacing: 0.18em`,
in the faintest ink — three legibility taxes on one label [a11y-28], applied to load-bearing words
including the caption that alone prevents the vacancy ring being misread [audit-vakansiya §3].
Cyrillic's failure mode is letterform homogeneity; monospacing forces uneven rhythm on exactly the
characters (ш щ ц п н и) that depend on it [a11y-29, a11y-30]. Mono is true to a statistical
instrument *for figures*, which is where it stays.

**D10 — The serif is PT Serif.**
*Why:* ParaType, Cyrillic-native by construction (Korolkova / Umpeleva / Yefimov), commissioned for
Russian public information — the same design lineage and the same civic register as Golos Text, which
this project already loads and which [a11y-30] endorses for exactly this audience. Verified present
in `next/font/google` with `cyrillic` and `cyrillic-ext` subsets. Two weights only (400/700), which is
also the payload argument for adding a third family at all.
*Rejected:* Source Serif 4 (Cyrillic added to a Latin-first design), Literata and Lora (book/editorial
register, calligraphic axis), Merriweather (too dark beside Golos), Playfair Display (display-only, no
`cyrillic-ext`).

**D11 — OVERTURNED: there is no page-load choreography.**
The lead allows "one restrained page-load choreography that respects prefers-reduced-motion". There is
none. Content renders at its true value and full opacity in the server HTML.
*Why:* the two blocking findings of the audit are both entrance effects. `Reveal` starts children at
`opacity: 0` gated on an IntersectionObserver, so `/tarkib` captured with ~600px of empty page above
the first visible panel, and `/` captured as an empty dark column — which means a blank paste into the
minister's Word report and a blank print export [audit-zz §1]. `AnimatedNumber` renders
«3 886 дан **0** та ташкилот уланган» in the largest type on the page for 1.2 s of every visit
[audit-zz §2]. [ex-23] states the rule: true value on first paint, no entrance transition from opacity
0, nothing gated on an observer. A reader who opens this screen weekly gains nothing from an entrance;
the whole motion budget goes to interaction feedback (§8).

**D12 — Honesty furniture is chrome, not footnote.**
Every route carries, in fixed slots: the snapshot date, the `isSeed` badge when the data is the bundled
seed, and the denominator beside every share. These are components, not prose.
*Rests on:* [ex-24], [ds-26], [num-11], [num-14], [num-15], [audit-overview §4.2] (three datasets 35
days apart stacked with no seam and no date anywhere), [audit-shell §7.1–7.2], [audit-vakansiya §4.13].

**D13 — Fewer components, learned once.**
Five maps → one `RegionMap`. Four boards → one `RankedList`. Eleven tables → one `DataTable` that
cannot be constructed without a caption and column scopes. Two composition components → one.
*Rests on:* [audit-shell §4.10] (1 256 lines of copy-paste in the maps alone, already diverged: one
clone reverses the ramp with only a comment to warn you), [a11y-142], [ds-17].

---

## 3. THE SIGNATURE — «Штат чизғичи» (the establishment rule)

One instrument. It shows an establishment (штат), how much of it is occupied, and the hole.
Component `<ShtatRule>`. It is the only bar in the product that means "filled versus vacant", and it
appears at national, regional, district, specialty and table-cell scale without changing its rules.

### Geometry (canonical `md` size)

- **Track** = the establishment = 100 % of the allotted width. Height **20 px**. Ground
  `--color-panel`. Border **1 px `--color-edge`** on all four sides. **Radius 0** — a ruler is not a
  pill, and square ends make the 100 % edge a readable line.
- **Ticks** — 1 px `--color-edge` verticals rising 5 px from the bottom inner edge at every tenth of
  the establishment; **major ticks** at 25 / 50 / 75 % run the full height.
- **Resolution rule.** When `shtat ≤ 40` posts the ticks land on **integer posts** instead of tenths;
  when `shtat ≤ 12` a 3 px quarter-post tick is added between them. A post is divisible into
  quarter-ставка, so at small N the vacancy is literally countable; at large N it is not, and the
  instrument does not pretend otherwise.
- **The 100 % rule** — the right-hand track border, drawn **2 px `--color-ink`**.
- **Fill** — `--color-blue`, from the left inner edge, width `min(band, shtat) / shtat`.
- **Benchmark marker** (optional) — 2 px `--color-ink` vertical at the benchmark position, overshooting
  the track by 3 px top and bottom, with its numeric value printed above at `micro`. This is the
  bullet-graph comparative measure [enc-26]; it is the *only* way a target is drawn.
  **`benchmark` is never 1.** At 100 % the marker would be a second 2 px ink vertical drawn on top of
  the 100 % rule at the same x — one line painted twice. Where the stated target *is* 100 %, the
  100 % rule **is** the marker: pass `targetMet` to turn it `--color-target` when it is met, and
  carry the target's words and its date in the finding sentence and in `OrderBand.deadline`, which
  is where floor 23 requires them anyway. `ShtatRule` warns in dev when `benchmark === 1`.
- **Value block** — right of the track, at `md`, and **only where nothing else beside the rule
  already prints the share**. The governing principle, which holds at all three sizes: *the share
  appears exactly once in the object the rule sits in.*
  At `xl` the rule draws no value block — it always sits inside `Verdict`, which renders
  `<Figure size="xl">` above the track, and that numeral *is* the value block. A rule that printed
  its own would put two 44 px numerals of one quantity on one screen, breaching D2 and floor
  "exactly one `figure-xl` per route".
  At `sm` the value is the table's own right-aligned column beside the cell, never inside it.
  At `md` the same test applies one size down: inside a `RankedList` row or a `DataTable` cell the
  container prints `valueText` itself, so the rule takes **`valueBlock={false}`** and paints none.
  A standalone `md` rule — a Band 2 fact, a region or specialty panel — has nothing beside it and
  keeps the block. `valueBlock` defaults to `true` and has no effect at `xl` or `sm`, where the
  block does not exist.
  `valueText` is required at every size regardless: wherever the block is not painted it feeds the
  `title` attribute and the `sr-only` sentence. Tabular figures, always both the share and the two
  counts.

### The five states

| State | Uzbek | Drawing |
|---|---|---|
| Filled | Тўлдирилган | Solid `--color-blue` from the left. |
| Vacant | Бўш | **Not painted.** Ruled ground shows through. Never a second colour. |
| Overfilled | Ўриндошлик | Fill to the 100 % rule; beyond it an overflow zone up to 25 % of track width, drawn as panel ground with a 45° `--color-blue` hatch (2 px stroke / 6 px pitch) and a 1 px blue border. The 2 px ink 100 % rule stays visible through it. Above 125 % the zone is clipped and closed with `»` in ink at `micro`; the exact value is always printed. |
| Unknown | Маълумот йўқ | Whole track in a 45° `--color-edge` hatch (2 px / 6 px), no fill; value block shows `—`. **Never 0, never the bottom of a ramp** [enc-28, num-15]. |
| Target met | Мақсадга етган | The benchmark marker alone turns `--color-target` — and where the target is 100 %, the **100 % rule** is that marker and it is the line that turns. The fill stays blue. Green never fills the bar. |

Overfill is a warning, not an achievement: it is `банд ÷ штат > 1` — one person covering more than one
post. It is distinguished by **pattern first** (hatch), position second (past the ink rule), never by
hue [enc-22, a11y-7].

### Sizes

| Size | Use | Track | Ticks | Value |
|---|---|---|---|---|
| `xl` | Band 1, the governing figure | full column × **40 px** | tenths + majors, labelled `0 / 25 / 50 / 75 / 100 %` at `micro` | **none** — `Verdict`'s `Figure size="xl"` above the track is the value block |
| `md` | Band 2 facts, ranked-list rows, region and specialty panels | full column × **20 px** | tenths + majors, unlabelled | right, `label` — **`valueBlock={false}` inside a ranked row or a table cell**, where the container prints it |
| `sm` | Table cell | fixed **96 × 8 px** | **100 % rule only**, plus the benchmark marker if any | never inside the cell — its own right-aligned column |
| — | Below 96 px available width | **not drawn**; the number stands alone | | |

**When a table may draw the `sm` rule — three conditions, all required.** (1) At most **one** column
per table. (2) That column is the metric named in the page's `<h1>`. (3) **The table's rows are not
the same units that this page's ranked list already ranks on the same metric.** Condition 3 is the
one the routes kept disagreeing about, and it is settled here as a property of the instrument, not of
the route: where Band 3 has already drawn a length per region on this metric, the same length inside
the Band-4 region table is the same variable encoded a fourth time (rule, map class, printed number,
cell bar) — the defect [audit-vakansiya §4.6] names. A *district*, *specialty*, *category* or
*snapshot-date* table is not ranked in Band 3 and may carry the rule.

Consequence, stated so no route has to re-derive it: `/` and `/tarkib` region tables **drop**
`ruleColumn`; `/vakansiya` and `/toldirilish` already refuse it; `/trend`'s snapshot table (rows are
dates) **keeps** `ruleColumn: 4`.

### Accessible text alternative

The SVG is `aria-hidden="true"`. A sibling `<span class="sr-only">` carries a templated sentence from
`S.rule.alt(...)`:

> «Штат 101 654 ставка. Банд 89 531 — 88,1 %. Бўш 12 123 — 11,9 %.»

No fractional ставка is ever rounded by hand in this document or any spec: quote `fmtStavka(x)`
output only. `national.vrach.bosh` is `12123.25`, so it renders **12 123** — and 12 123 + 14 279 =
26 402 = 101 654 − 75 252, an identity `/tarkib` prints and a reader can check to the ставка.

Inside a `DataTable` the `sr-only` text is **omitted**: the adjacent numeric columns already carry it,
and duplicating it makes every row read twice.

### ASCII

```
xl — filled, inside Verdict. No benchmark marker: the target IS the 100 % rule.
88,1%  ← this numeral is Verdict's <Figure size="xl">, not the rule's own value block
┌────────────────────────────────────────────────────────────────────────┃
│████████████████████████████████████████████████████████████▏           ┃
│    ╷    ╷    ┃    ╷    ╷    ┃    ╷    ╷    ┃    ╷    ╷     ╷    ╷      ┃
└────────────────────────────────────────────────────────────────────────┃
 0        25 %          50 %           75 %                        100 %
 банд 89 531 ставка  ·  бўш 12 123 ставка

md — filled                                    md — overfilled (ўриндошлик 107,5 %)
┌──────────────────────────────┃                ┌──────────────────────────┃╱╱╱╱┐
│████████████████▏             ┃  74,0 %        │██████████████████████████┃╱╱╱╱│ 107,5 %
└──────────────────────────────┃                └──────────────────────────┃╱╱╱╱┘
                                                                   100 % ──┘

md — unknown                                   sm — table cell (worst-first column)
┌──────────────────────────────┐                ┌───────────┃      53,8 %
│╲╲╲╲╲╲╲╲╲╲╲╲╲╲╲╲╲╲╲╲╲╲╲╲╲╲╲╲╲╲│  —             │█████▏     ┃
└──────────────────────────────┘                └───────────┃

md — target met (targetMet, value 100 %)        Legend: █ band  ┃ 100 % rule (ink)
┌──────────────────────────────┃                        ╱ overfill hatch (blue)
│██████████████████████████████┃ 100 %                  ╲ no-data hatch (edge)
└──────────────────────────────┃ ← the 100 % RULE itself turns --color-target;
                                  no second marker is drawn at x = 100 %

md inside a RankedList row — valueBlock={false}: the rule paints NO value, the row prints it once
 1  Сирдарё вилояти             ┌──────────┃    53,8 %  ›
    1 682 нафар · 3 127 ставка  │█████▏    ┃
```

---

## 4. COLOUR

Nine tokens. Any colour not in this list may not appear in the product. The `@theme` block in §11
clears Tailwind's default palette so that this is literally enforced.

| Token | Hex | May be used for | May **not** be used for |
|---|---|---|---|
| `--color-paper` | `#F1F4F8` | The page ground inside `<main>`; the ground of a `sm` rule track. | Panel interiors. Any text. |
| `--color-panel` | `#FFFFFF` | Panel and table surfaces; sticky table head; the ground the rule track is drawn on; text on navy chrome. | The page ground. A "highlight" fill. |
| `--color-navy` | `#0E2A52` | Header, nav, footer, and only those. | Any surface inside `<main>`. Any data mark. |
| `--color-ink` | `#0E1B2A` | All primary text; the 100 % rule; the benchmark marker; chart axis text; the `»` clip glyph. | Large fills. Panel borders. |
| `--color-ink-2` | `#4C5D72` | Secondary text that is still meant to be read: source notes, as-of stamps, table sub-labels, axis ticks, caveat prose. | Anything a decision rests on that has no primary-ink restatement. There is **no third, fainter ink**: a three-step ramp whose third step is unreadable is a two-step ramp with a bug [a11y-2]. |
| `--color-edge` | `#7E8C9C` | Structural lines that carry meaning: the rule track border and ticks, chart axes, map polygon boundaries, the no-data hatch. At `/30` and `/45`: table hairlines and panel borders. | Text. Ever. |
| `--color-blue` | `#15539E` | The band (what exists) in every rule; single-series bars; the trend line; links; the active nav item; the focus ring on light surfaces; the darkest map class. | Decoration. A second categorical series. Anything that is not "the quantity that exists". |
| `--color-alarm` | `#B3261E` | A value that breaches a **stated numeric threshold printed on the same screen**, and the count of zero-entry organisations. Maximum **3 marks per viewport**. | Any bar fill. Any map class. "Important". Bad-sounding metric names. Vacancy (vacancy is unpainted). |
| `--color-target` | `#17643B` | The benchmark marker when the stated target is met, and that alone. | A generic "good". A bar fill. A status pill. |

### Measured contrast (WCAG 2.x, sRGB, computed — reproducible)

**Text uses** — floor 4.5:1.

| Foreground | On `--color-panel` #FFFFFF | On `--color-paper` #F1F4F8 | On `--color-navy` #0E2A52 |
|---|---|---|---|
| `--color-ink` | **17.37** ✓ | **15.75** ✓ | 1.22 ✗ (forbidden) |
| `--color-ink-2` | **6.74** ✓ | **6.11** ✓ | 2.12 ✗ (forbidden) |
| `--color-blue` | **7.60** ✓ | **6.89** ✓ | 1.88 ✗ (forbidden) |
| `--color-alarm` | **6.54** ✓ | **5.93** ✓ | 2.18 ✗ (forbidden) |
| `--color-target` | **7.19** ✓ | **6.51** ✓ | 1.99 ✗ (forbidden) |
| `--color-panel` (white) | — | — | **14.27** ✓ |
| `panel/78` → `#CAD0D9` (inactive nav item) | — | — | **9.20** ✓ |

**Graphical uses** — floor 3:1 [a11y-6].

| Mark | Against | Ratio |
|---|---|---|
| `--color-edge` (track border, ticks, axes, polygon boundary) | panel | **3.43** ✓ |
| `--color-edge` | paper | **3.11** ✓ |
| `--color-blue` (band fill, bar fill, trend line) | panel | **7.60** ✓ |
| `--color-alarm` (threshold mark) | panel | **6.54** ✓ |
| `--color-ink` (100 % rule, benchmark marker) | panel | **17.37** ✓ |
| Focus ring `--color-blue` 2 px | panel / paper | **7.60 / 6.89** ✓ |
| Focus ring `--color-panel` 2 px (on navy chrome only) | navy | **14.27** ✓ |

**Declared decorative, below 3:1, permitted only where named:**

| Value | Resolved | Ratio on panel | Permitted use |
|---|---|---|---|
| `--color-edge/30` | `#D8DDE1` | 1.37 | Table row hairlines. WCAG exempts table borders where the structure is understood without them; the `<th scope>` markup carries it. |
| `--color-edge/45` | `#C5CBD2` | 1.63 | Panel border. The panel's boundary is not value-bearing. |
| `--color-panel` on `--color-paper` | — | 1.10 | Panel surface against ground. The border above is what makes the panel legible; a panel is never identified by its fill alone. |
| Ramp class 1 `#E1E9F2` | — | 1.23 | Map polygon fill only. **Mitigation, mandatory:** every polygon carries a 1 px `--color-edge` stroke (3.43:1), and the value is recoverable without colour from the ranked list beside it [D8]. This is a deliberate deviation, recorded here so it is reviewable rather than accidental. |

### The chart palette (stated separately)

**Sequential ramp — one hue, five classes, perceptually even.** Derived as tints of `--color-blue`
at equal CIE L\* steps of 14.

| Class | Hex | L\* | Label colour on it |
|---|---|---|---|
| 1 (lowest) | `#E1E9F2` | 92 | `--color-ink` (14.18 ✓) |
| 2 | `#AEC3DD` | 78 | `--color-ink` (9.64 ✓) |
| 3 | `#7B9EC8` | 64 | `--color-ink` (6.26 ✓) |
| 4 | `#4979B4` | 50 | `--color-panel` (4.49 ✓) |
| 5 (highest) | `#15539E` | 36 | `--color-panel` (7.60 ✓) |

Monotonic in luminance, so it survives greyscale printing and all three common colour-vision
deficiencies [a11y-8]. Adjacent classes sit at 1.4–1.7:1; the required non-text contrast between
regions is carried by the `--color-edge` boundary stroke, not by the fills [a11y-6].

**The ramp direction never flips.** Dark = **more of the named quantity**, always. It never means
"good" or "bad". Where more is worse (pension exposure, vacancy), the *panel title says so in words*
and the colour does not. This kills the defect where the same green means "connected", "low
completion", "low pension risk" and "high vacancy" on four screens [att-330, audit-shell §4.10].

**Classification — fixed manual breaks, frozen per metric.** Never quantile, never Jenks, never
re-fitted per snapshot: a classifier that re-fits produces a unique solution per dataset and makes two
dates incomparable [enc-18]. Breaks live in `lib/scales.ts` and are covered by a test.

| Metric | Regime | Breaks | Observed range (audit-data §4) |
|---|---|---|---|
| Уланиш даражаси | absolute | 20 / 40 / 60 / 80 | 20,6 % Самарқанд → 98,8 % Тошкент ш. |
| Тўлдирилиш даражаси | absolute | 20 / 40 / 60 / 80 | 21,0 % Жиззах → 89,4 % Тошкент ш. |
| Врач таъминоти | absolute | 60 / 70 / 80 / 90 | 53,8 % Сирдарё → 91,3 % Андижон |
| 5 йиллик пенсия хавфи | absolute | 15 / 20 / 25 / 30 | 15,3 % Навоий → 30,6 % Тошкент ш. |
| Вакансия даражаси | **relative** | fitted min–max | national 3,64 %; regional spread narrow |
| Умумий таъминланиш | **never mapped** | — | 76,1 % → 136,2 %; two directions around 100 % |

*Absolute* regime whenever the metric is a 0–100 % share with a defined meaning **and** the observed
national spread is ≥ 15 pp. Below that, *relative*: the ramp is fitted to observed min–max, the key
prints **both endpoint values and the words «Шкала нисбий»**, and the map is placed *below* the ranked
list [enc-15, enc-16]. Умумий таъминланиш is never mapped at all: it has a meaningful midpoint (100 %)
and would need a diverging scheme, i.e. a second hue, which D4 forbids — and the Штат чизғичи already
shows overfill natively. That refusal is the point [ex-18].

**No data** = 45° `--color-edge` hatch at 4 px pitch on panel ground, plus `—` in the region's row.
Never a flat grey (indistinguishable from class 1 at 1.33:1), never zero, never a dropped row
[enc-28, num-15].

**Categorical colour does not exist in this product.** Regions are encoded by position in a sorted
list and by their label, never by hue [ex-tradeoff-2]. Staff categories in a composition bar use the
ramp's classes 5→2 in fixed order plus `--color-edge/45` for the aggregated «бошқа», and are
direct-labelled beneath the bar so the colour carries nothing [enc-21, ds-33].

---

## 5. TYPE

### Faces

| Face | Role | Weights | Cyrillic |
|---|---|---|---|
| **Golos Text** | All interface words, prose, labels, table cells, buttons, nav | 400, 500, 600, 700 | ✓ `cyrillic`, `cyrillic-ext` — verified in `next/font/google`. ParaType, commissioned for state digital services, 30+ Cyrillic-based languages [a11y-30]. |
| **IBM Plex Mono** | Digits, `%`, units, dates, STIR/ID codes, axis tick values | 400, 600 | ✓ `cyrillic`, `cyrillic-ext` — verified. **Never sets a Cyrillic word** (D9). |
| **PT Serif** | The conclusion sentence, `<h1>`, section and panel titles | 400, 700 | ✓ `cyrillic`, `cyrillic-ext` — verified. ParaType, Cyrillic-native. |

Loaded in `app/layout.tsx` via `next/font/google` with `subsets: ["latin","cyrillic"]`,
`display: "swap"`, and a CSS variable each (`--font-golos`, `--font-plex-mono`, `--font-pt-serif`),
mirroring the pattern already in the file. Verified against `node_modules/next/dist/docs/01-app/
03-api-reference/02-components/font.md` for this Next version.

**The root font-size stays 16 px.** Do not set a 14 px rem base "for density" — it makes every px
value in this document unreachable and every code comment about px a lie. 14 px is set explicitly
where it is wanted.

### Scale — 7 steps, no eighth

| Step | px / rem | Line-height | Face / weight | Tracking | Belongs to |
|---|---|---|---|---|---|
| `figure-xl` | 44 / 2.75rem | 44 px (1.0) | Plex Mono 600 | −0.02em | The one governing figure per screen. Exactly one instance per route. **44 px at every width — it does not step down below `sm`.** |
| `title` | 28 / 1.75rem | 34 px (1.21) | PT Serif 700 | −0.01em | `<h1>`; the Хулоса sentence. |
| `figure-md` | 24 / 1.5rem | 28 px (1.17) | Plex Mono 600 | −0.01em | The three Уч далил figures; a region page's own headline number. |
| `section` | 18 / 1.125rem | 26 px (1.44) | PT Serif 700 | 0 | `<h2>` band headings; panel titles. |
| `body` | 16 / 1rem | 24 px (1.5) | Golos 400 | 0 | All running text, findings prose, caveat sentences, empty states. |
| `label` | 14 / 0.875rem | 20 px (1.43) | Golos 500 | 0 | Table cells and column headers, metric names, chart labels, nav, buttons, chips. Numerals inside these switch to Plex Mono 400/600 at the same size. |
| `micro` | 13 / 0.8125rem | 18 px (1.38) | Golos 400 | 0 | As-of stamps, source lines, axis ticks, rule tick labels, footnote text. **Absolute floor.** |

**Resolved: `figure-xl` does not clamp to 36 px on mobile.** Two route specs asked for a 36 px step
below `sm`; four asked for 44 px to stay, and the seven-step scale (floor 36) forbids an eighth size.
The four are right on the arithmetic as well: the widest governing figure in the product is
«26 048» (≈ 165 px in Plex Mono 600 at 44 px) and the narrowest column is 358 px at 390 px viewport,
so nothing overflows. `Figure` therefore takes **no responsive prop and no clamp**, and no wireframe
may annotate one.

Rules that follow:

- **Nothing below 13 px.** No exceptions, no chart tick, no legend [a11y-28].
- **No uppercase Cyrillic micro-label.** `text-transform: uppercase` is not used on Cyrillic anywhere.
- **`letter-spacing: 0` on body and on all numerals.** Negative tracking attacks the counters that
  separate ш from щ and и from н; it is permitted only on `figure-xl`, `title` and `figure-md`, all
  ≥ 24 px, where homogeneity does not bite [a11y-29]. The current `body { letter-spacing: -0.006em }`
  and `.tnum { letter-spacing: -0.01em }` are deleted.
- **At most 4 distinct sizes rendered in one viewport** [att-28].
- **Prose measure ≤ 68ch.**
- Every `font-size` in the codebase must resolve to one of these seven tokens [ds-43]. Arbitrary
  values like `text-[0.95rem]`, `text-[0.82rem]`, `text-[0.66rem]` are defects.

### Numerals

- **Tabular figures everywhere** a number can be compared: `font-variant-numeric: tabular-nums` plus
  `font-feature-settings: "tnum" 1`. Utility `.num` (replaces `.tnum`, without the negative tracking)
  [num-9, a11y-24].
- **Thousands separator = U+00A0** (no-break space). `lib/format.ts` currently emits **U+202F** while
  naming the constant `NBSP` — verified by codepoint. CLDR/ICU gives U+00A0 for `uz-Cyrl-UZ`, `uz-UZ`
  and `ru-RU` alike. Fix the character, fix the name, and pin the codepoint in a test [num-6].
- **Decimal separator = comma**, in both languages.
- **`%` binds tight to the numeral**, no space, in both languages — a deliberate, commented deviation
  from CLDR's `ru-RU` form, taken so one formatter serves both builds [num-tradeoff-2].
- **Number → string happens only in `lib/format.ts`.** No component calls `.toFixed()`,
  `.toLocaleString()` or `String(n)` on a value that reaches the DOM. Grep-checkable in CI [num-7].
- **Rounding by context:**

| Quantity | Rule |
|---|---|
| Head-count, organisations, posts (иш ўринлари) | Whole number. |
| Ставка (fractional by nature) | Whole when ≥ 1 000; one decimal below 1 000; **never two** — `476029.55` renders `476 030` [enc-24]. |
| Percentage that is a **MEASUREMENT** — anywhere at all: `figure-xl`, `figure-md`, prose and the Хулоса sentence, a table cell, a ranked row, a rule's `md`/`sm` value block, a rule's `benchmarkLabel`, a `Benchmark` chip and its delta, a `Fact` basis, a `RampKey` endpoint | **1 decimal**, identical across the whole column including trailing zeros (`10,0%` beside `6,4%`) [num-3]. See the resolution beneath this table: **the slot never decides this.** |
| Percentage that is a **SCALE LABEL** — a map class break, a chart axis tick, the ruler's `0 / 25 / 50 / 75 / 100 %` marks | **0 decimals.** These measure nothing. They are the graduations a measurement is read against, so an integer is what they are, and `60,0 %` on a class break is noise. |
| Any share where the denominator < 20 | Print `n / N`; **suppress the percentage** [num-12]. |
| Any share where the denominator < 100 | Whole percent only [num-13]. |
| Any projected or estimated value | Rounder than the measured one: whole percent, head-counts to the nearest 100, and never a decimal a method cannot support [num-5]. |
| Change between two percentages | **«фоиз банди»** / «процентный пункт», never `%` [num-19]. |
| Any delta | Explicit sign in both directions, computed from the value — never a `+` hardcoded in a format string [num-18]. A movement within ±0,5 pp renders «деярли ўзгармаган» with the threshold printed, and draws no arrow [num-20]. |
| Values below one | Leading zero: `0,8%` [num-4]. |

- **Every percentage shows its denominator in the same component** — as a second line, an `n / N` pair
  or an adjacent column [num-11, ex-16]. There is no exception.

**RESOLVED (§13 item 27): precision belongs to the QUANTITY, not to the slot. A measured percentage
carries one decimal in every slot; a scale label carries none.**

Two earlier attempts assigned decimals by slot — §13 item 5 gave figures and chips 0 and everything
else 1; §13 item 26 moved the figures to 1 and left the chips at 0. Both were wrong in the same way,
and the second failure proved it. **A reader perceives precision per quantity, not per slot.** So any
two slots naming the same quantity can contradict each other, and slot rules guarantee that sooner or
later two of them will:

- item 5 put «74%» (`figure-xl`) directly above «74,0%» (the computed sentence) on `/tarkib`, and
  «54%» above «53,8%» on `/tarkib/sirdaryo`;
- item 26 fixed those two and immediately produced «74,0%» (the `xl` rule's `benchmarkLabel`) 60 px
  from «74%» (the `benchRepublic` chip) on `/tarkib/[region]` — the same quantity, `nat`, twice.

The rule was what was wrong, not the screen. The replacement cannot produce a contradiction, because
it never asks where a number is printed:

> **A percentage that is a MEASUREMENT carries one decimal, in every slot — figure, prose, table,
> ranked list, rule value block, benchmark marker label, chip, delta and fact basis alike. A
> percentage that is a SCALE LABEL carries none.**

The measurement side is settled externally as well as internally: these figures are quoted in the
ministry's printed «Кадр» reports — Сирдарё's врач таъминоти is **53,8 %** throughout — and the
dashboard may not contradict the minister's own papers. [num-2] is not overridden so much as
returned to its scope: its justification is a reader scanning *a row of tiles* ("a minister reading a
KPI tile needs the magnitude, not the tenth"), and D2 deleted the tile row, so the condition it was
written for does not exist in this product. [num-3] — identical decimals for one quantity — governs
instead, and now governs across the whole screen rather than within a column.

The scale-label side is a real category, not an exception carved out to save call sites. A map class
break (60 / 70 / 80 / 90 %), a chart axis tick and the ruler's 0 / 25 / 50 / 75 / 100 % marks are not
measurements of anything: they are the graduations against which a measurement is read. An integer is
what they *are*, and «60,0 %» on a break would assert a precision the break does not possess.

**Unchanged by this rule**, because neither is about slots: absolute counts and ставка (the rows
above), and the `< 100` denominator floor — below 100 units one unit moves the share by more than a
point, so the decimal is precision the measurement does not have [num-13].

The reader therefore meets one grammar per quantity, everywhere: «74,0%» is the hero, the sentence,
the rule's value block, the marker label, the ranked row, the table cell **and the chip on the region
page** — one number, one form, no slot in which it can disagree with itself.

**Grep gate (floor 37).** Every `fmtPct` / `fmtPctOf` on a **measured** value is called with digits
`1` — no exceptions for `Figure`, `Fact`, `Benchmark` or a rule's `benchmarkLabel`. Digits `0` is
legal in exactly three places, all scale labels: `breaksOf(m).map(b => fmtPct(b, 0))`, a chart
`axisLabel.formatter`, and `RULE_SCALE` in `lib/format.ts`. Each of the three carries a code comment
saying it is a scale label, so a reader hunting stragglers can tell a survivor from an oversight.

---

## 6. SPACE, GRID AND SURFACE

### Spacing

Base `--spacing: 0.25rem` (4 px). The permitted scale is **4, 8, 12, 16, 24, 32, 48, 64, 96**. Any
margin, padding or gap off that scale is a defect [ds-40].

| Gap | Value |
|---|---|
| Between bands | **48 px** |
| Between groups inside a band | **24 px** |
| Between items inside a group | **8 px** (12 px where a rule and its label share a row) |
| Panel padding | **24 px** (16 px below 640 px) |
| Table cell padding | **12 px** horizontal, vertical set by row height |

The between-group gap is ≥ 3× the within-group gap at every level, comfortably clearing the 1.5×
minimum that makes proximity read as grouping at all [att-23].

### Page grid

- Container `max-width: 1240px`, centred. Gutters **24 px** at ≥ 640 px, **16 px** below.
- **12 columns / 24 px gap** at ≥ 1024 px · **6 columns / 16 px gap** at 640–1023 px · **single
  column** below 640 px.
- Breakpoints: `sm 640 · md 768 · lg 1024 · xl 1280`. Nothing is designed for a width the ministry
  does not own; the reference laptop is **1366 × 768**, and every route must answer its own question
  above the fold at that size [enc-tradeoff-4].
- The **primary data table of a page gets the most horizontal space on that page** and is never placed
  in a container narrow enough to force truncation [ds-5].

### Surface

- **A panel is justified only when it contains** (a) a chart, (b) a table, (c) a map, or (d) is itself
  a link target. Facts, figures and prose are grouped by **whitespace**, never by a card [att-21].
- Panel = `--color-panel` fill, **1 px `--color-edge/45` border**, `--radius-panel: 6px`, **no shadow**.
- **No panel is ever nested inside a panel** [att-22].
- **One shadow token exists** — `--shadow-pop: 0 2px 8px rgb(14 27 42 / 0.10)` — used only by the
  sticky header when the page is scrolled and by the language menu. No data surface has elevation
  [att-24].
- No `backdrop-filter`, no gradient fill on any surface, no translucency. Surfaces are opaque so
  contrast is computable [ds-tradeoff-8].
- Print keeps the header and footer. The current stylesheet hides `header, footer, nav` on print,
  which strips the ministry attribution, the source line, the system name and the
  **geoBoundaries CC BY 4.0 credit — a licence obligation** [audit-shell §4.15]. Print renders a
  compact one-line provenance block instead of the nav.

### Table density

| Setting | Row height | Used by |
|---|---|---|
| `regular` | **40 px** | Region and district tables (14–23 rows), category tables, specialty gap tables. |
| `compact` | **32 px** | The organisation-scale tables only (`/ulanmaganlar` ~1 700 rows, `/toldirilish` 1 721 rows). |

- The header row is the **same height as its body rows** [ds-17].
- **Hairlines only** — `1 px --color-edge/30` bottom border. No zebra: a stripe subtle enough to be
  tasteful is invisible on a projector and one strong enough to be visible reads as a selected row
  [ds-tradeoff-2].
- Numeric columns **and their headers** are right-aligned; text columns left; nothing centred
  [ds-13, num-10].
- The **unit lives in the column header**, never repeated in the cells [ds-14].
- **Columns are never dropped at narrow widths.** The table scrolls horizontally inside its own
  container with the identifying first column frozen; the page body never scrolls horizontally.
  Reflow explicitly exempts data tables; dropping a column is information loss, which nothing exempts
  [a11y-22, a11y-3]. If a column can be dropped at 640 px it was never load-bearing and is cut at
  every width.
- The identifying column **wraps to at most two lines** with a `title` attribute; it is never
  end-truncated [ds-16].
- **Every `<table>` has a `<caption>`** naming what the rows have in common, the row count and the
  applied sort, and every header cell is `<th scope="col"|"row">` [a11y-18, ds-19]. Zero of the
  eleven current table components emit either. `DataTable` cannot be constructed without them.
- **Default sort is worst-first on the metric named in the page's `<h1>`** [num-17, a11y-21, ds-20].
- A total row (ЖАМИ / РЕСПУБЛИКА) renders **stored totals, never a client re-sum** — an existing,
  correct guarantee that must survive [audit-overview §5.9].
- Tables of ≤ 25 rows never paginate and never sit in an inner scroller: pagination guarantees an
  incomplete paste into the minister's report [ex-tradeoff-5, audit-overview §4.11].

---

## 7. THE READING GRAMMAR

Six bands, this order, on every analytical route (`/`, `/toldirilish`, `/tarkib`, `/vakansiya`,
`/pensiya`, `/trend`, and every `[region]` route). A reader learns the product once.

| # | Uzbek | English | Purpose | Typical height |
|---|---|---|---|---|
| 0 | **Сарлавҳа** | Head | Which question this screen answers, and how current the answer is. | 96 px |
| 1 | **Хулоса** | Finding | What the data says, in one sentence, with the governing figure and its benchmark. | 200 px |
| 2 | **Уч далил** | Three facts | At most three supporting facts, each with its own comparison. | 120 px |
| 3 | **Қаерда** | Where | Which named units are worst, ranked, with the map beside them. | 480 px |
| 4 | **Тафсилот** | Detail | The full tables and distributions, each with its own source note; closes with what this data does not show. | variable |
| 5 | **Топшириқ** | What must be ordered | The named units, the counts, the deadline, the export. | 180 px |

**Band 0 — Сарлавҳа / Head.**
*Must contain:* an `<h1>` written as the single question the route answers, in `title` (PT Serif 700,
28 px) — no two routes may share an `<h1>` string [ds-1, ds-2]; the as-of stamp
(«01.01.2026 ҳолатига», `micro`, `--color-ink-2`); the seed badge «Захира нусха» in `--color-alarm`
when `isSeed` is true, with the sentence that explains it — «тизимга юкланмаган» — appended to the
as-of line in `ink-2`, not crammed into the badge. The badge is **sentence case, not caps**: an
uppercase Cyrillic `micro` label is the pattern D9 deleted `.eyebrow` for, and a badge is not exempt.
*Must not contain:* a figure, a chart, a control, a metric name as the heading, the same string the
active nav item shows [audit-overview §4.14].

**Band 1 — Хулоса / Finding.**
*Must contain:* one computed sentence in `title` (PT Serif, ≤ 20 words [num-28]) stating level +
comparison in the NHS pattern — «X, бу Y дан Z фарқ қилади» [ex-15]; the governing figure at
`figure-xl` in Plex Mono; **one** `xl` Штат чизғичи or, where the metric is not an establishment
ratio, the figure with its benchmark printed beside it; the denominator.
*Must not contain:* a second figure at `figure-xl`; a ring; a donut; a second comparison; a control;
a link.
*Example, from real data [audit-data §4], and it is the string `/tarkib` ships:* «Врач штатининг
74,0 % қисми ходим билан қопланган: 101 654 ставкага 75 252 нафар врач; барча тоифаларда бу
кўрсаткич 107,5 %.»
*Why not «тўртдан бири бўш».* Declared vacant doctor ставка is 12 123,25 = **11,9 %**; occupied
ставка is 89 531 = 88,1 %. The 26 % is a **coverage** shortfall, of which 14 279 ставка is worked by
ўриндошлик and is not empty at all — so «бўш» would overstate vacancy by more than a factor of two.
And 75 252 is a head-count of people, which «эгалланган ставка» is not. **«Бўш» is never used for the
coverage shortfall on this dataset**; Band 2 splits it into 12 123 расман бўш and 14 279 яширин.

**Band 2 — Уч далил / Three facts.**
*Must contain:* at most three facts side by side, each = a `label` name, a `figure-md` value, and
**its own comparator** — a target, the prior snapshot, the national average, or a rank out of 14/17
[num-16]. Where none of those exists in the data, the fact ships **without** a comparator rather than
with an invented one [num-tradeoff-6].
*Must not contain:* cards, borders, accent dots, four items, a figure that band 1 already stated, a
share without its denominator.

**Band 3 — Қаерда / Where.**
*Must contain:* the ranked worst-first list of all units (14 geographic regions, or 17 groups where
the non-geographic ones belong), every row carrying the region label, an `md` Штат чизғичи or bar, the
value and the absolute count, and a link to that region's page; the map beside it at ≥ 1024 px, below
it under 1024 px, and always below it when the observed spread is < 15 pp; the ramp key stating both
numeric endpoints and the words «Шкала нисбий» when relative.
*Must not contain:* an inner scroller — all rows are visible [audit-overview §4.11]; the same ranking
told a second time as a strip of cards [audit-overview §4.6]; a non-geographic group inside the map;
any figure available only on hover [att-19].

**Band 4 — Тафсилот / Detail.**
*Must contain:* the tables and distributions, each in its own panel with a `section` title, a
`<caption>`, and a «Манба ва усул» note in `body`/`--color-ink-2` **directly beneath the panel it
qualifies**; the closing block «Бу маълумот нимани кўрсатмайди», at most four sentences, each naming
the consequence for the reading [num-24].
*Must not contain:* a footnote marker inside a data cell [num-32]; a caveat in type smaller than
`micro`; a chart whose title is rendered inside the canvas [ex-29].

**Band 5 — Топшириқ / What must be ordered.**
*Must contain:* the named units and counts that constitute the work — «343 ташкилот ҳали бирор
маълумот киритмаган», with the three worst regions named and their counts; the dated target where one
exists (100 % уланиш by 15.08.2026; 100 % тўлдирилиш by 15.09.2026 — the only documented targets in
this repo [audit-data §5.3]); the Excel export; the link to the named-organisation list.
*Must not contain:* a fabricated target; a rate with no absolute count; a decorative link grid
[att-17].

### Wireframe — desktop, 1240 px container

```
╔══════════════════════════════════════════════════════════════════════════════╗
║ NAVY CHROME   ⬤ ВАЗИРЛИК · HRM ARGOS            [ЎЗ|РУ]  [Юклаш]  [Чиқиш]   ║ 56
║               Уланиш · Тўлдирилиш · Ҳудудлар │ Таркиб · Вакансия · Пенсия    ║ 44
╚══════════════════════════════════════════════════════════════════════════════╝
   ┌──────────────────────────────────────────────────────────────────────────┐
0  │ Врачлар етарлими?                                       (h1, PT Serif 28)│ 96
   │ 01.01.2026 ҳолатига · манба: 14 ҳудудий «Кадр» дафтари     [Захира нусха]│
   ├──────────────────────────────────────────────────────────────────────────┤
1  │ Врач штатининг 74,0 % қисми ходим билан қопланган: 101 654 ставкага      │
   │ 75 252 нафар врач; барча тоифаларда бу кўрсаткич 107,5 %.      (PT Serif)│200
   │                                                                           │
   │  74,0%    ┌──────────────────────────────────────────────────────────┃   │
   │  (44px)   │████████████████████████████████████▏                     ┃   │
   │           └──────────────────────────────────────────────────────────┃   │
   │           0        25 %          50 %          75 %            100 % │   │
   │           врачлар 75 252 нафар · қопланмаган 26 402 ставка               │
   ├──────────────────────────────────────────────────────────────────────────┤
2  │ Расман бўш ставка      Яширин бўшлиқ         5 йилда пенсияга          │120
   │ 12 123                 14 279                39,4 %                     │
   │ штатнинг 11,9 % и      декларация қилинмаган  барча ходимларда 20,4 %   │
   ├──────────────────────────────────────────────────────────────────────────┤
3  │ ҚАЕРДА — врач таъминоти, энг пастдан                          (section) │480
   │ ┌──── 5/12 ranked list ─────────┐ ┌──────── 7/12 map ──────────────────┐│
   │ │ 1 Сирдарё вилояти ███▏ 53,8 %›│ │                                    ││
   │ │   1 682 нафар · 3 127 ставка  │ │      [choropleth, 5 classes,       ││
   │ │ 2 Тошкент вилояти ███▍ 56,5 %›│ │       edge-stroked polygons]       ││
   │ │   … all 14 rows, no scroller  │ │                                    ││
   │ │14 Андижон вилояти █████ 91,3%›│ │ ▤ 60 ─ 70 ─ 80 ─ 90 %   ╲ маълумот ││
   │ └───────────────────────────────┘ └────────────────────────── йўқ ─────┘│
   │ The name is the row's primary key: it is never end-truncated, it wraps.  │
   │ Its counts sit under it, and the share is printed ONCE, by the row.      │
   ├──────────────────────────────────────────────────────────────────────────┤
4  │ ТАФСИЛОТ                                                                 │
   │ ┌──── Ҳудудлар кесими (14 қатор, врач таъминоти бўйича, пастдан) ──────┐ │ var
   │ │ Ҳудуд        Штат  Жисмоний  Бўш   Таъминот              Пенсия хавфи│ │
   │ │ Сирдарё     3 127     1 682   861           53,8 %             44,4 %│ │
   │ └───────────────────────────────────────────────────────────────────────┘ │
   │ Манба ва усул: «таъминланиш» дафтардаги устундан эмас, жисмоний ÷ штат   │
   │ формуласи билан қайта ҳисобланган — дафтар устуни банд ставкага бўлади.  │
   │                                                                          │
   │ ┌── Бу маълумот нимани кўрсатмайди ────────────────────────────────────┐ │
   │ │ · Аҳоли сони йўқ, шунинг учун 10 000 аҳолига норма ҳисобланмайди.    │ │
   │ │ · «Пенсияга яқин» — ўлчов эмас, 50–59 гуруҳининг ярми деб олинган.   │ │
   │ └──────────────────────────────────────────────────────────────────────┘ │
   ├──────────────────────────────────────────────────────────────────────────┤
5  │ ТОПШИРИҚ                                                                 │180
   │ Энг паст учта ҳудуд — Сирдарё (1 445 ставка қопланмаган), Тошкент        │
   │ вилояти, Жиззах — врач ўринлари бўйича режа топширсин.                   │
   │ [Ҳудудлар кесимини Excel'га юклаш]  [Мутахассисликлар рўйхати ›]         │
   └──────────────────────────────────────────────────────────────────────────┘
╔══════════════════════════════════════════════════════════════════════════════╗
║ NAVY  Соғлиқни сақлаш вазирлиги · Манба: ARGOS HRM · Харита: geoBoundaries   ║ 64
║       (CC BY 4.0) · Ҳолат: 01.01.2026                                        ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

### Wireframe — mobile, 360 px

```
╔══════════════════════════════╗
║ ⬤ HRM ARGOS      [ЎЗ|РУ] [⏻]║  The nav WRAPS to 2–3 rows.
╟──────────────────────────────╢  It never scrolls sideways
║ ▉Уланиш▉  Уланмаганлар       ║  and never becomes a
║ Динамика  Тўлдирилиш         ║  hamburger: all seven
║ ────────────────────────     ║  destinations stay visible.
║ Кадрлар алмашинуви           ║  NOT sticky below 1024 px.
║ Бўш ўринлар  Штат ва кадрлар ║  Chrome ≈ 56 + 3×32 + 16 px.
╚══════════════════════════════╝  Owner: 10-route-shell.md §2.2
 ┌────────────────────────────┐
0│ Врачлар етарлими?          │
 │ 01.01.2026 ҳолатига        │
 │ [Захира нусха]             │   sentence-case badge, alarm
 ├────────────────────────────┤
1│ Врач штатининг 74,0 %      │
 │ қисми ходим билан          │
 │ қопланган: 101 654         │
 │ ставкага 75 252 нафар врач.│
 │                            │
 │ 74,0%                      │   still 44 px — no clamp
 │ ┌────────────────────────┃ │
 │ │█████████████▏          ┃ │
 │ └────────────────────────┃ │
 │ врачлар 75 252 нафар ·     │
 │ қопланмаган 26 402 ставка  │
 ├────────────────────────────┤
2│ Расман бўш      12 123     │  Facts stack; each keeps its
 │ штатнинг 11,9 % и          │  comparator line.
 │ ───────────────────────    │
 │ Яширин бўшлиқ   14 279     │
 ├────────────────────────────┤
3│ ҚАЕРДА                     │  Ranked list FIRST, map second —
 │ 1 Сирдарё вилояти   53,8 %›│  on mobile the map is always
 │   1 682 нафар · 3 127      │  below, at 320 px tall.
 │   ставка                   │  NO rule below 640 px: under
 │ 2 Тошкент вилояти   56,5 %›│  96 px of track the length is
 │ … 14 rows …                │  not comparable, so the name
 │                            │  and its counts take the width.
 │ ┌────── map, 320 px ─────┐ │
 │ └────────────────────────┘ │
 ├────────────────────────────┤
4│ ТАФСИЛОТ                   │  Table scrolls horizontally
 │ ┌──────────────────────┐→  │  inside its own container with
 │ │Ҳудуд │Штат │Таъминот │   │  «Ҳудуд» frozen. No column is
 │ └──────────────────────┘   │  dropped.
 │ Манба ва усул: …           │
 ├────────────────────────────┤
5│ ТОПШИРИҚ                   │
 │ [Excel'га юклаш]           │
 └────────────────────────────┘
```

---

## 8. MOTION

### The load timeline

There is no entrance choreography (D11). The timeline below is about paint and layout stability; every
duration in it is a budget, not an animation.

1. **0 ms — server HTML paints.** Every figure is at its final value, every panel at full opacity, no
   element translated. Nothing is gated on an IntersectionObserver, on hydration, or on a client
   effect. This is the acceptance test: **screenshot the route with JavaScript disabled and the whole
   page must be readable and correct.**
2. **0 ms — fonts.** All three faces `display: swap`, with `next/font`'s automatic size-adjusted
   fallback so the swap costs no layout shift. Cumulative layout shift budget for the route: **0.0**.
3. **Before hydration — chart placeholders.** Every `Chart` and `RegionMap` container reserves its
   exact final height in the server HTML. A map awaiting its GeoJSON shows the ruled empty track /
   an empty bordered box of identical height, never a spinner, never a collapsed box.
4. **After hydration — charts mount.** ECharts is configured `animation: false` globally. A chart
   appears at its final geometry; it does not grow, sweep or fade in. A bar that grows from zero is
   the same lie as a number that counts from zero.
5. **On data change (language switch, filter, sort)** — the chart re-renders instantly. No transition.

### Interaction motion — the complete list

| # | Trigger | Change | Duration | Easing |
|---|---|---|---|---|
| 1 | Hover / focus on a ranked-list row, table row or nav item | background → `--color-paper` (on panel) or `panel/10` (on navy) | **120 ms** | `ease-out` |
| 2 | Hover on a ranked-list row or a map polygon | the paired element gains a 2 px `--color-ink` outline (two-way map↔list linkage, an existing behaviour that must survive) | **120 ms** | `ease-out` |
| 3 | Page scrolled > 0 | sticky header gains `--shadow-pop` and a 1 px bottom edge | **150 ms** | `ease-out` |
| 4 | `:focus-visible` | 2 px ring appears | **0 ms** — instant | — |

Nothing else moves. No looping animation exists anywhere in the stylesheet, so WCAG 2.2.2 (Pause,
Stop, Hide) is satisfied by construction rather than by a control — which is the only way it *can* be
satisfied here, since the current marquee pauses on hover only and is unreachable by keyboard and
touch [a11y-26, att-26].

### Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition-duration: 1ms !important; animation: none !important; }
}
```

This is sufficient **because there is nothing to suppress**. The current blanket
`animation-duration: 0.001ms` leaves infinite-iteration animations technically running at high
frequency and does nothing at all to JS-driven count-ups [a11y-25]. Both classes of problem are
deleted rather than muted. Liveness is expressed by a **timestamp and a delta** —
«Янгиланди: 10.08.2026 · +14 ташкилот 24 соатда» — which is more convincing evidence of freshness than
a pulsing dot and costs no attention [att-tradeoff-6, a11y-tradeoff-6].

---

## 9. CHART RULES

### Global contract — enforced in `lib/echarts.ts` and `components/Chart.tsx`, not at call sites

| Rule | Value |
|---|---|
| Renderer | **`SVGRenderer`** replaces `CanvasRenderer`. Gives DOM nodes, selectable text, correct print, and a surface for `aria` [a11y-tradeoff-2]. |
| Accessibility | `aria: { enabled: true, decal: { show: true } }`. ECharts' generated description is a **fallback only**; the real text alternative is the hand-written finding sentence plus the adjacent table [a11y-19]. |
| Animation | `animation: false`, globally, no exceptions. |
| Titles | **Never** `option.title`. Titles, subtitles, sources and footnotes are DOM siblings so they can be selected, translated, zoomed to 200 %, read by a screen reader and pasted into Word [ex-29]. |
| Colour | Read from `lib/scales.ts`, which mirrors the §11 hexes. ECharts cannot resolve CSS custom properties; a test asserts `lib/scales.ts` and `app/globals.css` agree, so the two can never drift [audit-shell §4.11]. |
| Fonts | `--font-plex-mono` for numeric labels and axis values, `--font-golos` for words. Minimum **13 px**. |
| Tooltip | `confine: true`, `enterable: true`, dismissible with `Escape` via a keydown handler dispatching `hideTip`, and it never carries a figure the screen does not otherwise state [a11y-16, a11y-17, att-19]. |
| `visualMap` | **`calculable: false`**, always. Draggable handles let a leader silently blank regions out of a choropleth with no undo [audit-shell §4.8]. |
| Gridlines | ≤ 5 per axis, 1 px `--color-edge/30`, only where a label explains them; none on the category axis [enc-13]. |
| Legends | **Off by default.** Series are direct-labelled. A legend appears only where direct labelling is geometrically impossible, and then in data order [enc-21, ds-33, ex-8]. |
| Gaps | `connectNulls: false`, everywhere [enc-29, ds-31]. |
| Bar geometry | Zero baseline, always, on every bar/column/stacked/area series [enc-9, ds-30]. |
| Empty state | Three distinct states with three messages: "no data yet", "genuinely zero", "could not load". One never stands in for another [ds-26]. |
| Deleted imports | `PieChart` is removed from the `echarts.use([...])` list, which makes rule violations impossible rather than discouraged. |

### Per chart type

**1. Штат чизғичи** — see §3. Not an ECharts chart: plain SVG, so it is cheap enough to render in a
table cell and identical on the server.

**2. Ranked horizontal bar list** (regions, districts, specialties).
Sort: worst-first on the metric named in the `<h1>`, always; never alphabetical, never by region code
[enc-6, num-17]. Bars horizontal so the Cyrillic labels are readable. **All rows visible** — 14–17
rows never paginate and never sit in an inner scroller. Bar length is normalised to the **axis
maximum**, which is 100 % for a share metric, so a full bar means full [audit-tarkib §4.3]. One
colour for every bar [ds-34]. Value direct-labelled at the bar end plus the absolute count. Benchmark
drawn as a labelled `--color-ink` reference line with its number printed [enc-26, ex-17]. Where a
chart and a table show the same ranked data on one screen they share a sort direction [enc-8].
Implemented as plain DOM + the `md` Штат чизғичи, not ECharts.

**3. Choropleth** (`RegionMap`, one component, config-driven).
One variable only [ex-15]. Rate/share/index only, never a count [enc-14]. Fixed breaks from
`lib/scales.ts` (§4). Five classes. Polygons stroked 1 px `--color-edge`. Geographic regions only —
the three non-geographic groups are excluded from the map and shown in the list with the
`republicHint` string that exists in `uz.ts` and is currently never rendered [audit-overview §4.12].
Tashkent-city enclave marker retained (the city is otherwise unclickable) and coloured by the **same
class function** as the polygons. Key prints both numeric endpoints, the metric name, the unit, and
«Шкала нисбий» when the regime is relative [enc-15]. No-data = hatch. Legend background 80 % opaque
panel where it overlays the map [ds-36]. Never the sole evidence; always paired with the ranked list
and linked to it with `aria-describedby` [enc-20, ex-14].

**4. Ordered distribution bars** (age, tenure, qualification, completion bands).
**Natural order preserved** — never re-sorted by size [enc-7]. Single hue: ramp class 4 for all bars,
or ramp classes 5→1 in natural order where the band *is* the quantity. Direct-labelled with count and
share. Zero baseline. A structurally empty band is **removed, not drawn** — `/toldirilish`'s 1–25 %
band holds exactly 0 organisations in the real data and spends a sixth of the chart on nothing
[audit-toldirilish §4.10].

**5. 100 % composition bar** (staff categories).
At most **four named segments plus one aggregated «бошқа»** in `--color-edge/45` [enc-4]. Segments in
ramp classes 5, 4, 3, 2 in fixed order. Direct-labelled beneath the bar with count and share — the
existing `CompositionStack` labelling is the house pattern and should be copied, not replaced. The
full six-way breakdown lives in a sorted table on the region page, where colour carries nothing
[enc-tradeoff-4].

**6. Trend line** (connection / completion over snapshot dates).
Line only — **no area fill**, which implies an integral nobody asked for. Truncated y-axis is
permitted here and only here, on three conditions: the mark is a line, the axis minimum is printed as
a tick label, and the truncation is justified in a code comment [enc-10]. Constant tick increments
[ds-32]. Target drawn as a labelled `markLine` with its value and its date. **Never join across a gap**
— break the line and annotate both ends [enc-29, ds-31]. With a single snapshot the chart renders one
point and the `trendSingle` caveat string (written, translated, never rendered today) [audit-toldirilish
§4.15]. Never a second y-axis [enc-11].

**7. Forecast bars** (pension).
Measured and projected values **never share a style**: measured = solid `--color-blue`; projected =
panel ground with a 45° blue hatch, plus an asterisk in the axis label, plus a method note — three
channels, so the distinction survives greyscale and a screenshot [num-21]. Projections render as a
**range**, or as a point with its assumption stated in the same sentence, never as a bare single
number [num-22], and are rounded more coarsely than measurements [num-5].

**8. Small multiples**, wherever used: identical y-axis range and identical class breaks across every
panel, stated once above the grid [enc-12, ex-28].

**Forbidden outright:** pie, donut, ring, gauge, radar, treemap, 3-D anything, dual axes, gradient
fills on a data mark, drop shadows on a data mark, textures that are not the two specified hatches
[enc-2, enc-31].

---

## 10. THE DELETE LIST

### `app/globals.css`

| Deleted | Reason |
|---|---|
| `body::before` aurora + `@keyframes aurora` | 22 s infinite blurred luminance field behind every number. |
| `body::after` 46 px grid overlay | Ambient texture behind dense tabular Cyrillic; costs contrast, carries nothing. |
| The two fixed radial washes on `body` | Decoration that makes the effective background of every card unmeasurable. |
| `.card` gradient + `backdrop-filter: blur(10px)` | The blur exists only to soften decoration that is now gone; the gradient breaks the contrast maths (`ink-faint` 3.85:1 on it). |
| `--shadow-card`, `--shadow-lift`, `--shadow-band` | Three elevation levels where one screen may use one [att-24]. |
| `.glow-ul`, `.glow-un`, `.glow-sov`, `.glow-goal` | Luminance halo on digits; makes contrast unmeasurable by any checker and manufactures halation on purpose. |
| `.text-grad`, `.text-grad-ul` | A glyph with two luminances has no testable ratio, and `background-clip: text` is not reset by the print rules — the hero figure risks printing as a transparent hole. |
| `.border-live`, `@property --bg-angle`, `@keyframes spin-border` | A light orbiting the page's most important number every 7 s, forever. |
| `.marquee-track`, `@keyframes marquee` | A 44 s ticker: unreadable while moving, unscannable at rest, and a WCAG 2.2.2 Level A failure with no pause mechanism. |
| `.live-dot`, `@keyframes livePulse` | Claims live data that changes about once a day. |
| `.syncing`, `@keyframes shimmer`, `.blink`, `.rise` | Zero call sites. Dead. |
| `.eyebrow` | 10.6 px uppercase letter-spaced mono Cyrillic in the faintest ink — three legibility taxes on one label, applied to load-bearing words. |
| `body { letter-spacing: -0.006em }`, `.tnum { letter-spacing: -0.01em }` | Negative tracking on the Cyrillic that most needs open counters. |
| `:root { color-scheme: dark }` and the entire dark token set | Replaced wholesale (D1). |
| `--color-ul`, `--color-un`, `--color-och`, `--color-warn`, `--color-goal`, `--color-sov*` and every `*-soft` | Two ambers 8 units apart with three jobs; a status grey identical to disabled-text grey; a goal gold spent on a nav promotion. |
| `header, footer, nav { display: none }` in `@media print` | Strips the ministry attribution, the source line and the geoBoundaries CC BY 4.0 credit — a licence obligation. |

### Components

| Deleted / merged | Reason |
|---|---|
| `motion/AnimatedNumber.tsx` | Renders a false number in the largest type on the page for 1.2 s of every visit. |
| `motion/Reveal.tsx` (`Reveal`, `RevealGroup`, `RevealItem`) | Starts content at `opacity: 0` gated on an observer; produced a blank hero and ~600 px of empty page in the audit capture, and a blank paste into Word. |
| `LiveFeed.tsx` | WCAG 2.2.2 failure; its ▲/▼ is a hardcoded `percent >= 0.75` threshold rendered as a direction — an invented claim; and it restates the ranking below it in the opposite sort order. |
| `LiveStatus.tsx` (header clock + pulsing dot) | Shows the viewer's own clock beside day-old data; captured as `--:--:--`. |
| `ReadinessRing.tsx` | Draws one number a second time, 40 px from where it is already printed, with its own label switched off to hide the duplication. |
| `pension/PensionDonut.tsx` | Part-to-whole on angle/arc; must become a 100 % bar [enc-2]. |
| `StatTile.tsx` | Four same-weight tiles for facts of unequal importance, with no comparator slot. Replaced by the band-2 `Fact`. |
| `NationalBar.tsx` | Same three counts and three shares as the KPI row, 120 px apart. Folded into the Штат чизғичи. |
| `AttentionStrip.tsx` | `sort().slice(0,3)` of the list directly above it. The worst three are marked *inside* the ranked list. |
| `UzMap` + `completion/CompletionMap` + `pension/PensionMap` + `tarkib/TarkibMap` + `vakansiya/VakansiyaMap` → **`RegionMap`** | 1 256 lines of copy-paste that has already diverged: one clone reverses the ramp with only a comment to warn you. |
| `NationalBoard` + `CompletionBoard` + `TarkibBoard` + `VakansiyaBoard` + `PensionBoard` → **`RankedList`** | Same object five times. |
| All 11 table components → **`DataTable`** + per-route column config | Zero captions and zero `scope` attributes across all eleven; six independent row heights; three different truncation strategies. |
| `CompositionPanel` + `CompositionStack` → one component with a `dense` prop | They declare the same `SEGMENTS` array twice, each with a comment promising they agree. |
| `ConnectionRegionTable` + `CompletionRegionTable` | Line-for-line twins that borrow each other's i18n strings across modules. |
| The duplicated `Arrow()` SVG and the four link-card templates | One component, four uses. |
| `lib/format.ts:rampColor()` and the five hard-coded `RAMP` arrays | Two definitions of one scale currently paint the same value two different colours in one picture. |
| `pension-metrics.ts:riskColor` / `riskT` as *colour* functions | Ramp direction never flips (§4); they survive only as class-index functions. |

### Page elements

| Deleted | Reason |
|---|---|
| The gold highlight + glow on the `/toldirilish` nav pill | The loudest object in the chrome is a promotion, and it overloads the goal colour so gold means two things. |
| The two nav group captions at 0.55 rem `white/40` | Internal departmental taxonomy, illegible at laptop distance; the grouping survives as spacing and a divider. |
| `CENTRAL_BASELINE = 0.48` and the "+42 фоиз бандига ўсди" chip on `/toldirilish` | A recollection, admitted as such in its own comment, rendered as the most persuasive object on the page. Violates the project's data-honesty rule outright. |
| The ▲/▼ threshold glyphs | Assert a direction the data does not contain. |
| The `1–25 %` completion band | Structurally empty in the real data. |
| Every `max-h-[420px]` / `max-h-[70vh]` inner scroller on a ≤ 25-row list | Hides rows behind an 8 px low-contrast scrollbar and traps the page scroll. |
| Every `hidden sm:table-cell` / `md:` / `lg:` on a real data column | On-screen truth ≠ exported truth, with no indication anything was hidden. |
| Login: 14 staggered entrances, the shake, the 650 ms artificial delay, the fake "Тизим фаол" strip | Ceremony on the path to the data; a system-health claim made before authentication. |
| `PieChart` from `lib/echarts.ts` | Makes §9's prohibition structural. |

---

## 11. TOKEN BLOCK

Replaces `app/globals.css` in full. Paste as-is.

```css
@import "tailwindcss";

/* ============================================================================
   HRM ARGOS — design system v2 «clarity»
   Navy chrome, light instrument canvas. One blue for what exists; vacancy is
   the absence of ink. Nine colour tokens, seven type steps, no decoration.
   Governed by docs/redesign/00-design-system.md — do not add a token here
   without adding its rule there.
   ========================================================================== */

@theme {
  /* Clear Tailwind's default palette so a non-token colour cannot be written.
     `transparent`, `current` and `inherit` remain available as keywords. */
  --color-*: initial;

  /* --- surfaces --- */
  --color-paper:  #F1F4F8;  /* page ground inside <main>                     */
  --color-panel:  #FFFFFF;  /* panels, tables, rule-track ground, chrome text*/
  --color-navy:   #0E2A52;  /* header, nav, footer — and nothing else        */

  /* --- ink --- */
  --color-ink:    #0E1B2A;  /* 17.37:1 on panel · 15.75:1 on paper           */
  --color-ink-2:  #4C5D72;  /*  6.74:1 on panel ·  6.11:1 on paper           */

  /* --- lines --- */
  --color-edge:   #7E8C9C;  /*  3.43:1 on panel — structural, never text     */

  /* --- meaning: one each, no more --- */
  --color-blue:   #15539E;  /* what exists: band, bar, line, link, focus     */
  --color-alarm:  #B3261E;  /* a STATED threshold is breached. Max 3/screen. */
  --color-target: #17643B;  /* a STATED target is met. Benchmark marker only.*/

  /* --- sequential map ramp: tints of --color-blue at equal CIE L* steps --- */
  --color-ramp-1: #E1E9F2;  /* L* 92 — ink label                             */
  --color-ramp-2: #AEC3DD;  /* L* 78 — ink label                             */
  --color-ramp-3: #7B9EC8;  /* L* 64 — ink label                             */
  --color-ramp-4: #4979B4;  /* L* 50 — panel label                           */
  --color-ramp-5: #15539E;  /* L* 36 — panel label (= --color-blue)          */

  /* --- type scale: 7 steps, no eighth --- */
  --text-figure-xl: 2.75rem;   /* 44px */
  --text-figure-xl--line-height: 1;
  --text-figure-xl--letter-spacing: -0.02em;
  --text-figure-xl--font-weight: 600;

  --text-title: 1.75rem;       /* 28px */
  --text-title--line-height: 1.214;
  --text-title--letter-spacing: -0.01em;
  --text-title--font-weight: 700;

  --text-figure-md: 1.5rem;    /* 24px */
  --text-figure-md--line-height: 1.167;
  --text-figure-md--letter-spacing: -0.01em;
  --text-figure-md--font-weight: 600;

  --text-section: 1.125rem;    /* 18px */
  --text-section--line-height: 1.444;
  --text-section--letter-spacing: 0em;
  --text-section--font-weight: 700;

  --text-body: 1rem;           /* 16px */
  --text-body--line-height: 1.5;
  --text-body--letter-spacing: 0em;
  --text-body--font-weight: 400;

  --text-label: 0.875rem;      /* 14px */
  --text-label--line-height: 1.429;
  --text-label--letter-spacing: 0em;
  --text-label--font-weight: 500;

  --text-micro: 0.8125rem;     /* 13px — absolute floor */
  --text-micro--line-height: 1.385;
  --text-micro--letter-spacing: 0em;
  --text-micro--font-weight: 400;

  /* --- space, radius, elevation --- */
  --spacing: 0.25rem;                /* 4px base: p-1..p-24 all land on scale */
  --radius-panel: 0.375rem;          /* 6px — the only radius on a surface    */
  --radius-chip: 0.25rem;            /* 4px — chips, buttons                  */
  --shadow-pop: 0 2px 8px rgb(14 27 42 / 0.10);  /* sticky header + menu only */

  /* --- layout --- */
  --container-page: 77.5rem;         /* 1240px                                */
  --breakpoint-sm: 40rem;
  --breakpoint-md: 48rem;
  --breakpoint-lg: 64rem;
  --breakpoint-xl: 80rem;
}

@theme inline {
  /* `inline` because these resolve against next/font variables on <html>. */
  --font-sans:  var(--font-golos), ui-sans-serif, system-ui, sans-serif;
  --font-serif: var(--font-pt-serif), Georgia, "Times New Roman", serif;
  --font-mono:  var(--font-plex-mono), ui-monospace, "Cascadia Code", monospace;
}

@layer base {
  :root { color-scheme: light; }

  html { -webkit-text-size-adjust: 100%; }

  body {
    background: var(--color-paper);
    color: var(--color-ink);
    font-family: var(--font-sans);
    font-size: var(--text-body);
    line-height: 1.5;
    letter-spacing: 0;              /* Cyrillic counters stay open           */
    -webkit-font-smoothing: antialiased;
    min-height: 100dvh;
  }

  /* Headings and the finding sentence are the serif's only territory. */
  h1, h2, h3 { font-family: var(--font-serif); font-weight: 700; }
  h1 { font-size: var(--text-title);   letter-spacing: -0.01em; }
  h2 { font-size: var(--text-section); letter-spacing: 0; }
  h3 { font-size: var(--text-body);    letter-spacing: 0; }

  /* Focus: 2px / ≥3:1 on both sides, adopted from SC 2.4.13 as the house
     floor because it is the only version of "focus visible" you can check
     by looking at a screen. */
  :focus-visible {
    outline: 2px solid var(--color-blue);
    outline-offset: 2px;
    border-radius: var(--radius-chip);
  }
  .on-navy :focus-visible { outline-color: var(--color-panel); }

  /* Nothing may be focused underneath the sticky chrome. */
  :target, [id] { scroll-margin-top: 7rem; }   /* 112px = 100px chrome + 12  */

  ::selection { background: color-mix(in srgb, var(--color-blue) 18%, transparent); }
  a, button { -webkit-tap-highlight-color: transparent; }
  input::placeholder, textarea::placeholder { color: var(--color-ink-2); }

  /* Tables: hairlines only, no zebra, one row height per density. */
  table { border-collapse: collapse; width: 100%; }
  caption { text-align: left; }
  th, td { border-bottom: 1px solid color-mix(in srgb, var(--color-edge) 30%, transparent); }
  th { font-weight: 600; }
  th[scope="col"] { color: var(--color-ink-2); }

  /* The scrollbar is a real affordance here — tables scroll sideways. */
  .scroll-x { overflow-x: auto; scrollbar-width: thin;
              scrollbar-color: var(--color-edge) transparent; }
}

@layer components {
  /* A panel is justified only for a chart, a table, a map, or a link target. */
  .panel {
    background: var(--color-panel);
    border: 1px solid color-mix(in srgb, var(--color-edge) 45%, transparent);
    border-radius: var(--radius-panel);
    padding: calc(var(--spacing) * 6);          /* 24px */
  }
  .panel .panel { border: 0; padding: 0; }      /* nesting is a defect: neutralise */

  /* Every numeral in the product. Replaces .tnum — note: no tracking. */
  .num {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    font-feature-settings: "tnum" 1;
    letter-spacing: 0;
    /* The separator stays U+00A0 (CLDR, lib/format.ts, pinned by a test, and it
       must survive copy-paste). Plex Mono gives it a full 0.6em cell — a digit's
       width — so «12 123» reads as two numbers. Presentation-only correction:
       a 0.3em gap, half a digit, visible at 13px and at 44px alike. */
    word-spacing: -0.3em;
  }

  .sr-only {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  /* Sufficient because nothing loops: every animation was deleted, not muted. */
  *, *::before, *::after {
    transition-duration: 1ms !important;
    animation: none !important;
  }
}

@media print {
  /* Leaders print for meetings. Provenance is a licence obligation and must
     survive; only the interactive nav is dropped. */
  body { background: #fff; }
  nav, .no-print { display: none !important; }
  header, footer { display: block !important; background: #fff; color: #000; }
  .panel { break-inside: avoid; border-color: #999; }
  a[href]::after { content: ""; }
}
```

Accompanying required change in `app/layout.tsx` (verified against
`node_modules/next/dist/docs/01-app/03-api-reference/02-components/font.md` for this Next version):

```ts
import { Golos_Text, IBM_Plex_Mono, PT_Serif } from "next/font/google";

const golos    = Golos_Text({ variable: "--font-golos",     subsets: ["latin","cyrillic"], weight: ["400","500","600","700"], display: "swap" });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin","cyrillic"], weight: ["400","600"],           display: "swap" });
const ptSerif  = PT_Serif({ variable: "--font-pt-serif",    subsets: ["latin","cyrillic"], weight: ["400","700"],           display: "swap" });
```

`lib/scales.ts` mirrors the ramp and the meaning tokens as hex literals for ECharts, with a test
asserting parity against this file.

---

## 12. QUALITY FLOOR

A screen is not done until every line below passes. Each is checkable from a screenshot, a keyboard,
or a grep — none requires asking the implementer what they meant.

**Contrast**
1. Every string < 18.66 px regular measures ≥ **4.5:1** against the colour actually painted behind it.
2. Every chart mark, axis, track border, tick and polygon boundary measures ≥ **3:1** against its own
   background. The four declared sub-3:1 values in §4 are the complete list of exceptions.
3. The screen converted to greyscale loses no fact [enc-22].
4. No `text-shadow`, no `background-clip: text`, no gradient on a data mark.

**Focus and keyboard**
5. Every clickable element is a `<button>` or `<a href>`; canvas hit-testing is not keyboard access
   [a11y-11].
6. Every focusable element shows a **2 px ring at ≥ 3:1 against both** the control and its
   surroundings; no local `outline: none` without an equivalent.
7. Tabbing through the page never lands under the sticky header (`scroll-margin-top: 7rem`).
8. Every map has a focusable ranked list in the same order with the same values, where activating an
   entry does what clicking the polygon does [a11y-15].
9. Every pointer target is ≥ **24 × 24 px** or has 24 px of clear spacing. Whole table rows are the
   target rather than small in-row controls [a11y-14].
10. Sortable headers are real `<button>`s inside `<th>`, with `aria-sort` on the sorted column only
    and a visible arrow [ex-22].
11. Tooltips are dismissible with `Escape`, hoverable, and persistent [a11y-16].

**Reduced motion**
12. `prefers-reduced-motion: reduce` removes nothing but transitions, because nothing loops and no
    motion is JS-driven.
13. Six seconds after load with no input, nothing on the screen is moving.

**Responsive**
14. Everything except a data table reflows to **320 px** with no horizontal page scroll [a11y-23].
15. Data tables scroll inside their own container with the first column frozen; **no data column is
    dropped at any width**.
16. The route answers its own question above the fold at **1366 × 768**.
17. At 200 % zoom no content is lost.
18. **Screenshot the route with JavaScript disabled: it must be complete and correct** — every figure
    at its true value, no blank region, no collapsed chart box.

**Honesty**
19. The snapshot date is on screen. Where the route mixes datasets, **each** carries its own date and
    population — the overview stacks 02.07, 24.07 and 06.08 data today with no seam [audit-overview §4.2].
20. `isSeed` is rendered as a visible badge whenever it is true.
21. Every percentage shows its denominator in the same component.
22. Every headline figure carries exactly one labelled comparator, or none — never an invented one.
23. Every target on screen is one of the two documented, dated ministry targets (100 % уланиш by
    15.08.2026; 100 % тўлдирилиш by 15.09.2026) or a target the data itself defines (vacancy → 0,
    уланмаган → 0, 0 %-organisations → 0). **No WHO norm, no per-10 000 figure, no staffing
    standard** — this repo holds no population denominators at all [audit-data §5.3].
24. No data renders as `—`, never as `0`, never as the bottom of a ramp, never as a dropped row.
25. Measured and projected values differ in **three** channels (fill treatment, label mark, method
    note).
26. Every finding sentence is computed from the live dataset through a template; grep the i18n files
    for a hand-written claim about a value.
27. The three national head-counts (689 089 ARGOS · 544 674 tarkib · 3 886 / 1 721 organisations) are
    never placed in one row without their date and population labelled [audit-data §6.1].
28. Every panel carries its source and as-of date **inside the panel**; no caveat lives only in the
    footer, a tooltip, or an image.
29. Every table has a `<caption>` with its row count and applied sort, and `scope` on every header
    cell.
30. `lib/format.ts` is the only place a number becomes a string, the separator is U+00A0, and a test
    pins the codepoint.

**Build gates** (`npm test`, `node --test`)
31. `lib/i18n/ru.ts` has the identical shape to `uz.ts` — enforced by `type Strings = typeof UZ`.
32. No string in either file exceeds 25 words; none contains «хатолик», «нотўғри», "please", "sorry",
    an error code, or an evaluative intensifier in data copy [ds-10, num-29].
33. `lib/scales.ts` hexes equal the `@theme` hexes.
34. No component calls `.toFixed`, `.toLocaleString` or `String(n)` on a rendered value.
35. `echarts.use([...])` does not include `PieChart`.
36. No `font-size` in the codebase resolves outside the seven type tokens, and no responsive rule
    changes one — `figure-xl` is 44 px at 320 px and at 1920 px.
37. Every `fmtPct`/`fmtPctOf` on a **measured** percentage is called with digits **1**, whatever slot
    it lands in — figure, prose, table, ranked row, rule value block, `benchmarkLabel`, `Benchmark`
    `label:`/`delta:`, `Fact` basis (§5). Digits **0** appears in exactly three places, all **scale
    labels**, each carrying a comment that says so: map class breaks, a chart `axisLabel.formatter`,
    and `RULE_SCALE`. A fourth zero is a defect, not a style.
38. No `ShtatRule` anywhere is passed `benchmark={1}` (§3); a dev build warns on it.
39. `TotalRow.cells.length === columns.length - 1` on every table (`21-components §1.22`), and
    `DataRow.cells.length === columns.length`. Both asserted at dev time.
40. No dictionary function is passed across an RSC boundary, and no dictionary function takes a
    `number` except `pension.finding`/`findingRegion`'s `nearly: boolean`
    (`20-i18n-manifest §0` rule 5, §6.3 rule 1).
41. Every `RegionMap` whose metric is in the `relative` regime is passed `endpoints`, and its
    `RampKey` prints both numbers and «Шкала нисбий».
42. Every `RankedList` whose `flag` marks a row outside the first three is passed `flagNote`.

---

## 13. SPEC CHANGELOG — adversarial review, close-out

Three reviewers examined the spec set and returned 21 findings. Each was re-verified against the
files and against `data/tarkib-2026-08-03.json` before anything was changed. **20 applied, 2
rejected in part.** Every figure quoted below was recomputed from the bundled data, not copied from
the review.

Items **23–27** were added later, by a second pass that read the *rendered* page rather than the
specs. They are the findings a spec review cannot produce: two are two correct rules colliding in
one object, one is column arithmetic that only a browser performs, one is a font metric, and the
last is a rule that was generating contradictions faster than they could be fixed. Where an item
below overturns something in the body of this document, **§13 wins**; where two items below
disagree, the **higher number** wins (27 supersedes 26 supersedes 5).

### Blocking — applied

| # | Finding | Resolution |
|---|---|---|
| 1 | `10-route-pensiya.md:546` passed the *function* `S.pension.whereHint` into `WhereBand`, a `"use client"` primitive whose `hint` is a `string` — the RSC failure §0.2 calls "the single most likely way to break the build in week one". | Call it on the server: `hint={S.pension.whereHint(fmtInt(geo.length))}`. §3.4's slot table corrected to show the call and to say why. |
| 2 | Three `Note` call sites pushed `(n: string) => string` entries into `NoteProps.items: string[]` — `tarkib.note.tashkentFlow`, `tarkib.note.dekretInside` (×2), `completion.noteFloor`. The manifest had templated all three in §3.5; the route specs were never updated. | All three called with formatted arguments. `/toldirilish` now derives `minStarted` from the data rather than quoting 27,9 %, and renders no note when nothing has started. |
| 3 | `00 §7`'s worked wireframe printed a Сирдарё row that exists nowhere: «4 118 · 2 216 · 612 · 53,8 % · 22,1 %», under the label «*from real data*», plus an order sentence «Сирдарё (1 902 ставка бўш)». | **Confirmed by recomputation.** Сирдарё's doctor row is штат **3 126,5** · жисмоний **1 682** · расман бўш **860,75** · таъминот **53,80 %** · 5-йиллик врач хавфи **44,35 %**; uncovered ставка **1 444,5**. Only the 53,8 % was real — the numerator and denominator had been reverse-engineered from it. Row and order sentence replaced with the measured values, which is what `10-route-tarkib.md §3A/§4A` already carried. |
| 4 | `21-components §1.1`'s canonical `ShtatRule` example committed three data errors: `band={75252}` under a prop documented as "Occupied"; `countsText`/`ui.rule.alt` whose parts sum to 87 375 of 101 654 ставка and 85,9 % of 100 %, silently dropping the 14 279 hidden ставка into a screen-reader sentence; and `benchmark={1} benchmarkLabel="100%"` on a metric with no target. | Example rewritten to reproduce `10-route-tarkib.md §3A` verbatim (`S.tarkib.ruleCounts` / `ruleAlt`, «қопланмаган», no benchmark) with the three traps written out beneath it so the next reader does not repeat them. |
| 5 | The governing figure was rounded differently on every route: `00 §5` says 0 decimals in `figure-xl`/`figure-md`/chips, one route obeyed, six shipped one decimal, and `21-components:333` contradicted the route it was modelled on. | **The constitution stands** — [num-2] sets the boundary at type size ("zero decimals in any tile, badge or map label ≥ 1.5rem", and 1.5rem *is* `figure-md`) and [num-tradeoff-3] applies it to this product by name. `overview`, `secondary` (×2), `toldirilish`, `tarkib` fact 3, the chips and `21-components` corrected to `fmtPct(_, 0)`. §5 gained the reasoning, the register table and grep gate 37. |

### Serious — applied

| # | Finding | Resolution |
|---|---|---|
| 6 | `TotalRow.cells` had no stated length and the four routes that build one disagreed: overview and tarkib used `columns.length - 1`, pensiya prepended a `cellText("")`, vakansiya said "same seven" for seven columns. Two of four would have rendered one column out of alignment, silently, with plausible numbers under the wrong headers. | Interface pinned to **`columns.length - 1`** (`label` IS column 0), with the dev-time assertion `DataRow` already has; pensiya and vakansiya corrected. A column with no total is `cellNone()`, never blank. |
| 7 | `RegionMap` had no way to supply the endpoints `RampKey` requires: `breaksOf()` returns `[]` for a relative metric, §0.5 forbids the primitive from formatting numbers, and both relative routes passed `breakLabels={[]}` with a comment hoping the key would print endpoints it could not obtain. | `RegionMapProps.endpoints?: [string, string]`, required when the regime is relative, forwarded to `RampKey`. `/vakansiya` computes `ramp` once over the geographic rows; `/pensiya` already had it. |
| 8 | `10-route-pensiya.md` passed raw numbers to two `string` dictionary parameters — `m.oneIn` (typed `number` in `lib/pension-metrics.ts:15`) and `geo.length`. | `fmtInt` on both. The route's own copy table, which declared `oneIn: number` against the manifest's `string`, corrected too. |
| 9 | `10-route-shell.md` called `S.notFound.hint(fmtInt(...))` against a manifest signature of `(n: number)` — the two docs disagreed in both directions. | **Manifest yields.** `notFound.hint` becomes `(n: string)` and the carve-out is withdrawn, leaving `nearly: boolean` as the dictionary's only non-string argument — a rule that fits in one sentence and that `tests/i18n.test.ts` can enforce structurally. The shell spec was already correct. |
| 10 | `21-components §4`'s adapter examples — the code seven engineers are told to copy — referenced keys the manifest deletes or renames (`S.units.totalRow`, `vakansiya.ofStavka`, `vakansiya.filled`, `tarkib.heroBosh`/`heroHidden`/`riskTile`/`ofShtat`/`riskBasis`/`allStaff`). | §4.2/§4.4/§4.5 re-keyed against manifest §2, **and** a precedence header added: the manifest supersedes these snippets on any key, and the route specs supersede them on any route detail. Manifest §3.7 records every corrected call site. |
| 11 | `/toldirilish`'s trend chart pointed `describedById` at `qaerda-list` — Band 3's ranking of 17 regions, which is already the map's text alternative. A time series of the national average is not described by a ranking of regions, and with `points.length === 1` there was no table to point at either. | The trend panel gets its own snapshot `DataTable` (сана · ўртача · Δ pp) with `id="trend-jadval"`, sorted chronologically to match the axis [enc-8]. `describedById` points at it, so the relationship is true at every history length. Four new keys. |
| 12 | `10-route-tarkib.md` claimed Тошкент шаҳри 76,1 % is "the only region under 100 %", inherited from `audit-data.md §4`. | **Two** regions are under 100 %: Тошкент шаҳри 76,08 % and **Тошкент вилояти 97,34 %** (45 077 ÷ 46 308,5). Corrected in the route (twice) and at the source in `audit-data.md`, so it cannot propagate again. |
| 13 | Doctor declared-vacant ставка printed as «12 124» in four places in `00` and one in `21-components`, against a stored `12123.25` and this document's own `fmtStavka` rule. It broke the identity 12 123 + 14 279 = 26 402 = 101 654 − 75 252 by one. | All corrected to **12 123**, with a standing instruction: no fractional ставка is rounded by hand anywhere in the specs — quote `fmtStavka(x)` output only. |
| 14 | `00`'s Band-1 exemplar («Врач ставкасининг тўртдан бири бўш … 75 252 таси эгалланган») overstated vacancy by more than 2× and called a head-count "occupied stavka". | Replaced with `/tarkib`'s shipped sentence («Врач штатининг 74,0 % қисми ходим билан қопланган: 101 654 ставкага 75 252 нафар врач…»), plus a rule: **«бўш» is never used for the coverage shortfall on this dataset**. Declared vacancy is 11,9 %; the rest is ўриндошлик, which is worked, not empty. |
| 15 | `/pensiya §2.4`'s region wireframe printed «ҳар 6 ходимдан биттаси» for 1 704 ÷ 10 512 = 16,21 % against 1/6 = 16,67 % — `nearly` is true, so §4.3 makes «деярли» mandatory. The reference picture of the page painted the exact overstatement the template exists to prevent. | «деярли» inserted, with the inequality written out so a future editor re-checks it. A caption now marks every regional figure in §2.1/§2.4 as an illustrative placeholder — `seed-kadrlar.json` ships `regions: []`, so none of them is a measurement and none may be quoted back as data. |
| 16 | Two incompatible mobile navs: shell (which owns `Nav.tsx`) specifies a nav that **wraps** to 2–3 rows and never scrolls sideways; `00 §7` and four route specs drew one row of horizontally scrollable chips. Five wireframes drew ~80 px of chrome that will not exist. | **Shell wins** — it owns the file and its argument is the audit's ([audit-shell §4.18]: a scrolling strip is a destination the leader cannot see). `00 §7` and the mobile wireframes in overview/toldirilish/vakansiya/pensiya redrawn with the wrapped nav and the real ≈ 168 px chrome. A resolution table in `10-route-shell.md §2.2` names the five specs it supersedes. **Fold budgets are unchanged**: every one is stated at 1366 × 768, where the nav is one 44 px row. |
| 17 | `figure-xl` had two mobile sizes — 36 px in two route specs and `00`'s own wireframe, 44 px in four others — and the 36 px version is an eighth type step that floor 36 greps for. | **44 px everywhere.** No clamp, no responsive prop on `Figure`. The arithmetic clears: the widest governing figure is «26 048» at ≈ 165 px inside a 358 px column. `00 §5` states it, `secondary §11.5` is closed as refused, tarkib's request is recorded and answered. |
| 18 | The 100 % benchmark marker was drawn on the connection rule by `/` and `/vakansiya` and refused by `/trend`, `/hududlar/[region]` and `/tarkib` — the same instrument, same metric, two appearances one click apart. | Settled in `00 §3` as a property of the instrument: **`benchmark` is never 1.** At 100 % the marker is a second 2 px ink vertical on top of the 100 % rule at the same x. `targetMet` now turns the 100 % rule itself `--color-target`; the dated target lives in the finding sentence and `OrderBand.deadline`, which floor 23 requires anyway. `overview.ruleTarget` and `vakansiya.ruleTarget` deleted; six call sites cleared; floor 38 greps for it. |
| 19 | `/trend`'s ranked list sorted by `Δpp` and drew the *level*, so sort key and bar length were different variables and the column of bars was unordered — the one thing the component exists to prevent. | The bar now encodes `Δpp`, the level moves to `countText`. This needed an origin, because a Δpp can be negative and a zero-length bar for −3 pp reads as "no movement": **`RankedListProps.axisMin?: number` (default 0)**, granted in `secondary §11.2a`, with `axisNote` mandatory. Two new keys; `trend.rowDelta` → `trend.rowLevel`. |
| 20 | The red alarm rule meant two different things on two routes with no visual difference: "the worst three rows" on five screens, "the three largest zero-entry blocks" on `/toldirilish`, where it lands on row **4**. | **`RankedListProps.flagNote?: string`**, rendered beneath the list beside `axisNote` and **required whenever a flagged row is not among the first three** — so the divergence can never ship unexplained. `completion.whereHint` goes back to naming the sort; the reason moves to `completion.flagNote`, next to the marks. Re-ranking by `zeroCount` was considered and rejected: floor 8 requires the list to match the map's order, and the map is classed on the average. |
| 21 | The in-cell `sm` rule was present in the region table on `/`, `/tarkib` and `/trend` and refused on `/vakansiya` and `/toldirilish`, with the refusal's argument applying equally to the routes that kept it. | Turned into a rule in `00 §3`: the `sm` rule is drawn only when the table's rows are **not** the units the page's ranked list already ranks on that metric. `/` and `/tarkib` (both region tables, and `/tarkib/mutaxassislik`'s) drop `ruleColumn`; `/trend`'s snapshot table (rows are dates) keeps it; the district, category and lavozim tables keep theirs. |
| 22 | The seed badge was specified twice: `00` and every wireframe drew «НАМУНА МАЪЛУМОТИ»; the manifest had replaced it with a 33-character all-caps string — uppercase Cyrillic at `micro`, in a 96 px band, in the alarm colour. | The manifest's **argument** is right (the seed holds real ARGOS figures; «намуна» calls them specimens) and its **string** is not. `ui.seed` = «Захира нусха» / «Резервная копия», sentence case; new `ui.seedHint` = «тизимга юкланмаган» carries the claim on the `AsOf` line in `ink-2`. Also answered explicitly: **the badge is not exempt from §5's uppercase-Cyrillic ban** — that is the pattern D9 deleted `.eyebrow` for, and the old string violated it too. All 30 occurrences updated; `PageHead.seedHint` added and wired on six routes. |

### Rejected, in part

**R1 — "the `/pensiya §2.4` Band-5 order line repeats the bare ratio."** It does not. The line the
finding cites is the bottom border of the ranked-list box; Band 5 reads «ТОПШИРИҚ: Сирдарёда 1 704
нафар …», a count with no ratio, and the «16,2 %» two lines above is the ranked row's own value,
which is correct. The finding's substance — the missing «деярли» in the Band-1 sentence — is applied
as item 15; the second location is not a defect.

**R2 — "the route specs budget their 390 px fold against a nav that will not be built."** The
wireframes did draw the wrong nav, and that is fixed as item 16. But no fold budget was computed
against it: `overview §2.2`, `toldirilish`, `vakansiya`, `pensiya` and `tarkib` all state their
above-the-fold claim at the reference laptop **1366 × 768** (floor 16), where the nav is a single
44 px row and the chrome is exactly 100 px. Nothing needed re-stating; the mobile chrome height is
now written on the wireframes so the question does not come back.

### Render pass — defects found by looking at the built page

The first three-band build of `/tarkib` and `/tarkib/[region]` was rendered at full resolution and
read as a reader would read it. Four defects came out of that pass; none of them is visible in a
spec, and two of them exist only *because* two correct rules met in one object. **Item 27 is the
pass's most important finding and did not come from the render at all — it came from item 26's own
fix failing in a new place, which is what finally identified the rule as the defect.** Items 23–27
continue the numbering above.

| # | Finding | Resolution |
|---|---|---|
| 23 | **Blocking.** `RankedList` truncated the region label to three or four characters — «Сир…», «Тош…», «Жиз…» — and **two rows read «Тош…»**: rank 2 Тошкент вилояти and rank 5 Тошкент шаҳри. The name is the row's primary key, so the decision object of Band 3 was unreadable and ambiguous. Cause: five fixed columns (rank 24, rule 144, value 72, count 112, chevron) plus 60 px of gaps and 16 px of padding = 435 px of a 5/12 list column that is **393 px wide at `lg`**, leaving the label the remainder, which was negative. | The label is the only flexible column and is **never end-truncated** — §6's identifying-column rule, which the board had not inherited. It wraps to a second line and carries `title`. The fixed columns were cut to what their content needs: rank 24 → 20, rule 144 → **112** (the floor below which §3 refuses to draw is 96), value 72 → **64** («100,0%» is 50 px in Plex Mono at `label`). `countText` **leaves the row and sits under the label**, where 195 px of mono text fits; as a column it was 112 px wide and wrapped anyway. Two gains beyond the fix: the count is now visible below `md`, where a `md:block` used to drop it — floor 21 wants the denominator at every width — and the label gets 231 px at the 1240 px container, 126 px at 1024 px, 185 px at 360 px. No abbreviation scheme: these are official names. |
| 24 | **Blocking.** Every ranked row printed the same share twice, ~40 px apart: «53,8%» in the `md` rule's value block and «53,8%» again in the row's own value column. Both were specified — `21-components §1.18` lists the `md` rule *and* `valueText`, and §3 had the `md` rule paint its own value block — so the implementer obeyed two rules and shipped a duplication. | The `xl` precedent (consequential 1) is generalised into a property of the instrument: **the share appears exactly once in the object the rule sits in.** New prop **`ShtatRule.valueBlock?: boolean`** (default `true`, `md` only): `false` where the container prints the share itself. `RankedList` passes it; `DataTable` needs nothing because `sm` never had a value block. `valueText` stays required at every size — it feeds the `title` attribute and the sr-only sentence. §3's value-block bullet, its sizes table and its ASCII, and `21-components §1.1`/`§1.18`, restated so the spec now matches. |
| 25 | **Serious.** The U+00A0 thousands separator rendered as a **double-width gap** in Plex Mono: the character occupies a full 0.6em cell — exactly a digit's width — so the fact figures «12 123» and «14 279» each read as two numbers rather than one. | Presentation only. The character stays U+00A0: it is CLDR's for `uz-Cyrl-UZ` and `ru-RU`, it is what `lib/format.ts` emits, `tests/format.test.ts` pins the codepoint, and it has to survive a copy-paste into a ministry report. `.num` gains **`word-spacing: -0.3em`**, leaving a 0.3em gap — half a digit — which is 3,9 px at `micro` and 13,2 px at `figure-xl`: still plainly a separator at both ends of the scale, never a second number. `em`, so it tracks the type step. It also brings the word gaps inside a mixed `.num` string («1 682 нафар · 3 127 ставка») from 0.6em down to a normal 0.3em word space. |
| 26 | **Serious.** The governing figure and the sentence above it stated **one quantity at two precisions**: `/tarkib` «74%» over «74,0%», `/tarkib/sirdaryo` «54%» over «53,8%». Produced by two correct rules meeting: §5 set `figure-xl`/`figure-md` at 0 decimals and prose at 1, and Band 1 puts them 200 px apart. | **§5 overturned for the two figure slots: a percentage in `figure-xl`/`figure-md` carries 1 decimal.** The deciding reason is external — these exact figures are quoted in the ministry's printed «Кадр» reports (Сирдарё is **53,8 %** throughout) and the dashboard may not contradict the minister's own papers. [num-2] justifies 0 decimals by comparison speed across *a row of tiles*; D2 deleted the tile row, so the condition it was written for does not exist here, while [num-3] (identical decimals for one quantity) now applies inside the band. Unchanged: absolute counts and ставка; map class-break labels (scale constants); `Benchmark` chips, which by D2 always state a **different** quantity from their figure and therefore cannot contradict it. §5's rounding table, its resolution paragraph, floor 37 and both §7 wireframes updated; six call sites in `app/tarkib/**` moved to digits `1`. **Superseded three days later by item 27**, which found this fix incomplete for the reason stated there. |
| 27 | **The slot-based rounding rule is the defect.** Item 26 fixed «74%» over «74,0%» and immediately produced a new pair one page along: `/tarkib/[region]` printed the republic's coverage as «74,0%» on the `xl` rule's `benchmarkLabel` and «74%» in the `benchRepublic` chip, 60 px apart — the same quantity, `nat`, at two precisions. Items 5 and 26 had both assigned precision by **slot** (figure / prose / table / chip). A reader perceives precision by **quantity**, so any two slots naming one quantity can contradict each other, and a slot rule guarantees that eventually two will. Three attempts, three contradictions: the rule was generating them. | Replaced with a rule that cannot: **a percentage that is a MEASUREMENT carries one decimal in every slot — figure, prose, table, ranked list, rule value block, benchmark marker label, chip, delta and fact basis alike; a percentage that is a SCALE LABEL carries none.** Scale labels are a real category, not a carve-out: a map class break, a chart axis tick and the ruler's 0/25/50/75/100 % marks measure nothing — they are the graduations a measurement is read against, so an integer is what they *are*. Applied: six further call sites in `app/tarkib/**` (four `Benchmark` chips, one `Fact` basis comparator, one chip that is also a marker label) moved to digits `1`; the three surviving zeros each gained a comment naming it a scale label so a straggler can be told from a survivor. Untouched, because neither is about slots: counts and ставка, and `fmtPctOf`'s `< 100` denominator floor [num-13]. §5's rounding table now keys on measurement-versus-scale rather than on slot; floor 37 rewritten to grep for it. **This closes the open item item 26 recorded.** No dictionary string changed — every converted value was already a `${…}` parameter, so `uz.ts`/`ru.ts` stayed shape-identical. |

### Consequential changes the findings did not name

Forced by the resolutions above, and listed so nobody reads them as drift.

1. **The `xl` rule no longer prints its own value block.** Resolving item 5 exposed it: `Verdict`
   renders `<Figure size="xl">` *and* an `xl` `ShtatRule` whose value block `00 §3` also set at
   `figure-xl`. With figures at 0 decimals and value blocks at 1, that is «67%» stacked on «66,9%» —
   two 44 px numerals of one quantity, breaching D2 and "exactly one `figure-xl` per route".
   `Figure` is now the value block; `valueText` stays required and feeds the `title` attribute and
   the sr-only sentence. `10-route-vakansiya.md §11` had already filed this as a foundation request.
2. **`ui.units.republic` replaces `ui.table.republic`** at `/vakansiya`'s total row, per manifest
   §3.4, which that route had already agreed to follow.
3. **Quality floor gains items 37–42**, one per resolution that is checkable by grep: the decimal
   register, `benchmark ≠ 1`, the two cell-length rules, no function and no `number` across the RSC
   boundary, relative-ramp endpoints, and `flagNote`.
4. **Six new dictionary keys, two renames, two deletions.** New: `ui.seedHint`,
   `completion.flagNote`, `completion.trendCaption`, `completion.colDate`, `completion.colAvg`,
   `completion.colDelta`, `trend.axisNote`. Renamed: `trend.rowDelta` → `trend.rowLevel`;
   `ui.seed` re-worded. Deleted: `overview.ruleTarget`, `vakansiya.ruleTarget`. `uz.ts` and `ru.ts`
   must both carry all of them or `type Strings = typeof UZ` fails the build.
