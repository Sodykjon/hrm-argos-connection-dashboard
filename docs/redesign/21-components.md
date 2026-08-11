# 21 — COMPONENT CONTRACT

Branch `redesign/clarity`. Governed by `docs/redesign/00-design-system.md` (the constitution).
Where that document states a value, this one states the **interface** that carries it.

Seven engineers implement the routes in parallel. They all import from `components/ui/`. Nobody
edits a file they do not own. **This file is an interface definition, not a suggestion**: if a prop
is not written here it does not exist, and if a file is not assigned here it must not be touched.

Read in this order: §0 conventions → §1 primitives → §5 ownership → §6 integration rules. §2 tells
you which corpse your route is still importing; §3 and §4 tell you how to feed the primitives.

---

## 0. CONVENTIONS THAT APPLY TO EVERY PRIMITIVE

### 0.1 Three runtime classes

| Class | Marker | Rule |
|---|---|---|
| **dual** | no directive at the top of the file, **no hooks, not `async`** | Renders identically in a Server Component tree and inside a Client Component. This is the default and the majority. A dual primitive gets every word as a plain `string` prop. |
| **client** | `"use client"` | Only where hover state, sorting, filtering, `xlsx`, `ResizeObserver` or ECharts is required. Reads its own generic words with `useS()`. |
| **server-only** | `async` + `await getS()` | **Does not exist in `components/ui/`.** No primitive is async. Data loading and string lookup happen in the route's `page.tsx`. |

Why no async primitives: `StatTile` awaited `getS()` once per tile to render one word
[audit-shell §4.26], and an async primitive cannot be reused inside a client component. Both
problems disappear when strings arrive as props.

### 0.2 The string rule (memorise this)

- **dual primitive** → every visible word is a `string` prop. It never imports `@/lib/i18n/*`.
- **client primitive** → generic, primitive-owned words (`«қатор»`, `«Шкала нисбий»`, `«Excel'га
  юклаш»`) come from `useS().ui.*` inside the component. Route-specific words (captions, column
  headers, titles, findings) still arrive as **plain string props**.
- **Never pass a function-valued dictionary entry across the RSC boundary.** `S.ui.table.rows` is
  `(n: string) => string`; functions are not serializable, so passing it from `page.tsx` to a client
  primitive is a runtime crash, not a type error. This is the single most likely way to break the
  build in week one. Call the function on the server and pass its **result**, or let the client
  primitive read it from `useS()` itself.

### 0.3 Serialization

Everything a Server Component passes to a `"use client"` primitive must be serializable: strings,
numbers, booleans, null, plain arrays/objects, and `React.ReactNode`. **No functions, no `Date`, no
`Map`, no class instances.** That is why `RegionMap` takes `hrefBase: string` instead of `onSelect`,
and why `DataTable` takes pre-formatted cells instead of a `render` callback.

### 0.4 Imports

One component per file, **named export**, no barrel:

```tsx
import { ShtatRule } from "@/components/ui/ShtatRule";
import { DataTable } from "@/components/ui/DataTable";
```

There is deliberately no `components/ui/index.ts`: a barrel is a shared file seven agents would
edit, and it drags client boundaries into server trees.

### 0.5 Numbers

No primitive formats a number. Every numeric string is produced by `lib/format.ts` at the call site
and arrives as text (`valueText`, `countText`, `figure`). The two exceptions, both inside client
primitives and both explicitly allowed: `DataTable` calls `fmtInt` for its own row count, and
`RankedList`/`ShtatRule` call `pctWidth()` for a CSS width (a style value, never rendered text).

### 0.6 Height reservation

Any primitive that mounts ECharts (`Chart`, `RegionMap`, `TrendLine`) renders a container of its
exact final height in the **server** HTML. No spinner, no collapsed box, no layout shift (D11, §8).

---

## 1. THE PRIMITIVE SET

26 files in `components/ui/`. Everything else in `components/` is either shell or route-local.

| # | File | Runtime | Role |
|---|---|---|---|
| 1 | `Band.tsx` | dual | Band wrapper, 48 px rhythm, anchor id |
| 2 | `SectionHead.tsx` | dual | `<h2>` + hint |
| 3 | `PageHead.tsx` | dual | Band 0 |
| 4 | `AsOf.tsx` | dual | `AsOf`, `SeedBadge` — honesty furniture |
| 5 | `Figure.tsx` | dual | the `figure-xl` / `figure-md` numeral |
| 6 | `Verdict.tsx` | dual | Band 1 |
| 7 | `Fact.tsx` | dual | `Fact`, `FactRow` — Band 2 |
| 8 | `Benchmark.tsx` | dual | comparison chip |
| 9 | `ShtatRule.tsx` | dual | **the signature instrument** |
| 10 | `SvgDefs.tsx` | dual | the two hatch patterns, rendered once in `layout.tsx` |
| 11 | `Panel.tsx` | dual | the only justified surface |
| 12 | `Note.tsx` | dual | source note / limits block |
| 13 | `EmptyState.tsx` | dual | three distinct empty states |
| 14 | `DrilldownRow.tsx` | dual | link row |
| 15 | `OrderBand.tsx` | dual | Band 5 |
| 16 | `RampKey.tsx` | dual | map legend |
| 17 | `DistBars.tsx` | dual | ordered distribution bars (plain DOM) |
| 18 | `CompositionBar.tsx` | dual | 100 % composition bar (plain DOM) |
| 19 | `RankedList.tsx` | client | the unified ranked board |
| 20 | `RegionMap.tsx` | client | the unified choropleth |
| 21 | `region-hover.tsx` | client | map ↔ list hover context |
| 22 | `WhereBand.tsx` | client | Band 3 layout + hover state |
| 23 | `DataTable.tsx` | client | the unified table |
| 24 | `ExportButton.tsx` | client | xlsx export |
| 25 | `Chart.tsx` | client | ECharts wrapper (enforcing) |
| 26 | `TrendLine.tsx` | client | the only line chart |

---

### 1.1 `ShtatRule` — «Штат чизғичи»

**File:** `components/ui/ShtatRule.tsx` · **dual** — it must render inside a server page (Band 1),
inside a client `DataTable` cell, and inside a client `RankedList` row. It has no state and no
strings of its own, so it needs no directive; adding `"use client"` here would drag every route's
Band 1 into the client bundle.

```tsx
export type RuleSize = "xl" | "md" | "sm";

export interface ShtatRuleProps {
  /** The establishment = the track = 100 % of the allotted width. */
  shtat: number;
  /**
   * Occupied. May exceed `shtat` — that is ўриндошлик and draws the hatched
   * overflow zone past the ink 100 % rule. `null` = «Маълумот йўқ»: the whole
   * track is hatched in --color-edge and the value block shows «—».
   */
  band: number | null;
  size?: RuleSize;                       // default "md"
  /**
   * Benchmark position as a share of `shtat`. **MUST NOT be 1.** At 1 the marker
   * is a second 2 px ink vertical on top of the 100 % rule at the same x — one
   * line drawn twice (00 §3). Where the target is 100 %, the 100 % rule IS the
   * marker: pass `targetMet` instead and carry the target's words and date in
   * the finding sentence and `OrderBand.deadline`. Dev build warns on `=== 1`.
   * Legal values are real in-data comparators: the republic figure on
   * `/tarkib/[region]`, the group figure on `/tarkib/mutaxassislik`.
   */
  benchmark?: number;
  /** Printed above the marker at `micro`, already formatted. Requires `benchmark`. */
  benchmarkLabel?: string;
  /**
   * true => the target is met. The benchmark marker turns --color-target; when
   * there is no marker (the target was 100 %) the 100 % rule itself turns.
   * Never fills the bar.
   */
  targetMet?: boolean;
  /**
   * The share, already formatted: «74,0%» or «—». Required at every size.
   * ONE decimal — this is a value block, not a figure (00 §5). At `xl` it is not
   * painted: `Verdict`'s `<Figure size="xl">` is the value block, and `valueText`
   * feeds the `title` attribute and the sr-only sentence. At `sm` it feeds the
   * `title` only. Painting it at `xl` would put two 44 px numerals of one
   * quantity on one screen.
   */
  valueText: string;
  /**
   * `md` only, default true. Pass `false` where the rule sits inside a container
   * that prints the share itself — a `RankedList` row or a `DataTable` cell — so
   * the same percentage is not painted twice about 40 px apart. This is the `xl`
   * principle one size down (00 §3, §13 item 24): the rule draws its own value
   * block only when nothing beside it does. `valueText` stays required either
   * way — it feeds the `title` attribute and the sr-only sentence. No effect at
   * `xl` or `sm`, where the block does not exist.
   */
  valueBlock?: boolean;
  /** «врачлар 75 252 нафар · қопланмаган 26 402 ставка» — xl and md only, formatted. */
  countsText?: string;
  /**
   * sr-only sentence from S.ui.rule.alt(...). OMIT inside a DataTable: the
   * adjacent numeric columns already say it and every row would read twice.
   */
  alt?: string;
  className?: string;
}

export function ShtatRule(props: ShtatRuleProps): React.ReactElement;
```

**Renders.** A `<span>` wrapper (`@container/rule`) holding an `aria-hidden` `<svg>` and the value
block. Track: `--color-panel` ground, 1 px `--color-edge` border, radius 0, height 40 / 20 / 8 px by
size. Ticks at tenths with full-height majors at 25/50/75 %; at `shtat ≤ 40` ticks land on integer
posts; at `shtat ≤ 12` a 3 px quarter-post tick is added between them. Right border 2 px
`--color-ink` — the 100 % rule. Fill `--color-blue` from the left inner edge at
`min(band, shtat) / shtat`. Overfill: hatched blue zone up to 25 % of track width, clipped at 125 %
and closed with `»`. Unknown: 45° `--color-edge` hatch across the whole track. At `xl` the scale is
labelled from `RULE_SCALE` and **no value block is drawn** — `Verdict` renders `<Figure size="xl">`
above the track and that numeral is the value block. At `md` the value sits right **unless
`valueBlock={false}`**, which is how a `RankedList` row or a `DataTable` cell says "I print the share
myself"; the governing rule is 00 §3's — *the share appears exactly once in the object the rule sits
in*. At `sm` the value is **not** inside the cell, it is the adjacent numeric column, so `sm` renders
the track only (pass `valueText` anyway; it is used for the `title` attribute). Wherever the block is
not painted, `valueText` becomes the wrapper's `title`. Below 96 px of available width the track is
hidden by a container query and the number stands alone.

