# Copy & i18n audit — HRM ARGOS

Branch `redesign/clarity`. Sources read in full: `lib/i18n/uz.ts` (659 lines),
`lib/i18n/ru.ts` (635), `lib/i18n/index.ts`, `server.ts`, `client.tsx`,
`actions.ts`, `components/LangSwitch.tsx`, plus a repo-wide scan of `S.<ns>`
usage across `app/` and `components/`.

---

## 1. MECHANICS

### 1.1 The pieces

| File | Role |
| --- | --- |
| `lib/i18n/uz.ts` | Source of truth. Plain object `UZ`, **deliberately not `as const`** (the header comment says why: literal types would force RU to repeat the Uzbek text instead of matching the shape). |
| `lib/i18n/ru.ts` | `export const RU = { … } satisfies Strings`. |
| `lib/i18n/index.ts` | `type Strings = typeof UZ`; `type Lang = "uz" \| "ru"`; `LANG_COOKIE = "hrm_lang"`; `DEFAULT_LANG = "uz"`; `DICT`; `getStrings(lang)`, `toLang(value)`, `htmlLang(lang)` (`"uz-Cyrl"` / `"ru"`). No React, no `next/*` — importable from both runtimes. |
| `lib/i18n/server.ts` | `getLang()` and `getS()` — `await cookies()` (async in Next 16), Server Components only. |
| `lib/i18n/client.tsx` | `"use client"`. `LangContext` (holds the **Lang code**, not the dictionary), `LangProvider`, `useLang()`, `useS()` = `getStrings(useContext(LangContext))`. |
| `lib/i18n/actions.ts` | `"use server"`. `setLang(lang)` writes the cookie: `path:"/"`, `maxAge` 1 year, `sameSite:"lax"`. |
| `components/LangSwitch.tsx` | Two-button pill (`ЎЗ` / `РУ`), `useTransition` → `await setLang(code)` → `router.refresh()`. |

### 1.2 Server path

`app/layout.tsx` calls `getLang()` once per request; `generateMetadata()`
separately calls `getS()` for `title`/`description`. Any server component then
does:

```tsx
export async function PensionHero({ stat }: { stat: KadrlarStat }) {
  const S = await getS();          // reads the cookie again — cheap, no fetch
  …
}
```

Each server component re-reads the cookie independently (`getS()` is called in
30 files). This is per-request `cookies()` access, not prop drilling; it also
means every one of these routes is dynamically rendered — expected, the site is
per-request anyway and sits behind `proxy.ts`.

### 1.3 Client path

`layout.tsx` wraps the tree in `<LangProvider lang={lang}>`. Client components
call `const S = useS();` (63 call sites). Client components never touch
`cookies()`; the context carries only the two-character language code and the
dictionary is looked up from the static `DICT` map, so no dictionary crosses the
RSC boundary and nothing is serialised — important, because **many string values
are functions** and functions are not serialisable.

### 1.4 The cookie

- Name `hrm_lang`, values `"uz"` | `"ru"`; anything else falls back to `uz` via
  `toLang()` (only `"ru"` is recognised — the check is `value === "ru"`).
- Written **only** from the Server Function `setLang`. Per
  `node_modules/next/dist/docs/01-app/03-api-reference/04-functions/cookies.md`,
  `.set` is not supported during Server Component rendering — it must run in a
  Server Function or Route Handler. The existing comment in `actions.ts` is
  correct and must survive any refactor.
- The toggle needs `router.refresh()` after `setLang`, because the server tree
  was already rendered with the old cookie.
- No `Secure` flag and no explicit `httpOnly:false`. Harmless (it is a display
  preference) but worth noting if a cookie policy is ever added.

### 1.5 What makes the build fail

`satisfies Strings` in `ru.ts` is the only enforcement, and it is compile-time:

- **missing key** → error (property missing from the object literal);
- **misspelled / extra key** → error (excess-property check under `satisfies`);
- **wrong value kind** (string where UZ has a function, or vice versa) → error;
- **wrong function arity or parameter types** → error.

What it does **not** catch, and what therefore needs review discipline (there is
currently **no i18n test** — `tests/` has six tests, none touch the dictionaries):

- Russian text accidentally left in Uzbek, or vice versa.
- A function-valued string that ignores one of its parameters (e.g. RU could
  drop `${total}` and still compile).
- Divergent tone, register, terminology or abbreviation policy between files.
- Untranslated fragments embedded in a translated sentence — this actually
  happens today, see §4.
- Length. Nothing measures whether the RU string fits the component.

Also note: because `UZ` has no `as const`, all values widen to `string` /
`(…)=>string`. That is what makes RU legal, but it also means a typo inside a
*value* is invisible to the compiler.

### 1.6 Adding a namespace

1. Add the block to `UZ` in `lib/i18n/uz.ts`. Keep it a plain object literal —
   no `as const`, no `satisfies`, or RU will be forced to copy the Uzbek text.
2. Add the identically-shaped block to `RU`; `tsc` fails until it matches.
3. Function-valued strings are declared inline with typed parameters and an
   explicit template return — no helper, no ICU, no pluralisation library:

```ts
// uz.ts
count:   (n: number) => `${n} та ташкилот`,
rankOf:  (n: number, total: number) => `Рейтингда ${n} / ${total}`,
mapKey:  (lo: string, hi: string) => `Шкала ${lo} — ${hi} оралиғида (нисбий)`,
sourceNote: (date: string) => `Манба: hrm.argos.uz …, ${date} ҳолатига.`,
```

