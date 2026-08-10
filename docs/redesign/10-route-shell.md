# 10 — THE SHELL: layout, header, navigation, language, footer, `/login`, `/not-found`, site IA

Branch `redesign/clarity`. Owner: **shell**.
Governed by `docs/redesign/00-design-system.md` (the constitution) and
`docs/redesign/21-components.md` §5.4 (ownership) and §6 (integration rules).
Diagnosis this answers: `docs/redesign/audit-shell.md`.
Figures quoted are from `docs/redesign/audit-data.md §4`; no number in this document was invented.

Files this spec covers, and no others:

```
app/layout.tsx            ← NOT MINE (foundation-tokens). Contract only, §3.4.
components/AppChrome.tsx      MINE
components/SiteHeader.tsx     MINE
components/SiteFooter.tsx     MINE
components/Nav.tsx            MINE
components/LangSwitch.tsx     MINE
components/AdminLink.tsx      MINE
components/LogoutButton.tsx   MINE
components/LiveStatus.tsx     MINE — DELETE
app/login/page.tsx            MINE
app/not-found.tsx             MINE
```

---

## 1. THE JOB

### 1.1 The one decision

The shell is not a screen; it is the frame the other seven screens are read through, and it is read
in the **first half-second of every page view, then never again**. Its one decision is:

> **"Am I looking at the right question, and can I trust the answer?"**

Everything else the chrome does is a tax. The audit counted **13 objects competing for the first
glance in the chrome alone** and ≈14 distinct colours before any data is read, of which two carry
meaning [audit-shell §3]. This spec reduces the chrome to **six** focusable objects and **three**
colours (navy, white, white-at-78 %), so that the loudest thing on the page is the page's own
governing figure — which is the only place D2 permits a maximum.

### 1.2 The question it answers in three seconds

| Second | What the reader gets | From where |
|---|---|---|
| 0.0–0.5 | *Which of the seven questions am I in* | the single white-filled nav chip, `aria-current="page"` |
| 0.5–1.5 | *Whose data is this and from which system* | ministry name + `HRM ARGOS` + `hrm.argos.uz`, one line, header |
| 1.5–3.0 | *Where do I go next* | six sibling chips, all visible, never scrolled out of sight |

### 1.3 What the shell must never do

It carries **no figure, no date, no status claim, no liveness signal**. The chrome that says
«Тизим фаол» beside a 1 Hz clock while the data is a snapshot dated 02.07.2026
[audit-shell §4.1] is the single blocking honesty defect in this area, and the fix is deletion, not
rewording. The as-of date and the `isSeed` badge are **route-level furniture** carried by
`PageHead` (component contract §1.3), where they sit next to the numbers they qualify [num-23].
See §8.

### 1.4 Site map — the information architecture

Seven leadership destinations, one operator destination, two shell screens, five drilldown families.
Nav order is the ministry's own order of obligation: connect (deadline 15.08.2026) → fill
(15.09.2026) → then read the workforce.

| # | Nav label (UZ) | `href` | The question the route answers | Drilldowns (route-owned) | Owner |
|---|---|---|---|---|---|
| 1 | Уланиш | `/` | Which region is furthest from 100 % connection, and by how many organisations | `/hududlar/[slug]` | route-overview |
| 2 | Уланмаганлар | `/ulanmaganlar` | Which named organisations must be telephoned | — | route-secondary |
| 3 | Динамика | `/trend` | Is the campaign moving | — | route-secondary |
| 4 | Тўлдирилиш | `/toldirilish` | How many organisations have entered nothing at all | `/toldirilish/[slug]` | route-toldirilish |
| — | *(group divider)* | | | | |
| 5 | Кадрлар алмашинуви | `/pensiya` | How many staff must be replaced, and when | `/pensiya/[slug]` | route-pensiya |
| 6 | Бўш ўринлар | `/vakansiya` | How many posts are unfilled | — | route-vakansiya |
| 7 | Штат ва кадрлар | `/tarkib` | Are there enough doctors, and where are there fewest | `/tarkib/[slug]`, `/tarkib/mutaxassislik` | route-tarkib |
| U | Маълумот юклаш | `/admin` | operator only — paste the new file | — | route-secondary |
| S | — | `/login` | password gate | — | **shell** |
| S | — | `/not-found` | a mistyped region slug | — | **shell** |

**The two groups are real and must survive** [audit-shell §5]: items 1–4 are the ARGOS rollout
(organisations as the unit, two dated ministry targets); items 5–7 are workforce analytics (people
and posts as the unit, no dated target). The grouping is expressed as **spacing + a 1 px divider**
and as two `aria-label`led `<ul>`s. The two 0.55 rem `white/40` captions are deleted
[audit-shell §4.17, delete list].

**`/admin` stays in the utility row, out of the analytics group.** The reasoning in
`AdminLink.tsx:7-12` is correct and is not undone.

**Where a first-time reader starts** is answered by position, not by a highlight: item 1 is the
overview and it is first. The gold promotion pill on `/toldirilish` is deleted — it made the loudest
object in the chrome a promotion rather than the current page [audit-shell §4.4].

---

## 2. WIREFRAME

### 2.1 Desktop — 1280 px viewport (container 1232 px, gutters 24 px)

```
①  ┌──────────────────────────────────────────────────────────────────────────────┐
   │ Асосий мазмунга ўтиш          ← visually hidden until Tab; 0 px until focused │
   └──────────────────────────────────────────────────────────────────────────────┘
╔══════════════════════════════════════════════════════════════════════════════════╗
║ ② ⬤ HRM ARGOS · Ўзбекистон Республикаси Соғлиқни    ③[ЎЗ|РУ] ④[Маълумот юклаш]  ║ 56
║      сақлаш вазирлиги · hrm.argos.uz                             ⑤[Чиқиш]        ║
╟──────────────────────────────────────────────────────────────────────────────────╢
║ ⑥ ▉Уланиш▉ Уланмаганлар  Динамика  Тўлдирилиш │ Кадрлар алмашинуви  Бўш ўринлар  ║ 44
║                                                 Штат ва кадрлар                  ║
╚══════════════════════════════════════════════════════════════════════════════════╝
   ↑ navy #0E2A52, sticky at ≥1024 px, z-40, 1 px panel/15 bottom edge, --shadow-pop when scrolled

   ┌──────────────────────────────────────────────────────────────────────────────┐
   │ ⑦ <main id="main">   paper #F1F4F8, max-w 1240, px 24, pt 32, pb 64          │
   │                                                                              │
   │      Band 0 Сарлавҳа  ← the route's own PageHead: <h1>, as-of, seed badge     │
   │      Band 1 Хулоса    ← the route's governing figure. The only maximum        │
   │      …                                                                       │
   │      Band 5 Топшириқ                                                         │
   └──────────────────────────────────────────────────────────────────────────────┘

╔══════════════════════════════════════════════════════════════════════════════════╗
║ ⑧ Ўзбекистон Республикаси Соғлиқни сақлаш вазирлиги                              ║ 64
║   Манба: HRM ARGOS ҳисоботи · Харита: geoBoundaries (CC BY 4.0) · hrm.argos.uz   ║
╚══════════════════════════════════════════════════════════════════════════════════╝
```

**Reading order and what draws the eye at each step**

| # | Element | What draws the eye | Why it is at this position |
|---|---|---|---|
| ① | Skip link | nothing (0 px) | Keyboard-only. First in DOM so `Tab` reaches it before the header [audit-shell §4.21]. |
| ② | Emblem + brand + ministry + origin | the 32 px white emblem disc — the smallest white mass in the chrome | Identity is read once. It is deliberately smaller than the active nav chip (804 px² vs ≈2 900 px²), so the chrome's brightest **mass** is "you are here", not the logo. |
| ③ | ЎЗ \| РУ | 1 px panel/30 outline only | A control the reader uses once per session. |
| ④ | Маълумот юклаш | outline chip, panel/78 label | Operator route; visually subordinate to the nav. |
| ⑤ | Чиқиш | outline chip, panel/78 label | Session control, last in the utility cluster. |
| ⑥ | Nav — one white chip among seven | **the white-filled active chip: the chrome's visual maximum** | This is the only question the chrome answers that the page body cannot. |
| ⑦ | `<main>` | the route's `figure-xl` — the page's real maximum | The chrome hands off here and stops competing. |
| ⑧ | Footer provenance | nothing; panel/78 at 13 px | Credibility on demand, and a licence obligation. |

The chrome contains **exactly two white fills** (the emblem disc and the active nav chip) and
**no third colour**. Nothing in it is `--color-blue`, `--color-alarm` or `--color-target`: those three
tokens carry data meaning and may not be spent on furniture (D4).

### 2.2 Mobile — 390 px viewport (gutters 16 px, content 358 px)