**Accessibility.** SVG is `aria-hidden="true"`; the sibling `<span class="sr-only">{alt}</span>` is
the text alternative. No colour-only encoding: overfill is pattern-first, no-data is pattern-first.
Contrast: fill 7.60:1, border/ticks 3.43:1, 100 % rule 17.37:1 on panel.

The canonical example — `/tarkib` Band 1, reproduced verbatim from `10-route-tarkib.md §3A`,
which is the authority for it:

```tsx
const shtat     = n.vrach.shtat;                    // 101 654,25 ставка
const people    = n.vrach.jismoniy;                 //  75 252 нафар — PEOPLE
const uncovered = shtat - people;                   //  26 402,25 ставка

<ShtatRule
  size="xl"
  shtat={shtat}
  band={people}
  valueText={fmtPct(0.74027, 1)}                    // «74,0%» — one decimal, value block
  countsText={S.tarkib.ruleCounts(fmtInt(people), fmtStavka(uncovered))}
  alt={S.tarkib.ruleAlt(fmtStavka(shtat), fmtInt(people), fmtPct(0.74027, 1),
                        fmtStavka(uncovered), fmtPct(uncovered / shtat, 1))}
/>
```

**Three things this example is careful about, each of which was wrong once.**

1. **`band` is 75 252 people, and the route says so.** The `<h1>` metric on `/tarkib` is *coverage* —
   people ÷ established posts — because the workbooks' own «таъминланиш» column divides by occupied
   ставка and is unusable (audit-data §6.5). Occupied ставка is 89 531, a different number for a
   different question. The prop doc above says «Occupied» because that is what it means on
   `/vakansiya` and `/`; on `/tarkib` it carries a head-count against a ставка track and the
   surrounding copy must say «қопланган», not «банд».
2. **`ui.rule.alt` is NOT used here.** Its wording is «Банд 75 252 — 74,0 %. Бўш 12 123 — 11,9 %»,
   whose parts sum to 87 375 of 101 654 ставка and 85,9 % of 100 % — an arithmetically impossible
   sentence read aloud to screen-reader users, because it drops the 14 279 hidden ставка.
   `S.tarkib.ruleAlt` says «қопланмаган 26 402 ставка — 26,0 %», which reconciles.
   `20-i18n-manifest.md` lists `ui.rule.alt`'s consumers as `/vakansiya` and `/hududlar/[region]`
   only.
3. **No `benchmark`.** 100 % coverage is an arithmetic ceiling, not a ministry target
   (floor 23, audit-data §5.3), and even where a 100 % target does exist the marker is the 100 % rule.
   The real comparator on this screen — 107,5 % for all staff — is carried by the finding sentence.
   A `benchmark` marker belongs on a metric with a documented dated target or a real in-data
   comparator; neither `/tarkib`'s coverage nor any 100 % target qualifies.

---

### 1.2 `SvgDefs`

**File:** `components/ui/SvgDefs.tsx` · **dual**. Rendered **once**, by `app/layout.tsx`
(foundation-tokens), immediately inside `<body>`. Holds the two `<pattern>` definitions
`#hatch-blue` (overfill / projection) and `#hatch-edge` (no data), both 45°, 2 px stroke, 6 px
pitch. `ShtatRule` references them with `fill="url(#hatch-blue)"`.

```tsx
export function SvgDefs(): React.ReactElement;  // no props
```

Renders `<svg aria-hidden="true" focusable="false" width="0" height="0" class="absolute">`.
ECharts marks do **not** use these; they use `HATCH_BLUE` / `HATCH_EDGE` decals from `lib/echarts.ts`.

---

### 1.3 `PageHead` — Band 0

**File:** `components/ui/PageHead.tsx` · **dual**.

```tsx
export interface SourceStamp {
  /** «01.01.2026 ҳолатига» — build with S.ui.asOf(fmtDate(iso)). */
  asOf: string;
  /** «14 ҳудудий «Кадр» дафтари» — where the numbers come from. */
  source: string;
  /** The population this dataset covers: «544 674 ходим», «3 886 ташкилот». */
  population?: string;
  /** true when getLatest*() returned isSeed. */
  seed?: boolean;
  /** «Захира нусха» = S.ui.seed — required whenever seed is true. Sentence case:
   *  an uppercase Cyrillic micro label is banned by 00 §5 and a badge is no exception. */
  seedLabel?: string;
  /** «тизимга юкланмаган» = S.ui.seedHint — the claim the badge abbreviates, rendered
   *  on the AsOf line in ink-2. Required whenever seed is true. */
  seedHint?: string;
}

export interface PageHeadProps {
  /** The single question this route answers. Unique across all routes. */
  title: string;
  /** One stamp per dataset on the page. A route mixing three datasets shows three. */
  sources: SourceStamp[];
  id?: string;
}

export function PageHead(props: PageHeadProps): React.ReactElement;
```

**Renders.** `<header>` with `<h1>` in `title` (PT Serif 700, 28 px) and one `AsOf` line per stamp,
`micro` / `--color-ink-2`, each with its own `SeedBadge` when `seed`. No figure, no chart, no
control, no metric name as the heading.

**Accessibility.** The only `<h1>` on the page. The seed badge is real text in `--color-alarm`, not
a colour.

```tsx
<PageHead
  title={S.tarkib.h1}
  sources={[{
    asOf: S.ui.asOf(fmtDate(TARKIB.date)),
    source: S.tarkib.sourceShort,
    population: `${fmtInt(544674)} ${S.ui.units.people}`,
  }]}
/>
```

---

### 1.4 `AsOf`, `SeedBadge`

**File:** `components/ui/AsOf.tsx` · **dual**. Used by `PageHead`, and directly by any panel whose
dataset differs from the page's primary one (floor 19).

```tsx
export interface AsOfProps {
  asOf: string;
  source?: string;
  population?: string;
  className?: string;
}
export function AsOf(props: AsOfProps): React.ReactElement;

export interface SeedBadgeProps { label: string }
export function SeedBadge(props: SeedBadgeProps): React.ReactElement;
```

Renders `micro` text in `--color-ink-2`, parts separated by ` · `. `SeedBadge` renders an inline
`<span>` in `--color-alarm` with a 1 px border, no fill.

---

### 1.5 `Figure`

**File:** `components/ui/Figure.tsx` · **dual**. The numeral itself, so the type step and the
`.num` class are decided once.

```tsx
export interface FigureProps {
  size: "xl" | "md";
  /** Already formatted. Exactly ONE `size="xl"` instance may exist per route. */
  value: string;
  /** The denominator or basis — «101 654 ставкадан». Required for any share. */
  denominator?: string;
  /** A short name above the figure, `label` step. */
  label?: string;
  /**
   * "alarm" only when a numeric threshold PRINTED ON THE SAME SCREEN is
   * breached. Max 3 alarm marks per viewport.
   */
  tone?: "ink" | "alarm";
  className?: string;
}

export function Figure(props: FigureProps): React.ReactElement;
```

---

### 1.6 `Verdict` — Band 1

**File:** `components/ui/Verdict.tsx` · **dual**.

```tsx
import type { ShtatRuleProps } from "./ShtatRule";
import type { BenchmarkProps } from "./Benchmark";

export interface VerdictProps {
  /**
   * The computed finding, ≤ 20 words, produced by a function in the dictionary
   * from live values — never a hand-written claim (D5).
   */
  sentence: string;
  /** The one governing figure, already formatted. */
  figure: string;
  /** Its denominator. There is no exception to this. */
  denominator: string;
  /** The xl rule. Omit where the metric is not an establishment ratio. */
  rule?: Omit<ShtatRuleProps, "size" | "className">;
  /** Exactly one comparator, or none. Never two. */
  benchmark?: BenchmarkProps;
  id?: string;
}

export function Verdict(props: VerdictProps): React.ReactElement;
```

**Renders.** No panel — Band 1 is grouped by whitespace. `<p>` in `title` (PT Serif 28 px, measure
≤ 68ch), then `<Figure size="xl">`, then the `xl` `ShtatRule` when supplied, then the benchmark chip.

**Accessibility.** The sentence is the text alternative for the rule; it is real DOM text, selectable
and translatable. No ring, no donut, no second `figure-xl`.

```tsx
<Verdict
  sentence={S.tarkib.finding(fmtPct(0.74027, 1), fmtStavka(101654.25),
                             fmtInt(75252), fmtPct(1.07461, 1))}   // prose ⇒ 1 decimal
  figure={fmtPct(0.74027, 1)}                    // a MEASUREMENT ⇒ 1 decimal, in every slot
                                                 // (00 §5, §13 item 27). Only a scale label —
                                                 // a class break, an axis tick, a ruler mark —
                                                 // takes 0, and there are three of those.
  denominator={S.tarkib.ofStavka(fmtStavka(101654.25))}
  rule={{ shtat: 101654.25, band: 75252, valueText: fmtPct(0.74, 1), alt: ruleAlt }}
/>
```

---

### 1.7 `Fact`, `FactRow` — Band 2

**File:** `components/ui/Fact.tsx` · **dual**.

```tsx
import type { BenchmarkProps } from "./Benchmark";

export interface FactProps {
  label: string;
  /** figure-md, already formatted. */
  value: string;
  /** The denominator/basis line. Required when `value` is a share. */
  basis?: string;
  /** Its OWN comparator. Ship without one rather than invent one. */
  benchmark?: BenchmarkProps;
}

export interface FactRowProps {
  /** Tuple type: the compiler refuses a fourth fact. */
  facts: [FactProps] | [FactProps, FactProps] | [FactProps, FactProps, FactProps];
  className?: string;
}

export function Fact(props: FactProps): React.ReactElement;
export function FactRow(props: FactRowProps): React.ReactElement;
```

**Renders.** `FactRow` is a 1/2/3-column grid (24 px gap, stacks below `sm` with an
`--color-edge/30` hairline between). Each `Fact`: `label` name, `figure-md` value, basis line in
`micro`/`ink-2`, optional chip. **No cards, no borders, no accent dots.**

---

### 1.8 `Benchmark`

**File:** `components/ui/Benchmark.tsx` · **dual**.