`Strings` picks these up as `(n: number) => string`; RU must declare the same
signature. There are 20 function-valued keys today. Pre-formatted values are
passed in as **strings** when they carry locale formatting (`fmtPct`/`fmtInt`
output — `deltaPts(n: string)`, `heroTail(rate: string)`, `listUnit(j, s)`) and
as **numbers** only when the template does no formatting (`count(n: number)`,
`centralDelta(pts: number)`). That split is inconsistent and is itself a small
bug source — `count(n: number)` renders raw `1234`, not `1 234`.

4. Consume it: `const S = await getS()` in a server component, `const S = useS()`
   in a client one. Never import `UZ`/`RU` directly.
5. Data labels stay out of the dictionary. Region names are translated by a
   separate lookup, `regionLabel(name, lang)` / `regionLabelShort(name, lang)` in
   `lib/regions.ts` (`REGION_RU` map; short form strips `" шаҳри"` → `" ш."`,
   `"город "` → `"г. "`). Organisation and specialty names are never translated.
6. Canonical data keys must never be translated even when they look like UI text:
   `"Тошкент шаҳри"` (4 map components) and `CENTRAL = "Марказий аппарат"`
   (`app/toldirilish/page.tsx`) are *keys matched against the dataset*. A copy
   rewrite that "improves" these strings silently breaks the map and the central
   apparatus card.

---

## 2. NAMESPACE MAP

31 top-level entries: 5 bare strings (`appTitle`, `appDescription`, `ministry`,
`system`, `systemShort`, `argosDomain`) and 20 namespaces. ~430 leaf keys total.

| Namespace | Purpose | ≈keys | Consumed by |
| --- | --- | --- | --- |
| *(bare)* `appTitle`, `appDescription` | `generateMetadata()` | 2 | `app/layout.tsx` |
| *(bare)* `ministry`, `system`, `systemShort`, `argosDomain` | chrome identity | 4 | `SiteHeader`, `SiteFooter`, `login` |
| `live` | header status pill (`active`, `syncing`, `updatedShort`) | 3 | `app/login`, `LiveStatus` |
| `goal` | the 100 % connection target framing | 7 | `OverviewHero`, `TrendChart`, `hududlar/[region]`, `toldirilish/[region]` |
| `nav` | sidebar/nav labels + two group headings | 11 | `Nav`, `AdminLink` |
| `status` | the three org connection states | 4 | `NationalBar`, `AttentionStrip`, `ConnectionRegionTable`, `trend` |
| `kpi` | the six connection KPI tiles | 6 | `app/page`, `hududlar/[region]`, `trend`, `admin`, `ReadinessRing` |
| `overview` | landing page: hero, map, ranking, attention strip, region table | ~26 | `app/page`, `OverviewHero`, `NationalBoard`, `StatTile`, `AttentionStrip`, `ConnectionRegionTable`, `ulanmaganlar`, `hududlar/[region]` |
| `notFound` | 404 | 3 | `app/not-found` |
| `map` | shared choropleth labels + 5 aria descriptions | 12 | `UzMap`, `CompletionMap`, `PensionMap`, `VakansiyaMap`, `TarkibMap`, `TrendChart` |
| `region` | shared region-detail chrome (`back`, `rankOf`, `empty`) | 5 | `hududlar/[region]`, `toldirilish/[region]` |
| `unconnected` | the unconnected-orgs register + its 10 columns | ~20 | `app/ulanmaganlar`, `OrgTable` |
| `trend` | connection time series | 11 | `app/trend`, `TrendChart` |
| `completion` | data-completion dashboard, tables, central-apparatus card | ~45 | `app/toldirilish`, `toldirilish/[region]`, `app/page`, `components/completion/*` (6 files) |
| `kadrlar` | one shared footnote explaining "Республика муассасалари" | 1 | `PensionTable`, `VakansiyaTable` |
| `pension` | pension-age / replacement-need dashboard | ~50 | `app/pensiya`, `pensiya/[region]`, `components/pension/*` (8 files), `CompletionRegionTable`, `ConnectionRegionTable`, `admin` |
| `vakansiya` | vacancy & staff-movement dashboard | ~35 | `app/vakansiya`, `components/vakansiya/*` (4 files) |
| `tarkib` | the biggest namespace: staffing structure, categories, districts, specialties (`tarkib.spec.*` is a nested sub-namespace of ~30) | ~120 | `app/tarkib`, `tarkib/[region]`, `tarkib/mutaxassislik`, `components/tarkib/*` (10 files) |
| `login` | password gate | 14 | `app/login`, `LogoutButton` |
| `admin` | upload console: 3 upload sections (xlsx report, completion CSV, pension CSV) | ~38 | `app/admin` |
| `units` | `org`, `orgs`, `of`, `totalRow` | 4 | `OverviewHero`, `AttentionStrip`, tables, `admin` |
| `footer` | source + map attribution | 2 | `SiteFooter` |

Route → namespace (from the scan):

```
/                    overview, kpi, completion
/hududlar/[region]   overview, kpi, goal, region
/ulanmaganlar        unconnected, overview
/trend               trend, kpi, status
/toldirilish         completion
/toldirilish/[r]     completion, goal, region
/pensiya(/[r])       pension  (+ kadrlar, map)
/vakansiya           vakansiya (+ kadrlar, map)
/tarkib(/[r], /mutaxassislik)  tarkib (+ map)
/login               login, live, argosDomain
/admin               admin, kpi, pension, units
```

Structural observation for the redesign: `pension`, `vakansiya` and `tarkib`
each re-declare their own `tableTitle`, `search`, `export`, `sheet`, `count`,
`empty`, `mapTitle`, `mapHint`, `mapKey`, `rankingTitle`, `rankingHint`,
`noRegions`, `noRegionsHint`, `sourceNote`, `col.n`, `col.region`. That is ~60
near-duplicate keys across three namespaces, and they have already drifted (see
§3.9). A shared `common.table.*` / `common.map.*` namespace would remove the
drift surface entirely.