```
╔════════════════════════════════════════╗
║ ② ⬤ HRM ARGOS      ③[ЎЗ|РУ] ⑤[Чиқиш]  ║ 56   ministry name and hrm.argos.uz
╟────────────────────────────────────────╢      move to the footer (⑧); the
║ ⑥ ▉Уланиш▉  Уланмаганлар  Динамика     ║      admin chip moves to the footer.
║   Тўлдирилиш                           ║ 3×32 NOT sticky below 1024 px.
║ ─────────────────────────────────────  ║ +2×8 The nav WRAPS. It never scrolls
║   Кадрлар алмашинуви   Бўш ўринлар     ║ +12  sideways and never collapses to
║   Штат ва кадрлар                      ║      a hamburger: all seven stay visible.
╚════════════════════════════════════════╝
 ┌──────────────────────────────────────┐
 │ ⑦ <main> px 16, pt 32, pb 64         │
 │    Band 0 … Band 5, single column    │
 └──────────────────────────────────────┘
╔════════════════════════════════════════╗
║ ⑧ Ўзбекистон Республикаси Соғлиқни     ║
║   сақлаш вазирлиги                     ║ ≈104
║   Манба: HRM ARGOS ҳисоботи            ║
║   Харита: geoBoundaries (CC BY 4.0)    ║
║   hrm.argos.uz · Маълумот юклаш ›      ║
╚════════════════════════════════════════╝
```

Reading order is identical to desktop. The group divider becomes a full-width 1 px `panel/15` rule
between the two wrapped rows, so the rollout/workforce distinction survives the reflow.

#### RESOLVED — the wrapping nav supersedes the scrolling nav in five other specs

Two incompatible mobile navs were specified. This file owns `components/Nav.tsx`, so this file wins,
and the decision is recorded here the way `20-i18n-manifest.md §3` records its resolutions.

| Superseded | What it said | Now |
|---|---|---|
| `00-design-system.md` §7 mobile wireframe | «Nav collapses to one row of 7 chips, horizontally scrollable with a visible fade affordance» | amended to the wrapped 2–3-row nav |
| `10-route-overview.md` §2.2 | «nav becomes one row of 7 horizontally scrollable chips» | amended |
| `10-route-toldirilish.md` §2.2 | «Nav = one scrollable row of 7 chips» | amended |
| `10-route-vakansiya.md` §2.2 | «Nav = one scrollable row of 7 chips» | amended |
| `10-route-pensiya.md` §2.3 | «nav = 7 scrollable chips» | amended |

**Why the wrap wins.** A horizontally scrolling chip row re-creates audit-shell §4.18 — a
destination the leader cannot see and cannot reach without discovering that a strip scrolls. §7.2 of
this file argues it at length and §9.1 item 2 tests it: *at no width does the nav scroll
horizontally, collapse behind an icon, or hide an item.*

**What the amendment costs, stated so nobody rediscovers it.** Mobile chrome is **≈ 168 px**
(56 header + 3×32 nav + 16 padding) at 360–390 px, not the ≈ 100 px the five wireframes drew. **No
route's fold budget changes**, because every one of them is stated at the reference laptop
1366 × 768 (floor 16), where the nav is a single 44 px row and the chrome is exactly 100 px. The
mobile wireframes were drawing chrome that would not have been built; they now draw what will be.
Below 1024 px the nav is **not sticky**, so those 168 px are spent once, on arrival, and then scroll
away — which is the reason the wrap is affordable at all.

### 2.3 `/login` — 1280 px and 390 px (no header, no footer)

```
                    paper #F1F4F8, full viewport, content centred
        ┌────────────────────────────────────────────┐
        │                              ①[ЎЗ|РУ]      │  panel, 400 px max,
        │                                            │  1 px edge/45, radius 6,
        │              ② ⬤ 56 px emblem              │  padding 32 (24 <640),
        │                                            │  NO shadow, NO spinning
        │   ③ HRM ARGOS — тиббиёт кадрлари           │  border, NO entrance
        │      мониторинги            (title, serif) │  animation, NO clock,
        │   ④ Ўзбекистон Республикаси Соғлиқни       │  NO «Тизим фаол» strip.
        │      сақлаш вазирлиги            (micro)   │
        │                                            │
        │   ⑤ Парол                        (label)   │
        │      ┌──────────────────────────┐ [👁]     │
        │      │                          │          │
        │      └──────────────────────────┘          │
        │   ⑥ Парол мос келмади. Қайта киритинг.     │  role="alert", ink,
        │                                            │  only when status=error
        │   ⑦ ┌────────────────────────────────────┐ │
        │     │            Кириш                   │ │  ink fill, panel label
        │     └────────────────────────────────────┘ │
        │                                            │
        │   ⑧ Ушбу тизим фақат ваколатли             │  micro, ink-2
        │      фойдаланувчилар учун                  │
        └────────────────────────────────────────────┘
             ⑨ hrm.argos.uz              (micro, ink-2, outside the panel)
```

Eye path: the emblem (largest object) → the serif title → the single input, which has `autoFocus`
and therefore a 2 px `--color-blue` focus ring, the only saturated colour on the screen.

### 2.4 `/not-found` — inside the normal chrome

```
   ┌──────────────────────────────────────────────────────────────────┐
   │ ① 404                                              (micro, mono) │
   │ ② Саҳифа топилмади                            (title, PT Serif)  │
   │ ③ Сўралган манзилда саҳифа йўқ. Ҳудуд саҳифалари 14 та ҳудуд     │
   │    номи асосида тузилади.                              (body)    │
   │ ④ Уланиш ҳолати ва ҳудудлар рейтинги ›       (DrilldownRow → /)  │
   └──────────────────────────────────────────────────────────────────┘
```

Left-aligned, `max-w-[68ch]`, no centred column, no 3 rem numeral: a 404 is a sentence, not a
figure, and `figure-xl` is reserved for the one governing number of an analytical route (D2).

---

## 3. BAND-BY-BAND SPEC

Conventions used below: type steps and colour tokens are those of the constitution §4–§5; spacing is
the permitted 4/8/12/16/24/32/48/64 scale only. **`--color-*: initial` clears Tailwind's palette, so
`text-white`, `bg-slate-900`, `white/70` and every other stock colour utility in the current shell
files no longer exists.** Every class in the rewritten shell resolves to a token.

### 3.0 Contract that binds all seven route owners

1. **The shell owns the page container.** `<main>` is
   `mx-auto w-full max-w-page px-4 sm:px-6 pt-8 pb-16`. A route **must not** add its own
   `max-w-*` / `mx-auto` wrapper (`app/page.tsx:25` does today). Bands are direct children of the
   route's fragment.
2. **The shell owns the chrome and nothing inside `<main>`.** No shell element renders a figure, a
   date, a chart, a status word or a data claim.
3. **`.on-navy` is applied to `<header>` and `<footer>`**, which is the hook the global
   `:focus-visible` rule uses to switch the ring to `--color-panel`.
4. `<main>` carries `id="main"` and `tabIndex={-1}` as the skip-link target.

### 3.A Skip link

| | |
|---|---|
| Primitives | none — plain `<a>` |
| Owner file | `components/AppChrome.tsx` (first child, before `{header}`) |
| Markup | `<a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-chip focus:bg-panel focus:px-4 focus:py-2 focus:text-label focus:text-ink">` |
| Copy | `S.chrome.skip` — «Асосий мазмунга ўтиш» |
| Value source | none |
| Empty state | n/a |

Fixes audit-shell §4.21. It is the first focusable element on every page including `/login`
(where it targets the `<main>` that `AppChrome` renders in bare mode).

### 3.B Utility row — identity and controls

| | |
|---|---|
| Primitives | none (chrome is not built from `components/ui/*`) |
| Owner file | `components/SiteHeader.tsx` (server), `LangSwitch`, `AdminLink`, `LogoutButton` (client) |
| Geometry | height **56 px** fixed; `flex items-center justify-between`; gap 24 px; horizontal padding = the page gutters (16/24 px) |
| Surface | `bg-navy`; bottom edge 1 px `panel/15`; `print:bg-transparent print:text-ink` |

**Left — the identity link.** One `next/link` to `/`, `aria-label={S.chrome.homeAria}`, whole block
is the target (≥24 px tall ✓).

| Slot | Element | Type step | Colour | Visible at |
|---|---|---|---|---|
| a | Emblem: `<Image src="/moh-logo.jpg" width={32} height={32} priority alt="" />` inside a 32 px `bg-panel rounded-full p-[2px]` disc | — | panel | all widths |
| b | `S.chrome.brand` = «HRM ARGOS» | `label` (14/500) | `--color-panel` | all widths |
| c | ` · ` + `S.chrome.ministryShort` | `micro` (13/400) | `panel/78` (9.20:1 ✓) | ≥640 px |
| c′ | ` · ` + `S.ministry` (full) — replaces (c) | `micro` | `panel/78` | ≥1024 px |
| d | ` · ` + `S.argosDomain` in `.num` (Plex Mono) | `micro` | `panel/78` | ≥1024 px |