```tsx
export type BenchmarkState = "met" | "below" | "neutral";

export interface BenchmarkProps {
  /**
   * What it compares against: «мақсад 100%», «республика 74,0%», «14 дан 12-ўрин».
   * A MEASURED percentage in here carries ONE decimal, exactly like the figure it
   * sits under: a chip is not a coarser register, and both earlier versions of the
   * rounding rule were caught by a chip printing «74%» beside the same quantity's
   * «74,0%» (00 §5, §13 items 26–27). A stated target is not a measurement.
   */
  label: string;
  /** The signed difference, already formatted with its unit word. Omit when none. */
  delta?: string;
  /** "met" tints the text --color-target; "below" is plain ink. Never a fill. */
  state?: BenchmarkState;   // default "neutral"
}

export function Benchmark(props: BenchmarkProps): React.ReactElement;
```

**Renders.** One `label`-size line, `--color-ink-2`, with a 1 px `--color-edge/45` left rule. `met`
turns the text (not a background) `--color-target`. `--color-alarm` is **not** available here: an
alarm needs a printed threshold, which a chip does not have room for.

**Delta discipline.** Build `delta` with `fmtPp()` + the unit word `S.ui.units.pp`; when
`isNearlyUnchanged(pp)` is true pass the «деярли ўзгармаган» string with the threshold printed and
**no arrow**. Arrows/glyphs asserting direction are forbidden.

---

### 1.9 `SectionHead`, `Band`

**File:** `components/ui/SectionHead.tsx`, `components/ui/Band.tsx` · **dual**.

```tsx
export interface BandProps {
  /** Anchor target; scroll-margin-top is handled globally. */
  id?: string;
  children: React.ReactNode;
  className?: string;
}
export function Band(props: BandProps): React.ReactElement;   // <section class="mt-12"> (48px)

export interface SectionHeadProps {
  /** Must match the Band's id + "-h" or be referenced by aria-labelledby. */
  id: string;
  title: string;
  /** One short clause: what the rows are sorted by, what the unit is. */
  hint?: string;
  /** Right-aligned slot for an ExportButton or a DrilldownRow. Optional. */
  aside?: React.ReactNode;
}
export function SectionHead(props: SectionHeadProps): React.ReactElement;  // <h2> in `section` step
```

Groups inside a band are 24 px apart; items inside a group 8 px. Band ↔ band is 48 px, supplied by
`Band`. Do not add your own vertical margins between bands.

---

### 1.10 `Panel`

**File:** `components/ui/Panel.tsx` · **dual**.

```tsx
export interface PanelProps {
  /** Panel title. A panel without a title is legal only for a bare link target. */
  title?: string;
  titleAs?: "h2" | "h3";     // default "h3"
  hint?: string;
  /**
   * Rendered directly BENEATH the panel, outside its border — the «Манба ва
   * усул» note that qualifies exactly this panel (D7). Pass a <Note/>.
   */
  note?: React.ReactNode;
  children: React.ReactNode;
  id?: string;
  className?: string;
}

export function Panel(props: PanelProps): React.ReactElement;
```

**Renders.** `.panel` — white fill, 1 px `--color-edge/45`, 6 px radius, 24 px padding (16 px below
`sm`), **no shadow**. A panel is justified only for a chart, a table, a map, or a link target
[att-21]. Nesting is neutralised in CSS (`.panel .panel { border:0; padding:0 }`) — do not rely on
it; do not nest.

---

### 1.11 `Note`

**File:** `components/ui/Note.tsx` · **dual**.

```tsx
export type NoteVariant = "source" | "limits";

export interface NoteProps {
  /**
   * "source"  → «Манба ва усул», body / --color-ink-2, directly under a panel.
   * "limits"  → «Бу маълумот нимани кўрсатмайди», closes Band 4, ≤ 4 items,
   *             each naming the CONSEQUENCE for the reading, bordered box.
   */
  variant?: NoteVariant;          // default "source"
  title?: string;                 // default from the caller; required for "limits"
  items: string[];                // ≤ 4 when variant === "limits"
  id?: string;
}

export function Note(props: NoteProps): React.ReactElement;
```

Type step is `body` — never `micro`, never smaller. A caveat may not live only in a footer, an image
or a tooltip (floor 28).

---

### 1.12 `EmptyState`

**File:** `components/ui/EmptyState.tsx` · **dual**. Three distinct states, three messages; one
never stands in for another [ds-26].

```tsx
export type EmptyKind =
  | "not-yet"   // the data has not been uploaded — /pensiya, /vakansiya regional cut
  | "zero"      // genuinely zero rows matched — a filter with no hits
  | "failed";   // could not be read

export interface EmptyStateProps {
  kind: EmptyKind;
  /** One sentence: what is missing and what makes it appear. */
  message: string;
  /** The action that fixes it, when one exists. */
  action?: { label: string; href: string };
  /** Reserve the height the real content would have taken. */
  minHeight?: number;   // px
}

export function EmptyState(props: EmptyStateProps): React.ReactElement;
```

---

### 1.13 `DrilldownRow`

**File:** `components/ui/DrilldownRow.tsx` · **dual**.

```tsx
export interface DrilldownLink {
  label: string;
  href: string;
  /** One clause saying what is there. Optional but strongly preferred. */
  hint?: string;
}

export interface DrilldownRowProps {
  links: DrilldownLink[];   // 1–4. Five links is a decorative grid [att-17].
  className?: string;
}

export function DrilldownRow(props: DrilldownRowProps): React.ReactElement;
```

Renders a `<ul>` of `next/link` anchors, `label` step, `--color-blue`, each closed with `›`. Row
height ≥ 24 px, whole row is the target.

---

### 1.14 `OrderBand` — Band 5

**File:** `components/ui/OrderBand.tsx` · **dual** (it renders the client `ExportButton` as a child,
which is legal).

```tsx
import type { ExportSpec } from "@/lib/table";
import type { DrilldownLink } from "./DrilldownRow";
import type { BenchmarkState } from "./Benchmark";

export interface OrderBandProps {
  id?: string;
  /** «ТОПШИРИҚ» — the <h2>. */
  title: string;
  /**
   * The order sentence: named units, their counts, computed from live data.
   * Never a rate without an absolute count; never a fabricated target.
   */
  order: string;
  /**
   * One of the two documented dated targets, or a target the data defines
   * (0 уланмаган, 0 вакансия, 0 нол-ташкилот). Nothing else.
   */
  deadline?: { label: string; date: string; state?: BenchmarkState };
  export?: ExportSpec;
  links?: DrilldownLink[];
}

export function OrderBand(props: OrderBandProps): React.ReactElement;
```

This is the **last** band on every analytical route (D7).

---

### 1.15 `RampKey`

**File:** `components/ui/RampKey.tsx` · **dual**. Rendered by `RegionMap` internally; exported so a
non-map classed chart can reuse it.

```tsx
export interface RampKeyProps {
  /** The metric name, spelled out — the key must be readable when screenshotted. */
  metricLabel: string;
  /** Class boundaries low→high, already formatted. 4 strings for 5 classes. */
  breaks: string[];
  /** Both observed endpoints, already formatted. REQUIRED when relative. */
  endpoints?: [string, string];
  regime: "absolute" | "relative";
  /** Show the «маълумот йўқ» hatch swatch. */
  noData?: boolean;
  labels: { relative: string; noData: string };
  className?: string;
}

export function RampKey(props: RampKeyProps): React.ReactElement;
```

Five swatches in ramp order, each 1 px `--color-edge` stroked, `micro` labels. When
`regime === "relative"` it prints both endpoints **and** the words «Шкала нисбий». The ramp
direction never flips: dark = more of the named quantity.

---

### 1.16 `DistBars` — ordered distribution

**File:** `components/ui/DistBars.tsx` · **dual, plain DOM**. Not ECharts: it must be correct with
JavaScript disabled (floor 18), and it is used on three routes.

```tsx
export interface DistBand {
  /** Natural-order label. NEVER re-sorted by size [enc-7]. */
  label: string;
  /** Sort/geometry value. */
  count: number;
  /** Already formatted. */
  countText: string;
  /** Already formatted share of the total. */
  shareText: string;
  /** Ramp class. Use 4 for a single-hue series; 5→1 where the band IS the quantity. */
  cls?: 1 | 2 | 3 | 4 | 5;   // default 4
}

export interface DistBarsProps {
  bands: DistBand[];
  /** Bar denominator. Default = max(count). Zero baseline always. */
  axisMax?: number;
  /** The unit, printed once above the bars — never repeated per bar. */
  unit?: string;
  ariaLabel: string;
  className?: string;
}

export function DistBars(props: DistBarsProps): React.ReactElement;
```

A structurally empty band is **removed by the route before it gets here** (`/toldirilish`'s 1–25 %
band holds 0 organisations in the real data). `DistBars` draws what it is given.

---

### 1.17 `CompositionBar` — 100 % bar

**File:** `components/ui/CompositionBar.tsx` · **dual, plain DOM**. Replaces both
`tarkib/CompositionPanel` + `tarkib/CompositionStack` **and** `pension/PensionDonut` (D3, enc-2).

```tsx
export interface CompositionSegment {
  key: string;
  label: string;
  value: number;
  valueText: string;
  shareText: string;
  /** Ramp classes 5,4,3,2 in fixed order; "other" = --color-edge/45. */
  cls: 5 | 4 | 3 | 2 | "other";
}

export interface CompositionBarProps {
  /** At most FOUR named segments plus at most one "other" [enc-4]. */
  segments: CompositionSegment[];
  /** Stored total; the bar never re-sums. */
  total: number;
  /** 12 px bar and two-column labels instead of 20 px and one row. */
  dense?: boolean;
  ariaLabel: string;
  className?: string;
}

export function CompositionBar(props: CompositionBarProps): React.ReactElement;
```

Segments are **direct-labelled beneath the bar** with count and share, so colour carries nothing.
Each segment carries a 1 px `--color-panel` separator, not a gap.

---

### 1.18 `RankedList` — the unified board

**File:** `components/ui/RankedList.tsx` · **client** — it participates in the two-way hover linkage
with the map, which is state. Replaces `NationalBoard`, `CompletionBoard`, `TarkibBoard`,
`VakansiyaBoard`, `PensionBoard`.

