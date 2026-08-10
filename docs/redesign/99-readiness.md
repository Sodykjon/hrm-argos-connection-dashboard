# 99 — READINESS: go / no-go for the implementation phase

Branch `redesign/clarity`. Written after the adversarial review closed out
(`00-design-system.md §13 SPEC CHANGELOG`).

**Verdict: GO**, on one condition — wave 0 lands before anyone opens a route file. Six route owners
can then work in parallel and are mutually independent by construction, because they share no file.

The spec set is `00-design-system.md` (constitution) · `21-components.md` (interfaces + ownership) ·
`20-i18n-manifest.md` (every string) · seven `10-route-*.md` (screens) · `audit-*.md` +
`research/*.md` (evidence). **Precedence, when two documents disagree:** `00` over everything on a
visual rule; `20-i18n-manifest` over everything on a dictionary key; `21-components` over a route
spec on a prop signature; a route spec over `21-components §4`'s worked examples on route detail.
That chain is now written into the documents themselves, so no one has to remember it.

---

## 1. LANDING ORDER

Seven waves. A wave may not start until the wave above it is merged and green.

### Wave 0 — `foundation-tokens` (1 owner, ~½ day)

`app/globals.css` replaced in full by `00 §11`; `app/layout.tsx` gains Golos Text + IBM Plex Mono +
PT Serif via `next/font/google` and renders `<SvgDefs />` inside `<body>`.

*Depends on:* nothing. *Blocks:* literally everything — no primitive can be styled and no route can
be looked at until the tokens exist and the dark theme is gone.
*Done when:* `next build` green, every page renders on light ground with navy chrome, and
`--color-*: initial` makes a non-token colour a compile-visible mistake.

### Wave 1 — `foundation-i18n` (1 owner, ~1½ days) · parallel with wave 2

`lib/i18n/uz.ts` and `ru.ts` per `20-i18n-manifest.md` in full: the new `ui` namespace, the seven
routes' computed-finding functions, the deletions in §4, the terminology consolidations in §3.
`tests/i18n.test.ts` new — key-set parity, leaf-type parity, and an argument-interpolation probe
that calls every function leaf with string probes.

*Depends on:* nothing (it is data, not UI). *Blocks:* every route and the shell.
*Done when:* `type Strings = typeof UZ` compiles for `ru.ts`, `npm test` green, and no key in either
file exceeds 25 words.
**Watch:** the manifest is the only document that may name a key. Three route specs quoted keys the
manifest had renamed and one quoted a namespace it had deleted; §3.7 lists the corrections. If a
route spec and the manifest still disagree somewhere, the manifest wins — do not "fix" the manifest.

### Wave 2 — `foundation-ui` (1 owner, ~4 days) · parallel with wave 1, must not merge before it

The 26 primitives of `21-components §1`, plus `lib/format.ts` (rewritten), `lib/scales.ts` (new),
`lib/echarts.ts` (rewritten), `lib/table.ts` (new). `tests/format.test.ts` and `tests/scales.test.ts`
new. **The delete sweep is NOT in this wave** — see wave 6.

Build the primitives in this order, because the later ones consume the earlier:

1. `Figure`, `Benchmark`, `AsOf`/`SeedBadge`, `Note`, `Panel`, `Band`, `SectionHead`, `EmptyState`,
   `DrilldownRow`, `SvgDefs` — no dependencies, all dual.
2. `ShtatRule` — the signature. Everything below draws it.
3. `Verdict`, `Fact`/`FactRow`, `OrderBand`, `PageHead` — compose 1 and 2.
4. `RampKey`, `DistBars`, `CompositionBar` — dual, plain DOM.
5. `region-hover`, `RankedList`, `RegionMap`, `WhereBand` — the client cluster; `WhereBand` provides
   the context both others consume.
6. `DataTable`, `ExportButton`, `Chart`, `TrendLine`.

*Depends on:* wave 0 (tokens) and wave 1 (the `ui.*` namespace the client primitives read).
*Blocks:* all six routes and the shell.
*Done when:* every interface in `21-components §1` exists with exactly those props and no others,
`tests/scales.test.ts` asserts the five ramp hexes equal `globals.css`, and `lib/format.ts` pins the
separator to U+00A0 by codepoint.

**Wave 2 must also land these five, all of which a route already depends on:**