The emblem's `alt` is empty because the adjacent text names the ministry; the link's `aria-label`
carries the accessible name. (The current `alt={S.ministry}` duplicates the visible text.)

**Right — the control cluster**, `flex items-center gap-2`:

| Slot | Component | Renders | Visible at |
|---|---|---|---|
| e | `LangSwitch` | two buttons in a 1 px `panel/30` group, radius-chip | all widths |
| f | `AdminLink` | outline chip → `/admin` | **≥640 px** (below 640 it moves to the footer) |
| g | `LogoutButton` | outline chip, `POST /api/logout` → `/login` | all widths, **only when `process.env.SITE_PASSWORD` is set** |

Chip treatment, identical for (f) and (g) — this is the "one icon-button convention" the audit asked
for [audit-shell §6], resolved as **one text-button convention, no icons**: an icon for "upload" and
an icon for "log out" are both guessable and neither is legible to this audience at laptop distance.

```
height 32 px · padding 6 px 12 px · radius --radius-chip (4 px)
border 1px panel/30 · label `label` step in panel/78
hover  background panel/10, label panel        (120 ms ease-out — motion rule 1)
focus  2 px --color-panel ring, offset 2 px    (instant — motion rule 4)
active (AdminLink on /admin) background panel, label navy, aria-current="page"
```

Label collapse, the same rule for both: full label ≥768 px, short label 640–767 px.
`AdminLink`: «Маълумот юклаш» → «Юклаш». `LogoutButton`: «Чиқиш» at every width (already short).
`AdminLink` carries `title={S.chrome.adminHint}` — an amplification, never the only statement.

**Deleted from this row:** `LiveStatus` (pulsing dot + 1 Hz clock), the domain "badge" pill, the
uppercase letter-spaced ministry micro-label, every `white/xx` colour, the gradient background, and
`shadow-band`.

**Empty / missing-data behaviour.** None of this row is data-dependent. If `/moh-logo.jpg` fails to
load the disc renders as a white circle and the link's `aria-label` still names the ministry; layout
does not shift because the 32 px box is reserved.

### 3.C Navigation row

| | |
|---|---|
| Primitives | none |
| Owner file | `components/Nav.tsx` (client — it needs `usePathname`) |
| Geometry | height **44 px** at ≥1024 px; wraps below; `flex flex-wrap items-center` |
| Surface | `bg-navy`, top edge 1 px `panel/10` |

Structure — two groups, semantic, captionless:

```tsx
<nav aria-label={S.chrome.navAria}>                        {/* «Асосий бўлимлар» */}
  <ul aria-label={S.chrome.groupRollout}>   … 4 <li> …</ul>
  <span aria-hidden className="h-5 w-px bg-panel/20" />    {/* the divider */}
  <ul aria-label={S.chrome.groupWorkforce}> … 3 <li> …</ul>
</nav>
```

Item treatment:

```
height 32 px · padding 6 px 12 px · radius 4 px · gap 4 px within a group
                                                 · gap 16 px | divider | 16 px between groups
inactive  label `label` step, colour panel/78                      (9.20:1 ✓)
hover     background panel/10, colour panel, 120 ms ease-out       (motion rule 1)
active    background --color-panel, colour --color-navy (14.22:1 ✓), aria-current="page"
focus     2 px --color-panel ring, offset 2 px
```

No pills (radius 4, not 9999 — "a ruler is not a pill"), no dots, no glow, no gold, no captions.

**Active matching — segment-aware, and it must survive.** The current `startsWith` matches
`/tarkibXYZ` and leaves every drilldown with no active item. The rule is:

```ts
const isActive = (href: string, extra: string[] = []) =>
  [href, ...extra].some((p) =>
    p === "/" ? path === "/" : path === p || path.startsWith(p + "/"));
```

| Item | `href` | `extra` | Consequence |
|---|---|---|---|
| Уланиш | `/` | `["/hududlar"]` | `/hududlar/sirdaryo` keeps the reader oriented in the connection family |
| Уланмаганлар | `/ulanmaganlar` | — | |
| Динамика | `/trend` | — | |
| Тўлдирилиш | `/toldirilish` | — | covers `/toldirilish/[slug]` |
| Кадрлар алмашинуви | `/pensiya` | — | covers `/pensiya/[slug]` |
| Бўш ўринлар | `/vakansiya` | — | |
| Штат ва кадрлар | `/tarkib` | — | covers `/tarkib/[slug]` and `/tarkib/mutaxassislik` |

`AdminLink` uses the same helper with `href="/admin"`.

**Why the labels changed** (glossary, `audit-i18n §5`; one word per concept):

| Was | Now | Reason |
|---|---|---|
| «Умумий кўриниш» | «Уланиш» | The h1 may not repeat the nav label [audit-overview §4.14]; and the route *is* the connection view. |
| «Тўлдирилиш даражаси» | «Тўлдирилиш» | Four names for one page today. «Тўлдирилиш» is retained (not replaced by «тўлиқлик») because it is the word the ministry's own letter of 04.08.2026 uses for the 15.09.2026 target — see §5, note 2. |
| «Пенсия ёши» | «Кадрлар алмашинуви» | The old label names the input variable; the route answers a replacement question, which `pension.heroEyebrow` and `pension.rankOf` already say. |
| «Вакансиялар» | «Бўш ўринлар» | Glossary: five words for vacancy → one, «бўш ўрин». |
| «Кадрлар таркиби» | «Штат ва кадрлар» | The page title promises штат and the nav hid it. |
| «АРГОС жорий этилиши» / «Кадрлар таҳлили» captions, rendered | same words, `aria-label` only | 0.55 rem `white/40` internal taxonomy, illegible and not a decision [audit-shell §4.17]. The grouping survives as spacing, a divider and an accessible name. |

**Empty / missing-data behaviour.** The seven items are static; nothing is data-gated. There is no
"coming soon" state and no destination is ever hidden.

### 3.D `<main>` slot

| | |
|---|---|
| Owner file | `components/AppChrome.tsx` |
| Markup | `<main id="main" tabIndex={-1} className="mx-auto w-full max-w-page flex-1 px-4 pt-8 pb-16 sm:px-6">` |
| Bare mode | when `usePathname() === "/login"`, `AppChrome` renders **only** `<main className="flex min-h-dvh w-full flex-1 flex-col">{children}</main>` — no header, no footer |
| Sticky wrapper | `<div className="z-40 lg:sticky lg:top-0" data-scrolled={scrolled}>{header}</div>` |

`AppChrome` stays a client component, and it stays the only client code in the app root. It gains
one piece of state — a passive `scroll` listener setting `scrolled = window.scrollY > 0`, which
drives motion rule 3 (`--shadow-pop` + 1 px bottom edge, 150 ms ease-out). This is chrome, not
content: with JavaScript disabled the header renders complete, merely without the shadow, so floor 18
is unaffected. `header`/`footer` continue to arrive as already-rendered **server** elements
(`AppChrome.tsx:5-10` — correct, and it must survive).

*Rejected:* moving `/login` into a route group with its own layout. It is the textbook fix for
audit-shell §4.25, and it requires relocating every route file in `app/` — six other owners' files —
during a parallel build. Recorded here so the refactor is a decision, not an oversight.

### 3.E Footer

| | |
|---|---|
| Primitives | none |
| Owner file | `components/SiteFooter.tsx` (server) |
| Geometry | height **64 px** at ≥640 px (one row); stacked below; padding 16/24 px |
| Surface | `bg-navy on-navy`; `print:bg-transparent print:text-ink` |

Contents, left to right at ≥640 px, stacked at <640 px:

| Slot | Copy | Type | Colour | Note |
|---|---|---|---|---|
| a | `S.ministry` | `micro` | `--color-panel` | The attribution. Full name at every width — the header drops it below 640 px, so this is where it always is. |
| b | `S.footer.source` — «Манба: HRM ARGOS ҳисоботи» | `micro` | `panel/78` | audit-shell §5 |
| c | `S.footer.map` — «Харита: geoBoundaries (CC BY 4.0)» | `micro` | `panel/78` | **Licence obligation.** Plain text, not a link: it must be legible in a printed page, and it must not send a minister off-site. |
| d | `S.argosDomain` in `.num` | `micro` | `panel/78` | The origin, guaranteed on every page at every width. |
| e | `AdminLink` as a plain text link | `micro` | `panel/78` | **only below 640 px**, where it is removed from the header |

**Deleted:** `text-ink-faint/70` dimming of the map credit (the licence line was the faintest text on
the page), and `display:none` in print.

**Empty / missing-data behaviour.** All static. No date, no count, no status — see §8.

### 3.F Print provenance block

The global print rules hide `nav` and force `header, footer` to `display: block` (constitution §11).
Two things follow that the shell must implement in its own files:

