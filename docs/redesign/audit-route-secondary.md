# UX audit — secondary routes

Scope: `/ulanmaganlar`, `/trend`, `/hududlar/[region]`, `/admin`, `/not-found`.
Phase: diagnosis only. No design proposed.

Files read in full: `app/ulanmaganlar/page.tsx`, `app/trend/page.tsx`,
`app/hududlar/[region]/page.tsx`, `app/admin/page.tsx`, `app/not-found.tsx`,
`components/OrgTable.tsx`, `components/TrendChart.tsx`, `components/AdminLink.tsx`,
`app/globals.css`, `lib/regions.ts`. Supporting reads: `components/StatTile.tsx`,
`components/NationalBar.tsx`, `components/ReadinessRing.tsx`,
`components/StatusPill.tsx`, `lib/types.ts`, `lib/i18n/uz.ts`.

---

## 1. WHAT THIS SCREEN IS FOR

These four routes are the *act* half of the dashboard: `/ulanmaganlar` answers
"give me the named list of institutions I must telephone before the 15.08
connection deadline, with the director and his phone number, in Excel";
`/hududlar/[region]` answers "when I summon the head of Sirdaryo, exactly how
many of his institutions are still unconnected and which ones"; `/trend` answers
"is the campaign actually moving or am I being told it is"; `/admin` is the
operator's daily paste-the-new-CSV chore, not a leadership screen at all.
`/not-found` exists only because region slugs are typed into the URL.

---

## 2. INVENTORY

### `/ulanmaganlar` — `app/ulanmaganlar/page.tsx`

| # | Block | File | Encodes | Vert. space | Type |
|---|---|---|---|---|---|
| 1 | Page header (title + subtitle + as-of date) | `app/ulanmaganlar/page.tsx:20-32` | route name, snapshot date | ~90 px | prose |
| 2 | Filter bar (search, region select, Excel button) | `components/OrgTable.tsx:82-123` | 3 controls | ~60 px | controls |
| 3 | Filtered row count | `components/OrgTable.tsx:126-130` | 1 number | ~30 px | prose |
| 4 | Org table, 6 columns, `max-h-[70vh]` inner scroll | `components/OrgTable.tsx:133-208` | ~1.7 K rows × name/manzil/region/STIR/rahbar/tel | 70 vh | table |

That is the entire page. **One** number is rendered above the table.

### `/trend` — `app/trend/page.tsx`

| # | Block | File | Encodes | Vert. space | Type |
|---|---|---|---|---|---|
| 1 | Header + snapshot count | `app/trend/page.tsx:18-28` | title, "N та ҳисобот" | ~90 px | prose |
| 2 | Single-snapshot warning (conditional) | `app/trend/page.tsx:30-37` | caveat + warn icon | ~70 px | prose |
| 3 | StatTile "Уланиш даражаси" | `app/trend/page.tsx:40-45` | count `ulangan` (big) + percent (hint) | ~130 px | tile |
| 4 | StatTile "Уланмаган" | `app/trend/page.tsx:46` | count | ~130 px | tile |
| 5 | Bespoke delta tile | `app/trend/page.tsx:47-62` | Δ percentage points + "N та ҳисобот" again | ~130 px | tile |
| 6 | Scope selector (Жами / 15 regions) | `components/TrendChart.tsx:297-311` | 1 control | ~40 px | control |
| 7 | Line chart: curve, area, dots, 100 % goal markLine, first-report floor markLine, "↑ +N фоиз банди" graphic, invented knee dot | `components/TrendChart.tsx:91-292` | 1 series, 5 annotation layers | 300–380 px | chart |

### `/hududlar/[region]` — `app/hududlar/[region]/page.tsx`

| # | Block | File | Encodes | Vert. space | Type |
|---|---|---|---|---|---|
| 1 | Back link "Барча ҳудудлар" | `app/hududlar/[region]/page.tsx:44-52` | nav | ~26 px | link |
| 2 | Region title + rank + date | `:53-61` | "Рейтингда N / 15", snapshot date | ~50 px | prose |
| 3 | Readiness ring (186 px donut, ECharts) | `:66-70` + `components/ReadinessRing.tsx` | 1 number: percent | ~200 px | chart |
| 4 | Gold "100 %" goal chip | `:71-74` | target | ~24 px | tile |
| 5 | Stacked NationalBar + 3-item legend | `:75-77` + `components/NationalBar.tsx` | same 3 counts as block 6, again | ~90 px | chart |
| 6 | 2×2 StatTile grid (жами / уланган / уланмаган / ўчирилган) | `:79-84` | 4 counts + 3 shares | ~290 px | tile |
| 7 | "Ташкилотлар рўйхати" heading | `:89` | — | ~30 px | prose |
| 8 | OrgTable with status filter + status column | `:90-96` | ~110 rows × 6 cols | 70 vh | table |