| Item | Consumer | Status |
|---|---|---|
| `fmtRatio(n): string` → «0,87» / «1,19» / «2,25» | `/tarkib` 4.5 col 6, region 4.1, region 4.4, spec band 2 | **BLOCKING** — `/tarkib` cannot ship without it and floor 34 forbids `.toFixed()` at the call site |
| `MetricId` `"pensiyaEhtiyoj"`, `{ regime: "relative" }` | `/pensiya` Band 3 map | Blocking **for the map only**; until it lands `WhereBand` renders with `map` omitted and the route still ships |
| `RegionMapProps.endpoints` → `RampKey` | `/vakansiya`, `/pensiya` | Blocking for both relative maps (floor 41) |
| `RankedListProps.axisMin` (default 0) | `/trend` Band 3 | Blocking for that band only; with one snapshot it renders `EmptyState` |
| `RankedListProps.flagNote` | `/toldirilish` Band 3 | Blocking for that band (floor 42) |

### Wave 3 — `shell` (1 owner, ~2 days)

`components/AppChrome.tsx`, `SiteHeader`, `SiteFooter`, `Nav`, `LangSwitch`, `LogoutButton`,
`AdminLink`, `app/login/page.tsx`, `app/not-found.tsx`. `LiveStatus.tsx` deleted here.

*Depends on:* waves 0–2. *Blocks:* nothing — routes render inside whatever chrome exists.
*Done when:* all seven destinations visible at 1280 / 1024 / 768 / 390 / 320 px with no horizontal
nav scroll at any width; the nav wraps to 2–3 rows below 1024 px and is not sticky there;
`aria-current="page"` on exactly one chip on all eleven listed paths; print renders the provenance
block including the geoBoundaries CC BY 4.0 credit.

### Wave 4 — the six routes, fully parallel (~3–5 days each)

| Owner | Files | Notes |
|---|---|---|
| `route-overview` | `app/page.tsx` | mixes three datasets — each carries its own date and population |
| `route-toldirilish` | `app/toldirilish/page.tsx`, `[region]`, `components/completion/**` | 1 721-row compact table; needs `flagNote` |
| `route-pensiya` | `app/pensiya/page.tsx`, `[region]`, `components/pension/**` | `regions: []` in the seed — Band 3 is an `EmptyState` |
| `route-vakansiya` | `app/vakansiya/page.tsx`, `components/vakansiya/**` | same seed problem; relative map needs `endpoints` |
| `route-tarkib` | `app/tarkib/page.tsx`, `[region]`, `mutaxassislik`, `components/tarkib/**` | three screens, the largest job; blocked on `fmtRatio` |
| `route-secondary` | `app/ulanmaganlar`, `app/trend`, `app/hududlar/[region]`, `app/admin` | four screens; `/trend` needs `axisMin` |

*Depends on:* waves 0–2 (wave 3 is not a dependency). *Blocks:* wave 5.
No route owner may edit a file owned by another, or anything in `components/ui/`, `lib/format.ts`,
`lib/scales.ts`, `lib/table.ts`, `lib/echarts.ts`, `lib/i18n/*`, `app/globals.css`, `app/layout.tsx`.

### Wave 5 — cross-route review (1 day, whoever is free)

Run the VERIFICATION section below across all fourteen pages at once. This is the wave that catches
what parallel work always breaks: two `figure-xl` on one route, a percentage without its denominator,
a chip in the wrong decimal grammar, a table with no caption.

### Wave 6 — `foundation-ui` delete sweep (½ day, the wave-2 owner)

Delete the 40 components in `21-components §2`, `components/motion/*`, and drop `motion` from
`package.json`. Runs **last**, when a grep proves no route imports a corpse. Until then a legacy file
may sit unimported; that is expected and is not a bug.

---

## 2. FULLY SPECIFIED — build this without asking anyone

An implementer can write every line of the following without making a design decision.

**The substrate.** All nine colours and their permitted/forbidden uses with measured contrast; the
seven type steps with face, weight, line-height and tracking; the 4/8/12/16/24/32/48/64/96 spacing
scale; the grid, breakpoints and container width; the panel treatment (one border, one radius, no
shadow); the single shadow token and its two call sites; the complete `@theme` block, paste-ready.

**The instrument.** `ShtatRule` geometry at all three sizes, its five states, the two hatch patterns,
the tick resolution rule at `shtat ≤ 40` and `≤ 12`, the accessible text alternative, and — settled
by the review — that `benchmark` is never 1, that at `xl` the rule draws no value block, and the
three conditions under which a table cell may carry the `sm` rule.

**Every number's rendering.** `lib/format.ts` is the only place a number becomes a string; the
rounding table by quantity and by slot; U+00A0 group separator pinned by codepoint; decimal comma;
`%` bound tight; leading zero below one; identical decimals down a column; **0 decimals in
`figure-xl` / `figure-md` / a map label / a `Benchmark` chip, 1 decimal everywhere else a measurement
appears.** Every figure in every spec traces to `data/*.json` and was recomputed during the review.