1. **A one-line provenance block replaces the nav** — `<p className="hidden print:block">` rendered
   inside `<header>`, below the utility row, composed from existing strings:

   > Ўзбекистон Республикаси Соғлиқни сақлаш вазирлиги · HRM ARGOS · hrm.argos.uz

2. **Every navy-chrome child needs a print colour override.** `header{color:#000}` does not reach a
   span that sets `text-panel` explicitly, so the header would print white-on-white. Every shell
   element that sets a chrome colour also sets its print counterpart:
   `text-panel print:text-ink`, `text-panel/78 print:text-ink-2`, `bg-navy print:bg-transparent`,
   `border-panel/15 print:border-edge`.

No print date is rendered. A printed date would be the viewer's clock, which is the defect
`LiveStatus` is deleted for.

### 3.G `/login`

| | |
|---|---|
| Primitives | none (form controls are outside the contract — see Appendix A, request SH-1) |
| Owner file | `app/login/page.tsx` — stays `"use client"` (form state), imports **no** `motion` |
| Page | `bg-paper`, `min-h-dvh`, content centred, padding 16 px |
| Card | `.panel` — white, 1 px `edge/45`, radius 6, padding 32 (24 below 640), `max-w-[400px]`, **no shadow** |

| # | Slot | Copy / source | Type | Colour |
|---|---|---|---|---|
| ① | `LangSwitch`, top-right of the card | — | — | on paper, so the group border is `edge/45` and the active button is `--color-blue` text on panel (7.60:1 ✓); the ring is `--color-blue` |
| ② | Emblem 56 px, white disc | `alt=""` | — | — |
| ③ | `<h1>` `S.login.title` | «HRM ARGOS — тиббиёт кадрлари мониторинги» | `title` (PT Serif 700, 28 px) | `--color-ink` |
| ④ | `S.ministry` | full ministry name | `micro` | `--color-ink-2` |
| ⑤ | `<label for="pw">` `S.login.passwordLabel` + `<input id="pw">` | — | `label` / input text `body` | ink; input: 1 px `edge/45`, radius 4, height 44 px, `bg-panel` |
| ⑤a | show/hide `<button>`, `aria-label` = `S.login.show` / `S.login.hide`, `aria-pressed` | — | — | ink-2; 32×32 target |
| ⑥ | error `<p role="alert">` | `S.login.errorWrong` / `S.login.errorGeneric` | `body` | `--color-ink` with a 2 px `--color-alarm` left rule — the word does the work, the colour is an accent, and it is 1 of the ≤3 permitted alarm marks |
| ⑦ | submit `<button type="submit">` | `S.login.submit` / `S.login.submitting` | `label` 600 | `--color-ink` fill, `--color-panel` label (17.37:1 ✓), radius 4, height 44 px, full width |
| ⑧ | `S.login.protected` | — | `micro` | `--color-ink-2` |
| ⑨ | `S.argosDomain`, outside the card | `.num` | `micro` | `--color-ink-2` |

Behaviour that **must survive** verbatim: `autoFocus`, `autoComplete="current-password"`, the
show/hide toggle with its `aria-label`, and `?from=` return-path preservation
(`login/page.tsx:47-48`) — a leader who deep-links to `/toldirilish` lands there after signing in.

Behaviour that is **deleted**: the 14 staggered entrance animations, the container/item variants, the
shake-on-error, the 650 ms artificial success delay (redirect immediately), the `success` state and
its string, the spinning conic border, the radial glow, the gradient-clipped title, the
`.eyebrow` label, and the whole fake live strip — dot, «Тизим фаол», clock, domain badge
[audit-shell §4.27, §6; constitution delete list]. `app/login/page.tsx` is the **last consumer of
`motion` outside `components/motion/*`**; once foundation-ui deletes that folder, `motion` leaves
`package.json`.

**Empty / error behaviour.** Four states, four renderings, one never standing in for another:

| State | Button | Message |
|---|---|---|
| `idle` | «Кириш», enabled when the field is non-empty | none |
| `loading` | «Текширилмоқда…», disabled, `aria-busy="true"` | none |
| wrong password (`res.ok === false`) | back to «Кириш» | `S.login.errorWrong`, `role="alert"` |
| network/other failure (`catch`) | back to «Кириш» | `S.login.errorGeneric`, `role="alert"` |

Typing into the field clears the error (existing behaviour, keep). When `SITE_PASSWORD` is unset the
gate is off and `/login` is unreachable in normal use; if opened directly it renders identically and
the API decides — no special-case copy.

### 3.H `/not-found`

| | |
|---|---|
| Primitives | `DrilldownRow` (dual) |
| Owner file | `app/not-found.tsx` (server, `await getS()`) |
| Layout | inside the normal chrome; `max-w-[68ch]`, left-aligned, `pt-8` |

| # | Slot | Source | Type | Colour |
|---|---|---|---|---|
| ① | `S.notFound.code` = «404» | literal | `micro`, `.num` | `--color-ink-2` |
| ② | `<h1>` `S.notFound.title` | — | `title` | `--color-ink` |
| ③ | `S.notFound.hint(fmtInt(GEO_REGIONS.length))` | `lib/regions.ts` → 14 | `body` | `--color-ink` |
| ④ | `<DrilldownRow links={[{label: S.notFound.home, href: "/", hint: S.notFound.homeHint}]} />` | — | `label` | `--color-blue` |

**Deleted:** the 3 rem `text-sov` numeral, the centred `min-h-[50vh]` grid, and the `bg-sov` button.

---

## 4. THE CONCLUSION LINE

### 4.1 The shell asserts no finding, and that is the design

D5 requires every **analytical route** to open with a computed sentence carrying its governing figure
and a benchmark. The shell is not an analytical route and **must not** carry one, for three reasons
that are all findings of the audit:

1. **A chrome-level claim would be false on most routes.** The site holds five datasets dated
   01.01.2026 (таркиб), 02.07.2026 (уланиш), 22.07.2026 (реестр), 24.07.2026 (тўлдирилиш) and
   06.08.2026 (кадрлар), and three mutually incompatible national head-counts — **689 089** (ARGOS),
   **544 674** (таркиб) and **3 886 / 1 721 organisations** [audit-data §0, §6.1]. Any single
   sentence, date or figure in a frame that appears on all seven routes is a fabricated claim on at
   least five of them.
2. **The last chrome that made a global claim was the blocking defect.** «Тизим фаол» + a pulsing
   dot + a ticking clock over day-old data [audit-shell §4.1] is exactly the failure a shell
   conclusion line would re-commit.
3. **The recency slot belongs to the route.** Band 5 «ТОПШИРИҚ» is the last block of every page
   [att-17]; a footer sentence would compete with the order.

The chrome therefore states **identity, not finding**: «HRM ARGOS · Ўзбекистон Республикаси Соғлиқни
сақлаш вазирлиги · hrm.argos.uz». It is a label, deliberately, because it labels a thing rather than
summarising data.

### 4.2 The one sentence the shell does own, and it is computed

`/not-found` is a shell screen with a real reader problem (a mistyped or stale region slug) and a
real number behind it.

**Uzbek Cyrillic (rendered):**

> **Сўралган манзилда саҳифа йўқ. Ҳудуд саҳифалари 14 та ҳудуд номи асосида тузилади.**

**Russian (rendered):**

> **По этому адресу страницы нет. Адреса регионов строятся из названий 14 регионов.**

**Template — the 14 is read from the data, never typed:**

```ts
// lib/i18n/uz.ts
notFound: {
  hint: (n: string) =>
    `Сўралган манзилда саҳифа йўқ. Ҳудуд саҳифалари ${n} та ҳудуд номи асосида тузилади.`,
}
// lib/i18n/ru.ts
notFound: {
  hint: (n: string) =>
    `По этому адресу страницы нет. Адреса регионов строятся из названий ${n} регионов.`,
}

// app/not-found.tsx
import { GEO_REGIONS } from "@/lib/regions";
import { fmtInt } from "@/lib/format";
S.notFound.hint(fmtInt(GEO_REGIONS.length))     // → «14»
```

**Branching thresholds: none, by construction.** `GEO_REGIONS.length` is 14 and is frozen by
`lib/regions.ts` (unowned, and pinned by `tests/tarkib.test.ts` via `SpecData.regionOrder`). If the
country's administrative division ever changes, the sentence changes with it and no one has to
remember to edit a string. The sentence deliberately says «14 та ҳудуд» and **not** "14 regions and
Республика муассасалари": the republican group and the three non-geographic completion groups
(«Марказий аппарат», «Санитар-эпидемиология қўмитаси», «Республика марказлари») have region pages on
some routes and not others, so naming them here would be true on `/hududlar` and false on `/tarkib`.

### 4.3 The `/login` opening line

Not a finding — an identity statement, and the only claim on the page:

> **HRM ARGOS — тиббиёт кадрлари мониторинги** · Ўзбекистон Республикаси Соғлиқни сақлаш вазирлиги
> **HRM ARGOS — мониторинг медицинских кадров** · Министерство здравоохранения Республики Узбекистан

It replaces «HRM ARGOS мониторинги» + «Хавфсиз кириш» + «Тизим фаол». Note the widened scope: the
old `appTitle` «HRM ARGOS — уланиш мониторинги» claims the site is only about connection, while four
of its seven routes are workforce analytics [audit-i18n §3.1].

---

## 5. COPY TABLE

Implemented verbatim by **foundation-i18n** in `lib/i18n/uz.ts` and `lib/i18n/ru.ts`. Every key below
is required; a missing key fails `satisfies Strings` and the build. Nothing here exceeds 25 words or
contains «хатолик», «нотўғри», an error code or an intensifier (build gate 32).

### 5.1 Identity (top-level, unchanged position)

| Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|
| `appTitle` | HRM ARGOS — тиббиёт кадрлари мониторинги | HRM ARGOS — мониторинг медицинских кадров | `<title>` via `generateMetadata()` |
| `appDescription` | Соғлиқни сақлаш вазирлиги: тиббиёт ташкилотларининг HRM ARGOS тизимига уланиши ва кадрлар ҳолати | Министерство здравоохранения: подключение медицинских организаций к HRM ARGOS и состояние кадров | `<meta name="description">` |
| `ministry` | Ўзбекистон Республикаси Соғлиқни сақлаш вазирлиги | Министерство здравоохранения Республики Узбекистан | header ≥1024 px · footer, all widths · `/login` |
| `argosDomain` | hrm.argos.uz | hrm.argos.uz | header ≥1024 px · footer · `/login` — **allow-list as identical** |

**Deleted top-level keys:** `system`, `systemShort` (replaced by `chrome.brand` + `appTitle`; the
grep in §7 proves no other consumer).

### 5.2 `chrome` — NEW namespace

| Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|
| `chrome.brand` | HRM ARGOS | HRM ARGOS | header identity, all widths — **allow-list as identical** (glossary: the brand is Latin everywhere) |
| `chrome.ministryShort` | Соғлиқни сақлаш вазирлиги | Министерство здравоохранения | header, 640–1023 px |
| `chrome.skip` | Асосий мазмунга ўтиш | Перейти к основному содержанию | skip link, first focusable element |
| `chrome.homeAria` | Бош саҳифа — HRM ARGOS | Главная — HRM ARGOS | `aria-label` on the identity link |
| `chrome.navAria` | Асосий бўлимлар | Основные разделы | `aria-label` on `<nav>` |
| `chrome.groupRollout` | Уланиш ва тўлдирилиш | Подключение и заполнение | `aria-label` on nav group 1 — **not rendered visually** |
| `chrome.groupWorkforce` | Кадрлар таҳлили | Анализ кадров | `aria-label` on nav group 2 — **not rendered visually** |
| `chrome.langAria` | Тил / Язык | Тил / Язык | `role="group"` label on `LangSwitch` — **allow-list as identical** |
| `chrome.langUz` | ЎЗ | ЎЗ | language button — **allow-list** |
| `chrome.langRu` | РУ | РУ | language button — **allow-list** |
| `chrome.langUzAria` | Ўзбекча | Ўзбекча | `aria-label`, named in the target language — **allow-list** |
| `chrome.langRuAria` | Русский | Русский | `aria-label`, named in the target language — **allow-list** |
| `chrome.admin` | Маълумот юклаш | Загрузить данные | header chip ≥768 px · footer link <640 px |
| `chrome.adminShort` | Юклаш | Загрузка | header chip 640–767 px |
| `chrome.adminHint` | Янги ҳисобот файлини тизимга юклаш | Загрузка нового файла отчёта в систему | `title` on the admin chip |
| `chrome.logout` | Чиқиш | Выход | logout chip label and `aria-label` |

### 5.3 `nav` — seven labels, nothing else

| Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|
| `nav.overview` | Уланиш | Подключение | nav item 1 → `/` |
| `nav.unconnected` | Уланмаганлар | Не подключены | nav item 2 → `/ulanmaganlar` |
| `nav.trend` | Динамика | Динамика | nav item 3 → `/trend` — **allow-list as identical** |
| `nav.completion` | Тўлдирилиш | Заполнение | nav item 4 → `/toldirilish` |
| `nav.pension` | Кадрлар алмашинуви | Замещение кадров | nav item 5 → `/pensiya` |
| `nav.vakansiya` | Бўш ўринлар | Вакансии | nav item 6 → `/vakansiya` |
| `nav.tarkib` | Штат ва кадрлар | Штат и кадры | nav item 7 → `/tarkib` |

**Deleted from `nav`:** `regions` (zero call sites), `admin` (→ `chrome.admin`), `groupRollout` and
`groupAnalytics` (→ `chrome.groupRollout` / `chrome.groupWorkforce`, `aria-label` only).

### 5.4 `footer`

| Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|
| `footer.source` | Манба: HRM ARGOS ҳисоботи | Источник: отчёт HRM ARGOS | footer, slot (b) |
| `footer.map` | Харита: geoBoundaries (CC BY 4.0) | Карта: geoBoundaries (CC BY 4.0) | footer, slot (c) — **licence obligation, text is fixed** |

### 5.5 `login`

| Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|
| `login.title` | HRM ARGOS — тиббиёт кадрлари мониторинги | HRM ARGOS — мониторинг медицинских кадров | `<h1>` on the card |
| `login.subtitle` | Давом этиш учун паролни киритинг. | Введите пароль для продолжения. | under the ministry line |
| `login.passwordLabel` | Парол | Пароль | `<label for="pw">` |
| `login.passwordPh` | Паролни киритинг | Введите пароль | input placeholder |
| `login.submit` | Кириш | Войти | submit button, idle |
| `login.submitting` | Текширилмоқда… | Проверка… | submit button, loading |
| `login.errorWrong` | Парол мос келмади. Қайта киритинг. | Пароль не подошёл. Введите ещё раз. | `role="alert"` line |
| `login.errorGeneric` | Тизимга уланиб бўлмади. Қайта уриниб кўринг. | Не удалось соединиться с системой. Попробуйте ещё раз. | `role="alert"` line |
| `login.show` | Кўрсатиш | Показать | show/hide `aria-label` |
| `login.hide` | Яшириш | Скрыть | show/hide `aria-label` |
| `login.protected` | Ушбу тизим фақат ваколатли фойдаланувчилар учун | Система предназначена только для уполномоченных пользователей | footnote under the button |

**Deleted from `login`:** `eyebrow` («Хавфсиз кириш»), `success` («Хуш келибсиз» — the success state
is deleted with the 650 ms delay), `ministry` (→ top-level `ministry`), `logout` (→ `chrome.logout`).
`errorWrong`/`errorGeneric` are reworded to remove «нотўғри» and «хатолик», which build gate 32
greps for.

### 5.6 `notFound`

| Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|
| `notFound.code` | 404 | 404 | micro/mono line above the h1 — **allow-list as identical** |
| `notFound.title` | Саҳифа топилмади | Страница не найдена | `<h1>` |
| `notFound.hint` *(fn)* | `(n) => Сўралган манзилда саҳифа йўқ. Ҳудуд саҳифалари ${n} та ҳудуд номи асосида тузилади.` | `(n) => По этому адресу страницы нет. Адреса регионов строятся из названий ${n} регионов.` | body line — see §4.2 |
| `notFound.home` | Бош саҳифага қайтиш | Вернуться на главную | `DrilldownRow` label |
| `notFound.homeHint` | Уланиш ҳолати ва ҳудудлар рейтинги | Состояние подключения и рейтинг регионов | `DrilldownRow` hint |

### 5.7 Namespace deleted in full

`live` — `active` «Тизим фаол», `syncing` «Синхронизация…», `updatedShort` «янгиланди». Its only two
consumers were `components/LiveStatus.tsx` (deleted) and the `/login` live strip (deleted). Verified
by repo grep, §7.

### 5.8 Notes for foundation-i18n

1. **RU allow-list.** The i18n test's "no leaf byte-identical to UZ" rule must allow:
   `chrome.brand`, `argosDomain`, `chrome.langAria`, `chrome.langUz`, `chrome.langRu`,
   `chrome.langUzAria`, `chrome.langRuAria`, `nav.trend`, `notFound.code`.
2. **«Тўлдирилиш» is retained, against the glossary's «маълумотлар тўлиқлиги».** The glossary's
   consolidation goal — separating data-completeness from post-occupancy — is achieved at the other
   end instead: `vakansiya.filled` «Тўлдирилган» becomes «Банд» (glossary: occupied post = «банд
   штат»). Reason: 15.09.2026 = 100 % «тўлдирилиш» is the wording of the ministry's own letter of
   04.08.2026 [audit-data §5.3], and a dashboard that renames the minister's target is harder to
   trust, not easier. This is a cross-owner note, not a shell change: the rename of
   `vakansiya.filled` belongs to foundation-i18n and route-vakansiya.