---

## 3. COPY QUALITY AUDIT

Criteria: **[SYS]** system/vendor/internal term · **[ABBR]** abbreviation or
truncation · **[JARGON]** metric name meaningless to a non-specialist ·
**[NAMES-NOT-MEANS]** the label names the quantity instead of saying what it
means · **[AMBIG]** ambiguous or self-contradicting · **[DUP]** two words for
one concept.

### 3.1 Navigation and chrome

| Key | Current UZ | Problem |
| --- | --- | --- |
| `appTitle` / `system` | «HRM ARGOS — уланиш мониторинги» | **[SYS]** The product name is the system's name. A minister opening this wants "Тиббиёт ташкилотлари кадрлар мониторинги", not the acronym of the vendor platform. The title also claims the site is only about *connection*, but half the pages are workforce analytics. |
| `nav.groupRollout` | «АРГОС жорий этилиши» | **[SYS][DUP]** The brand appears as Cyrillic «АРГОС» here and Latin «ARGOS»/«HRM ARGOS» everywhere else (`footer.source`, `admin.subtitle`, `unconnected.subtitle`). Pick one. |
| `nav.completion` | «Тўлдирилиш даражаси» | **[DUP]** The same page is called four things: nav «Тўлдирилиш даражаси», `completion.navTitle` «Маълумотлар тўлдирилиши», `completion.title` «Ходимлар маълумотлари тўлдирилиш даражаси», `completion.overviewCard` «Маълумотлар тўлдирилиши». |
| `nav.admin` / `admin.title` | «Маълумот юклаш» | **[AMBIG]** Reads as "download data" as easily as "upload data" for a reader who did not build it. |
| `nav.tarkib` | «Кадрлар таркиби» | vs `tarkib.title` «Штат ва кадрлар таркиби» vs `tarkib.sheet` «Кадрлар таркиби». Minor, but the page title promises штат and the nav hides it. |
| `nav.pension` | «Пенсия ёши» | **[NAMES-NOT-MEANS]** The page is about *replacement need* (`pension.heroEyebrow` says so). "Pension age" names the input variable, not the decision. |
| `live.syncing` | «Синхронизация…» | **[SYS]** Russian technical loanword sitting in the Uzbek dictionary. |
| `live.active` | «Тизим фаол» | **[AMBIG]** Which system — this dashboard, or ARGOS? |

### 3.2 Connection KPIs and overview

| Key | Current UZ | Problem |
| --- | --- | --- |
| `kpi.totalHint` | «Юридик мақомга эга» | **[JARGON]** A legal-status qualifier with no noun; it is the single most consequential caveat on the landing page (subdivisions are excluded) and it is written as a fragment. |
| `kpi.rate` | «Уланиш даражаси» | **[NAMES-NOT-MEANS]** Says "connection level"; the reader needs "ташкилотларнинг неча фоизи тизимда ишлаяпти". |
| `status.ochirilgan` | «Тизимдан ўчирилган» | **[AMBIG]** Reads as "we deleted it". These are organisations that ceased to exist / were deregistered. `ochirilganShort` «Ўчирилган» is worse standalone. |
| `overview.nationalBar` | «Тақсимот» | **[NAMES-NOT-MEANS]** Names the chart type. Distribution *of what, among what*? |
| `overview.rankingHint` | «пастдан юқорига» | **[AMBIG]** Sort direction without the metric. Compare `pension.rankingHint` «юқоридан пастга», `tarkib.rankingHint` «энг пастдан юқорига» — three phrasings, and in each case the reader must infer whether position 1 is best or worst. |
| `region.rankOf` | «Рейтингда 5 / 14» | **[AMBIG]** Direction unstated. The code comment on `pension.rankOf` already admits this is a trap; the fix was applied only to pension. |
| `overview.ofTotal` | «жамидан» | **[NAMES-NOT-MEANS]** Bare postposition used as a label. |
| `overview.republicHint` | «Ҳудудий эмас — марказий тобе муассасалар» | Acceptable, but it duplicates `kadrlar.republicNote`, which is much better written. **[DUP]** |
| `goal.gapLabel` / `goal.remaining` | «100%'гача:» / «100%'гача қолди» | Apostrophe-suffixing a Latin `%` in Cyrillic text. Same pattern in `export`: «Excel'га юклаш» (×5 namespaces). Typographically wrong and it appears on every screen. |
| `overview.regionTableHint` | «паст кўрсаткичдан юқорисига» | **[JARGON]** «кўрсаткич» = "indicator" — the generic word used when the writer did not want to name the metric. |
| `overview.col.total` | «Жами» | **[AMBIG]** Total what — orgs, staff, posts? The same header text means different things in different tables. |
| `units.of` | «дан» | Not a string; a postposition. Unusable outside the one call site. |

### 3.3 Completion dashboard