```tsx
"use client";

export interface RankedItem {
  /** Canonical Uzbek-Cyrillic region key — matches the map and lib/regions. */
  name: string;
  /** Display label: regionLabel(name, lang), computed by the route. */
  label: string;
  /**
   * Where the row goes. Optional only for an `offMap` group with no page of its
   * own: an absent href renders a non-interactive row rather than a broken slug.
   */
  href?: string;
  /** 0..1 for geometry; null renders «маълумот йўқ» with a hatched bar. */
  value: number | null;
  /** Already formatted: «53,8%» or «—». Printed ONCE, by the row (see Renders). */
  valueText: string;
  /** The absolute count behind the share, already formatted. Required. */
  countText: string;
  /**
   * Establishment geometry. When present the row draws an `md` ShtatRule
   * instead of a plain bar. Use it wherever the metric IS band ÷ shtat.
   */
  rule?: { shtat: number; band: number | null; benchmark?: number } | null;
  /** The ≤3 worst rows. Draws a 2 px --color-alarm left rule + sr-only word. */
  flag?: boolean;
  /** Non-geographic group: excluded from the map, gets the offMapHint. */
  offMap?: boolean;
}

export interface RankedListProps {
  /** The map's aria-describedby target. Required. */
  id: string;
  /** ALREADY SORTED worst-first by the route. The list never re-sorts. */
  items: RankedItem[];
  /**
   * Bar denominator for non-rule rows. 1 = a share metric on a 0–100 axis, so a
   * full bar means full. Any other value means the scale is relative and
   * `axisNote` becomes mandatory.
   */
  axisMax?: number;          // default 1
  /**
   * Bar origin. Default 0. Set it negative ONLY where the ranked quantity is a
   * signed change (a Δpp): the track then draws a zero baseline inside itself and
   * negative bars run left of it, which is §9's zero-baseline rule applied to a
   * signed measure. `axisNote` is mandatory whenever this is non-zero.
   * Used by exactly one list today — `/trend` Band 3.
   */
  axisMin?: number;          // default 0
  /** «Шкала нисбий …» — required whenever axisMax !== 1 or axisMin !== 0. */
  axisNote?: string;
  /**
   * Why the `flag` rows are flagged, when it is NOT "the worst three rows of this
   * list". Rendered beneath the list beside `axisNote`, in `micro` / `ink-2`.
   * **Required whenever a flagged row is not among the first three**, because a
   * red rule on row 4 otherwise contradicts what the same mark means on five
   * other screens. `/toldirilish` is the only route that needs it.
   */
  flagNote?: string;
  /** S.overview.republicHint — shown on offMap rows. */
  offMapHint?: string;
  className?: string;
}

export function RankedList(props: RankedListProps): React.ReactElement;
```

**Renders.** `<ol>`; each `<li>` is a single `next/link` covering the whole row (≥ 24 px target).
**All rows visible — no inner scroller, no pagination, no `max-h`.** Hover/focus sets the shared
active region through `useRegionHover()` and tints the row `--color-paper` in 120 ms.

The row is four columns, and only one of them is flexible (00 §13 items 23–24):

| Column | Width | Content |
|---|---|---|
| rank | `w-5`, right | `i + 1`, `micro`/`ink-2`. An index, not a measurement. |
| **identity** | **`flex-1`, all the remaining width** | `label` at the `label` step, **never end-truncated** — it wraps to a second line and carries `title`. Then `offMapHint` when the row is `offMap`. Then `countText` at `micro`/`ink-2`. |
| rule | `w-28` (112 px), hidden below `sm` | the `md` `ShtatRule` with **`valueBlock={false}`**, or `Bar`. 112 px clears §3's 96 px floor and no more; every pixel here is one the name does not get. Below `sm` there is no track at all and the name takes the width. |
| value | `w-16` (64 px), right | `valueText`. **This is the only place the share is printed.** |

plus the `›` affordance. Three rules the layout is enforcing, each of which was broken once:

1. **The label is the row's primary key and is never truncated.** «Тош…» is ambiguous between
   Тошкент вилояти and Тошкент шаҳри, and both are rows of the same list. §6's identifying-column
   rule — wrap to at most two lines, `title`, never end-truncate — applies to the board as well as
   to the table. There is no abbreviation scheme: these are official names.
2. **`countText` sits under the label, not in a column.** «1 682 нафар · 3 127 ставка» is ~195 px of
   mono and the whole list column is ~393 px at `lg`; as a column it starved the name and wrapped
   anyway. Under the label it is also visible below `md`, which floor 21 requires and a `md:block`
   used to prevent.
3. **The share is printed once.** The `md` rule is passed `valueBlock={false}` — without it the rule
   paints its own value block and the row prints «53,8%» twice, 40 px apart (00 §3, §13 item 24).

**Accessibility.** This list is the formal text alternative for the map, so its `id` is what the map
points at. Keyboard focus follows the same order as the visual rank. Worst-three marking is a
`--color-alarm` rule **plus** an `sr-only` word — never colour alone.

---

### 1.19 `RegionMap` — the unified choropleth

**File:** `components/ui/RegionMap.tsx` · **client** — ECharts, geojson fetch, `ResizeObserver`,
hover linkage. Replaces `UzMap`, `CompletionMap`, `PensionMap`, `TarkibMap`, `VakansiyaMap`
(1 256 lines → one).

```tsx
"use client";
import type { MetricId } from "@/lib/scales";

export interface MapDatum {
  /** Canonical region key. Geographic regions ONLY — never a central group. */
  name: string;
  /** 0..1, or null for «Маълумот йўқ» (hatched polygon). Never 0 for missing. */
  value: number | null;
  /**
   * Tooltip body, already formatted, ≤ 3 lines of «Label: value». Every figure
   * here must also exist in the ranked list — a tooltip may not be the only
   * place a number appears.
   */
  lines: string[];
}

export interface RegionMapProps {
  /** Selects the frozen breaks and the regime from lib/scales.ts. */
  metric: MetricId;
  data: MapDatum[];
  /** Click target: `${hrefBase}${regionSlug(name)}` — e.g. "/tarkib/". */
  hrefBase: string;
  /** The metric name printed in the key, translated. */
  metricLabel: string;
  /**
   * Class-break labels, already formatted, low→high (4 for 5 classes).
   * `breaksOf(metric)` returns `[]` for a relative metric — pass `[]` there and
   * supply `endpoints` instead.
   */
  breakLabels: string[];
  /**
   * The two observed endpoints of a relative ramp, already formatted, low→high:
   * `[fmtPct(ramp.min, 1), fmtPct(ramp.max, 1)]` from `relativeRamp(values)`.
   * **REQUIRED whenever `METRIC_SCALE[metric].regime === "relative"`**, forbidden
   * otherwise. Forwarded verbatim to `RampKey.endpoints`, which cannot obtain
   * them any other way: §0.5 forbids a primitive from formatting a number, and
   * `breakLabels` is `[]` in that regime. Without it the relative key prints five
   * swatches and no scale — and both numeric endpoints are exactly what 00 §4
   * requires a relative key to print.
   */
  endpoints?: [string, string];
  ariaLabel: string;
  /** The RankedList id. Required — the map is never the sole evidence. */
  describedById: string;
  height?: number;    // default 420; clamped to 320 below `sm`
  className?: string;
}

export function RegionMap(props: RegionMapProps): React.ReactElement;
```

**Renders.** A height-reserved `<div role="img">`, an ECharts SVG map with polygons stroked 1 px
`--color-edge`, the Тошкент шаҳри enclave marker coloured by the **same** class function as the
polygons, and a `RampKey` below the canvas — built as
`<RampKey metricLabel={metricLabel} breaks={breakLabels} endpoints={endpoints}
regime={METRIC_SCALE[metric].regime} … />`, so the regime is read from `lib/scales.ts` and never
passed by a call site. `visualMap` is **not used** — fills are set per datum,
so no draggable handles exist. No-data polygons carry `HATCH_EDGE`. Tooltip: `confine: true`,
`enterable: true`, `Escape` dispatches `hideTip`.

**Accessibility.** `role="img"` + real `aria-label` + `aria-describedby={describedById}`. Clicking a
polygon calls `router.push()`; the keyboard route is the ranked list, which is mandatory beside it.

---

### 1.20 `region-hover` — the linkage context

**File:** `components/ui/region-hover.tsx` · **client**.

```tsx
"use client";

export interface RegionHover {
  active: string | null;                     // canonical region key
  setActive: (name: string | null) => void;
}

/** Default is a no-op pair, so RankedList and RegionMap work standalone. */
export function useRegionHover(): RegionHover;

export function RegionHoverProvider(props: {
  children: React.ReactNode;
}): React.ReactElement;
```

---

### 1.21 `WhereBand` — Band 3 layout

**File:** `components/ui/WhereBand.tsx` · **client** — it owns the hover state and provides the
context. It takes the list and the map as **elements**, which is serializable.

```tsx
"use client";

export interface WhereBandProps {
  id?: string;
  /** <h2>: «ҚАЕРДА — врач таъминоти, энг пастдан». */
  title: string;
  hint?: string;
  /** <RankedList/>. Required — the list is primary. */
  list: React.ReactNode;
  /** <RegionMap/>. Optional: a route with no geographic cut omits it. */
  map?: React.ReactNode;
  /**
   * true => the map sits BELOW the list at every width. Set it whenever the
   * observed spread is under 15 pp (D8).
   */
  mapBelow?: boolean;
}

export function WhereBand(props: WhereBandProps): React.ReactElement;
```

**Renders.** ≥ 1024 px: list 5/12, map 7/12, list first in DOM order. < 1024 px or `mapBelow`: list
then map, stacked. Wraps both in `RegionHoverProvider`.

---

### 1.22 `DataTable` — the unified table

**File:** `components/ui/DataTable.tsx` · **client** — sorting, filtering and export are state.
Replaces all eleven table components.