3. **RU length budget.** The longest RU chrome string is `chrome.admin` «Загрузить данные» (16) vs UZ
   «Маълумот юклаш» (14) = 1.1×; `chrome.skip` is 1.9× but sits in an absolutely-positioned
   focus-only box with no width constraint. No chrome slot has a fixed width; every one is
   `flex` with `whitespace-nowrap` and is allowed to consume its natural width.

---

## 6. INTERACTION

### 6.1 Focus order

Every page except `/login`:

```
1  skip link  «Асосий мазмунга ўтиш»          (visible only while focused)
2  identity link → /
3  ЎЗ
4  РУ
5  Маълумот юклаш → /admin                    (≥640 px only)
6  Чиқиш                                      (only when SITE_PASSWORD is set)
7  Уланиш → /
8  Уланмаганлар → /ulanmaganlar
9  Динамика → /trend
10 Тўлдирилиш → /toldirilish
11 Кадрлар алмашинуви → /pensiya
12 Бўш ўринлар → /vakansiya
13 Штат ва кадрлар → /tarkib
14 … the route's own content, in its band order …
15 Маълумот юклаш → /admin                    (<640 px only, in the footer)
```

`/login`: `1` skip link → `2` ЎЗ → `3` РУ → `4` password input (has `autoFocus`, so it holds focus on
load) → `5` show/hide → `6` submit.

Focus order equals visual order at every breakpoint, including where the nav wraps: wrapping
preserves DOM order. No shell element sets `tabindex` above 0. `<main tabIndex={-1}>` is programmatic
only and never enters the tab sequence.

### 6.2 Hover, focus and press

| Element | Hover | Focus-visible | Press / activate |
|---|---|---|---|
| Nav item (inactive) | background `panel/10`, label → `panel`, **120 ms ease-out** | 2 px `--color-panel` ring, offset 2 px, **instant** | client navigation; the new page's chip is white and `aria-current="page"` |
| Nav item (active) | no change — it is already the maximum | same ring | no-op |
| Identity link | label → `panel` | same ring | → `/` |
| `AdminLink` / `LogoutButton` | background `panel/10` | same ring | → `/admin` / `POST /api/logout` then `/login` |
| `LangSwitch` button (inactive) | background `panel/10` | same ring | see 6.4 |
| `LangSwitch` button (active) | no change | same ring | no-op (guarded) |
| Footer text | — | — | not interactive (except the <640 px admin link) |
| `/login` input | — | 2 px `--color-blue` ring (light surface) | — |
| `/login` submit | background stays `--color-ink`; label unchanged | 2 px `--color-blue` ring | submit |
| `/not-found` link | underline | 2 px `--color-blue` ring | → `/` |

Nothing else in the chrome moves. There is no entrance choreography anywhere in the shell (D11), no
looping animation, and therefore nothing for `prefers-reduced-motion` to suppress beyond transition
duration.

### 6.3 Scroll

| Width | Behaviour |
|---|---|
| ≥1024 px | Header + nav wrapper is `sticky top-0 z-40`. On `scrollY > 0` it gains `--shadow-pop` and a 1 px `panel/15` bottom edge over 150 ms ease-out (motion rule 3). Chrome height stays exactly **100 px**, which is what the global `scroll-margin-top: 7rem` (112 px) is calibrated against. |
| <1024 px | Static. The nav wraps to 2–3 rows and would otherwise consume up to 19 % of a 390×844 viewport permanently. "Navigation without scrolling back up" is a laptop-in-a-meeting behaviour and it survives where meetings happen. |

The page body never scrolls horizontally at any width; the nav never scrolls horizontally at any
width (it wraps instead), so the "scrolls with no affordance" defect [audit-shell §4.18] is removed
rather than mitigated.

### 6.4 Language switch

```
click ЎЗ or РУ
  → guard: if already active, return (no request, no refresh)
  → startTransition(async () => { await setLang(code); router.refresh(); })
  → while pending: both buttons disabled, aria-busy="true" on the group
  → after refresh: focus remains on the pressed button (React preserves the DOM node)
```

Contract that must survive: the cookie is written **only** from the Server Function `setLang`
(`.set` is not supported during Server Component rendering — the comment in `lib/i18n/actions.ts` is
correct and is frozen); `router.refresh()` is required because the server tree was rendered with the
old cookie; `htmlLang(lang)` sets `lang="uz-Cyrl"` / `lang="ru"` on `<html>`; `generateMetadata()`
is language-dependent. The switch is available **before login** — a Russian-speaking user must be
able to read the gate.

**Dependency on foundation-ui:** charts must redraw on language change, not just the React tree
around them (`UzMap.tsx:221` and its comment). That behaviour moves to `components/ui/Chart.tsx` and
`RegionMap.tsx`; the shell only guarantees that `router.refresh()` fires.

### 6.5 Drilldown targets and URLs

The shell links to eight URLs and no others: `/`, `/ulanmaganlar`, `/trend`, `/toldirilish`,
`/pensiya`, `/vakansiya`, `/tarkib`, `/admin`, plus `/login` (via logout). Region drilldowns
(`/hududlar/[slug]`, `/toldirilish/[slug]`, `/pensiya/[slug]`, `/tarkib/[slug]`) are produced by
routes from `regionSlug(name)`; the shell only makes their parent nav item read as active (§3.C).

### 6.6 Sorting, expansion, export

None. The shell owns no table, no list, no export. `ExportButton` belongs to Band 5 of each route.

### 6.7 Keyboard, explicitly

- Every clickable shell element is a real `<a href>` or `<button>`; there is no `div` with an
  `onClick` and no canvas hit-testing.
- `Escape` has no shell binding (there is no menu, no modal, no tooltip in the chrome).
- The nav is a list of links, not a tablist or a menubar: no arrow-key roving tabindex, because the
  seven destinations are pages, not tabs, and `Tab` is the correct traversal.
- Every pointer target is ≥32 px tall and ≥24 px wide.

---

## 7. WHAT WAS CUT AND WHY

### 7.1 Reconciliation against `audit-shell §5` — "what must survive"

| # | Must survive | Where it now lives | Lost? |
|---|---|---|---|
| 1 | Ministry name + emblem on every page | Emblem: header, all widths. Name: header ≥640 px **and footer at every width**; `/login` card. | No |
| 2 | The system's own name on every page | `chrome.brand` «HRM ARGOS», header, all widths | No |
| 3 | `hrm.argos.uz` origin | Header ≥1024 px; **footer at every width**; `/login` | No |
| 4 | `Манба: ARGOS HRM ҳисоботи` | `footer.source`, reworded to «Манба: HRM ARGOS ҳисоботи» (brand spelling, glossary) | No |
| 5 | `Харита: geoBoundaries (CC BY 4.0)` | `footer.map`, verbatim, **and now un-dimmed and printed** | No — improved |
| 6 | Print support | Kept and repaired: `header`/`footer` print, plus a print-only provenance line replacing the nav, plus per-element print colour overrides (§3.F) | No — improved |
| 7 | Snapshot date reachable on every page | Route-level `PageHead`/`AsOf`, one stamp **per dataset** (component contract §1.3), on all seven analytical routes | No — see §8.1 |
| 8 | All seven destinations reachable | Seven nav items, all visible at all widths, never scrolled, never collapsed | No |
| 9 | Rollout vs workforce distinction | Two `<ul>`s, a divider, 16 px group gap, two `aria-label`s | No — captions cut, distinction kept |
| 10 | Unambiguous current page + `aria-current="page"` | §3.C; and the match rule is fixed to be segment-aware, so drilldowns now highlight their parent | No — improved |
| 11 | Exact-vs-prefix matching that keeps `/` from matching everything | `isActive()` helper, `/` compared with `===` | No |
| 12 | `/admin` in the utility row, out of the analytics group | Header ≥640 px; footer <640 px. Never in the nav. | No |
| 13 | Sticky header | ≥1024 px (see §6.3 for the trade below that) | Partly — argued |
| 14 | ЎЗ/РУ switch, cookie-persisted, available before login | `LangSwitch`, unchanged mechanics, present on `/login` | No |
| 15 | `lang` on `<html>` + language-dependent `generateMetadata()` | `app/layout.tsx` (foundation-tokens) — unchanged | No |
| 16 | `lib/regions.ts` canonical-key discipline | Frozen file; the shell reads only `GEO_REGIONS.length` on `/not-found` | No |
| 17 | Charts redraw on language change | Moves to `components/ui/Chart.tsx` / `RegionMap.tsx` (foundation-ui) | No — reassigned, §6.4 |
| 18 | Number formatting: NBSP, decimal comma, tabular numerals, `fmtDate` | `lib/format.ts` (foundation-ui), rewritten per contract §3.1 | No — reassigned |
| 19 | Map interaction contract (tooltip, click-through, two-way hover, enclave marker, colour key, `role="img"` + label) | `components/ui/RegionMap.tsx` (foundation-ui), contract §1.19 | No — reassigned |
| 20 | Reduced motion honoured | Satisfied by construction: the shell has no animation left to suppress | No |
| 21 | `LogoutButton` only when `SITE_PASSWORD` is set; logout clears and refreshes | `SiteHeader.tsx` gate + `LogoutButton` behaviour, unchanged | No |
| 22 | Login: `autoComplete`, `autoFocus`, show/hide with `aria-label`, `?from=` return path | §3.G, all four kept verbatim | No |
| 23 | `ResizeObserver` chart resize + disposal | `components/ui/Chart.tsx` (foundation-ui) | No — reassigned |
| 24 | GeoJSON `cache: "force-cache"` fetch | `components/ui/RegionMap.tsx` (foundation-ui) | No — reassigned |
| 25 | `404` route with a way home | `app/not-found.tsx`, §3.H, now with a computed sentence | No — improved |