| Key | Current UZ | Problem |
| --- | --- | --- |
| `completion.title` | «Ходимлар маълумотлари тўлдирилиш даражаси» | **[JARGON]** "Fill-in level of employee data" describes a form-filling process, not the outcome (how much of the workforce is actually registered). |
| `completion.avg` / `avgHint` | «Ўртача тўлдирилиш» / «Барча ташкилотлар бўйича» | **[JARGON]** An unweighted mean across organisations — a 4-person clinic counts as much as a 3 000-person hospital. The label does not warn about this, and the memory note on this project explicitly flags "average % is a trap, count the 0% orgs". |
| `completion.zero` / `zeroHint` | «Маълумот йўқ (0%)» / «Ҳали бошланмаган» | Good — this is the model the rest of the file should follow. |
| `completion.below50` | «50% дан паст» | **[NAMES-NOT-MEANS]** A threshold with no meaning attached. Below 50 % of *what*, and why does 50 matter? |
| `completion.col.inReport` | «Ҳисоботда» | **[JARGON][AMBIG]** A column header that is a locative adverb. Nobody outside the build can guess this. |
| `completion.col.zero` | «0 % да» | **[ABBR][AMBIG]** Same. |
| `completion.col.id` | «ID» | **[SYS]** ARGOS internal organisation id, exposed to the minister. |
| `completion.ring` | «Тўлдирилиш даражаси» | **[DUP]** Third distinct spelling of the same metric. |
| `completion.central` / `centralBefore` / `centralNow` | «Марказий аппарат» / «аввал» / «ҳозир» | **[AMBIG]** "Before" and "now" with no dates. The code comment admits the baseline is the user's own unsourced figure. Either date both ends or drop the comparison. |
| `completion.centralDelta` | `(pts) => `+${pts} фоиз бандига ўсди`` | **[JARGON]** «фоиз банди» for *percentage point* is not standard Uzbek (standard: «фоиз пункти»), and «банд» already means **occupied/filled** everywhere else in the product (`sourceNote`: «банд штатга нисбатан»). One syllable carrying two opposite domain meanings. |
| `completion.distributionHint` | «ташкилотлар сони» | Fine but unlabelled axis-speak. |
| `map.completion` | «Тўлдирилиш» | **[AMBIG]** Standalone "filling" in a tooltip. |

### 3.4 Trend

| Key | Current UZ | Problem |
| --- | --- | --- |
| `trend.deltaPts` | `(n) => `+${n} фоиз банди`` | Same «фоиз банди» problem as above; and the two call sites use two different suffix forms (`фоиз банди` vs `фоиз бандига ўсди`). |
| `trend.rateLine` / `countLine` | «Уланиш даражаси, %» / «Уланганлар сони» | **[NAMES-NOT-MEANS]** Legend entries naming the series, acceptable in a chart legend but they leak into headings. |
| `trend.snapshots` | `(n) => `${n} та ҳисобот`` | **[SYS]** "snapshot" is a build concept; to a reader these are *dates on which data was uploaded*. |
| `trend.change` | «Ўзгариш (биринчи ҳисоботдан)» | **[AMBIG]** "From the first report" — the reader has no idea when that was. |
| `trend.single` | «Ҳозирча битта ҳисобот мавжуд…» | Honest empty state. Keep. |

### 3.5 Unconnected register

| Key | Current UZ | Problem |
| --- | --- | --- |
| `unconnected.col.contract` | «Шартнома» | **[JARGON]** Contract with whom, for what, and what do the values mean? No hint string exists. |
| `unconnected.col.stir` | «СТИР» | **[ABBR]** Standard and defensible; note only that RU correctly uses «ИНН». |
| `unconnected.noContact` | «маълумот йўқ» | Good. |
| `unconnected.count` | `(n) => `${n} та ташкилот`` | Number arrives unformatted (`n: number`), so 1 721 renders as `1721` while every other figure on the page is space-grouped. |

### 3.6 Pension / replacement need

| Key | Current UZ | Problem |
| --- | --- | --- |
| `pension.subtitle` | «hrm.argos.uz статистика конструктори асосида…» | **[SYS]** "Statistics constructor" is an ARGOS UI screen name. It appears in `pension.subtitle`, `vakansiya.subtitle`, both `sourceNote`s, `admin.penSubtitle`, `admin.compErrParse`, `admin.penErrParse` — 7 times. Leadership does not know what it is; provenance can be stated as «АРГОС тизимининг расмий статистикасидан». |
| `pension.col.share` | «Алмашинув улуши» | **[JARGON]** An invented metric name ("replacement share"). The code comment concedes it is pension-age **plus** reaching-this-year, i.e. it is not a share of replacements at all. Needs a name that says "шу йил охиригача пенсия ёшида бўладиганлар улуши". |
| `pension.working` / `workingHint` | «Пенсия ёшида, ишламоқда» / «Пенсия ҳуқуқига эга бўлиб, фаолиятда» | Good pair — model to copy. |
| `pension.total` / `totalHint` | «Жами ходимлар» / «Амалдаги ходимлар сони» | **[DUP]** «Амалдаги ходимлар» here, «Жисмоний шахслар» in `tarkib`, «Ходимлар» in `map.people`, «Ишлаётган ходимлар» in `tarkib.spec.kpi` — four names for headcount. |
| `pension.forecastY5` / `Y10` | «+5 йил*» / «+10 йил*» | The asterisk convention is good; the footnote is excellent and should stay verbatim. |
| `pension.forecastHint` | «Жорий ходимлар таркибининг қариши, жами штатга нисбатан» | **[JARGON]** Denominator switches to **штат** while the numerator counts **people** — the label states it but a reader will not catch the mismatch. |
| `pension.mapKey` | `(lo,hi) => `Шкала ${lo} — ${hi} оралиғида (нисбий)`` | «(нисбий)» is the honest disclosure (same pattern as the connection choropleth key) but «Шкала» is technical. |
| `pension.rankOf` | «Алмашинув эҳтиёжи бўйича: 5 / 14» | Correct fix; generalise it. |
| `pension.genderNote` | «АРГОС ёш гуруҳларини жинс кесимида бермайди» | Excellent honesty note. Keep. |
| `pension.regionsUnit` | «та ҳудуд» | Fragment reused as a unit; fine internally. |
| `pension.peopleUnit` | «нафар» | Fine. |

### 3.7 Vacancies