### `/admin` — `app/admin/page.tsx`

Three near-identical stacks, in DOM order: connection (`:246-370`), completion
(`:372-479`), pension (`:481-596`). Each stack = section heading → `FileCard`
(`:601-640`) → 4-stat preview (`PreviewStat`, `:642-658`) → password field →
publish button → history `<ul>`. Plus a success card (`:246-268`, `:379-401`,
`:488-510`) that replaces the stack when `done`. Roughly 2 200 px of scroll.
Pension stack additionally renders parser warnings (`:541-547`).

### `/not-found` — `app/not-found.tsx`

Single centred block: "404" at 3 rem in brand blue (`:9`), title (`:10`), hint
(`:11`), one button home (`:12-17`). ~50 vh.

---

## 3. WHAT A READER MUST DO TO UNDERSTAND IT

**`/ulanmaganlar`.** Reading path: title → count → table. Competing for first
glance: 2 (the count, the blue "Excel'га юклаш" button — the only saturated
object on screen). Distinct colours in view: 5 (ink `#eaf1fb`, ink-soft, ink-faint,
sov `#3fb6ff` on the button, plus the ambient blue grid/aurora behind).
Numbers on the first screenful: 1 headline number (the count) plus ~18 STIRs and
~18 phone numbers, i.e. ~37 numerals with no hierarchy between them. Honest verdict:
the reader learns *how many* and then must scroll 1 700 rows to learn *where*.
Abbreviation / system-term labels: "СТИР" (tax-ID code, `OrgTable.tsx:144`),
"HRM ARGOS тизимига" in the subtitle (`uz.ts:125` — a system name), "№"
(`OrgTable.tsx:137`), "маълумот йўқ" as a data-absence token (`:183`, `:188`).