### 7.2 The one partial loss, argued

**Sticky chrome below 1024 px.** The audit lists "sticky header behaviour: navigation without
scrolling back up" as must-survive. It survives at ≥1024 px, which is where the stated need lives
(the reference machine is a 1366×768 ministry laptop, often projecting). Below 1024 px the nav wraps
to two rows in Uzbek and three in Russian; sticking that to the top of a 390×844 phone would spend up
to 164 px — 19 % of the viewport — permanently, on a device where the reading task is a single band
at a time. The alternatives were both worse: a horizontally scrolling nav re-creates the
"destination the leader cannot see" defect [audit-shell §4.18], and a hamburger is forbidden by the
constitution's mobile wireframe note. Recorded as a decision.

### 7.3 Deletions, with the grep that proves nothing else consumed them

| Deleted | Consumers found by repo grep | Replacement |
|---|---|---|
| `components/LiveStatus.tsx` | `SiteHeader.tsx:49-51` only | nothing — freshness is a route-level `AsOf` stamp |
| `live.*` namespace | `LiveStatus`, `app/login/page.tsx:122` | nothing |
| `system`, `systemShort` | `SiteHeader.tsx:39`; `systemShort` had **zero** call sites | `chrome.brand` + `appTitle` |
| `nav.regions` | **zero** call sites | — |
| `nav.admin` | `AdminLink.tsx:21,38` only | `chrome.admin` / `chrome.adminShort` |
| `login.logout` | `LogoutButton.tsx:28,40` only | `chrome.logout` |
| `nav.groupRollout` / `nav.groupAnalytics` | `Nav.tsx:21,30` only | `chrome.groupRollout` / `chrome.groupWorkforce`, `aria-label` only |
| Gold pill + glow on `/toldirilish` | `Nav.tsx:62-64,78-83` | plain chip; the goal colour stops meaning two things |
| Login theatre: `motion` import, 14 variants, shake, 650 ms delay, `.border-live`, radial glow, `.text-grad`, `.eyebrow`, live strip | `app/login/page.tsx` | static markup |
| `login.eyebrow`, `login.success` | `app/login/page.tsx` only | — |
| Every `white/xx`, `bg-band`, `shadow-band`, `text-ink-faint`, `bg-sov`, `text-sov` in shell files | shell files only | the nine tokens |

---

## 8. DATA-QUALITY DISCLOSURE

### 8.1 The shell's honesty obligation is negative

This frame displays **no data value of any kind**. Its disclosure obligation is therefore not "admit
a caveat" but "assert nothing" — and the audit shows that is the harder discipline: the previous
chrome asserted liveness with a pulsing dot, currency with a 1 Hz clock, and importance with a gold
pill, none of which the data supports.

Three specific numbers a designer would reflexively put in the chrome, and why each is refused:

| Reflex | Why it is refused | Where the truth lives instead |
|---|---|---|
| A single global "as of DD.MM.YYYY" in the header or footer | The site carries five datasets dated 01.01.2026, 02.07.2026, 22.07.2026, 24.07.2026 and 06.08.2026. `/` alone stacks three of them. One chrome date is a false claim on every route that mixes datasets — which is six of the seven. | `PageHead sources[]`, **one `SourceStamp` per dataset**, each with its own `asOf`, `source`, `population` and `seed` badge, at the top of every analytical route (component contract §1.3; floor 19). |
| A "last updated / N minutes ago" indicator | The data changes roughly once a day and there is deliberately no refresh; the previous implementation showed the **viewer's own clock**, and captured as `--:--:--`. | Nothing. Liveness, where it is real, is expressed as a timestamp plus a delta inside a route («Янгиланди: 10.08.2026 · +14 ташкилот 24 соатда»), which requires ≥2 snapshots and is the route's call. |
| A days-remaining counter for the 15.08.2026 / 15.09.2026 targets | Computable and genuinely useful — but it applies to two routes out of seven and belongs beside the order, not in the frame of `/tarkib`, whose data predates both deadlines by seven months. | Band 5 «ТОПШИРИҚ» of `/` and `/toldirilish`, where the target, its date and the absolute count sit together (constitution §7, Band 5). Recorded here so route-overview and route-toldirilish can pick it up. |

### 8.2 What the shell must admit, and exactly where

| Admission | Where it appears | Type / colour |
|---|---|---|
| Whose data this is | `footer.source` — «Манба: HRM ARGOS ҳисоботи» | footer slot (b), `micro`, `panel/78` |
| Which system produced it | `S.argosDomain` — `hrm.argos.uz` — in the header ≥1024 px **and** the footer at every width | `micro` `.num` |
| Who owns the map, and under what licence | `footer.map` — «Харита: geoBoundaries (CC BY 4.0)» | footer slot (c), `micro`, `panel/78`, **no longer dimmed a further step, and now printed** |
| Whose ministry this is | `S.ministry` | footer slot (a), `micro`, `--color-panel` |

All four print. The licence line is a legal obligation, and the current stylesheet's
`header, footer, nav { display: none }` in `@media print` strips it from every printed page
[audit-shell §4.15] — repaired in §3.F.

### 8.3 The one number the shell renders, and its provenance

`/not-found` renders **14**, read at request time from `GEO_REGIONS.length` in `lib/regions.ts`
(frozen file). It is a count of administrative regions, not a measurement, so it needs no date, no
denominator and no comparator. It is the only numeral the shell owns.

### 8.4 What this data does not show — at shell level

Nothing, because the shell shows no data. The page-level «Бу маълумот нимани кўрсатмайди» block
closes Band 4 of each analytical route (D7), and no shell element may host, summarise or duplicate
it. In particular the footer is **not** a caveat container: [num-23] forbids a caveat living only in
a footer, and audit-shell §4.16 records that the footer is where load-bearing facts went to die.

---

## 9. RESPONSIVE AND PRINT

### 9.1 Breakpoint behaviour

| | <640 px | 640–1023 px | ≥1024 px |
|---|---|---|---|
| Gutters | 16 px | 24 px | 24 px |
| Container | fluid | fluid | `max-w-page` 1240 px, centred |
| Chrome sticky | no | no | yes, `top-0`, 100 px |
| Header identity | emblem + `chrome.brand` | + `chrome.ministryShort` | + `ministry` (full) + `argosDomain` |
| `AdminLink` | **in the footer**, plain text link | header chip, `chrome.adminShort` at 640–767, `chrome.admin` at ≥768 | header chip, full label |
| `LogoutButton` | header chip, «Чиқиш» | same | same |
| Nav | wraps to 2–3 rows, group divider becomes a full-width rule | wraps to 1–2 rows | one row, 44 px |
| Footer | stacked, 4 lines | one row | one row, 64 px |
| `/login` card | padding 24 px, `max-w-[400px]` | padding 32 px | padding 32 px |

At 320 px (floor 14) the header identity is emblem + brand (110 px), the control cluster is
ЎЗ|РУ + Чиқиш (140 px), and the nav wraps to four rows. **No horizontal page scroll at any width.**
At 200 % zoom (floor 17) the nav simply wraps further; nothing is clipped and no destination is lost.

### 9.2 What a screenshot of this page must look like in a ministry report

The workflow is: screenshot a panel, paste into Word for the minister's folder [audit-zz §1]. The
shell's obligations to that workflow:

1. **A screenshot of the top of any page carries the ministry name, the system name and the active
   section**, on a navy bar that reproduces cleanly in Word and in greyscale (navy vs white is
   14.2:1, so the active chip is still obviously the active chip in a black-and-white photocopy).
2. **A screenshot taken at t = 0 is correct.** No chrome element animates in, counts up, or is gated
   on an IntersectionObserver. The one piece of chrome state (the scroll shadow) is cosmetic.