| Key | Current UZ | Problem |
| --- | --- | --- |
| `vakansiya.stavka` / `stavkaHint` | «Жами иш ўринлари» / «Штат бўйича» | **[DUP][AMBIG]** The underlying unit is **ставка** (fractional posts, e.g. 0,5), but the label says «иш ўринлари» (jobs, countable) and `tarkib` calls the identical quantity «Штат бирликлари». Three names, one number — and the "jobs" wording invites the reader to interpret 0,5 ставка as a person. |
| `vakansiya.rate` / `rateHint` | «Бўшлик даражаси» / «Штатга нисбатан» | **[DUP]** «Бўшлик» here, «Вакансия, %» in `tarkib.col.vak`, «Бўш» in `tarkib.col.bosh`, «Расман бўш» in `tarkib.heroBosh`. Four words for vacancy in one product. |
| `vakansiya.ringCaption` | «штатнинг тўлдирилганлиги» | Good — the comment explains exactly why it exists. But «тўлдирилганлик» collides with `completion`'s «тўлдирилиш» (data entry). Same root, two unrelated meanings, two pages apart. **[DUP]** |
| `vakansiya.filled` / `filledHint` | «Тўлдирилган» / «Амалдаги ходимлар» | Same root collision; and a *post* is «банд», not «тўлдирилган», in the source files. |
| `vakansiya.accepted` / `dismissed` | «Ишга қабул қилинган» / «Ишдан бўшаган» | Clear. Note `dismissed` in the column is shortened to «Бўшаган» — which is the same word as *vacant*. Genuine ambiguity: «Бўш» (vacant) / «Бўшаган» (left the job). |
| `vakansiya.heroTail` | `(rate) => `бўш иш ўрни — штатнинг ${rate} қисми тўлдирилмаган`` | Good sentence. |

### 3.8 Tarkib (largest and worst-affected)

| Key | Current UZ | Problem |
| --- | --- | --- |
| `tarkib.subtitle` | «14 ҳудуднинг штат-таҳлил жадваллари асосида…» | **[SYS]** "staffing-analysis tables" is the internal name of the source spreadsheets. |
| `tarkib.sourceNote` | «…«Кадр» штат-таҳлил файли… файллар 03.08.2026 да юклаб олинган… манба файлдаги шу номли устун банд штатга нисбатан ҳисоблангани учун кўрсаткич қайта ҳисобланган» | Methodologically excellent, operationally over-shared: file names and download dates are build provenance. Keep the *recalculation* disclosure, move the file inventory to a methodology page. |
| `tarkib.col.taminl` / `catCol.taminl` | «Таъминланиш, %» | **[JARGON]** "Provision/coverage" is Soviet-statistics vocabulary; it means *people ÷ posts*. It needs the definition inline, not in the `terms` paragraph 400 px below. |
| `tarkib.col.koef` / `catCol.koef` / `gapCol.koef` | «Ўриндошлик» | **[NAMES-NOT-MEANS]** «Ўриндошлик» is the *practice* of holding several posts; the column holds a **ratio** (1,30). The header names a concept and prints a number that is not that concept. `spec.kpi.koefHint` («1 ходимга ўртача ставка») is the correct wording and should be promoted into the label. |
| `tarkib.col.r5` / `riskTile` | «Пенсия хавфи, %» / «5 йиллик пенсия хавфи» | **[JARGON]** "Pension risk" is a coined index. It is defined only in the `terms` paragraph. Also mixes measured and estimated components (see `qualityNote`) without a marker on the column itself, unlike the pension forecast which does mark estimates with `*`. |
| `tarkib.col.sof` / `distCol.sof` | «Йиллик оқим» | **[JARGON]** "Annual flow" = hires minus departures. Nothing in the label says it can be negative or what negative means. The key is named `sof` (net) but the label dropped "net". |
| `tarkib.col.bosh` vs `col.vak` | «Бўш» and «Вакансия, %» | **[DUP]** Same concept, two words, adjacent columns. `heroBosh` adds a third: «расман бўш». |
| `tarkib.heroHidden` | «ўриндошлик билан ёпилган (яширин бўшлиқ)» | Strong, correct phrase — the best line in the file. Note it introduces a **fifth** vacancy word: «бўшлиқ». |
| `tarkib.gapsHint` | «штат − жисмоний шахс, ставкада» | **[JARGON]** A formula printed as a subtitle. Same in `spec.kpi.taminlHint` («ходимлар ÷ штат»), `gapHint` («штат − ходимлар»). Formulae are fine as tooltips, not as the only explanation. |
| `tarkib.jismoniy` / `jismoniyHint` | «Жисмоний шахслар» / «Жами ходимлар» | **[JARGON]** «Жисмоний шахс» is a legal term (natural person, as opposed to legal entity). Here it means "actual human beings, as opposed to posts". A minister reads it as a tax category. |
| `tarkib.cat.notibbiy` | «Олий маълумотли нотиббий» | **[ABBR]** Adjective without a noun ("higher-educated non-medical …what?"). |
| `tarkib.cat.rest` | «Нотиббий ва фарм.» | **[ABBR]** |
| `tarkib.spec.grpShort.*` | «Ўрта тиб.», «Кичик тиб.», «Нотиббий», «Фарм.» | **[ABBR]** Four truncations in a filter row. |
| `tarkib.spec.pensShort` | «пенсияда:» | **[AMBIG]** "on pension" ≠ "of pension age and still working", which is what the number counts. Factually misleading, not merely terse. |
| `tarkib.spec.brokenNote` | «…манба қатори ички текширувдан ўтмади (устунлар силжиган)…» | **[SYS]** "columns shifted / failed internal validation" is build vocabulary on a leadership screen. The user-facing fact is: "for these regions the source file was unusable, so we show nothing rather than a wrong number." |
| `tarkib.qualityNote` | «…жамланма қатори ва «60 ёш ва катта» устуни тизимли хато бергани учун…» | Same: correct and important, phrased for the developer. |
| `tarkib.terms` | 4-sentence glossary paragraph | The existence of this paragraph is the audit finding: four column headers are unreadable without it. Fold the definitions into tooltips on the columns and keep the paragraph as a methodology link. |
| `tarkib.bandsToifa` / `toifa` | «Малака тоифаси» / «Олий тоифа», «1 ва 2-тоифа», «Тоифасиз» | Domain-correct. Note «тоифа» is used for *qualification category* here and for *staff category* in `catCol.cat` («Тоифа» = врач/ўрта/кичик…). **[DUP]** — one word, two taxonomies, on the same page. |
| `tarkib.spec.count` | `(n) => `${n} та лавозим`` | «лавозим» (position) vs `spec.title` «Мутахассисликлар» (specialties) vs `gapCol.name` «Мутахассислик» — the same list is called positions in one line and specialties in the next. **[DUP]** |
| `tarkib.spec.barNote` | «Оқ чизиқ — штат тўлиқ банд бўлган нуқта (100%)…» | Good explanatory note. |
| `tarkib.facts.fan` / `fanDetail` | «Илмий даражали» / «N фан доктори · N фан номзоди» | Fine. |
| `tarkib.totalRow` «РЕСПУБЛИКА» vs `units.totalRow` «ЖАМИ» vs `catCol.jami` «ЖАМИ» | Three total-row labels across tables that sit on the same page. **[DUP]** |