**Every string.** `20-i18n-manifest.md` gives the key, the type, the Uzbek Cyrillic, the Russian and
the consumer for the entire dictionary, plus the deletions and the RU length budget. No route needs
to invent a word. If one is missing, §6.8 says what to do — and it is not "write a literal".

**Every interface.** 26 primitives with exact props, runtime class (dual / client), what each renders
and what it must never do. The four adapter datasets. The file ownership map. The nine integration
rules.

**Every screen.** Fourteen pages, band by band: which primitive, which props, which values from which
field, the empty branch, the mobile behaviour, the wireframe at desktop and at 390 px, the acceptance
checks, and the data-quality admission with the exact slot it renders in.

**The floor.** 42 checkable items in `00 §12`, each decidable from a screenshot, a keyboard or a grep.

---

## 3. STILL OPEN — and the default to take

Nothing here blocks wave 0–3. Take the default and record it in the PR; do not open a discussion.

| # | Open question | Owner | **Default** |
|---|---|---|---|
| 1 | `fmtRatio` output for a ratio ≥ 10 or exactly 0 — the spec pins «0,87 / 1,19 / 2,25» but not the edges | foundation-ui | One decimal at every magnitude, U+00A0 grouping above 999, and `0` renders «0,0» — a real measured zero, not `cellNone()`. `koef = 0` on the 12 national gap rows means "no data at this level"; those cells are already `cellNone()` by the route. |
| 2 | Button and text-input treatment (shell request SH-1) — the colour table has no button token | foundation-ui | Whatever `ExportButton` ships with wins and the shell adopts it verbatim: 32 px chip / 44 px primary, `--radius-chip`, `--color-ink` fill with `--color-panel` label for primary, 1 px `edge/45` outline for quiet. Do not add a token. |
| 3 | `RankedItem.href` optional, for an `offMap` row with no page (vakansiya request 2) | foundation-ui | Make it optional; an absent `href` renders a non-interactive `<li>` and requires `offMap: true`. Until then routes pass the national page, never a broken slug. |
| 4 | `RankedItem.current` — marking "the region you are looking at" on a region page's Band 3 (pensiya request 2) | foundation-ui | Ship without it. The row is identifiable by its label; add it only if wave 5 finds readers losing their place. |
| 5 | `MetricId` alias `"taminot"` for `vrachTaminot` on `/tarkib/mutaxassislik` (tarkib, non-blocking) | foundation-ui | Do not add it. One id, identical breaks; the panel title carries the meaning. A second name for one scale is how `lib/format.ts` grew five `RAMP` arrays. |
| 6 | `ui.export.label` says «Excel'га юклаш», and «юклаш» is *upload* in Uzbek — the word `/admin` uses (shell request SH-3) | foundation-i18n | Change it to «Excel файлини олиш» / «Скачать Excel». It is a one-key fix and the collision is real. |
| 7 | `POST /api/login` accepting form-encoded input so `/login` works with JS disabled (shell request SH-4) | unowned (`app/api/**`) | Out of scope for this branch. `/login` keeps its `fetch` path; floor 18 is asserted for the fourteen data pages, not for the auth form. |
| 8 | Region pinning across modules (shell appendix B) | next branch | Not adopted. It is a route-contract change disguised as a chrome feature; six route owners would have to define what a national band means when a region is pinned. |
| 9 | `/pensiya` and `/vakansiya` regional cuts do not exist — `seed-kadrlar.json` ships `regions: []` | route owners | Build the `EmptyState kind="not-yet"` path and the populated path both, but **verify only the empty one**. Every regional figure in those two specs' wireframes is labelled an illustrative placeholder; none may be quoted as data or used as a test fixture. |
| 10 | `/toldirilish` and `/trend` have exactly one snapshot, so no trend line and no Δ column can be drawn | route owners | `TrendLine` renders `singleNote`; the snapshot table renders its one row with `cellNone()` in Δ. Reserve the full height in both. Do not synthesise a second point. |

---

## 4. TOP THREE RISKS TO A SEVEN-WAY PARALLEL BUILD

### Risk 1 — a primitive lands with a prop that differs from `21-components §1`, and six routes are already written against the interface

The routes are specified to the prop. A `RankedList` that takes `items` but calls the flag field
`warn` instead of `flag`, or a `DataTable` that expects `TotalRow.cells` to include the label cell,
breaks six files at once — and the `TotalRow` case breaks them *silently*, rendering plausible
numbers one column left of their headers. This is the failure the review found live: four routes had
written two different conventions for the same prop.

