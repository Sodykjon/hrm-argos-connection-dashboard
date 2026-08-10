# UX audit — application shell, shared primitives, visual system

Branch `redesign/clarity`. Diagnosis only; no redesign proposed here.

Scope: `app/layout.tsx`, `app/globals.css`, `app/login/page.tsx`, `app/not-found.tsx`,
`components/AppChrome.tsx`, `SiteHeader.tsx`, `SiteFooter.tsx`, `Nav.tsx`, `LangSwitch.tsx`,
`LogoutButton.tsx`, `AdminLink.tsx`, `LiveStatus.tsx`, `StatTile.tsx`, `Chart.tsx`, `UzMap.tsx`,
`components/motion/*`, `lib/echarts.ts`, `lib/format.ts`, `lib/regions.ts`.

---

## 1. What this screen is for

The shell is not a screen, it is the frame every screen is read through, and its one job is to
let a minister who has opened the dashboard mid-meeting answer *"which of the seven things this
system tracks am I looking at, how current is it, and where do I go next"* — specifically, to
move between the ARGOS rollout view (3 886 organisations, 1 012 still unconnected) and the
workforce views (pension exposure, vacancies, staff composition) without losing the thread.

Its second job is credibility: the shell is the only place that says whose data this is
(`Манба: ARGOS HRM ҳисоботи`, `SiteFooter.tsx:10`) and under what licence the map is drawn
(`geoBoundaries CC BY 4.0`, `SiteFooter.tsx:11`). Today it does that job in the smallest, faintest
text on the page, and hides it entirely when printed.

---

## 2. Inventory

DOM order for a normal (non-`/login`) route. "Height" is approximate rendered CSS height on a
1440×800 laptop.

| # | Block | File | Encodes | ≈ Vertical | Kind |
|---|---|---|---|---|---|
| 1 | `<html>`/`<body>` ambient layer — fixed radial gradients + fixed 46px grid + animated aurora blur | `app/globals.css:60-79`, `187-195` | nothing | full viewport (behind) | decoration |
| 2 | Sticky header, utility row: logo disc, ministry line, system name, `hrm.argos.uz` badge | `SiteHeader.tsx:20-46` | identity | ~60 px | prose/brand |
| 3 | Utility row right: `LiveStatus` (green pulsing dot + 1 Hz clock) | `LiveStatus.tsx:11-35`, mounted `SiteHeader.tsx:49-51` | wall-clock time | inside row 2 | tile |
| 4 | `LangSwitch` ЎЗ / РУ segmented pair | `LangSwitch.tsx:19-52` | current language | inside row 2 | control |
| 5 | `AdminLink` (upload icon + «Маълумот юклаш» ≥lg) | `AdminLink.tsx:17-40` | operator route | inside row 2 | control |
| 6 | `LogoutButton` (icon + «Чиқиш» ≥sm), only when `SITE_PASSWORD` set | `LogoutButton.tsx:23-42`, gate `SiteHeader.tsx:54` | session | inside row 2 | control |
| 7 | Sticky header, nav row: caption «АРГОС ЖОРИЙ ЭТИЛИШИ» + 4 pills, vertical divider, caption «КАДРЛАР ТАҲЛИЛИ» + 3 pills; `/toldirilish` pill is gold with a glowing dot | `Nav.tsx:42-94`, group build `19-40`, highlight styling `62-84` | 7 destinations in 2 groups, active state | ~42 px (header total ≈ 102 px, ~13 % of viewport, sticky = permanent) | control |
| 8 | `<main>` — the page slot | `AppChrome.tsx:30`, container `app/page.tsx:25` | page content | remainder | — |
| 9 | Footer: ministry name / source / map licence | `SiteFooter.tsx:6-14` | provenance | ~62 px | prose |

Shared primitives rendered *inside* row 8 by nearly every page:

| Primitive | File | Encodes | ≈ Vertical | Kind |
|---|---|---|---|---|
| `StatTile` ×4 in a 2/4-col grid | `StatTile.tsx:34-62`; e.g. `app/page.tsx:37-50` | one integer + optional share-of-total + hint; accent dot, top gradient hairline, neon text-shadow | ~118 px per tile | tile |
| `AnimatedNumber` inside every tile | `motion/AnimatedNumber.tsx:15-50` | count-up 0→value over 1.2 s | — | motion |
| `Reveal` / `RevealGroup` / `RevealItem` wrapping every section | `motion/Reveal.tsx:9-82`; `app/page.tsx:37,53,58,63,77,107` | fade+rise on scroll | — | motion |
| `Chart` (ECharts wrapper) | `Chart.tsx:15-52`; 8 call sites incl. `TrendChart.tsx:312`, `ReadinessRing.tsx:65` | any chart | 260–380 px | chart |
| `UzMap` choropleth + enclave scatter + vertical `visualMap` key | `UzMap.tsx:26-243`, mounted `NationalBoard.tsx:38` | connection % per region, 0–100 absolute ramp | 320 px / 420 px ≥sm | chart |
| Footprint of `UzMap`'s four clones | `completion/CompletionMap.tsx` (241 ln), `pension/PensionMap.tsx` (251), `tarkib/TarkibMap.tsx` (272), `vakansiya/VakansiyaMap.tsx` (249) | same map, different metric | same | chart |

Alternate DOM tree — `/login` (`AppChrome.tsx:23-25` strips header and footer):
language switch, a "live" strip (green pulsing dot + «Тизим фаол» + 1 Hz clock + `hrm.argos.uz`),
80 px emblem, gradient-clipped title, ministry line, subtitle, password field with show/hide,
error line, submit button, footnote — inside a card with a **spinning conic gradient border**
(`login/page.tsx:100` → `globals.css:165-179`), staggered in over ~0.25 s + 8×0.08 s
(`login/page.tsx:69-76`). Fourteen animated elements to type one password.

---

## 3. What a reader must do to understand it

Reading path, honestly walked, on first load of `/`:

1. The page fades and rises (`Reveal`), the four tiles count up from zero
   (`AnimatedNumber.tsx:36-42`), the aurora drifts (`globals.css:77`), the ticker scrolls
   (`LiveFeed.tsx:28`), the hero card's border rotates (`OverviewHero.tsx:13`), the clock ticks,
   the green dot pulses (`globals.css:130-135`). **For the first ~1.2 seconds every number on the
   screen is wrong.** The reader must wait before reading.
2. Eye goes to the brightest, largest object. In the chrome that is the white logo disc
   (`SiteHeader.tsx:23`); in the body it is the 5.5 rem gradient-glow hero figure
   (`OverviewHero.tsx:22`); in the nav it is the gold glowing pill (`Nav.tsx:63-64,79-82`).
   Three separate maxima, none of which is the same thing.
3. To find "where am I", the reader must scan 7 pills for a white-filled one — except the gold
   pill is louder than the active white one, so the loudest nav item is usually *not* the current
   page.