### 3.9 Admin (operator screen, but it ships in the same bundle)

| Key | Current UZ | Problem |
| --- | --- | --- |
| `admin.errNoStore` | «Сақлаш хизмати (Vercel Blob) созланмаган…» | **[SYS]** Vendor name, and **stale**: storage moved to Upstash Redis KV after the Blob suspension. The message will be wrong the day it appears. |
| `admin.compSubtitle` | «…(bookmarklet юклаб берган)» | **[SYS]** Latin dev-term inside Cyrillic copy. |
| `admin.penSubtitle` | «…(docs/bookmarklets/kadrlar.md даги скрипт тайёрлайди)» | **[SYS]** A **repository path in production UI**. Must go. |
| `admin.compHint` / `penHint` | «HRM_tuldirilish_ЙИЛ-ОЙ-КУН.csv» | **[SYS][ABBR]** Latin filename with Cyrillic date placeholders — an unreadable hybrid. |
| `admin.compBelow50` | «50%<» | **[ABBR]** The operator points the wrong way: this counts orgs **below** 50 %, the glyph reads "more than 50 %". |
| `admin.compZero` | «0%» | **[ABBR]** A tile label that is a number. |
| `admin.hisobotHint` | «Маълумотлар» ва «Ҳисобот» варақлари бор файл» | Correct (sheet names are literals). |
| `admin.mismatch` | «Файл ичидаги йиғинди билан фарқ борлиги аниқланди» | Passive and vague about consequence — can I publish or not? |
| `admin.records` | `(n: string) => `${n} ёзув`` | «ёзув» = record. **[SYS]** — for the operator these are organisations. |

### 3.10 Cross-cutting