**Mitigation.** Wave 2 opens by committing **types only** — every interface in §1, `lib/table.ts` and
`lib/format.ts` signatures, no implementations. That compiles in an afternoon. Route owners import
against it from day one, so a signature drift is a red build in minutes rather than a merge conflict
in week three. Add the two dev-time assertions the contract now requires — `DataRow.cells.length ===
columns.length` and `TotalRow.cells.length === columns.length - 1` — in that first commit, so the
silent case becomes loud.

### Risk 2 — `"use client"` creeps into `app/`, and the JavaScript-disabled screenshot fails on every route at once

`WhereBand`, `RankedList`, `RegionMap`, `DataTable`, `TrendLine`, `Chart` and `ExportButton` are all
client components. The moment a route owner needs one hook they will reach for `"use client"` at the
top of `page.tsx` — and then the finding sentence, the governing figure and the tables stop existing
in the server HTML. That is floor 18, quality floor 1's paste-into-Word workflow, and D11 all failing
together, and it will not be noticed in a browser with JavaScript on. The review's two blocking
findings were both this class of mistake in miniature: a *function* passed across the RSC boundary,
which is a runtime crash rather than a type error.

**Mitigation.** Three things, all cheap. (a) A test that asserts no file under `app/` contains
`"use client"` — the contract already says `page.tsx` is always a Server Component, so make it a
build gate, not a convention. (b) A grep gate for `S\.\w+\.\w+\}` passed as a bare prop into any
primitive listed as client in §1 — that is the function-across-the-boundary shape, and it now has a
floor (40). (c) Every route's definition of done ends with a screenshot at `about:blank` with JS
disabled; make it the PR's first attachment, not its last.

### Risk 3 — the same rule gets six different answers because six people read six route specs, not the constitution

Every one of the review's five "serious" cross-route findings was this: the benchmark marker drawn on
two routes and refused on three; the `sm` rule in the table on three and refused on two; the hero
figure at one decimal on six and zero on one; the mobile nav wrapping in one spec and scrolling in
five; `figure-xl` at 36 px in two and 44 px in four. Nobody was careless — each spec argued its
answer well, and the specs were written in parallel. The routes will be built the same way.

**Mitigation.** All five are now settled **in `00-design-system.md`**, as properties of the
instrument rather than of the route, with the consequence spelled out per route so nobody re-derives
it; and each is a numbered floor item (37, 38, 39, 41, 42) so it is greppable rather than arguable.
Operationally: wave 5 exists precisely for this, and it should be run by **one** person across all
fourteen pages in one sitting — a cross-route inconsistency is invisible to the person who owns one
route and obvious to anyone who opens two.

---

## 5. VERIFICATION — what proves the redesign is done

### 5.1 Machine, per commit

```bash
npm test          # node --test tests/**/*.test.ts
npx tsc --noEmit
npm run lint
npm run build     # next build — must be green with zero warnings about fonts or CSS
```

`npm test` must include, new in this branch: `tests/i18n.test.ts` (key-set parity, leaf-type parity,
argument-interpolation probe), `tests/format.test.ts` (U+00A0 by codepoint, every row of the §5
rounding table), `tests/scales.test.ts` (five ramp hexes equal `app/globals.css`; the frozen breaks).

### 5.2 Grep gates — the floor items that are greppable

```bash
cd C:/Users/Admin/Projects/hrm-argos-dashboard

# floor 30/34 — numbers become strings in exactly one place
grep -rn "toFixed\|toLocaleString" app components lib --include=*.tsx --include=*.ts | grep -v lib/format.ts

# floor 35 — the pie prohibition is structural
grep -n "PieChart" lib/echarts.ts

# floor 36 — no eighth type step, no arbitrary size
grep -rn "text-\[" app components

# floor 37 — the decimal register
grep -rn "figure={fmtPct\|figure: fmtPct\|value: fmtPct" app | grep -v ", 0)"
grep -rn "label: S\..*fmtPct" app | grep -v ", 0)"

# floor 38 — no benchmark marker at 100 %
grep -rn "benchmark: 1\|benchmark={1}" app components

# floor 40 — no dictionary function across the RSC boundary
grep -rEn "(hint|items|message|label|caption)=\{S\.[a-zA-Z.]+\}" app     # inspect each hit

# D4 — colour discipline
grep -rn "#[0-9a-fA-F]\{6\}" app components | grep -v lib/scales.ts

# D11 — no entrance choreography survived
grep -rn "AnimatedNumber\|Reveal\|IntersectionObserver\|opacity: 0" app components

# 6.4 — page.tsx is always a Server Component
grep -rln "use client" app
```