3. **A full-page print carries the provenance and the licence** — header, footer and the print-only
   provenance line all render (§3.F), and the nav, which is meaningless on paper, does not.
4. **Nothing in the chrome will be mistaken for data.** There is no figure, no percentage, no date
   and no status word in the frame, so a pasted screenshot cannot carry a stale number from the
   chrome into a document that outlives the snapshot.

### 9.3 Print, concretely

```
Rendered by the global @media print block (constitution §11):
  body            → white background
  nav, .no-print  → display: none
  header, footer  → display: block, white background, black text
  .panel          → break-inside: avoid
  a[href]::after  → content: "" (no URL expansion)

Rendered by the shell's own print: variants (§3.F):
  header/footer wrapper  bg-navy      → print:bg-transparent
  identity + ministry    text-panel   → print:text-ink
  secondary chrome text  text-panel/78→ print:text-ink-2
  bottom edge            panel/15     → print:border-edge
  provenance line        hidden       → print:block
```

---

## 10. ACCEPTANCE CHECKS

A reviewer runs these against the built pages. Each is decidable from a screenshot, a keyboard, a
grep or DevTools — none requires asking the implementer what they meant.

**Structure and IA**

1. The chrome measures exactly **100 px** tall at ≥1024 px (56 + 44), and `scroll-margin-top: 7rem`
   places an anchored heading clear of it.
2. All **seven** nav destinations are visible simultaneously at 1280, 1024, 768, 390 and 320 px. At
   no width does the nav scroll horizontally, collapse behind an icon, or hide an item.
3. Exactly **one** nav chip is white-filled and carries `aria-current="page"`, on each of `/`,
   `/ulanmaganlar`, `/trend`, `/toldirilish`, `/pensiya`, `/vakansiya`, `/tarkib`, `/admin`,
   `/hududlar/sirdaryo`, `/toldirilish/jizzax`, `/tarkib/mutaxassislik`.
4. `/` is **not** active on `/toldirilish`; `/tarkib` is active on `/tarkib/mutaxassislik`; `/` is
   active on `/hududlar/sirdaryo`.
5. `/admin` appears in the header utility row at ≥640 px and in the footer below 640 px, and **never**
   inside `<nav>`.
6. `<main>` carries `id="main"`, `tabIndex={-1}`, `max-w-page` and the 16/24 px gutters; **no route
   page adds its own `mx-auto max-w-*` wrapper** (grep `app/**/page.tsx` for `max-w-[1240px]`).

**Honesty**

7. `grep -rn "Date()\|toLocaleTimeString\|setInterval" components/SiteHeader.tsx components/SiteFooter.tsx components/Nav.tsx components/AppChrome.tsx app/login/page.tsx` returns nothing.
8. No shell file renders a digit other than `/not-found`'s «404» and its computed «14».
9. `components/LiveStatus.tsx` no longer exists; `grep -rn "S.live" app components` returns nothing.
10. The footer shows the ministry name, «Манба: HRM ARGOS ҳисоботи», «Харита: geoBoundaries
    (CC BY 4.0)» and `hrm.argos.uz` at every width, and none of them is dimmed below
    `--color-panel/78`.
11. `/not-found` renders «…14 та ҳудуд номи асосида тузилади», and the 14 comes from
    `GEO_REGIONS.length` — change the array in a scratch build and the sentence changes.

**Accessibility**

12. `Tab` from the address bar reaches the skip link first; activating it moves focus into `<main>`.
13. The focus order of §6.1 is reproduced exactly, at 1280 px and at 390 px.
14. Every focus ring in the navy chrome is 2 px `--color-panel` (14.27:1); every focus ring on paper
    is 2 px `--color-blue` (7.60/6.89:1). No `outline: none` without a replacement.
15. Every chrome pointer target is ≥32 px tall; the emblem+brand link is a single target.
16. `<nav aria-label>` is present, and each of the two `<ul>`s has its own `aria-label`; a screen
    reader announces the rollout/workforce grouping although no caption is drawn.
17. `LangSwitch` buttons expose `aria-pressed`; the active one is not removed from the tab order.
18. The `/login` error line is `role="alert"` and is announced when it appears.
19. Converted to greyscale, the chrome still identifies the active page (white fill vs 78 % white
    text).

**Motion**

20. Six seconds after load, with no input, nothing in the chrome is moving; there is no
    `@keyframes` reachable from any shell file.
21. `prefers-reduced-motion: reduce` changes nothing visible except transition duration.
22. `/login` renders at full opacity at first paint, with no stagger and no shake; a wrong password
    produces a message, not a movement; a correct password navigates immediately with no artificial
    delay.

**Responsive and print**

23. At 320 px and at 200 % zoom there is no horizontal page scroll and no clipped chrome text.
24. `Ctrl+P` on `/` shows: the header identity in black on white, the print-only provenance line
    where the nav was, the page content, and the footer with the source and the geoBoundaries
    licence. No white-on-white text anywhere.
25. A screenshot of the top 400 px of `/tarkib` pasted into Word contains the ministry name, the
    system name and the active section, with no cropped or animated element.

**Build**

26. `grep -rEn "text-white|white/[0-9]|bg-band|shadow-band|text-ink-faint|bg-sov|text-sov|\.eyebrow|border-live|live-dot" components/SiteHeader.tsx components/SiteFooter.tsx components/Nav.tsx components/LangSwitch.tsx components/AdminLink.tsx components/LogoutButton.tsx components/AppChrome.tsx app/login/page.tsx app/not-found.tsx` returns nothing.
27. `grep -n "motion" app/login/page.tsx` returns nothing.
28. Every `font-size` in the shell resolves to one of the seven type tokens; no `text-[…rem]`
    arbitrary value survives (`grep -rn "text-\[" ` over the shell files returns nothing).
29. `npm test` and `next build` are green, and `tests/i18n.test.ts` passes with the allow-list of
    §5.8 applied.
30. Screenshot `/`, `/tarkib` and `/not-found` with JavaScript disabled: header, nav, main and footer
    are all present and correctly coloured; only the scroll shadow and client navigation are absent.

---

## Appendix A — Фундаментга сўров / Foundation requests

Per component contract §6.7. `foundation-ui` and `foundation-i18n` land these centrally; the shell
does not edit their files.

| # | To | What is needed | Why a local adaptation is not enough | Proposed shape |
|---|---|---|---|---|
| SH-1 | foundation-ui | A shared **button and text-input treatment**: 32 px chip (chrome) and 44 px primary (`/login` submit, Band 5 export), `--radius-chip`, `--color-ink` fill with `--color-panel` label for primary, 1 px `edge/45` outline for quiet. | `/login`'s submit and `ExportButton variant="primary"` are the same object on two surfaces. If they diverge, the product has two primary buttons. The colour table has no button token, so someone must decide once. | Whatever `ExportButton` ships with wins; the shell adopts it verbatim. If `ExportButton` lands with a different fill, this spec's `--color-ink` is superseded without further discussion. |
| SH-2 | foundation-i18n | The allow-list of §5.8 added to `tests/i18n.test.ts`'s byte-identical exemption set. | Nine chrome leaves are legitimately identical in both languages (the brand, the domain, the two language button labels and their aria names, the group label «Тил / Язык», «Динамика», «404»). Without the exemption the new test fails on correct copy. | Extend the existing exemption array. |
| SH-3 | foundation-i18n | `ui.export.label` should avoid «Excel'га юклаш». | «юклаш» is *upload* in Uzbek and is the word the shell uses for `/admin`; the export button means *download*. Apostrophe-suffixing a Latin word in Cyrillic is also flagged by the copy audit (§3.2). | «Excel файлини олиш» / «Скачать Excel». Not a shell change — recorded because the shell owns the colliding term. |
| SH-4 | owner of `app/api/**` | `POST /api/login` accepting `application/x-www-form-urlencoded` and responding `303` to `from`. | It would let `/login` be a plain `<form action method="post">` and work with JavaScript disabled, closing the one place the shell cannot satisfy floor 18's spirit. `app/api/**` is unowned by this branch, so the shell keeps the `fetch` path. | Optional; not required for this branch to land. |

## Appendix B — Region pinning: considered and not adopted

`audit-shell §7.8` notes that a regional health chief cannot keep their region while moving between
`/toldirilish`, `/pensiya` and `/tarkib` — every module restarts nationally, even though
`regionSlug()` exists for every region on every module. A region selector in the chrome would fix it.

It is **not adopted in this branch** because it is not a shell change: it requires every one of the
six route owners to accept a region parameter, decide what a national band means when a region is
pinned, and keep Band 3's ranked list coherent with it. Doing that behind a control the shell owns
would put a cross-route data behaviour in a file no route owner may edit. Recorded so the next branch
can pick it up as a route-contract change rather than a chrome feature.