- **Export buttons**: «Excel'га юклаш» in 5 namespaces + «Выгрузить/Скачать» split in RU. One key, one wording.
- **Search placeholders**: «Ташкилот, СТИР ёки раҳбар бўйича қидириш…», «Ташкилот, ID ёки ҳудуд бўйича қидириш…», «Ҳудуд бўйича қидириш…», «Мутахассислик номи бўйича қидириш… (мас. кардиолог)» — the last one is the only one with an example, and it is the best of the four.
- **Empty states**: `unconnected.empty`, `completion.empty`, `pension.empty`, `vakansiya.empty`, `spec.empty` — five near-identical strings, all phrased «Танланган шарт бўйича … топилмади», none offering the next action (clear filter).
- **`mapHint`** «Ҳудуд устига босиб, батафсил кўринг» is duplicated verbatim in 3 namespaces, with a 4th variant («Ҳудуд устига босиб, батафсил кўринг» vs RU's two different renderings, §4).

---

## 4. RU PARITY RISKS

**Real defects (not style):**

1. `vakansiya.sourceNote` (ru.ts:365) — a Russian sentence containing
   untranslated Uzbek column names: «…рассчитан как отношение «Вакансиялар
   сони» к «Иш ўринлари сони».» Either translate, or mark them explicitly as
   ARGOS source-column names in both languages.
2. **Numeral agreement**: RU has no plural handling anywhere. `units.org` =
   «организация» is interpolated as `${n} ${S.units.org}` in `app/admin`, giving
   "1 234 организация". `unconnected.count`/`completion.count` = «${n}
   организаций» gives "1 организаций". `trend.snapshots` = «${n} отчётов» gives
   "1 отчётов". `spec.count` = «${n} должностей». `admin.records` = «${n}
   записей». Uzbek has no such problem, which is why it was never noticed.
3. `pension.count` / `vakansiya.count` sidestep it with «Строк: ${n}», a
   *different construction* from the other two counters — inconsistent within RU
   and structurally different from UZ («${n} та қатор»).
4. **Percentage points, two spellings**: `trend.deltaPts` «проц. пункта»
   vs `completion.centralDelta` «проц. пунктов». The latter also **drops the
   `+` sign** that UZ has (`рост на 42` vs `+42`), so the RU chip and the UZ chip
   are not the same claim visually.
5. `tarkib.export` = «Выгрузить в Excel» while every other export is «Скачать в
   Excel». RU-only inconsistency.
6. `pension.heroTail` / `heroTailPlain` begin with a dash in RU («— почти каждый
   7-й сотрудник…») but with a noun in UZ («ходим — деярли ҳар 7 нафардан
   бири…»). The rendered sentence therefore has a different grammatical shape in
   each language, and `heroTailPlain` in RU reads «— столько сотрудников
   находятся…», which is awkward after a big numeral.
7. **Staff noun, three RU words**: «Сотрудники» (`map.people`, `pension.*`),
   «Работники» (`tarkib.*`), «Физические лица» (`tarkib.jismoniy`), plus
   «Работающие» (`spec.kpi.jismoniy`). UZ has the same problem (§5) but RU
   compounds it.
8. **Abbreviation policy inconsistent in RU only**: «В пенс. возрасте»
   (`tarkib.distCol.pens`, `admin.penWorking`) vs «В пенсионном возрасте»
   (`catCol.pens`, `gapCol.pens`, `pension.col.working`).
9. `admin.errNoStore` repeats the stale «Vercel Blob».
10. `map.completion` «Заполнение» vs `nav.completion` «Заполнение данных» vs
    `completion.title` «Уровень заполнения данных сотрудников» — same three-way
    drift as UZ.
11. `mapHint` renders as «Нажмите на регион, чтобы посмотреть подробнее»
    (completion, overview), «Нажмите на регион для подробностей» (pension,
    vakansiya) and «Нажмите на регион, чтобы увидеть подробности» (tarkib) —
    three RU translations of one identical UZ string.

**Overflow risks (RU longer than UZ in a fixed slot):**

| Slot | UZ | RU | Ratio |
| --- | --- | --- | --- |
| `tarkib.cat.notibbiy` — stacked-bar legend | «Олий маълумотли нотиббий» (24) | «Немедицинские специалисты с высшим образованием» (46) | **1.9×** |
| `pension.reaching` — KPI tile label | «Шу йили пенсия ёшига етади» (26) | «Достигнут пенсионного возраста в этом году» (41) | 1.6× |
| `pension.workingHint` | (25) | «Имеют право на пенсию и продолжают работать» (43) | 1.7× |
| `tarkib.col.vrach` — table header | «Врач таъминоти, %» (17) | «Обеспеченность врачами, %» (25) | 1.5× |
| `tarkib.distCol.taminl` / `catCol.taminl` | «Таъминланиш, %» (14) | «Обеспеченность, %» (18) | 1.3× |
| `tarkib.facts.toifasiz` | «Малака тоифасисиз» (17) | «Без квалификационной категории» (30) | 1.8× |
| `tarkib.riskTile` | «5 йиллик пенсия хавфи» (21) | «5-летний пенсионный риск» (24) | 1.1× |
| `kpi.totalHint` | «Юридик мақомга эга» (18) | «Имеющие статус юридического лица» (32) | 1.8× |
| `overview.attentionHint` | (33) | «3 региона с самым низким уровнем подключения» (44) | 1.3× |
| `pension.col.reaching` — table header | «Шу йили етади» (13) | «Достигнут в этом году» (21) | 1.6× |
| `admin.registryHint` | (44) | «Для обогащения руководителем, телефоном и адресом (меняется редко)» (66) | 1.5× |

Rule of thumb for the redesign: **budget 1.5× the Uzbek length for Russian, 1.9×
for anything containing «нотиббий», «таъминланиш» or «тоифа»**, and never put a
translated label in a slot narrower than its RU rendering at 100 % zoom.

**Not enforced by the compiler, so needs a test:** a `tests/i18n.test.ts` that
walks both dictionaries and asserts (a) identical key sets at every depth,
(b) same `typeof` at every leaf, (c) every function produces a non-empty string
containing each of its arguments when called with probe values, (d) no leaf in
`RU` is byte-identical to `UZ` except the allow-listed ones (`argosDomain`,
`col.n`, `id`, `0%`, `50%<`, sheet-name literals). That closes every failure
mode listed above except tone.

---

## 5. TERMINOLOGY GLOSSARY

Canonical per concept. "Currently" lists every variant found in the codebase;
the **bold** form is the recommendation.

| Concept | Uzbek Cyrillic (canonical) | Russian (canonical) | Currently in the codebase |
| --- | --- | --- | --- |
| Establishment / approved post count (fractional unit) | **штат бирлиги** (pl. штат бирликлари) | **штатная единица** | `tarkib.shtat` «Штат бирликлари», `tarkib.col.shtat` «Штат», `vakansiya.stavka` «Жами иш ўринлари», `spec.kpi.shtat` «Штат бирликлари» — **3 variants** |
| The fractional post itself, as a unit of measure | **ставка** | **ставка** | `tarkib.gapUnit` «ставка», `spec.kpi.gap` «Етишмаётган ставка» — consistent, keep |
| Occupied post | **банд штат** | **занятая ставка** | only inside `tarkib.sourceNote`; `vakansiya.filled` says «Тўлдирилган» instead — **2 variants** |
| Vacant post (officially declared) | **бўш ўрин** (adj. **расман бўш**) | **вакантная ставка / официально вакантно** | «Бўш», «Расман бўш», «Вакансия, %», «Бўшлик даражаси», «бўшлиқ» — **5 variants** |
| Vacancy rate | **бўшлик даражаси, %** | **уровень вакантности, %** | `vakansiya.rate` «Бўшлик даражаси» vs `col.vak` «Вакансия, %» — **2 variants** |
| Head of person (as opposed to post) | **жисмоний шахс** in tables, **ходим** in prose | **физическое лицо** / **работник** | «Жисмоний шахслар», «Жами ходимлар», «Амалдаги ходимлар», «Ишлаётган ходимлар», «Ходимлар»; RU: «физические лица», «работники», «сотрудники», «работающие» — **4 UZ / 4 RU variants** |
| Coverage = people ÷ posts | **таъминланиш, %** (label must carry «ходимлар ÷ штат») | **обеспеченность, %** | consistent as a word; definition lives only in `tarkib.terms` |
| Doctor coverage | **врач таъминоти, %** | **обеспеченность врачами, %** | consistent |
| Multiple-post holding (the practice) | **ўриндошлик** | **совместительство** | consistent as a word |
| Posts per person (the ratio 1,30) | **1 ходимга ўртача ставка** — do **not** label the column «Ўриндошлик» | **ставок на одного работника** | currently labelled «Ўриндошлик» / «Совместительство» in 3 tables; the correct wording exists only as a hint |
| Staff category (врач / ўрта / кичик / бошқа) | **ходимлар тоифаси** | **категория персонала** | `catCol.cat` «Тоифа» |
| Qualification category (олий / 1-2 / йўқ) | **малака тоифаси** | **квалификационная категория** | `bandsToifa` «Малака тоифаси», `facts.toifasiz` «Малака тоифасисиз» — **collides with the row above: «тоифа» means two different taxonomies on one page** |
| Pension age | **пенсия ёши** | **пенсионный возраст** | consistent |
| Of pension age and still working | **пенсия ёшида, ишламоқда** | **в пенсионном возрасте, работает** | `spec.pensShort` says «пенсияда:» (= *on pension*) — **factually wrong variant** |
| Approaching pension (5 yr) | **пенсияга яқин** (always mark as an estimate) | **приближающиеся к пенсии** | `riskTile` «5 йиллик пенсия хавфи», `col.r5` «Пенсия хавфи, %» — coined index, define it in the label |
| Replacement need | **кадрлар алмашинуви эҳтиёжи** | **потребность в замещении кадров** | `pension.heroEyebrow`, `pension.rankOf`, `map.ariaPension` — consistent; but `pension.col.share` «Алмашинув улуши» reuses the word for a different quantity |
| Hires / departures / net | **қабул қилинган** / **ишдан бўшаган** / **соф йиллик оқим** | **принято** / **уволено** / **чистый годовой поток** | `col.sof` «Йиллик оқим» drops "соф"; «Бўшаган» collides with «Бўш» (vacant) |
| Maternity leave | **декрет таътили** | **декретный отпуск** | `facts.dekret`, `catCol.dekret` «Декретда» — consistent |
| Organisation | **ташкилот**; **муассаса** only for republic-level institutions | **организация** / **учреждение** | mixed: `overview.republic` «Республика муассасалари», `unconnected.subtitle` «муассасалар», everywhere else «ташкилот» — align on ташкилот except the republic-level term |
| Connected / not connected / deregistered | **уланган** / **уланмаган** / **рўйхатдан чиқарилган** | **подключено** / **не подключено** / **снято с учёта** | `status.ochirilgan` says «Тизимдан ўчирилган» / «Удалено из системы» — implies *we* deleted it |
| Connection rate | **уланиш даражаси, %** | **уровень подключения, %** | consistent |
| Employee-data completeness | **маълумотлар тўлиқлиги, %** (recommended, replacing «тўлдирилиш») | **полнота данных, %** | «Тўлдирилиш даражаси», «Маълумотлар тўлдирилиши», «Ходимлар маълумотлари тўлдирилиш даражаси», «Тўлдирилиш» — **4 variants**, and «тўлдирилган» separately means *post filled* in `vakansiya` |
| Percentage point | **фоиз пункти** | **процентный пункт** (single spelling, with sign) | «фоиз банди» / «фоиз бандига» in UZ (non-standard, and «банд» already means *occupied*); «проц. пункта» / «проц. пунктов» in RU — **2 variants each** |
| Region / district | **ҳудуд** / **туман (шаҳар)** | **регион** / **район (город)** | consistent |
| Total row | **ЖАМИ** for subtotals, **РЕСПУБЛИКА** only for the national row | **ИТОГО** / **РЕСПУБЛИКА** | `units.totalRow`, `catCol.jami`, `tarkib.totalRow` — three keys, define when each applies |
| Specialty vs position | **лавозим** (position) for rows in the staffing table; **мутахассислик** (specialty) only for the clinical discipline | **должность** / **специальность** | `spec.title` «Мутахассисликлар кесими» but `spec.count` «${n} та лавозим» and `spec.empty` «Мос лавозим топилмади» — **used interchangeably in adjacent strings** |
| Data upload snapshot | **ҳисобот санаси** | **дата отчёта** | `trend.snapshots` «ҳисобот», `admin.records` «ёзув», `admin.history` «Юкланган ҳисоботлар», `admin.compHistory` «Юкланган кунлар» — **3 variants** |
| The ARGOS source screen | **АРГОС расмий статистикаси** | **официальная статистика АРГОС** | «статистика конструктори» / «конструктор статистики» in 7 places — replace |
| Brand | **HRM ARGOS** (Latin, everywhere) | **HRM ARGOS** | «АРГОС» in Cyrillic in `nav.groupRollout`, `pension.genderNote`, `forecastFootnote`; Latin elsewhere — **2 variants** |

### Highest-value consolidations for the rewrite

1. One word for **vacancy** (5 → 1) and one for **posts** (3 → 1).
2. Separate **тўлдирилиш** (data completeness) from **тўлдирилган** (post
   filled) — they are unrelated and currently share a stem across two dashboards.
3. Separate the two meanings of **тоифа** (staff category vs qualification
   category).
4. Replace **фоиз банди** with **фоиз пункти** — «банд» is already the word for
   *occupied post*.
5. Rename **пенсияда** → **пенсия ёшида, ишламоқда** in `spec.pensShort`; the
   current word states a fact the data does not support.
6. Promote the definitions now buried in `tarkib.terms` into the four column
   labels that need them (`таъминланиш`, `ўриндошлик`, `пенсия хавфи`,
   `йиллик оқим`), and keep `terms` only as a methodology link.