Every one of these must return nothing (except the last two greps, whose hits you inspect).

### 5.3 Per route — the fourteen-page pass

For each of `/`, `/ulanmaganlar`, `/trend`, `/toldirilish`, `/toldirilish/[region]`, `/tarkib`,
`/tarkib/[region]`, `/tarkib/mutaxassislik`, `/vakansiya`, `/pensiya`, `/pensiya/[region]`,
`/hududlar/[region]`, `/admin`, `/login`:

1. **Screenshot at 1366 × 768** — the route answers its `<h1>` above the fold.
2. **Screenshot with JavaScript disabled** — complete and correct: every figure at its true value, no
   blank region, no collapsed chart box, no empty hero. *This is the single highest-value check in
   this document.*
3. **Count the 44 px numerals** — exactly one, and it answers the `<h1>`.
4. **Count the red marks** — at most three in one viewport, each next to a printed threshold.
5. **Every percentage on screen has its denominator in the same component.** No exceptions.
6. **Every table** has a `<caption>` with row count and applied sort, `scope` on every header cell,
   and the same columns at 1440 px and 390 px.
7. **Tab through it** — every interactive element reachable, a visible 2 px ring on each, nothing
   landing under the sticky header, the ranked list in the same order as the map.
8. **Greyscale it** — no fact is lost.
9. **Zoom to 200 %** — nothing lost, nothing clipped.
10. **Print it** — the header, footer, ministry attribution and the geoBoundaries CC BY 4.0 credit
    survive; no panel breaks across a page.
11. **Switch ЎЗ ⇄ РУ** — no truncation, no ellipsis, no clipped chip, no layout jump; the numbers do
    not change.
12. **Wait six seconds without touching anything** — nothing on screen is moving.

### 5.4 The five cross-route checks — run once, over all fourteen pages together

These are the ones a single-route reviewer cannot see. Run them in one sitting, one person.

1. **The rule looks the same everywhere.** No `ShtatRule` anywhere carries a marker at the 100 % line;
   `targetMet` turns the 100 % rule green and nothing else does.
2. **The number grammar is the same everywhere.** Every hero and every chip is whole percent; every
   table, ranked list, rule value block and sentence is one decimal. Open `/` and `/tarkib` side by
   side — «67%» and «74%», not «66,9%» and «74%».
3. **The red rule means one thing.** On every ranked list it marks the top three, except on
   `/toldirilish`, where a `flagNote` directly beneath the list says what it marks instead.
4. **The `sm` cell rule appears only where Band 3 has not already drawn that length** — `/trend`'s
   snapshot table and the district/category/lavozim tables, nowhere else.
5. **The mobile chrome is one object.** Open all fourteen at 390 px: the nav wraps to the same 2–3
   rows on every one, never scrolls sideways, never hides a destination.

### 5.5 Honesty — the checks that make this product worth shipping

1. Every screen states its snapshot date; a screen mixing datasets states one date **per dataset**,
   with that dataset's population.
2. `isSeed` renders «Захира нусха» wherever it is true, with «тизимга юкланмаган» beside it.
3. Every target on screen is one of the two documented dated ministry targets (100 % уланиш by
   15.08.2026, 100 % тўлдирилиш by 15.09.2026) or a target the data defines (vacancy → 0,
   уланмаган → 0, zero-entry organisations → 0). **No WHO norm, no per-10 000 figure, no staffing
   standard** — this repo holds no population denominators.
4. Every finding sentence comes from a dictionary function called with live values. Grep both i18n
   files for a hand-written claim about a number; there must be none.
5. No data renders as `—`, never `0`, never the bottom of a ramp, never a dropped row.
6. Measured and projected values differ in three channels (fill, label mark, method note).
7. Spot-check ten figures against `data/*.json` by hand — including the four the review found wrong:
   Сирдарё's doctor row (штат 3 127 · жисмоний 1 682 · бўш 861 · таъминот 53,8 % · хавф 44,4 %), the
   count of regions under 100 % overall coverage (**two**, not one), доктор declared-vacant ставка
   (**12 123**, and 12 123 + 14 279 = 26 402 = 101 654 − 75 252), and `/tarkib`'s Band-1 sentence,
   which must say «қопланган», never «бўш».

### 5.6 Done

The redesign is done when 5.1 is green, 5.2 returns nothing, 5.3 passes on all fourteen pages, 5.4
passes in one sitting, 5.5 passes by hand — and `00-design-system.md §12`'s 42 floor items each have
a name next to them.