4. To find "how current is this", the reader finds a ticking clock in the header (which is their
   own computer's time and has nothing to do with the data) and must then hunt the snapshot date
   inside the page body.

**Things competing for the first glance in the chrome alone:** 13 — logo disc, ministry line,
system name, domain badge, pulsing dot, clock, ЎЗ, РУ, admin button, logout button, group caption
1, gold glowing pill, group caption 2. Add the page's own H1 and hero and it is 15+.

**Distinct colours in view before any data is read:** ≈14 — white, `white/70`, `white/55`,
`white/40`, `--color-band` → `--color-band-2` gradient (2), `--color-goal` gold, `--color-goal-soft`,
the gold glow shadow, `--color-ul` green (dot), the blue aurora wash, the green aurora wash, the
blue grid lines, `--color-sov` focus ring. Only **two** of those carry meaning (gold = "go here",
white = "you are here"); the rest is atmosphere.

**Numbers on the first screenful:** the clock is 6 ticking digits; the four `StatTile`s add 4
integers + 3 percentages; the hero adds 1 large percentage and its gap figure. ≈14 numerals, of
which exactly one (1 012 unconnected) implies an action.

**Labels that are abbreviations, system terms or metric names rather than plain statements:**

- «HRM ARGOS уланиш мониторинги» (`uz.ts:12`) — product name, not a statement.
- `hrm.argos.uz` badge (`SiteHeader.tsx:41-43`) and again in the footer of the login card.
- «АРГОС ЖОРИЙ ЭТИЛИШИ» / «КАДРЛАР ТАҲЛИЛИ` (`uz.ts` `nav.groupRollout`/`groupAnalytics`) — internal
  taxonomy at 0.55 rem, `tracking-[0.14em]`, `text-white/40` (`Nav.tsx:53`).
- «Тўлдирилиш даражаси», «Динамика», «Пенсия ёши», «Кадрлар таркиби» — metric names, not questions.
- «Маълумот юклаш» — an operator verb in a leadership header.
- «Тизим фаол» (`uz.ts` `live.active`) — a system-health claim, on the login screen, before auth.
- «Жамидан» (`StatTile.tsx:56`) — a ratio word with no stated denominator on the tile.
- Map key labelled only `100%` / `0%` (`UzMap.tsx:136`) — percent of *what* is never said on canvas.
- «Манба: ARGOS HRM ҳисоботи» / «Харита: geoBoundaries (CC BY 4.0)» — the two most important
  credibility facts, rendered at 0.75 rem in `text-ink-faint` and `text-ink-faint/70`
  (`SiteFooter.tsx:7-11`).

---

## 4. Cognitive-load defects

1. **The dashboard claims to be live and is not.** `LiveStatus` pairs a pulsing green dot with a
   1 Hz clock (`LiveStatus.tsx:26-34`); its own docstring (`LiveStatus.tsx:5-10`) states the data
   changes about once a day and there is deliberately no refresh. `/login` repeats the pattern
   with «Тизим фаол» before the user is even authenticated (`app/login/page.tsx:113-128`). A
   minister reads pulsing-green + ticking-digits as "this number is happening now". It is a
   snapshot dated `2026-07-02` in `data/seed-snapshot.json`. — **blocking** (honesty, not taste).
2. **Every number on screen is wrong for 1.2 s after mount.** `AnimatedNumber.tsx:36-42` animates
   `from.current` (0 on mount) to `value`. Screenshots taken for a report, or a glance during a
   page transition, capture a fabricated intermediate figure. Reduced-motion users are the only
   ones who see the truth immediately (`AnimatedNumber.tsx:31-35`). — **serious**.
3. **Persistent ambient animation behind the data.** `body::before` runs a 22 s infinite aurora
   (`globals.css:67-79`) over a fixed grid (`globals.css:187-195`); `.card` sits on top with
   `backdrop-filter: blur(10px)` (`globals.css:98`). Every card composites a blurred, moving
   backdrop forever. This is both a legibility tax and a real GPU cost on a ministry laptop
   driving a projector. — **serious**.
4. **Gold is overloaded, and it shouts on the wrong thing.** `--color-goal` (`globals.css:37`) is
   the semantic "target/100 % goal" colour in charts, but `Nav.tsx:62-64,79-82` reuses it (plus a
   box-shadow glow and a glowing dot) as an editorial "look at this menu item" for
   `/toldirilish`. Result: the loudest element in the chrome is a *promotion*, not the current
   page, and the reader learns gold means two different things. — **serious**.
5. **Two ambers with different meanings, 8 units apart.** `--color-warn: #f7b23b`
   (`globals.css:34`) vs `--color-goal: #f7c14b` (`globals.css:37`). `warn` is used both as a
   threshold colour (`tarkib/CatsTable.tsx:52` `t < 0.95 ? "text-warn"`) and as a categorical
   series colour for «бошқа» (`tarkib/CompositionPanel.tsx:14`). Three jobs, two indistinguishable
   hues. — **serious**.
6. **Status grey is the same as "unimportant text" grey.** `--color-och: #7488a6` (status
   «Ўчирилган», `globals.css:32`, used via `format.ts:56-62`) against `--color-ink-faint: #7086a4`
   (`globals.css:12`). A meaningful category is coloured exactly like disabled dust. — **serious**.
7. **Two conflicting definitions of the same red→green scale.** `UzMap.tsx:17`
   `RAMP = ["#ff5a63","#f7b23b","#9ee34f","#2fd07a"]` is fed to `visualMap` (evenly spaced across
   0–100), while `lib/format.ts:68-87 rampColor()` uses different hex values *and* different stops
   (amber at 0.50, yellow-green at 0.75). `UzMap.tsx:97` colours the Тошкент шаҳри enclave marker
   with `rampColor` while the polygons behind it are coloured by `RAMP` — the same value can render
   as two different colours in one picture. — **serious**.
8. **The map legend is a draggable filter.** `visualMap … calculable: true` (`UzMap.tsx:135`, and
   identically in all four clones, e.g. `completion/CompletionMap.tsx:131`) renders grab handles.
   A leader who drags one silently blanks regions out of the choropleth and the map now lies with
   no undo affordance. — **serious**.
9. **Legend states endpoints but never the metric.** `text: ["100%","0%"]` (`UzMap.tsx:136`) with
   no title; the metric name lives only in the surrounding card. Printed or screenshotted, the
   legend is uninterpretable. — **serious**.
10. **Five near-identical map components, 1 256 lines of copy-paste.** `UzMap.tsx` (243),
    `completion/CompletionMap.tsx` (241), `pension/PensionMap.tsx` (251), `tarkib/TarkibMap.tsx`
    (272), `vakansiya/VakansiyaMap.tsx` (249) share the same `RAMP`, `ENCLAVE_MARKERS`,
    `MAP_LAYOUT = {center:["52%","52%"], size:"118%"}`, geojson fetch, tooltip shape and hover
    plumbing — and have already diverged (`pension/PensionMap.tsx:18-19` reverses the ramp with
    only a comment to warn you). Every legibility fix must be made five times, and consistency
    across the five map screens is maintained by hand. — **serious**.
11. **`Chart` enforces nothing.** `Chart.tsx:15-52` is a lifecycle wrapper with no theme, no
    default text colour, no default font, no palette. Consequence: every chart re-declares
    `fontFamily: FONT_SANS`, `#8ba0bd`, `#0b3663`, `#eaf1fb` by hand (`UzMap.tsx:124,138,167-176`),
    and the tooltip background `#0b3663` is a hex literal that exists in no token in
    `globals.css:8-44`. The "design system" is a token block nothing is obliged to use. —
    **serious**.
12. **Four `StatTile`s of equal visual weight for four facts of unequal importance.**
    `app/page.tsx:39-49`: «Жами 3 886» is context, «Уланган 2 599» is the same fact as the hero
    percentage stated a second way, «Уланмаган 1 012» is the only actionable number, «Ўчирилган
    275» is bookkeeping. Identical card, identical type size (`StatTile.tsx:49`), identical dot.
    The reader must do the ranking the design refused to do. — **serious**.
13. **No number on a tile has a benchmark.** `StatTile.tsx:26-32` accepts `label`, `value`,
    `accent`, `hint`, `shareOfTotal` — there is no slot for a target, a previous value, or a
    delta, even though the trend snapshots exist (`/trend`, `getLatestSnapshot` manifest history in
    `lib/store.ts`) and a 100 % target is an explicit ministry commitment
    (`uz.ts` `goal.ribbon`). "1 012" alone answers "how bad" with nothing. — **serious**.
14. **Neon glow on the figures degrades the figures.** `StatTile.tsx:14-17` applies `glow-ul` /
    `glow-un` / `glow-sov` = `text-shadow: 0 0 24px …` (`globals.css:119-122`) to 2.35 rem tabular
    numerals; `OverviewHero.tsx:22` goes further with `text-grad-ul`, which clips the text to a
    gradient and drop-shadows it (`globals.css:157-161`). A gradient-clipped number is not selectable
    as text in any meaningful contrast, and the print stylesheet resets the shadows
    (`globals.css:214`) but **not** the `background-clip: text` — the hero figure risks printing as
    a transparent hole. — **serious**.
15. **Printing destroys provenance.** `globals.css:212` hides `header, footer, nav` in print. The
    printed page therefore carries no ministry attribution, no source line, no map licence, and no
    system name — exactly the four things a document circulated inside government needs. The
    `geoBoundaries CC BY 4.0` attribution is also a licence obligation. — **serious**.
16. **Provenance and caveats are grey dust at the bottom.** `SiteFooter.tsx:7-11`: 0.75 rem,
    `text-ink-faint`, and the map credit dimmed a further step to `text-ink-faint/70`. The footer
    also never shows the **snapshot date**, which is the single fact that determines whether a
    leader should act on the screen. — **serious**.
17. **The nav row is a taxonomy, not a set of questions.** `Nav.tsx:19-40` groups by internal
    department framing («АРГОС жорий этилиши» / «Кадрлар таҳлили») and labels destinations with
    metric names («Динамика», «Тўлдирилиш даражаси»). The captions are rendered at 0.55 rem /
    `tracking-[0.14em]` / `text-white/40` (`Nav.tsx:53`) — small enough that they cost header height
    and reading effort without being legible to a 55-year-old at laptop distance. — **serious**.
18. **The nav scrolls horizontally with no affordance.** `Nav.tsx:43` sets
    `overflow-x-auto scroll-quiet` on a row of 7 pills + 2 captions + a divider. On a 1280 laptop in
    Russian (longer labels) items slide out of sight with no fade, arrow or indicator. A destination
    the leader cannot see is a destination that does not exist. — **serious**.
19. **~102 px of permanently sticky chrome, and the top row is mostly ornament.** `SiteHeader.tsx:21`
    (`py-2` + 44 px logo) + `SiteHeader.tsx:59` (`py-1.5` + pills). 13 % of an 800 px viewport is
    given up forever, and half of it carries the ministry name and a clock — read once, then never
    again. — **minor**.
20. **The page H1 duplicates the active nav pill and neither says the date.** `app/page.tsx:26`
    renders «Ҳудудлар бўйича уланиш даражаси» as the H1 while the active pill says «Умумий
    кўриниш» — two different names for one page, and the H1 describes only the third block on it.
    — **minor**.
21. **Focus can land under the sticky header.** `globals.css:82` defines a `:focus-visible` ring but
    nothing sets `scroll-margin-top` for the ~102 px sticky header, and there is no skip link in
    `layout.tsx:40-47` or `AppChrome.tsx:27-33`. Keyboard users tab into invisible focus. —
    **minor**.
22. **`Chart`'s `ariaLabel` is optional and mostly omitted.** `Chart.tsx:11,46-50` always sets
    `role="img"`; `TrendChart.tsx:312`, `pension/PensionForecast.tsx:96`,
    `completion/CompletionDistribution.tsx:67` pass no label. An unlabelled `role="img"` is worse
    than no role. — **minor**.
23. **Dead CSS in the token file.** `.syncing` + `@keyframes shimmer` (`globals.css:136-145`),
    `.blink` (`globals.css:148-149`), `.glow-goal` (`globals.css:122`) have zero call sites in
    `components/` or `app/`. They read as available primitives and are not. — **minor**.
24. **Mono type used as decoration in Cyrillic.** `.eyebrow` (`globals.css:106-112`) is IBM Plex Mono
    at 0.66 rem, uppercase, `letter-spacing: 0.18em` — used for form labels (`login/page.tsx:164`),
    legends (`UzMap.tsx:138`), and the login footnote (`login/page.tsx:260`). Plex Mono's Cyrillic
    at that size and tracking is a "terminal aesthetic" paid for in reading speed. `.tnum`
    (`globals.css:113-118`) is the legitimate use of the mono face; `.eyebrow` is not. — **minor**.
25. **`AppChrome` makes a client component the root of the whole tree** just to branch on one
    pathname (`AppChrome.tsx:20-24`). It is correctly written (server header/footer passed as
    props, `AppChrome.tsx:5-10`), but a single-route layout difference should not be a runtime
    decision in the app root. — **minor**.
26. **`StatTile` is an async server component that awaits `getS()` per tile** (`StatTile.tsx:34-35`)
    purely to render the word «жамидан» — four awaits per KPI row for one string. — **minor**.
27. **Login theatre.** 14 staggered entrance animations, a spinning conic border
    (`login/page.tsx:100` → `globals.css:164-179`), a shake-on-error
    (`login/page.tsx:96`), a fake live strip, a 650 ms artificial delay before redirect
    (`login/page.tsx:49-52`). This is the first impression of a ministry monitoring tool and it
    reads as a product demo. — **minor**.

---

## 5. What must survive

Facts and behaviours leadership relies on. None of these may be lost.

**Identity and trust**
- Ministry name and emblem, and the system's own name, on every page (`SiteHeader.tsx:22-46`).
- The `hrm.argos.uz` origin — leaders need to know which system the numbers came from
  (`SiteHeader.tsx:41-43`).
- `Манба: ARGOS HRM ҳисоботи` (`SiteFooter.tsx:10`).
- `Харита: geoBoundaries (CC BY 4.0)` (`SiteFooter.tsx:11`) — a licence obligation, not a nicety.
- Print support must continue to exist (`globals.css:209-215`); leaders print for meetings.
- The snapshot date must remain reachable on every page (currently only inside page bodies).

**Navigation**
- All seven destinations stay reachable: `/`, `/ulanmaganlar`, `/trend`, `/toldirilish`,
  `/pensiya`, `/vakansiya`, `/tarkib` (`Nav.tsx:19-40`).
- The rollout-vs-workforce distinction is real and useful even if the captions are not — the two
  sets answer different questions.
- Unambiguous current-page indication, incl. `aria-current="page"` (`Nav.tsx:72`) and the
  exact-vs-prefix matching rule (`Nav.tsx:58-60`), which is what keeps `/` from matching everything.
- `/admin` stays in the utility row, out of the analytics group — the reasoning in
  `AdminLink.tsx:7-12` and `Nav.tsx:35-38` is correct and must not be undone.
- Sticky header behaviour: navigation without scrolling back up.

**Language**
- ЎЗ / РУ switch, cookie-persisted via `setLang` (`LangSwitch.tsx:35-38`), and available **before**
  login (`login/page.tsx:108-110`) — a Russian-speaking user must be able to read the login page.
- `lang` on `<html>` from `htmlLang()` (`layout.tsx:37`) and language-dependent
  `generateMetadata()` (`layout.tsx:26-29`).
- The canonical-key discipline in `lib/regions.ts:138-148`: region names are Uzbek-Cyrillic keys;
  Russian is display-only, never a key, slug input or GeoJSON match. `ARGOS_LEVEL_DISTRICT` folding
  (`regions.ts:17-30`) encodes a hard-won data fix — do not lose the comment or the behaviour.
- Charts must redraw on language change, not just the React tree around them
  (`UzMap.tsx:221` and its comment).

**Number formatting**
- Narrow-NBSP thousands separator, decimal comma, tabular numerals
  (`format.ts:4-21`, `.tnum` `globals.css:113-118`) — Uzbek convention; deterministic on server and
  client, which is what prevents hydration mismatch.
- `fmtDate`/`fmtDateTime` DD.MM.YYYY (`format.ts:89-123`).

**Map interaction contract** (`UzMap.tsx`)
- Hover tooltip giving connection %, connected/total, and unconnected count (`UzMap.tsx:101-115`).
- Click → region drill-down (`UzMap.tsx:54-56`).
- Two-way hover linkage between the ranking list and the map (`UzMap.tsx:224-231`).
- The Тошкент шаҳри enclave marker (`UzMap.tsx:21-23`, `86-99`) — the city is unclickable otherwise.
- An on-canvas colour key. The absolute 0–100 scale is correct **for this metric** (real spread is
  20.6 %–98.8 %, `data/seed-snapshot.json`); other maps in the app do not share that property and
  their key must state its own endpoints.
- `role="img"` + a real `aria-label` (`UzMap.tsx:235`).

**Accessibility / robustness**
- Reduced-motion honoured everywhere it is honoured today: `globals.css:197-207`,
  `AnimatedNumber.tsx:28-35`, `Reveal.tsx:21,46`, `login/page.tsx:17,55-58,91-99`.
- `LogoutButton` shown only when `SITE_PASSWORD` is set (`SiteHeader.tsx:54`); logout clears and
  refreshes (`LogoutButton.tsx:12-21`).
- Login: `autoComplete="current-password"`, `autoFocus`, show/hide toggle with an `aria-label`,
  `?from=` return-path preservation (`login/page.tsx:47-48`) — a leader who deep-links to
  `/toldirilish` must land there after signing in.
- `ResizeObserver`-based chart resizing and disposal (`Chart.tsx:27-33`, `UzMap.tsx:58-68`) — this
  is what keeps the projector/laptop switch from breaking charts.
- The geojson `cache: "force-cache"` fetch (`UzMap.tsx:39`).
- `404` route with a way home (`app/not-found.tsx`).

---

## 6. What should be cut or merged

| Cut / merge | Justification |
|---|---|
| `LiveStatus` clock + pulsing dot (`LiveStatus.tsx`, `SiteHeader.tsx:49-51`) | Shows the viewer's own clock and implies live data that updates roughly daily; its own comment admits it. |
| The `/login` "live strip" — dot, «Тизим фаол», clock (`login/page.tsx:113-128`) | Same false claim, made before authentication. |
| `body::before` aurora + `body::after` grid + the two fixed radial washes (`globals.css:60-79,187-195`) | Permanent motion and texture behind numbers; buys nothing, costs GPU and legibility. |
| `backdrop-filter: blur(10px)` on `.card` (`globals.css:98`) | Only exists to blur decoration that should not be there. |
| `.glow-ul/-un/-sov/-goal` (`globals.css:119-122`) and `.text-grad`/`.text-grad-ul` (`globals.css:152-161`) | Blur applied to the most important digits on the page; `text-grad` also risks printing as a hole. |
| `.border-live` spinning conic border (`globals.css:164-179`; used at `login/page.tsx:100`, `OverviewHero.tsx:13`) | An infinite rotation around the single most important figure. |
| `.marquee-track` / `LiveFeed` (`globals.css:182-184`, `LiveFeed.tsx:28`) | A 44 s scrolling ticker cannot be read at a glance and cannot be scanned at leisure — worst of both. |
| `AnimatedNumber` count-up (`motion/AnimatedNumber.tsx`) | Shows false values for 1.2 s. Keep the component only if it animates *between* real snapshot values. |
| `Reveal`/`RevealGroup` scroll-in on every section (`app/page.tsx:37,53,58,63,77,107`) | Delays content the reader has already scrolled to; a dashboard is scanned, not scrolled through as a narrative. |
| `.syncing`+`shimmer`, `.blink`, `.glow-goal` (`globals.css:122,136-149`) | Zero call sites. Dead. |
| Merge `UzMap` + `CompletionMap` + `PensionMap` + `TarkibMap` + `VakansiyaMap` into one metric-parameterised map | 1 256 lines of drift-prone duplication; the ramp direction has already diverged. |
| Merge `UzMap.tsx:17 RAMP` with `format.ts:68-87 rampColor()` into one scale | Two definitions of the same scale currently colour identical values differently in one image. |
| Fold the two nav group captions (`Nav.tsx:53`) into the grouping itself (divider/spacing) | 0.55 rem `white/40` internal taxonomy that is not legible and not a decision. |
| Drop the gold "highlight" treatment on `/toldirilish` (`Nav.tsx:62-64,78-83`) | Steals the eye from the active-page indicator and overloads the goal colour. |
| Merge `--color-warn` into `--color-goal`, or make `warn` visibly distinct and single-purpose | Two ambers, three meanings (`globals.css:34,37`). |
| Re-hue `--color-och` away from `--color-ink-faint` (`globals.css:12,32`) | A real status currently looks like disabled text. |
| Fold `AdminLink`'s label-hidden-below-lg + `LogoutButton`'s label-hidden-below-sm into one icon-button convention | Two adjacent buttons with two different label-collapse breakpoints (`AdminLink.tsx:38`, `LogoutButton.tsx:40`). |
| Login staggered entrance + shake + 650 ms artificial success delay (`login/page.tsx:49-52,69-76,96`) | Ceremony on the path to the data. |

---

## 7. Data available but unused

The shell has access to everything the pages have (`lib/data.ts`) and surfaces almost none of it.

1. **The snapshot date.** `snapshot.date` exists (`data/seed-snapshot.json` → `2026-07-02`) and is
   already used for export filenames (`app/page.tsx:67`). It is absent from the header and the
   footer. This is the shell's single biggest omission: it is the fact that decides whether the
   screen is actionable, and `fmtDate`/`fmtAgo` (`format.ts:89-113`) are already written to render it.
2. **Whether the user is looking at seed data or a real upload.** `getLatestSnapshot()` returns
   `isSeed` (`lib/data.ts:33-47`) and the shell ignores it. Showing demo/seed figures with no marker
   is a data-honesty failure the codebase has already instrumented for.
3. **Previous-snapshot comparison.** The manifest keeps history (`lib/store.ts`, `/trend` consumes it)
   yet `StatTile` has no delta slot (`StatTile.tsx:26-32`). "1 012 unconnected" could be
   "1 012 — 84 fewer than 02.06" with data that already exists.
4. **The 100 % target.** `uz.ts` `goal.target100` / `goal.remaining` / `goal.ribbon` and the
   `--color-goal` token exist; no tile plots a value against the target it is measured by.
5. **Per-metric freshness.** Three independent snapshots load on `/` — connection
   (`getLatestSnapshot`), completion (`getLatestCompletion`), pension (`getLatestKadrlar`,
   `app/page.tsx:19-21`) — with three different dates and one undifferentiated "live" claim. Each
   needs its own "as of".
6. **The org registry.** `getRegistry()` (`lib/data.ts:49-60`) carries per-organisation head names
   and phone numbers (surfaced only on `/ulanmaganlar`). The shell has no global search — a leader
   who wants one hospital must guess which page it lives on.
7. **The republic / non-geographic distinction.** `regions.ts:7-30,62-81` carefully separates
   «Республика муассасалари» and the central groups from the 14 map regions — a 43.0 % republican
   figure that no shell-level element ever hints at, even though it is the second-worst bucket in
   the connection data.
8. **Regional drill-down paths.** `regionSlug()` (`regions.ts:94-96`) exists for every region on
   every module, but nothing in the chrome lets a regional health chief pin their own region and
   keep it while moving between `/toldirilish`, `/pensiya`, `/tarkib` — today each module restarts
   at the national level.