**`/trend`.** Competing for first glance: 4 — three tiles of equal card weight
plus the glowing green "↑ +N фоиз банди" graphic inside the chart
(`TrendChart.tsx:99-129`, 22 px bold with a green shadow blur). Distinct colours:
8 (green `#2fd07a`, gold `#f7c14b`, slate `#7086a4`, axis `#8ba0bd`, tooltip navy
`#0b3663`, ink `#eaf1fb`, red `#ff5a63` if delta is negative, sov blue in chrome).
Numbers on the first screenful: 3 tile values + 1 tile hint + 1 "N та ҳисобот" +
1 duplicate "N та ҳисобот" + chart badge + 2 endpoint labels + knee "20.06 · 43 %"
+ 2 markLine labels + ~6 axis labels ≈ 18. Abbreviations / metric-name labels:
"Уланиш даражаси" as a tile label sitting over a *count* (`:41`), "фоиз банди"
(percentage points — a statistician's unit), "Ўзгариш (биринчи ҳисоботдан)"
(`uz.ts:158` — names a metric, not a fact).

**`/hududlar/[region]`.** Competing for first glance: 3 — the 186 px glowing
ring, the four glowing StatTile numbers, and the stacked bar. Distinct colours:
7 (ul green, un red, och slate, gold goal chip, sov blue back-link, ink, ambient
blue). Numbers on the first screenful: ring % (1) + rank "N / 15" (2) + date (1)
+ bar legend 3 counts + 3 percents (6) + 4 tile values + 3 shares (7) = **17
numbers, all describing the same 4 underlying quantities.** The connected count
appears three times (ring as %, bar segment, tile) before the reader reaches a
single organisation name. Abbreviation / system-term labels: "Рейтингда N / 15"
(a rank with no statement of whether that is good), "Ўчирилган" / "Тизимдан
ўчирилган" (system lifecycle state, meaningless to a chief), "Жами ташкилотлар —
Юридик мақомга эга" (a legal-status caveat used as a KPI hint, `uz.ts:54-55`).

**`/admin`.** The reader must scroll past three visually identical publish
pipelines and decide which one his CSV belongs to purely by reading the section
prose. Three password fields render, all bound to the same `password` state
(`:328-334`, `:437-443`, `:554-560`) — filling one silently fills the others,
which looks like a bug even though it is not.

**`/not-found`.** Fine. One statement, one action.

---

## 4. COGNITIVE-LOAD DEFECTS

1. **`/ulanmaganlar` states a problem without ranking it.** `app/ulanmaganlar/page.tsx:13-16`
   filters ~1 700 unconnected orgs into one flat list and offers no per-region
   totals, no worst-first ordering, no sort. The region data is *already in hand*
   — `snapshot.regions` is fetched and reduced to a bare name array at `:14-16`,
   throwing away `r.ulanmagan`. The leader's actual question ("which chief do I
   call first?") requires him to open the region dropdown 15 times and read the
   count each time. **Blocking.**

2. **`OrgTable` has no sorting at all.** `components/OrgTable.tsx:157` renders
   `filtered.map` in raw report order. With 1 700 rows and a 70 vh viewport that
   is ~90 screenfuls of unordered text. **Blocking.**

3. **Trend's headline tile is mislabelled.** `app/trend/page.tsx:40-45` renders
   `label={S.kpi.rate}` ("Уланиш даражаси" = connection *rate*) with
   `value={latest.totals.ulangan}` — a count of organisations — at 2.35 rem, and
   demotes the actual rate to a 0.72 rem hint. The largest number on the page
   contradicts its own label. **Blocking.**

4. **An invented figure is drawn on the chart.** `components/TrendChart.tsx:17-19`
   hard-codes `KNEE_DATE_LABEL = "20.06"` and `KNEE_PCT = 43` and plots them as a
   labelled dot (`:247-265`). The source comment concedes "the user's own date and
   value … no source". It is visually indistinguishable from the measured dots at
   `:266-290` — same colour, same `symbolSize: 9`, same border. A reader cannot
   tell the reported points from the asserted one. Direct violation of the data-honesty
   rule. **Blocking.**

5. **The same fact is stated three times on `/trend`.** The delta appears as the
   bespoke tile (`app/trend/page.tsx:47-62`), as the glowing chart graphic
   (`TrendChart.tsx:99-129`), and as the gap between the dashed first-report
   markLine and the last point (`TrendChart.tsx:226-240`). Three encodings, one
   number, three chances to double-count it. **Serious.**

6. **"N та ҳисобот" printed twice, 35 lines apart.** `app/trend/page.tsx:26` and
   `:60`. Pure duplication inside one viewport. **Minor.**

7. **Three equal-weight tiles for three unequal facts.** `app/trend/page.tsx:39-63`
   gives identical `.card` treatment to the current rate, the outstanding count,
   and the change-since-first. The page is titled "динамика"; only the third tile
   is about dynamics. **Serious.**

8. **`/hududlar/[region]` encodes the same 4 numbers 3 times.** Ring
   (`:66-70`), stacked bar (`:75-77`), tile grid (`:79-84`). Two chart types and
   one tile grid saying the identical thing, consuming ~600 px before the first
   organisation name. **Serious.**

9. **Rank is computed over a set that includes a non-region.**
   `app/hududlar/[region]/page.tsx:34-35` ranks across all `snapshot.regions`,
   which contains "Республика муассасалари" — explicitly documented in
   `lib/regions.ts:7-9` and `:59-77` as *not a place on the map*. Every geographic
   chief is therefore told "Рейтингда N / 15" where the denominator includes a
   category he does not compete with, and can be pushed down a place by it.
   **Serious.**

10. **The rank has no benchmark attached.** `:58` prints "Рейтингда 11 / 15" with
    no national average, no target-date gap, no arrow versus the previous
    snapshot — all of which the data supports (`snapshot.totals`, `getHistory()`).
    A rank without a reference point is a number the reader cannot act on.
    **Serious.**

11. **The gold "100 %" goal chip is decoration, not information.**
    `app/hududlar/[region]/page.tsx:71-74` introduces a fifth semantic colour to
    say the target is 100 % — which is already implied by the ring's empty arc and
    stated again on the trend chart's markLine (`TrendChart.tsx:213-222`). It
    never encodes distance-to-goal. **Minor.**

12. **The region page never links to the region's own trend,** although
    `TrendChart` supports per-region scope (`components/TrendChart.tsx:28`,
    `:45-51`). The chief's second question — "am I improving?" — requires
    navigating to `/trend` and re-selecting his own region from a 16-item select.
    **Serious.**

13. **`colSpan={8}` on an empty table that has at most 7 columns.**
    `components/OrgTable.tsx:201`; the maximum is n/name/region/STIR/rahbar/tel/status
    (`:137-153`), and on the region route `regions` is undefined so it is 6. The
    empty-state cell spills. **Minor.**

14. **Table columns silently disappear by breakpoint with no affordance.**
    `components/OrgTable.tsx:139-150` hides region (`md`), rahbar (`lg`) and tel
    (`sm`). On a 1 280 px laptop in a meeting the "rahbar" column — the whole
    reason the page exists (`uz.ts:79` "раҳбар ва телефон билан") — is the first
    thing at risk, and nothing tells the reader data was withheld. **Serious.**

15. **Nested scroll containers.** `components/OrgTable.tsx:133` sets
    `max-h-[70vh] overflow-auto` inside a page that itself scrolls. Wheel events
    get captured; the sticky `thead` (`:135`) only works inside the inner box.
    **Minor.**

16. **`/admin` is three copy-pasted pipelines.** `app/admin/page.tsx:246-370`,
    `:372-479`, `:481-596` are structurally identical: same success card, same
    `FileCard`, same 4× `PreviewStat`, same password input, same publish button,
    same history `<ul>`. Roughly 350 duplicated lines and three chances for the
    three datasets to drift apart. **Serious.**

17. **Three password inputs share one state.** `app/admin/page.tsx:328-334`,
    `:437-443`, `:554-560` all read and write `password`. Typing in the third
    field retro-fills the first two. It is not a data bug but it reads as one, and
    it means the page has no single "authenticate once" model. **Serious.**

18. **`/admin` shows all three preview stat blocks with the same neutral/red
    treatment regardless of validity.** Only the connection stack has an
    ok/mismatch badge (`:301-311`); completion (`:419-429`) and pension
    (`:528-538`) publish with no validation verdict shown, and the pension parser's
    warnings are dumped as undifferentiated gold-on-card list items at `:541-547`
    — grey dust exactly where a publish decision is being made. **Serious.**

19. **Error strings concatenate raw HTTP detail into leadership-facing copy.**
    `app/admin/page.tsx:215-222` appends `— HTTP 413` / server `detail` to a
    translated message. Correct for an operator, but it is the same red banner
    style as the parse errors, so a real data problem and a platform hiccup look
    identical. **Minor.**

20. **Ambient animation runs behind every one of these data screens.**
    `app/globals.css:67-79` (`body::before`, a 22 s aurora at `blur(30px)`) and
    `:187-195` (`body::after`, a fixed 46 px blue grid). Over a 1 700-row table
    and a line chart this is motion and texture with zero informational content.
    `prefers-reduced-motion` is honoured (`:197-207`), but the default is a moving
    background under a reading task. **Serious.**

21. **Glow is applied to numbers indiscriminately.** `components/StatTile.tsx:14-18`
    attaches `glow-sov` / `glow-ul` / `glow-un` text-shadows to *every* tile
    value, so on `/hududlar/[region]` four numbers of very different importance
    all radiate equally (`:79-84`). Glow is being used as chrome, not as emphasis.
    **Serious.**

22. **Chart colours are hard-coded, bypassing the token system.**
    `components/TrendChart.tsx:110`, `:113`, `:124`, `:134`, `:158`, `:161`,
    `:188`, `:191`, `:207-208`, `:215`, `:230`, `:254`, `:272`, `:279` all inline
    hex values that duplicate `@theme` tokens in `app/globals.css:8-44`
    (`--color-ul`, `--color-goal`, `--color-ink-faint`…). Any palette change will
    leave the trend chart behind. **Serious.**

23. **The y-axis floor is dynamically raised to amplify the slope.**
    `components/TrendChart.tsx:185-186` floors the axis just below the observed
    minimum. The axis is labelled, and the code comments the choice honestly, but
    combined with the glowing green area fill and the "↑" badge the visual claim
    outruns the data. On a per-region scope with a 2-point change the curve will
    look like a rocket. **Serious.**

24. **`/ulanmaganlar` has no as-of prominence and no deadline.** `:29-31` puts the
    snapshot date in 0.78 rem `ink-faint` at the top right — the faintest text on
    a page whose entire value is that the list is current, and the 15.08 target
    date the list exists to serve appears nowhere. **Serious.**

25. **`AdminLink` collapses to an icon below `lg`.** `components/AdminLink.tsx:38`
    hides the label; the remaining glyph (`:29-37`) is an upward arrow into a
    tray, nearly the same mark as the Excel *download* button in `OrgTable.tsx:118-120`.
    Two opposite operations, one silhouette. **Minor.**

26. **`/not-found` leads with a system code.** `app/not-found.tsx:9` renders "404"
    at 3 rem in brand blue — the largest, most saturated element on the page — above
    the human sentence at `:10`. For this audience "404" carries no meaning.
    **Minor.**

---

## 5. WHAT MUST SURVIVE

Protection list. Losing any of these breaks a real workflow.

1. **The Excel export, exporting the *filtered* set.** `components/OrgTable.tsx:51-77`.
   This is the physical deliverable — the file that becomes an attachment to a
   ministry letter. It must keep all ten columns (№, name, region, STIR, rahbar,
   tel, email, manzil, status, contract, `:57-67`), the column widths (`:70-73`),
   language-following headers with never-translated org names (`:55-56`, `:59`),
   and the dated filename convention (`app/ulanmaganlar/page.tsx:38`,
   `app/hududlar/[region]/page.tsx:95`).
2. **Free-text search across org name, STIR *and* director name.**
   `components/OrgTable.tsx:41-47`. Officials arrive knowing one of the three.
3. **Region filter on `/ulanmaganlar`,** populated only with regions that actually
   have unconnected orgs (`app/ulanmaganlar/page.tsx:14-16`) — an empty option
   would be a false lead.
4. **Status filter + status column on the region route,** offered only when more
   than one status is present (`app/hududlar/[region]/page.tsx:37-39`,
   `components/OrgTable.tsx:102-113`).
5. **The director name, phone and address per row,** including the explicit
   "маълумот йўқ" marker for missing contacts (`components/OrgTable.tsx:181-190`)
   — the gap itself is actionable (it means the registry needs work).
6. **STIR displayed on screen,** not just in the export (`:180`). It is the join
   key officials quote to each other.
7. **The live filtered count** (`:126-130`) — quoted verbatim in meetings.
8. **The as-of snapshot date on every data route**
   (`app/ulanmaganlar/page.tsx:29-31`, `app/hududlar/[region]/page.tsx:57-60`).
9. **Region slug ↔ canonical-name resolution and the 404 on unknown slugs**
   (`app/hududlar/[region]/page.tsx:26-31`, `lib/regions.ts:99-105`), including the
   `fallbackSlug` future-proofing (`lib/regions.ts:84-92`).
10. **Region names rendered through `regionLabel(name, lang)` while the canonical
    Cyrillic name stays the key** (`components/OrgTable.tsx:98`, `:177`;
    `lib/regions.ts:138-140`). Breaking this breaks Russian.
11. **The four-way status breakdown per region** — total / ulangan / ulanmagan /
    ochirilgan with shares (`app/hududlar/[region]/page.tsx:79-84`). The *facts*
    must survive even if the triple encoding does not.
12. **The region's rank among regions** (`:34-35`, `:58`) — leadership language is
    comparative. Fix the denominator; keep the fact.
13. **The single-snapshot caveat on `/trend`** (`app/trend/page.tsx:30-37`). Without
    it a one-point "trend" would be read as a flat line.
14. **The tooltip answering only for measured points**
    (`components/TrendChart.tsx:132-147`, `silent: true` on the shaping curve at
    `:203`). Never let the interpolated curve report a value.
15. **The per-region scope selector on the trend chart** (`components/TrendChart.tsx:297-311`).
16. **The whole `/admin` publish pipeline**: parse-before-publish preview
    (`app/admin/page.tsx:297-320`), the ok/mismatch validation badge (`:301-311`),
    the verbatim pension parser message that names the offending row
    (`:132-137`), the pension warnings list (`:541-547`), distinct 401/501/400
    error messages (`:211-213`, `:112-115`, `:154-157`), and the upload history
    lists with upload timestamps (`:355-370`, `:463-478`, `:580-595`) — the only
    audit trail that exists.
17. **Optional registry upload** (`:286-293`) — the connection snapshot must stay
    publishable without it.
18. **All three datasets remaining independently publishable** (connection,
    completion, pension) with their own histories and their own destination links
    (`:258`, `:391`, `:500`).
19. **Print styles** (`app/globals.css:209-215`) — these pages get printed for
    the minister's folder.
20. **Reduced-motion honouring** (`app/globals.css:197-207`).

---

## 6. WHAT SHOULD BE CUT OR MERGED

| Cut / merge | Justification |
|---|---|
| The invented knee dot and its label, `components/TrendChart.tsx:17-19`, `:70-87`, `:247-265` | An unsourced number drawn in the same ink as measured ones; violates the data-honesty rule. |
| The in-chart "↑ +N фоиз банди" graphic, `TrendChart.tsx:99-129` | Duplicates the delta tile; a glowing 22 px overlay competes with the curve it describes. |
| Either the ring or the stacked bar on the region page (`:66-70` vs `:75-77`) | Two chart types encoding one ratio; the tile grid at `:79-84` already carries the counts. |
| The gold "100 %" goal chip, `app/hududlar/[region]/page.tsx:71-74` | Adds a fifth colour to restate a target the ring already implies. |
| The duplicate "N та ҳисобот" at `app/trend/page.tsx:60` | Identical string to `:26`, same viewport. |
| The bespoke delta card, `app/trend/page.tsx:47-62` | Hand-rolled clone of `StatTile` with different padding and no accent bar; merge into the tile component. |
| Two of the three `/admin` password inputs (`:437-443`, `:554-560`) | One shared state already; one field at page level says what is true. |
| Two of the three `/admin` success cards (`:379-401`, `:488-510`) | Byte-identical apart from the destination href. |
| The three `/admin` history lists (`:355-370`, `:463-478`, `:580-595`) | Same markup, three copies; one component with a formatter prop. |
| `FileCard` / `PreviewStat` triplication across the three stacks | Already extracted (`:601-658`) — the *stacks* around them should be too. |
| Ambient `body::after` grid, `app/globals.css:187-195` | Adds visual texture under 1 700-row tables and contributes nothing. |
| Blanket `glow-*` on `StatTile` values, `components/StatTile.tsx:14-18` | Emphasis applied to everything is emphasis applied to nothing. |
| The 3 rem "404", `app/not-found.tsx:9` | A system code as the visual headline for a non-technical audience. |
| `AdminLink` label hiding below `lg`, `components/AdminLink.tsx:38` | Leaves an icon that mirrors the export button's. |

---

## 7. DATA AVAILABLE BUT UNUSED

All of the following are already in memory on the route that fails to show them.

1. **Per-region unconnected counts on `/ulanmaganlar`.** `snapshot.regions[].ulanmagan`
   is fetched and discarded at `app/ulanmaganlar/page.tsx:14-16`. This is the single
   most important missing fact on the route: the list has no owner breakdown.
2. **`Org.contract`** (`lib/types.ts:10`) is exported to Excel
   (`components/OrgTable.tsx:66`) but never shown on screen — a contract number is
   exactly what an official needs when chasing a connection.
3. **`RegistryEntry.email`** (`lib/types.ts:41`) — exported (`OrgTable.tsx:63`),
   never displayed, though letters go by email.
4. **`RegistryEntry.tulov`** (payment %, `lib/types.ts:44`) — parsed, stored,
   shown nowhere. If it means what the comment says, it is a leverage metric for
   the unconnected list.
5. **`RegistryEntry.mhobt`** (`lib/types.ts:43`) — the SOATO/territorial code,
   which would let the org list roll up to district level; unused.
6. **National totals as a benchmark on `/hududlar/[region]`.** `snapshot.totals`
   is inside the object already awaited at `:23`. The region's percent is shown
   with no national comparison.
7. **The region's own history.** `getHistory()` (used by `/trend`) carries
   `regions[]` per snapshot (`lib/types.ts:56`), so "Sirdaryo: 61 % → 74 % since
   the first report" is computable on the region page today. Not shown; not even
   linked.
8. **Change since the previous snapshot, anywhere.** `/trend` computes only
   first-vs-last (`app/trend/page.tsx:12-14`). Week-on-week movement — the number
   a fortnightly meeting actually needs — is never derived.
9. **Which regions moved and which stalled.** `ManifestEntry.regions` supports a
   full regional delta ranking; `/trend` exposes it only one region at a time
   through a select (`components/TrendChart.tsx:299-310`).
10. **`ochirilgan` counts on `/ulanmaganlar`.** The page filters strictly to
    `status === "ulanmagan"` (`:13`); deregistered institutions vanish silently,
    with no line saying how many were excluded.
11. **`uploadedAt` on the public routes.** Present on every snapshot
    (`lib/types.ts:31`) and shown only in `/admin` history. The distinction between
    "report dated 07.08" and "we received it on 09.08" matters when leadership
    asks how fresh the list is.