```tsx
"use client";
import type { Cell, ExportSpec } from "@/lib/table";

export type Density = "regular" | "compact";

export interface DataColumn {
  key: string;
  header: string;
  /** The unit, shown once under the header. Never repeated in the cells. */
  unit?: string;
  align?: "start" | "end";     // default: "end" for num/rule, "start" otherwise
  sortable?: boolean;          // default true for num/rule columns
  /** Fixed width, e.g. "14ch". The identifying column must not set one. */
  width?: string;
  /** The column's definition, surfaced as a title on the header button. */
  hint?: string;
}

export interface DataRow {
  key: string;
  /** Length MUST equal columns.length. Checked at dev time. */
  cells: Cell[];
  /** The ≤3 worst rows — alarm rule + sr-only word. */
  flag?: boolean;
}

export interface TotalRow {
  /** «ЖАМИ» / «РЕСПУБЛИКА». Occupies the identifying column — column 0. */
  label: string;
  /**
   * STORED totals. Never a client re-sum.
   * Length MUST equal `columns.length - 1`: `label` fills column 0 and these are
   * columns 1..n-1 in order. Do NOT prepend a `cellText("")` placeholder — that
   * shifts every value one column left of its header, silently, with plausible
   * numbers under the wrong titles. Asserted at dev time exactly as
   * `DataRow.cells` is. A column with no meaningful total is `cellNone()`, never
   * omitted and never blank.
   */
  cells: Cell[];
}

export interface DataTableProps {
  /**
   * <caption>: what the rows have in common. The component appends the row
   * count and the applied sort — do not write them yourself.
   */
  caption: string;
  columns: DataColumn[];
  rows: DataRow[];
  total?: TotalRow;
  /** Worst-first on the metric named in the page's <h1>. Required. */
  defaultSort: { column: number; direction: "asc" | "desc" };
  density?: Density;                       // default "regular" (40px); compact = 32px
  /**
   * At most ONE column may draw the `sm` rule, and only the <h1> metric, and only
   * when this table's rows are NOT the units the page's RankedList already ranks
   * on that metric (00 §3 — three conditions, all required). In practice: district,
   * specialty, category and snapshot-date tables may; the Band-4 region table of a
   * route whose Band 3 ranks regions may not.
   */
  ruleColumn?: number;
  /** Client-side filter over the first text/link column. */
  filter?: { placeholder: string; empty: string };
  /**
   * Collapsed «show all» state. Legal ONLY when rows.length > 25 — a table of
   * 25 rows or fewer is always fully rendered (ex-tradeoff-5).
   */
  collapse?: { rows: number };
  export?: ExportSpec;
  id?: string;
  className?: string;
}

export function DataTable(props: DataTableProps): React.ReactElement;
```

**Renders.** `.scroll-x` container → `<table>` with a real `<caption>`, `<th scope="col">` on every
header and `<th scope="row">` on the identifying cell of every row. Hairlines only, no zebra. Header
row is the same height as its body rows. Numeric columns and their headers right-aligned; nothing
centred. The first column is sticky-left with a `--color-panel` background. **No column is ever
dropped at any width** — no `hidden sm:table-cell`. The identifying column wraps to at most two
lines with a `title`; it is never end-truncated.

**Accessibility.** Sortable headers are real `<button>`s inside `<th>`, `aria-sort` on the sorted
column only, visible ▲/▼ arrow. `kind: "none"` cells render `—` with an `sr-only`
«маълумот йўқ» and sort last in both directions. Row hover 120 ms → `--color-paper`.

**Strings it owns** (from `useS().ui.table`): row count, sort announcement, asc/desc words, worst
marker, no-data word, show-all/show-less, search label, filter-empty text.

```tsx
<DataTable
  caption={S.overview.regionTableCaption}
  columns={[
    { key: "region", header: S.overview.col.region },
    { key: "total",  header: S.overview.col.total,  unit: S.ui.units.orgs },
    { key: "ulangan",header: S.status.ulangan,      unit: S.ui.units.orgs },
    { key: "rate",   header: S.overview.col.percent, unit: "%" },
    { key: "left",   header: S.status.ulanmagan,    unit: S.ui.units.orgs },
  ]}
  rows={rows}
  total={totalRow}
  defaultSort={{ column: 3, direction: "asc" }}
  // ruleColumn omitted: this page's RankedList already draws a rule per region (00 §3).
  export={exportSpec}
/>
```

---

### 1.23 `ExportButton`

**File:** `components/ui/ExportButton.tsx` · **client** — it dynamically imports `xlsx`.

```tsx
"use client";
import type { ExportSpec } from "@/lib/table";

export interface ExportButtonProps {
  spec: ExportSpec;
  /** "primary" is the Band-5 button; "quiet" is the one in a table toolbar. */
  variant?: "primary" | "quiet";
  className?: string;
}

export function ExportButton(props: ExportButtonProps): React.ReactElement;
```

The export must contain **every column that is on screen** — on-screen truth and exported truth are
the same truth. Label comes from `spec.label ?? S.ui.export.label`.

---

### 1.24 `Chart` — the enforcing ECharts wrapper

**File:** `components/ui/Chart.tsx` · **client**. Rewritten: it now enforces the §9 contract instead
of merely mounting a chart.

```tsx
"use client";
import type { EChartsOption } from "@/lib/echarts";

export interface ChartProps {
  /** Merged over baseOption(); animation, aria, fonts and tooltip are forced. */
  option: EChartsOption;
  /** Required. An unlabelled role="img" is worse than no role. */
  ariaLabel: string;
  /** The id of the table or list that is this chart's text alternative. */
  describedById?: string;
  /** Reserved in the server HTML. Required. */
  height: number;
  className?: string;
}

export function Chart(props: ChartProps): React.ReactElement;
```

Forced by the wrapper, not by call sites: `SVGRenderer`, `animation: false`,
`aria: { enabled: true, decal: { show: true } }`, no `option.title` (stripped and warned in dev),
tooltip `confine: true` + `enterable: true` + `Escape` → `hideTip`, minimum 13 px type,
`ResizeObserver` resize, dispose on unmount.

---

### 1.25 `TrendLine`

**File:** `components/ui/TrendLine.tsx` · **client**. The only line chart in the product; used by
`/trend` and `/toldirilish`.

```tsx
"use client";

export interface TrendPoint {
  /** ISO date — the x category. */
  date: string;
  /** Formatted axis label, «02.07». */
  label: string;
  /** 0..1, or null for a gap. Gaps break the line — connectNulls: false. */
  value: number | null;
  /** Direct label at the point, already formatted. Optional. */
  valueText?: string;
}

export interface TrendLineProps {
  /** ONE series. No second series, no second y-axis. */
  points: TrendPoint[];
  seriesLabel: string;
  /**
   * Truncated y-axis is permitted ONLY here, and only with the minimum printed
   * as a tick label. Default 0.
   */
  yMin?: number;
  yMax?: number;                                  // default 1
  /** The dated ministry target, drawn as a labelled markLine with its value. */
  target?: { value: number; label: string };
  height: number;
  ariaLabel: string;
  describedById: string;
  /** Rendered INSTEAD of the chart when points.length < 2 (S.trend.single). */
  singleNote?: string;
}

export function TrendLine(props: TrendLineProps): React.ReactElement;
```

Line only — no area fill. Constant tick increments, ≤ 5 gridlines, no category-axis gridlines.

---

## 2. WHICH EXISTING COMPONENTS ARE REPLACED

Every file currently in `components/`. **DELETE** means the file is removed once no route imports
it; the deletion is performed by the file's owner in §5.

| Current file | Replacement | Action |
|---|---|---|
| `AdminLink.tsx` | — | **KEEP**, restyled by `shell` (one icon-button convention) |
| `AppChrome.tsx` | — | **KEEP**, `shell` |
| `AttentionStrip.tsx` | `RankedList` `flag` on the worst 3 | DELETE |
| `Chart.tsx` | `components/ui/Chart.tsx` | DELETE (moved) |
| `ConnectionRegionTable.tsx` | `DataTable` | DELETE |
| `LangSwitch.tsx` | — | **KEEP**, `shell` |
| `LiveFeed.tsx` | nothing — the ranked list already says it, in order | DELETE |
| `LiveStatus.tsx` | `AsOf` (the snapshot date, not the viewer's clock) | DELETE |
| `LogoutButton.tsx` | — | **KEEP**, `shell` |
| `motion/AnimatedNumber.tsx` | `Figure` — true value at first paint | DELETE |
| `motion/Reveal.tsx` | nothing — there is no entrance choreography | DELETE |
| `NationalBar.tsx` | `ShtatRule` / `CompositionBar` | DELETE |
| `NationalBoard.tsx` | `WhereBand` + `RankedList` + `RegionMap` | DELETE |
| `Nav.tsx` | — | **KEEP**, `shell` (gold pill + captions removed) |
| `OrgTable.tsx` | `DataTable` (`density="compact"`, `filter`, `collapse`) | DELETE |
| `OverviewHero.tsx` | `Verdict` | DELETE |
| `ReadinessRing.tsx` | `ShtatRule` | DELETE |
| `SiteFooter.tsx` | — | **KEEP**, `shell` |
| `SiteHeader.tsx` | — | **KEEP**, `shell` |
| `StatTile.tsx` | `Fact` + `FactRow` | DELETE |
| `StatusPill.tsx` | a plain text column in `DataTable` (no categorical colour) | DELETE |
| `TrendChart.tsx` | `components/ui/TrendLine.tsx` | DELETE |
| `UzMap.tsx` | `RegionMap` | DELETE |
| `completion/CompletionBoard.tsx` | `WhereBand` + `RankedList` + `RegionMap` | DELETE |
| `completion/CompletionDistribution.tsx` | `DistBars` | DELETE |
| `completion/CompletionMap.tsx` | `RegionMap` | DELETE |
| `completion/CompletionRegionTable.tsx` | `DataTable` | DELETE |
| `completion/CompletionTable.tsx` | `DataTable` (compact, 1 721 rows) | DELETE |
| `completion/CompletionTrend.tsx` | `TrendLine` | DELETE |
| `pension/GenderSplit.tsx` | `CompositionBar` | DELETE |
| `pension/PensionAgeChart.tsx` | `DistBars` | DELETE |
| `pension/PensionBoard.tsx` | `WhereBand` + `RankedList` + `RegionMap` | DELETE |
| `pension/PensionDonut.tsx` | `CompositionBar` | DELETE |
| `pension/PensionForecast.tsx` | `components/pension/ForecastBars.tsx` (rewritten, route-owned) | REWRITE |
| `pension/PensionHero.tsx` | `Verdict` + `FactRow` | DELETE |
| `pension/PensionMap.tsx` | `RegionMap` | DELETE |
| `pension/PensionOverviewCard.tsx` | `Panel` + `Fact` composed in `app/page.tsx` | DELETE |
| `pension/PensionTable.tsx` | `DataTable` | DELETE |
| `tarkib/BandBars.tsx` | `DistBars` | DELETE |
| `tarkib/CatsTable.tsx` | `DataTable` | DELETE |
| `tarkib/CompositionPanel.tsx` | `CompositionBar` | DELETE |
| `tarkib/CompositionStack.tsx` | `CompositionBar` (`dense`) | DELETE |
| `tarkib/DistrictTable.tsx` | `DataTable` | DELETE |
| `tarkib/GapsTable.tsx` | `DataTable` | DELETE |
| `tarkib/SpecExplorer.tsx` | `components/tarkib/SpecExplorer.tsx` (rewritten on `DataTable`) | REWRITE |
| `tarkib/TarkibBoard.tsx` | `WhereBand` + `RankedList` | DELETE |
| `tarkib/TarkibHero.tsx` | `Verdict` + `FactRow` | DELETE |
| `tarkib/TarkibMap.tsx` | `RegionMap`; its `coverageRamp/coverageT/coverageColor` exports move to `lib/scales.ts` | DELETE |
| `tarkib/TarkibTable.tsx` | `DataTable` | DELETE |
| `vakansiya/VakansiyaBoard.tsx` | `WhereBand` + `RankedList` + `RegionMap` | DELETE |
| `vakansiya/VakansiyaHero.tsx` | `Verdict` + `FactRow` | DELETE |
| `vakansiya/VakansiyaMap.tsx` | `RegionMap` | DELETE |
| `vakansiya/VakansiyaTable.tsx` | `DataTable` | DELETE |

**Two route-local components survive as real components**, because their encoding rules are specific
and they are used on one route only: `components/pension/ForecastBars.tsx` (measured vs projected in
three channels — solid fill vs `HATCH_BLUE`, an asterisk in the axis label, and a method note) and
`components/tarkib/SpecExplorer.tsx` (237 specialties × 14 regions, search + expand). Both are built
**on** the primitives; neither may re-implement a table, a map or a bar.

---

## 3. SHARED HELPERS

### 3.1 `lib/format.ts` — the only place a number becomes a string

```ts
/** U+00A0 NO-BREAK SPACE. The current file emits U+202F while calling it NBSP. */
export const NBSP = " ";

/** The xl rule's scale labels. Literals, so no component builds them. */
export const RULE_SCALE: readonly [string, string, string, string, string];
  // ["0", "25%", "50%", "75%", "100%"]

/** Whole numbers: head-counts, organisations, posts. 3886 -> "3 886". */
export function fmtInt(n: number): string;

/** Ставка: whole at >= 1000, one decimal below, NEVER two. 476029.55 -> "476 030". */
export function fmtStavka(n: number): string;

/** 0.6688 -> "66,9%". digits: 0 for figures/maps/chips, 1 for tables/lists/prose. */
export function fmtPct(value: number, digits?: 0 | 1): string;

/**
 * Share with its denominator rules applied:
 *   total < 20  -> "3 / 14"      (percentage suppressed)
 *   total < 100 -> "27%"         (whole percent only)
 *   otherwise   -> fmtPct(n/total, digits)
 */
export function fmtPctOf(n: number, total: number, digits?: 0 | 1): string;

/** Explicit sign in both directions, U+2212 for minus. 1.4 -> "+1,4". */
export function fmtSigned(n: number, digits?: 0 | 1): string;

/** A percentage-POINT delta, unsigned unit word appended by the caller. */
export function fmtPp(pp: number, digits?: 0 | 1): string;

/** |pp| <= 0.5 -> the caller must print «деярли ўзгармаган» and draw no arrow. */
export function isNearlyUnchanged(pp: number): boolean;

/** 0.6688 -> 66.9. Numeric, for chart values only. */
export function toPct(value: number, digits?: number): number;

/** CSS width for a bar: 0.74 -> "74%". A style value, never rendered as text. */
export function pctWidth(fraction: number): string;

export function fmtDate(iso: string): string;        // "2026-07-02" -> "02.07.2026"
export function fmtDateTime(iso: string): string;
export function fmtAgo(iso: string, nowMs: number, lang: Lang): string;

// DELETED: rampColor()  — colour comes from lib/scales.ts and nowhere else.
// DELETED: statusMeta() — categorical colour does not exist in this product.
```

Rules baked in: decimal comma in both languages; `%` binds tight to the numeral in both languages
(a deliberate, commented deviation from CLDR `ru-RU`); leading zero below one; identical decimal
count down a whole column including trailing zeros. A test pins the separator codepoint to U+00A0.

### 3.2 `lib/scales.ts` — NEW. The single definition of every scale

```ts
export type MetricId =
  | "ulanish" | "toldirilish" | "vrachTaminot" | "pensiya5" | "vakansiya";

export type RampClass = 1 | 2 | 3 | 4 | 5;

/** Mirrors the @theme hexes. A test asserts parity with app/globals.css. */
export const RAMP: readonly [string, string, string, string, string];
  // ["#E1E9F2","#AEC3DD","#7B9EC8","#4979B4","#15539E"]
export const INK: string;      // #0E1B2A
export const INK_2: string;    // #4C5D72
export const EDGE: string;     // #7E8C9C
export const PANEL: string;    // #FFFFFF
export const BLUE: string;     // #15539E
export const ALARM: string;    // #B3261E
export const TARGET: string;   // #17643B

export interface RelativeRamp { min: number; max: number }

export type MetricScale =
  | { regime: "absolute"; breaks: [number, number, number, number] }   // fractions 0..1
  | { regime: "relative" };

/** Frozen per metric. Never quantile, never Jenks, never re-fitted per snapshot. */
export const METRIC_SCALE: Record<MetricId, MetricScale>;
  // ulanish       absolute 0.20 / 0.40 / 0.60 / 0.80
  // toldirilish   absolute 0.20 / 0.40 / 0.60 / 0.80
  // vrachTaminot  absolute 0.60 / 0.70 / 0.80 / 0.90
  // pensiya5      absolute 0.15 / 0.20 / 0.25 / 0.30
  // vakansiya     relative (fitted min–max; key must print both endpoints)

/** Observed spread for a relative metric. Ignored for absolute metrics. */
export function relativeRamp(values: number[]): RelativeRamp;

/** Monotonic in value, ALWAYS. Dark = more of the named quantity, never "good". */
export function classOf(metric: MetricId, value: number, ramp?: RelativeRamp): RampClass;

export function fillOf(cls: RampClass): string;        // RAMP[cls-1]
export function labelInkOf(cls: RampClass): string;    // ink for 1–3, panel for 4–5

/** Class-break values for the key, as fractions; [] when relative. */
export function breaksOf(metric: MetricId): number[];

/** Observed spread in percentage points — feeds WhereBand's mapBelow (D8). */
export function spreadPp(values: number[]): number;
```

`Умумий таъминланиш` has no `MetricId` and is **never mapped**: it has a meaningful midpoint at
100 % and would need a diverging scheme, which D4 forbids. The Штат чизғичи already shows overfill.

### 3.3 `lib/echarts.ts`

```ts
echarts.use([ BarChart, LineChart, MapChart, ScatterChart,
              TooltipComponent, GridComponent, GraphicComponent,
              MarkLineComponent, GeoComponent, LabelLayout, SVGRenderer ]);
              // PieChart and CanvasRenderer and VisualMapComponent are REMOVED.

export { echarts };
export type { EChartsType };
export type EChartsOption = Parameters<EChartsType["setOption"]>[0];

export const FONT_SANS: string;   // var(--font-golos), …
export const FONT_MONO: string;   // var(--font-plex-mono), …
export const MIN_FONT = 13;

/** The house theme. Chart.tsx merges it under every option — call sites do not. */
export function baseOption(): EChartsOption;
// animation:false · aria:{enabled:true,decal:{show:true}} · no title
// textStyle: FONT_SANS / MIN_FONT / INK · axis label INK_2 / MIN_FONT / FONT_MONO
// axisLine + axisTick: EDGE · splitLine: EDGE/30, <=5 · legend: off
// tooltip: confine:true, enterable:true, panel background, 1px EDGE, INK text

/** Deep-merges `o` over baseOption(). Chart.tsx applies it; do not call it yourself. */
export function withBase(o: EChartsOption): EChartsOption;

/** 45° decals — the ONLY two textures allowed on a data mark. */
export const HATCH_BLUE: object;   // projections, overfill
export const HATCH_EDGE: object;   // no data
```

### 3.4 `lib/table.ts` — NEW. Cell constructors (plain module, callable on the server)

```ts
export type Tone = "ink" | "ink-2" | "alarm" | "target";

export type Cell =
  | { kind: "text"; text: string; title?: string; sort?: string; tone?: Tone }
  | { kind: "link"; text: string; href: string; title?: string; sort?: string }
  | { kind: "num";  text: string; sort: number; tone?: Tone }
  | { kind: "rule"; text: string; sort: number; shtat: number; band: number | null;
      benchmark?: number; targetMet?: boolean }
  | { kind: "none" };                       // «—»; always sorts last, both directions

export function cellText(text: string, o?: { title?: string; sort?: string; tone?: Tone }): Cell;
export function cellLink(text: string, href: string, o?: { title?: string; sort?: string }): Cell;
export function cellNum(sort: number, text: string, o?: { tone?: Tone }): Cell;
export function cellRule(a: { sort: number; text: string; shtat: number; band: number | null;
                              benchmark?: number; targetMet?: boolean }): Cell;
export function cellNone(): Cell;

export interface ExportSpec {
  filename: string;                    // without extension
  sheet: string;
  columns: string[];
  /** Numbers stay numbers so Excel can sum them. */
  rows: (string | number)[][];
  widths?: number[];
  label?: string;
}
```

`cellNum(sort, text)` takes the raw number **and** its formatted string on purpose: the number is
what sorting compares, the string is what the reader sees, and the split makes it impossible to sort
on a formatted string.

### 3.5 The `ui` namespace `foundation-i18n` must add

`lib/i18n/uz.ts` gains one namespace; `ru.ts` mirrors it exactly (`satisfies Strings` enforces the
shape). These are the only strings the primitives own.

```ts
ui: {
  table: {
    rows:      (n: string) => string,           // «1 721 қатор»
    sortedBy:  (col: string, dir: string) => string,
    asc: string, desc: string,
    sortBy:    (col: string) => string,         // aria-label on the header button
    worst: string,                              // sr-only marker on flagged rows
    noData: string,                             // «маълумот йўқ» for kind:"none"
    showAll:   (n: string) => string,
    showLess: string,
    searchLabel: string,
    filterEmpty: string,
  },
  map: {
    hint: string, loading: string, noData: string,
    relativeScale: string,                      // «Шкала нисбий»
  },
  rule: {
    alt: (shtat: string, band: string, bandPct: string,
          bosh: string, boshPct: string) => string,
    altUnknown: (shtat: string) => string,
    target: (v: string) => string,              // appended to `alt` when a target exists
    over: string, unknown: string,
  },
  export: { label: string, sheetDefault: string },
  units:  { pp: string, people: string, orgs: string, stavka: string, posts: string },
  empty:  { notYet: string, zero: string, failed: string },
  note:   { source: string, limits: string },
  seed: string,                                 // «Захира нусха» (sentence case)
  seedHint: string,                             // «тизимга юкланмаган» — AsOf line
  asOf: (date: string) => string,               // «01.01.2026 ҳолатига»
}
```

Also required of `foundation-i18n`, from the audit: one canonical word per concept (vacancy 5 → 1,
posts 3 → 1), «фоиз пункти» not «фоиз банди», the three `common.*` duplicates in `pension`,
`vakansiya` and `tarkib` folded into `ui.*`, and a `tests/i18n.test.ts` asserting identical key sets,
identical leaf types, and that every function returns a non-empty string containing each argument.

---

## 4. DATA CONTRACT — the adapters, per dataset

All adapters run in `page.tsx` (a Server Component) and produce serializable output.

> **`20-i18n-manifest.md §2` supersedes every dictionary key written below.** These snippets show
> the *shape* of an adapter — what is computed on the server, what is pre-formatted, what crosses
> the boundary. They are not a key list, they were written before the manifest, and where a key
> here differs from the manifest the manifest wins without discussion. The known drifts have been
> corrected in place (manifest §3.7); assume any further one is drift too.
> Likewise, `10-route-*.md §3` supersedes these snippets on any route-specific detail: the route
> spec is the authority for its own page.

### 4.1 `RegionStat[]` → Band 3 (route-overview, `/`)

```tsx
import { fmtInt, fmtPct, fmtPctOf } from "@/lib/format";
import { classOf, breaksOf, spreadPp } from "@/lib/scales";
import { regionLabel, regionSlug, isGeographicRegion } from "@/lib/regions";

const lang = await getLang();
const S = await getS();

const ranked = [...snapshot.regions].sort((a, b) => a.percent - b.percent);

const items: RankedItem[] = ranked.map((r, i) => ({
  name: r.name,
  label: regionLabel(r.name, lang),
  href: `/hududlar/${regionSlug(r.name)}`,
  value: r.percent,
  valueText: fmtPct(r.percent, 1),
  countText: `${fmtInt(r.ulangan)} / ${fmtInt(r.total)}`,
  flag: i < 3,
  offMap: !isGeographicRegion(r.name),
}));

const mapData: MapDatum[] = ranked
  .filter((r) => isGeographicRegion(r.name))
  .map((r) => ({
    name: r.name,
    value: r.percent,
    lines: [
      `${S.overview.col.percent}: ${fmtPct(r.percent, 1)}`,
      `${S.status.ulangan}: ${fmtInt(r.ulangan)} / ${fmtInt(r.total)}`,
      `${S.status.ulanmagan}: ${fmtInt(r.ulanmagan)}`,
    ],
  }));

<WhereBand
  title={S.overview.whereTitle}
  hint={S.overview.whereHint}
  mapBelow={spreadPp(mapData.map((d) => d.value ?? 0)) < 15}
  list={<RankedList id="where-list" items={items} offMapHint={S.overview.republicHint} />}
  map={<RegionMap metric="ulanish" data={mapData} hrefBase="/hududlar/"
        metricLabel={S.overview.col.percent}
        breakLabels={breaksOf("ulanish").map((b) => fmtPct(b, 0))}
        ariaLabel={S.map.ariaConnection} describedById="where-list" />}
/>
```

Notes that are contract, not style: `«Республика муассасалари»` is `offMap` and stays in the list;
the seed's spread is 20,6 %→98,8 % = 78 pp, so `mapBelow` is false here and true on `/vakansiya`.

### 4.2 `RegionStat[]` + `Totals` → `DataTable`

```tsx
const rows: DataRow[] = ranked.map((r, i) => ({
  key: r.name,
  flag: i < 3,
  cells: [
    cellLink(regionLabel(r.name, lang), `/hududlar/${regionSlug(r.name)}`),
    cellNum(r.total, fmtInt(r.total)),
    cellNum(r.ulangan, fmtInt(r.ulangan)),
    cellRule({ sort: r.percent, text: fmtPct(r.percent, 1),
               shtat: r.total, band: r.ulangan }),
    cellNum(r.ulanmagan, fmtInt(r.ulanmagan), { tone: r.ulanmagan > 0 ? "ink" : "ink-2" }),
    cellNum(r.ochirilgan, fmtInt(r.ochirilgan), { tone: "ink-2" }),
  ],
}));

// STORED totals — never a client re-sum. This guarantee already exists; keep it.
// FIVE cells for SIX columns: `label` is column 0 (§1.22).
const total: TotalRow = { label: S.ui.units.totalRow, cells: [ /* columns 1..5 */ ] };
```

### 4.3 `CompletionSnapshot` → `/toldirilish`

- Band 1 governing figure is **343 organisations at 0 %**, not the mean: `overall.avg` is an
  unweighted mean of organisations and the label must say so in the `Note`.
- 17 groups in the `RankedList`; the three non-geographic ones (`Марказий аппарат`,
  `Санитар-эпидемиология қўмитаси`, `Республика марказлари`) get `offMap: true` and are excluded
  from `mapData`.
- The per-organisation table is 1 721 rows: `density="compact"`, `filter`, `collapse: { rows: 25 }`.
- Distribution: build `DistBand[]` from the completion bands and **drop the 1–25 % band**, which is
  structurally empty (0 organisations) in the real data.
- Trend: `getCompletionHistory()` → `TrendPoint[]`; with one point pass `singleNote={S.trend.single}`.

```tsx
const items: RankedItem[] = [...completion.regions]
  .sort((a, b) => a.avg - b.avg)
  .map((r, i) => ({
    name: r.name,
    label: regionLabel(r.name, lang),
    href: `/toldirilish/${regionSlug(r.name)}`,
    value: r.avg,
    valueText: fmtPct(r.avg, 1),
    countText: S.completion.zeroOf(fmtInt(r.zeroCount), fmtInt(r.orgCount)),
    flag: i < 3,
    offMap: !isGeographicRegion(r.name),
  }));
```

### 4.4 `KadrlarSnapshot` → `/vakansiya` and `/pensiya`

**The committed seed has `regions: []`.** Both routes therefore render Band 3 as an
`EmptyState kind="not-yet"` with `minHeight` reserving the map's height, and their Band 4 regional
tables do not render at all. A mock showing those maps populated is showing data that exists only
after an operator upload.

```tsx
const m = vacancyMetrics(kadrlar.overall);

<Verdict
  sentence={S.vakansiya.finding(fmtInt(m.vacant), fmtInt(m.stavka), fmtPct(m.rate, 1))}
  figure={fmtInt(m.vacant)}
  denominator={S.vakansiya.ofPosts(fmtInt(m.stavka))}
  rule={{ shtat: m.stavka, band: m.filled, valueText: fmtPct(1 - m.rate, 1),
          countsText: `${S.vakansiya.occupied} ${fmtInt(m.filled)} · ${S.vakansiya.vacant} ${fmtInt(m.vacant)}`,
          alt: S.ui.rule.alt(fmtInt(m.stavka), fmtInt(m.filled), fmtPct(1 - m.rate, 1),
                             fmtInt(m.vacant), fmtPct(m.rate, 1)) }}
/>

{kadrlar.regions.length === 0
  ? <EmptyState kind="not-yet" message={S.vakansiya.noRegions} minHeight={420} />
  : <WhereBand … metric="vakansiya" /* relative regime: mapBelow is true */ />}
```

Pension: `pensionMetrics()` and `pensionForecast()` are unchanged and test-pinned. The forecast's
`y5`/`y10` points carry `estimate: true` → `ForecastBars` must distinguish them in **three** channels
(`HATCH_BLUE` fill, an asterisk in the axis label, and a method note beneath), round them more
coarsely than the measured points, and never render a bare projected number without its assumption.
`riskColor` is gone; the class index comes from `classOf("pensiya5", share)`.

### 4.5 `TarkibData` → `/tarkib`

```tsx
import { TARKIB, taminlShare, vrachTaminlShare, vrachHidden, risk5Share, koef } from "@/lib/tarkib";

const n = TARKIB.national;

// Band 1 — doctors, the metric named in the <h1>
const vrach = vrachTaminlShare(n);                    // 0.740
// Band 2 — three facts, each with its own comparator
const facts: [FactProps, FactProps, FactProps] = [
  { label: S.tarkib.factBosh, value: fmtStavka(n.vrach.bosh),
    basis: S.tarkib.factBoshBasis(fmtPct(n.vrach.bosh / n.vrach.shtat, 1)),
    benchmark: { label: S.tarkib.factBoshBench(fmtStavka(n.bosh),
                                              fmtPct(n.bosh / n.shtat, 1)) } },
  { label: S.tarkib.factHidden, value: fmtStavka(vrachHidden(n)),
    basis: S.tarkib.factHiddenBasis,
    benchmark: { label: S.tarkib.factHiddenBench(fmtStavka(vrachHidden(n) - n.vrach.bosh)) } },
  // Every percentage on this fact is a MEASUREMENT, so every one of them takes
  // digits 1 — the figure, the basis and the chip alike (00 §5, §13 item 27).
  { label: S.tarkib.factRisk, value: fmtPct(vrachRisk5Share(n), 1),
    basis: S.tarkib.factRiskBasis(fmtInt(n.vrach.pens), fmtInt(n.vrach.yaqin),
                                  fmtInt(n.vrach.jismoniy)),
    benchmark: { label: S.tarkib.factRiskBench(fmtPct(risk5Share(n), 1)) } },
];

// Band 3 — 14 geographic regions, worst doctor coverage first
const items: RankedItem[] = Object.entries(TARKIB.regions)
  .map(([name, r]) => ({ name, r, v: vrachTaminlShare(r) }))
  .sort((a, b) => a.v - b.v)
  .map(({ name, r, v }, i) => ({
    name,
    label: regionLabel(name, lang),
    href: `/tarkib/${regionSlug(name)}`,
    value: v,
    valueText: fmtPct(v, 1),
    countText: `${fmtInt(r.vrach.jismoniy)} / ${fmtStavka(r.vrach.shtat)}`,
    rule: { shtat: r.vrach.shtat, band: r.vrach.jismoniy },
    flag: i < 3,
  }));
```

Traps this dataset carries, all of which the route must honour:
`TarkibDistrict.r5` and `.vrachTaminl` are **already percentages** (15.3 = 15,3 %) — divide by 100
before they reach `fmtPct`. `TarkibGap.koef` is 0 on all 12 national gap rows — the national gaps
table hides that column. Taminlanish exceeds 1 nationally (107,5 %) — the `md` rule draws the
overfill hatch, which is exactly what it is for. `yaqin` is an estimate (half the 50–59 band) and
must be labelled as one wherever it appears.

### 4.6 `SpecData` → `/tarkib/mutaxassislik`

`pens`, `yaqin`, `dekret` are `null` on 48 of 3 318 regional rows and 4 of 237 national rows.
`specPensShare()` / `specR5Share()` return `null` there — those cells are `cellNone()`, rendering
`—`, never `0`, never a dropped row. 14 categories have `jismoniy = 0` nationally: coverage is not
computable, so `cellNone()` again. `agg: true` rows are group totals and must not be ranked
alongside individual specialties.

### 4.7 `ManifestEntry[]` → `TrendLine`

`getHistory()` returns exactly one point in the repo as committed. Two points are required for a
line; below that, pass `singleNote`. Gaps between report dates are `value: null` — the line breaks
and both ends are annotated. The target markLine is `100 % by 15.08.2026` for connection and
`100 % by 15.09.2026` for completion, and nothing else.

---

## 5. FILE OWNERSHIP MAP

**One owner per file. No exceptions, no shared edits, no "just one line".** If your route needs a
change in a file you do not own, you do not make it — see §6.7.

### 5.1 foundation-tokens

| File | Change |
|---|---|
| `app/globals.css` | Replaced in full by the §11 token block of the design system |
| `app/layout.tsx` | Three `next/font/google` faces (Golos Text, IBM Plex Mono, PT Serif), light body classes, and it renders `<SvgDefs />` immediately inside `<body>` |

### 5.2 foundation-ui

| File | Change |
|---|---|
| `components/ui/*.tsx` (all 26 of §1) | NEW |
| `lib/format.ts` | Rewritten per §3.1; `rampColor` and `statusMeta` deleted |
| `lib/scales.ts` | NEW per §3.2 |
| `lib/echarts.ts` | Rewritten per §3.3 |
| `lib/table.ts` | NEW per §3.4 |
| `lib/pension-metrics.ts` | `riskColor` deleted (and its `rampColor` import); `riskRamp`/`riskT` survive as class-index functions |
| `lib/regions.ts` | **FROZEN** — no change is expected or permitted; the canonical-key discipline and the `ARGOS_LEVEL_DISTRICT` comment are load-bearing |
| `lib/tarkib-metrics.ts`, `lib/spec-metrics.ts`, `lib/vakansiya-metrics.ts` | **FROZEN** — correct and test-pinned |
| `components/*.tsx` at the root, and `components/motion/*` | DELETE per §2 — the sweep, run last |
| `tests/**` | `tests/pension-metrics.test.ts` drops its `riskColor` assertions; new `tests/format.test.ts` (U+00A0 codepoint, rounding rules) and `tests/scales.test.ts` (hex parity with `globals.css`, frozen breaks) |
| `package.json` | `motion` removed once `components/motion/*` is gone |

### 5.3 foundation-i18n

| File | Change |
|---|---|
| `lib/i18n/uz.ts` | The `ui` namespace of §3.5, the terminology consolidations, the computed-finding functions each route's spec requests |
| `lib/i18n/ru.ts` | Identical shape, 1.5× length budget (1.9× for «нотиббий»/«таъминланиш»/«тоифа») |
| `tests/i18n.test.ts` | NEW — key-set parity, leaf-type parity, argument-interpolation probe |

`lib/i18n/index.ts`, `server.ts`, `client.tsx`, `actions.ts` are **frozen**: the mechanics are
correct and the `cookies().set` comment in `actions.ts` must survive.

### 5.4 shell

`components/AppChrome.tsx`, `components/SiteHeader.tsx`, `components/SiteFooter.tsx`,
`components/Nav.tsx`, `components/LangSwitch.tsx`, `components/LogoutButton.tsx`,
`components/AdminLink.tsx`, `components/LiveStatus.tsx` (DELETE), `app/login/page.tsx`,
`app/not-found.tsx`.

Shell must also: keep all seven destinations, keep `aria-current="page"` and the exact-vs-prefix
match, drop the gold `/toldirilish` pill and the two 0.55 rem group captions, print the provenance
block instead of hiding `header/footer/nav`, and carry the ministry name, `hrm.argos.uz`,
`Манба: ARGOS HRM` and `Харита: geoBoundaries (CC BY 4.0)` — the last is a licence obligation.

### 5.5 Routes

| Owner | Files |
|---|---|
| **route-overview** | `app/page.tsx` |
| **route-toldirilish** | `app/toldirilish/page.tsx`, `app/toldirilish/[region]/page.tsx`, `components/completion/**` (all DELETE) |
| **route-pensiya** | `app/pensiya/page.tsx`, `app/pensiya/[region]/page.tsx`, `components/pension/**` (all DELETE except `ForecastBars.tsx`, rewritten) |
| **route-vakansiya** | `app/vakansiya/page.tsx`, `components/vakansiya/**` (all DELETE) |
| **route-tarkib** | `app/tarkib/page.tsx`, `app/tarkib/[region]/page.tsx`, `app/tarkib/mutaxassislik/page.tsx`, `components/tarkib/**` (all DELETE except `SpecExplorer.tsx`, rewritten) |
| **route-secondary** | `app/ulanmaganlar/page.tsx`, `app/trend/page.tsx`, `app/hududlar/[region]/page.tsx`, `app/admin/page.tsx` |

### 5.6 Unowned — nobody touches these

`app/api/**`, `proxy.ts`, `lib/data.ts`, `lib/store.ts`, `lib/types.ts`, `lib/parse*.ts`,
`data/**`, `public/**`, `next.config.*`, `tsconfig.json`, `eslint.config.*`.

If a route believes it needs a change in `lib/types.ts` or a parser, it is wrong: the data shape is
what it is, and §4 shows how to adapt it.

---

## 6. INTEGRATION RULES

**6.1 Getting strings.** Server: `const S = await getS();` from `@/lib/i18n/server`. Client:
`const S = useS();` from `@/lib/i18n/client`. Never import `UZ`/`RU`. Never pass a function-valued
entry across the RSC boundary — call it on the server, pass the string.

**6.2 Importing primitives.** `import { X } from "@/components/ui/X";` — no barrel, no default
exports, no re-exports from your route folder.

**6.3 Region slugs and links.** The canonical Uzbek-Cyrillic name is the key for slugs, GeoJSON
matching and dataset lookups; `regionLabel(name, lang)` is display only and may never be used as a
key. Href bases: `/hududlar/`, `/toldirilish/`, `/pensiya/`, `/tarkib/`. The three non-geographic
completion groups and `Республика муассасалари` are excluded from every map and marked `offMap` in
every list.

**6.4 What `"use client"` costs.** It ships the component and its imports to the browser, forbids
`async`/`await getS()`, forbids function props from a server parent, and makes the content invisible
until hydration unless the markup is complete server-side. Therefore: **`page.tsx` is always a
Server Component**, and the only client code on your route is the primitives listed as client in §1
plus (for two routes) one route-local chart component. If you find yourself writing `"use client"`
in `app/`, stop — you are about to fail floor 18.

**6.5 Height and first paint.** Every figure renders at its true value in the server HTML. Nothing
is gated on an IntersectionObserver, a hydration effect, or a timer. Every chart container reserves
its exact final height. CLS budget for your route is 0.0. The acceptance test is a screenshot with
JavaScript disabled.

**6.6 What you may never edit.** `app/globals.css`, `app/layout.tsx`, `lib/i18n/*`, `lib/format.ts`,
`lib/scales.ts`, `lib/echarts.ts`, `lib/table.ts`, `lib/regions.ts`, `components/ui/*`, and any
other route's files. Adding a token, a type step, a colour or a font size is editing the design
system; it is not yours to edit.

**6.7 When a primitive lacks a prop you need.** In this order:

1. **Re-read §1.** Nine times out of ten the shape exists under a different name (you want
   `Fact.basis`, not a new `hint`; you want `cellNone()`, not a `dash` flag).
2. **Adapt locally.** Compose primitives, or write a small component in **your own** folder
   (`components/<route>/`) that arranges them. It must obey the design system: the nine colours, the
   seven type steps, the 4/8/12/16/24/32/48 spacing scale, no new shadow, no new radius.
3. **Record it.** Append a row to the `## Фундаментга сўров / Foundation requests` table in *your*
   route spec: the primitive, the prop you needed, why the local adaptation is not enough, and the
   exact TypeScript you would add. `foundation-ui` reads those tables and lands changes centrally.
4. **Never** edit `components/ui/*`, never fork a primitive into your folder under a new name, and
   never copy a primitive's implementation. The whole point of D13 is that a legibility fix is made
   once, not five times.

**6.8 When you need a string that does not exist.** You are blocked, and you must not unblock
yourself with a literal. `lib/i18n/uz.ts` is single-owner; a hardcoded Cyrillic string in a route
ships an untranslatable, untested claim. Append the key, the Uzbek text and the Russian text to the
`## Янги сатрлар / New strings` table in your route spec. Until it lands, render the element without
the label or reuse the nearest existing key — never an English placeholder, never a fabricated
figure.

**6.9 Landing order.** foundation-tokens and foundation-i18n land first (every route depends on the
tokens and the dictionary); foundation-ui lands second; the six route owners then work in parallel
and are mutually independent by construction; foundation-ui runs the delete sweep last, when no
route imports a corpse. Until the sweep, a legacy file may exist unimported — that is expected and
is not your bug.

**6.10 Definition of done for a route.** Every line of §12 of the design system that applies to your
screen, plus these five, which are the ones parallel work breaks most often:

1. Exactly **one** `figure-xl` on the route, and it answers the `<h1>`.
2. Every percentage on screen shows its denominator **in the same component**.
3. Every table has a `<caption>`, `scope` on every header cell, and no dropped column at any width.
4. Every panel carries its own source and as-of date; where the route mixes datasets, each dataset
   carries its own date and population (the three national head-counts — 689 089 / 544 674 /
   3 886 organisations — are never placed in one row without both).
5. `npm test` green, `next build` green, and the route screenshotted with JavaScript disabled is
   complete and correct.
