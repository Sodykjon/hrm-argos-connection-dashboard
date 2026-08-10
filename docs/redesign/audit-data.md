# Redesign audit — DATA & METRIC INVENTORY

Authoritative map of what the HRM ARGOS dashboard actually holds, as of branch
`redesign/clarity`. Every figure below was read out of the bundled JSON or a
test assertion — nothing here is estimated. Where a number cannot be produced
from the data, this document says so instead of offering a substitute.

Read alongside: `lib/types.ts` (shapes), `lib/store.ts` (persistence),
`tests/*.test.ts` (the pinned figures).

---

## 0. The five datasets in one line each

| # | Dataset | Population | As-of | Load | Refreshable by the ministry? |
|---|---|---|---|---|---|
| 1 | **Уланиш** (connection) | 3 886 organisations | 02.07.2026 | bundled seed → KV override | yes, xlsx upload via `/admin` |
| 2 | **Реестр** (registry) | 2 496 STIR entries | 22.07.2026 (file date) | bundled seed → KV override | yes, same upload |
| 3 | **Тўлдирилиш** (completion) | 1 721 organisations | 24.07.2026 | bundled seed → KV override | yes, CSV upload |
| 4 | **Кадрлар** (ARGOS constructor) | 689 089 staff, national only | 06.08.2026 | bundled seed → KV override | yes, CSV upload |
| 5 | **Кадрлар таркиби + мутахассислик** | 544 674 staff, 14 regions | **01.01.2026** | **bundled JSON only, hard-coded** | **NO — regenerated offline, script not in repo** |

Datasets 1–4 flow through `lib/data.ts`, which always returns *something*
(uploaded snapshot from KV, else the committed seed) and never throws. Datasets
5 (`lib/tarkib.ts`, `lib/spec.ts`) are plain `import raw from "@/data/…json"` —
they cannot be updated without a code deploy.

**Three of these populations disagree and must never be added together.** See
§6.1.

---

## 1. DATASETS

### 1.1 Уланиш — connection status of organisations

* **File:** `data/seed-snapshot.json` (654 KB) → shape `Snapshot`
* **Load:** `getLatestSnapshot()` in `lib/data.ts`. Tries KV key
  `snapshot:latest` via the manifest; falls back to the bundled seed with
  `isSeed: true`. Read per request (`export const dynamic = "force-dynamic"`
  on every page; `getManifest` is `react.cache`d for the render only, so a fresh
  upload appears on the very next request).
* **Refresh:** admin uploads the ARGOS `HRM_ARGOS_hisobot` xlsx (two-sheet) or a
  flat `Reestr` sheet at `/admin`; `lib/parse.ts` normalises both to one
  `Snapshot`; `POST /api/upload` → `publish()` in `lib/store.ts`. Re-uploading
  the same report date replaces that trend point; an older date is stored in the
  manifest but never becomes "latest".
* **As-of in the repo:** `date: "2026-07-02"`.
* **National totals it yields:** 3 886 orgs — 2 599 уланган, 1 012 уланмаган,
  275 ўчирилган, **66,88 %** connected.
* **Grain:** one row per organisation, 15 region groups (14 geographic +
  «Республика муассасалари»).

### 1.2 Реестр — organisation directory (enrichment only)

* **File:** `data/registry.json` (592 KB), `Record<STIR, RegistryEntry>`
* **Load:** `getRegistry()`; KV key `registry` if the manifest names one, else
  seed. Uploaded together with the connection xlsx (`parseRegistry`).
* **As-of:** file committed 22.07.2026; the data has no date field of its own.
* **Totals:** 2 496 STIR keys; 1 478 carry a name/address/head, 1 087 carry a
  `tulov` value. Used **only** by `/ulanmaganlar` to put a director and a phone
  next to an unconnected organisation. See §6.4 — that is exactly where it is
  emptiest.

### 1.3 Тўлдирилиш — data-completion rate per organisation

* **File:** `data/seed-completion.json` (381 KB) → `CompletionSnapshot`
* **Load:** `getLatestCompletion()` / `getCompletionHistory()`; KV keys
  `completion:snapshot:latest` and `completion:manifest`.
* **Refresh:** daily. A bookmarklet on hrm.argos.uz emits
  `HRM_tuldirilish_YYYY-MM-DD.csv` (UTF-8 BOM, `;`-delimited, decimal comma);
  `lib/parse-completion.ts` parses it, the date is taken **from the file name**;
  `POST /api/completion`. Percentages are stored as fractions 0..1.
* **As-of in the repo:** `date: "2026-07-24"`.
* **National totals:** 1 721 organisations, mean completion **48,87 %**,
  **343 organisations at exactly 0 %**, 907 below 50 %, 11 at 100 %.
* **Grain:** one row per ARGOS `institutionId`; 17 groups — the 14 geographic
  regions plus three non-geographic ones («Марказий аппарат» 1 org,
  «Санитар-эпидемиология қўмитаси» 245, «Республика марказлари» 84). The three
  non-geographic groups must be excluded from any map.

### 1.4 Кадрлар — staffing / vacancy / age, from the ARGOS constructor

* **File:** `data/seed-kadrlar.json` (358 bytes) → `KadrlarSnapshot`
* **Load:** `getLatestKadrlar()` / `getKadrlarHistory()`; KV keys
  `kadrlar:snapshot:latest`, `kadrlar:manifest`.
* **Refresh:** CSV from the hrm.argos.uz statistics constructor
  (`docs/bookmarklets/kadrlar.md`), parsed by `lib/parse-kadrlar.ts`,
  `POST /api/kadrlar`. The parser hard-throws on a header mismatch (columns are
  read positionally) and on an unknown region name.
* **As-of in the repo:** `date: "2026-08-06"`.
* **National totals (the seed, and what /pensiya and /vakansiya render today):**
  штат 715 137 · ходимлар 689 089 · аёллар 549 311 · вакансия 26 048 · қабул
  64 467 · бўшаган 8 140 · пенсия ёшида ишлаётган 79 596 · шу йил етадиган
  14 113.
* **Grain:** national row + optionally 14 regions. **The committed seed has
  `regions: []`** — so `/pensiya` and `/vakansiya` currently render their
  national hero and an empty-state message where the map, board and table would
  be. The regional cut exists only if the operator has uploaded a CSV with
  regional rows into KV.

### 1.5 Кадрлар таркиби (штат-таҳлил) + Мутахассисликлар

* **Files:** `data/tarkib-2026-08-03.json` (91 KB) → `TarkibData`;
  `data/mutaxassislik-2026-08-03.json` (123 KB) → `SpecData`
* **Load:** static ESM import in `lib/tarkib.ts` / `lib/spec.ts`. No KV, no API,
  no upload path.
* **Source:** the 14 regional «Кадр 03.08.2026» штат/таҳлил workbooks,
  re-derived offline because the workbooks' own «кадрлар билан таъминланиш»
  column divides by *occupied* stavka rather than by штат.
* **As-of:** both JSONs carry `date: "2026-01-01"` — the workbooks report the
  position **as of 01.01.2026**; 03.08.2026 in the file name is only the day the
  files were downloaded. The UI states both (`S.tarkib.sourceNote`). **This is
  the oldest data on the site and it is 7 months stale.**
* **Refresh story:** none in the repo. The generator lives outside version
  control; `scripts/` contains only `gen-completion-seed.mjs` and `gen_seed.py`.
  Regeneration = a developer, offline, plus a deploy.
* **National totals (tarkib):** штат 506 809,55 · банд ставка 476 029,55 · расман
  бўш 30 780 · **жисмоний шахс 544 674** · декретда 48 364 · пенсия ёшида
  55 760 · пенсияга яқин 55 129 · қабул 29 880 · бўшаган 24 851 · аёл 428 709 ·
  эркак 115 965 · фан доктори 417 · фан номзоди 1 310.
  Doctors: штат 101 654,25 · банд 89 531 · жисмоний 75 252 · расман бўш
  12 123,25 · пенсияда 21 082 · яқин 8 592.
* **Grain:** national + 14 regions; each region carries 12–23 district rows,
  6 category rows, 10 gap rows, and three band vectors (age 5, tenure 4,
  qualification 3). Reconciliation is enforced by `tests/tarkib.test.ts`.
* **Spec dataset:** 237 lavozim categories × (national + 14 regions) = 3 318
  region rows. Groups: `vrach` 209, `orta` 22, `notibbiy` 2, `farm` 2,
  `kichik` 1, `boshqa` 1. Two rows are group totals flagged `agg: true`
  («Врачлар жами», «Жами ўрта тиббий ходимлар»). «Жами лавозимлар» is
  deliberately absent — its summary row is broken in every source file.

---

## 2. FIELD MAP

### 2.1 `Snapshot` / `Org` / `RegionStat` / `Totals` — уланиш

| Field | Type | Meaning (UZ / EN) | Unit | Kind |
|---|---|---|---|---|
| `date` | string ISO | Ҳисобот санаси / report date | date | raw |
| `uploadedAt` | string ISO | Тизимга юкланган вақт | timestamp | raw |
| `totals.total` | number | Жами ташкилотлар | orgs | raw count |
| `totals.ulangan` | number | Уланган / connected to HRM | orgs | raw count |
| `totals.ulanmagan` | number | Уланмаган / not connected | orgs | raw count |
| `totals.ochirilgan` | number | Ўчирилган / contract terminated | orgs | raw count |
| `totals.percent` | number 0..1 | Уланиш даражаси = ulangan ÷ total (ARGOS formula — note ўчирилган stays in the denominator) | share | **derived, stored** |
| `regions[]` | RegionStat | Same five fields per region group | — | mixed |
| `orgs[].region` | string | Ҳудуд, canonical Cyrillic | — | raw |
| `orgs[].name` | string | Ташкилот номи — **Latin in the source**, not translated | — | raw |
| `orgs[].stir` | string(9) | СТИР / tax id; join key to the registry | — | key |
| `orgs[].status` | `"ulangan" \| "ulanmagan" \| "ochirilgan"` | Ҳолат | — | raw |
| `orgs[].contract` | string | Шартнома рақами, e.g. `1/282-hrm-2026`; `""` where none | — | raw |

### 2.2 `RegistryEntry` — реестр

| Field | Type | Meaning | Unit | Kind | Fill (of 2 496) |
|---|---|---|---|---|---|
| `name` | string? | Ташкилот номи (Cyrillic) | — | raw | 1 478 (59 %) |
| `rahbar` | string? | Раҳбар Ф.И.Ш. | — | raw | 1 474 (59 %) |
| `manzil` | string? | Манзил | — | raw | 1 477 |
| `email` | string? | Э-почта | — | raw | 1 010 (40 %) |
| `tel` | string? | Телефон | — | raw | 1 452 |
| `mhobt` | string? | МҲОБТ code | — | raw | 1 478 |
| `tulov` | string? | Тўлов % — payment/contract-fee completion, numeric string 0–100 (35 distinct values) | percent | rate, **as a string** | 1 087 (44 %) |

### 2.3 `CompletionSnapshot` — тўлдирилиш

| Field | Type | Meaning | Unit | Kind |
|---|---|---|---|---|
| `overall.orgCount` | number | Ташкилотлар сони | orgs | raw count |
| `overall.avg` | 0..1 | **Unweighted mean** of member org percentages | share | derived |
| `overall.zeroCount` | number | 0 % даги ташкилотлар — nothing entered at all | orgs | raw count |
| `overall.below50` | number | 50 % дан паст | orgs | raw count |
| `regions[]` | CompletionRegionStat | `name`, `orgCount`, `avg`, `zeroCount`, `below50` | — | mixed |
| `orgs[].id` | string | ARGOS `institutionId` — **its own key space, NOT the STIR**; cannot be joined to §2.1/§2.2 | — | key |
| `orgs[].name` | string | Ташкилот номи — **Russian in the source** | — | raw |
| `orgs[].orgType` | string? | ARGOS type code: `4` (1 701 orgs), `2` (5), `6` (9), absent (6). No label dictionary exists in the repo. | — | raw, opaque |
| `orgs[].completion` | 0..1 | Тўлдирилиш даражаси, clamped to [0,1] | share | rate |
| `orgs[].region` | string | Assigned by `completionRegion(group, id)` from the parent-org name — a regex classifier, not a source field | — | **derived** |

### 2.4 `KadrlarStat` — кадрлар

| Field | Type | Meaning | Unit | Kind |
|---|---|---|---|---|
| `name` | string | Ҳудуд; `""` on the national row | — | key |
| `stavka` | int | Иш ўринлари / established positions | posts | raw count |
| `total` | int | Амалдаги ходимлар / people in post | people | raw count |
| `totalWomen` | int | Шундан аёллар | people | raw count |
| `vacant` | int | Вакансиялар. Upstream satisfies `stavka = total + vacant` (checked, warns on breach) | posts | raw count |
| `accepted` | int | Ҳисобот даврида ишга қабул қилинган | people | raw count |
| `dismissed` | int | Ҳисобот даврида ишдан бўшаган | people | raw count |
| `u30` … `a60p` | int ×5 | Ёш гуруҳлари: <30, 30–40, 40–50, 50–60, 60+. Sum equals `total` | people | raw count |
| `pensionWorking` | int | Пенсия ёшида, ҳамон ишлаётган | people | raw count |
| `pensionWorkingWomen` | int | шундан аёллар | people | raw count |
| `reaching` | int | Жорий йилда пенсия ёшига етадиган | people | raw count |
| `reachingWomen` | int | шундан аёллар | people | raw count |

No gender split exists for the age bands — only `totalWomen` and the two pension
women counts.

### 2.5 `TarkibRegion` — кадрлар таркиби

| Field | Type | Meaning | Unit | Kind |
|---|---|---|---|---|
| `shtat` | float | Штат бирликлари / established stavka. **Fractional** (0,25 / 0,5 posts are normal) | stavka | raw |
| `band` | float | Банд ставка / occupied stavka | stavka | raw |
| `bosh` | float | Расман бўш ставка / officially vacant | stavka | raw |
| `jismoniy` | int | Жисмоний шахс / physical head-count | people | raw count |
| `dekret` | int | Декрет таътилида | people | raw count |
| `pens` | int | Пенсия ёшидагилар | people | raw count |
| `yaqin` | int | ~5 йил ичида пенсияга етадиганлар (**estimate: half of the 50–59 band**) | people | **derived estimate** |
| `qabul` / `boshagan` | int | Йил давомида қабул қилинган / бўшаган | people | raw count |
| `ayol` / `erkak` | int | Аёл / эркак. `ayol + erkak = jismoniy` exactly | people | raw count |
| `fanD` / `fanN` | int | Фан доктори / фан номзоди | people | raw count |
| `vrach` | TarkibVrach | Doctors only: `shtat, bosh, jismoniy, band, pens, yaqin` | mixed | raw |
| `cats[]` | TarkibCat ×6 | `key` ∈ vrach/orta/kichik/boshqa/notibbiy/provfarm + `shtat, bosh, jismoniy, band, dekret` | mixed | raw |
| `yosh[5]` | int[] | <30, 30–39, 40–49, 50–59, 60+. Sums to `jismoniy` exactly | people | raw count |
| `staj[4]` | int[] | 0–4, 5–9, 10–19, 20+ йил. Sums to `jismoniy` | people | raw count |
| `toifa[3]` | int[] | Олий тоифа, 1+2-тоифа, тоифасиз. Sums to `jismoniy` | people | raw count |
| `districts[]` | TarkibDistrict | `name, shtat, bosh, jismoniy, pens`, plus `r5` and `vrachTaminl` **already in percent (15.3 = 15,3 %)** and `sof` = qabul − boshagan | mixed | mixed |
| `gaps[]` | TarkibGap ×10 | Worst-shortage specialties: `name, shtat, jismoniy, gap, koef, pens` | mixed | derived |

### 2.6 `SpecData` / `SpecCat` — мутахассисликлар

Values are a positional tuple `SpecVals` indexed by the `SV` map:

| Index | `SV` key | Meaning | Kind | Nullable |
|---|---|---|---|---|
| 0 | `shtat` | Штат бирликлари | stavka, float | no |
| 1 | `band` | Банд ставка | stavka, float | no |
| 2 | `jismoniy` | Жисмоний шахс — **taken from the штат sheet**, trustworthy even where the таҳлил row is broken | people | no |
| 3 | `bosh` | Расман бўш ставка | stavka, float | no |
| 4 | `pens` | Пенсия ёшида | people | **null where the source row failed validation** |
| 5 | `yaqin` | Пенсияга яқин | people | **nullable** |
| 6 | `dekret` | Декретда | people | **nullable** |

Plus `slug` (unique, URL-safe), `name` (Uzbek Cyrillic display),
`src` (original Latin workbook spelling — kept so search matches both scripts),
`grp`, `agg`, `nat`, and `r[]` aligned to `SpecData.regionOrder` (= `GEO_REGIONS`
exactly, enforced by test).

---

## 3. DERIVED METRICS ALREADY IMPLEMENTED

### `lib/vakansiya-metrics.ts`

```ts
vacancyMetrics(s: KadrlarStat): VacancyMetrics
```
Returns `{ stavka, filled, vacant, rate, accepted, dismissed, net }`.
`rate = vacant / stavka` — **over the establishment, not over filled posts** —
clamped to [0,1]. `net = accepted − dismissed`.

### `lib/pension-metrics.ts`

```ts
pensionMetrics(s: KadrlarStat): PensionMetrics
```
`exposed = pensionWorking + reaching`; `exposedShare`, `workingShare`,
`reachingShare` over `total`; `oneIn = round(1/exposedShare)`; `nearly` — true
when the real share is below `1/oneIn`, so the copy must say «деярли» rather
than overstate. Divide-by-zero safe.

```ts
pensionForecast(s: KadrlarStat): ForecastPoint[]   // now | eoy | y5 | y10
```
`now = pensionWorking`; `eoy = now + reaching` (both **measured**);
`womenPension5560 = max(0, pensionWorking − a60p)`;
`R = max(0, a5060 − womenPension5560 − reaching)`;
`y5 = eoy + round(R/2)`, `y10 = eoy + R` (both flagged `estimate: true`).
Denominator is today's workforce, fixed — attrition and growth ignored, so the
forecast is conservative by construction.

```ts
ageBands(s: KadrlarStat): AgeBand[]   // 5 bands, read from columns, clamped ≥0
riskRamp(shares: number[]): { min, max }
riskT(share, ramp): number            // 0 = best, 1 = worst
riskColor(t): string                  // rampColor(1 − t) — inverted, bad-at-high
```

### `lib/tarkib-metrics.ts`

```ts
taminlShare({jismoniy, shtat})  // real coverage, CAN AND DOES EXCEED 1
vakShare({bosh, shtat})         // officially vacant share
vrachTaminlShare(r)             // taminlShare(r.vrach)
vrachHidden(r)                  // max(0, vrach.shtat − vrach.jismoniy − vrach.bosh)
risk5Share({pens, yaqin, jismoniy})
vrachRisk5Share(r)
koef({band, jismoniy})          // occupied stavka per physical person
```
`vrachHidden` is the interesting one: stavka missing from the doctor штат but
**not** declared vacant — closed by moonlighting. The workbooks' headline
vacancy hides it entirely. Nationally **14 279 stavka**.

### `lib/spec-metrics.ts`

```ts
specTaminl(v)     // jismoniy / shtat
specGap(v)        // shtat − jismoniy  (in stavka, fractional)
specKoef(v)       // band / jismoniy
specPensShare(v)  // null where the source row is broken
specR5Share(v)    // null where pens or yaqin is null
```

### `lib/format.ts`

`fmtInt` (narrow-NBSP thousands), `fmtPct` (Uzbek decimal comma), `toPct`,
`fmtDate`, `fmtDateTime`, `fmtAgo(iso, nowMs, lang)`, `statusMeta(lang)`,
`rampColor(pct)` — red→amber→yellow-green→green at 0 / 0.5 / 0.75 / 1,
**good-at-high**.

### `lib/regions.ts`

`regionSlug`, `regionFromSlug`, `regionLabel(name, lang)`,
`regionLabelShort`, `isGeographicRegion`, `isRepublic`, `GEO_REGIONS` (14),
constants `REPUBLIC`, `CENTRAL`, `ARGOS_LEVEL_REPUBLICAN`,
`ARGOS_LEVEL_DISTRICT`.

### Parsers (also derivation sites)

`buildCompletionSnapshot`, `completionRegion(group, id)`,
`parseCompletionCsv`; `resolveArgosRegion`, `isNationalRow`,
`buildKadrlarSnapshot`, `parseKadrlarCsv`; `parseHisobot`, `parseRegistry`.

---

## 4. VERIFIED HEADLINE FIGURES

Quote these directly in specs — they are pinned by a test or reconciled in the
data. Numbers are given exactly as they appear in the source.

**Уланиш, 02.07.2026** (`data/seed-snapshot.json`)
| | |
|---|---|
| Жами ташкилотлар | **3 886** |
| Уланган | **2 599 (66,9 %)** |
| Уланмаган | **1 012** |
| Ўчирилган | **275** |
| Энг юқори | Тошкент шаҳри 98,8 % (167/169) |
| Энг паст | Самарқанд 20,6 % (99/481) |
| Ҳам паст | Фарғона 25,6 %, Жиззах 29,9 % |
| Шартномаси бор уланганлар | 2 522 / 2 599 |

**Тўлдирилиш, 24.07.2026** (`data/seed-completion.json`)
| | |
|---|---|
| Ташкилотлар | **1 721** |
| Ўртача тўлдирилиш | **48,87 %** |
| 0 % даги ташкилотлар | **343** |
| 50 % дан паст | **907** |
| 100 % | 11 |
| Энг юқори (ҳудуд) | Тошкент шаҳри 89,4 % (165 орг, 0 та нол) |
| Энг паст (ҳудуд) | Жиззах 21,0 % (114 орг, **71 та нол**) |
| Ноҳудудий | Марказий аппарат 90,5 % (1 орг) · СЭ қўмита 73,0 % (245) · Респ. марказлар 52,4 % (84) |

**Кадрлар, 06.08.2026** (`data/seed-kadrlar.json`; pinned in
`tests/vakansiya-metrics.test.ts` and `tests/pension-metrics.test.ts`)
| | |
|---|---|
| Штат (иш ўринлари) | **715 137** |
| Амалдаги ходимлар | **689 089** |
| Аёллар | **549 311 (79,7 %)** |
| Вакансия | **26 048 → 3,64 %** of the establishment (test-pinned; ÷ filled posts would give 3,78 % — wrong) |
| Қабул / бўшаган / соф | 64 467 / 8 140 / **+56 327** (test-pinned) |
| Ёш гуруҳлари | 92 763 / 232 933 / 188 472 / 135 589 / 39 332 (sums to 689 089) |
| Пенсия ёшида ишлаётган | **79 596 (11,55 %)**, шундан аёл 58 956 |
| Шу йил етадиган | **14 113**, шундан аёл 11 156 |
| Хавф остида (79 596 + 14 113) | **93 709 → 13,60 %** — «деярли ҳар 7 нафардан бири» (the qualifier is required: 13,6 % < 14,29 %) |
| Прогноз (test-pinned) | ҳозир 79 596 (11,55 %) · йил охири 93 709 (13,6 %) · **5 йил 134 315 (19,49 %)** · **10 йил 174 921 (25,38 %)** — the last two are estimates |

**Кадрлар таркиби, 01.01.2026** (`tests/tarkib.test.ts` pins the starred rows)
| | |
|---|---|
| Жисмоний шахс | **544 674*** |
| Штат бирликлари | 506 809,55 · банд 476 029,55 · расман бўш 30 780 |
| Таъминланиш (жисмоний ÷ штат) | **107,5 %** |
| Ўриндошлик (банд ÷ жисмоний) | **0,87** |
| Пенсия ёшида | **55 760*** (10,2 %) · яқин 55 129 → **5 йиллик хавф 20,4 %** |
| Декретда | 48 364 (8,9 % of head-count) |
| Аёл / эркак | 428 709 (78,7 %) / 115 965 |
| Фан доктори / номзоди | 417 / 1 310 |
| Қабул / бўшаган / соф | 29 880 / 24 851 / +5 029 |
| Малака тоифаси | олий 81 645 (15,0 %) · 1+2 84 286 (15,5 %) · **тоифасиз 378 743 (69,5 %)** |
| Стаж | 0–4: 190 597 · 5–9: 108 501 · 10–19: 123 887 · 20+: 121 689 |
| Ёш | <30: 63 370 · 30–39: 180 895 · 40–49: 160 123 · 50–59: 110 257 · 60+: 30 029 |
| **Врачлар** | жисмоний **75 252*** / штат 101 654,25 → **таъминланиш 74,0 %*** |
| Врач расман бўш | 12 123,25 ставка · **яширин бўшлиқ 14 279 ставка** |
| Врач пенсияда / яқин | 21 082 / 8 592 → 5 йиллик хавф 39,4 % of doctors |

**Регионал таъминланиш (tarkib, 01.01.2026)** — the honest best/worst pairs:
* Врач таъминоти: **Сирдарё 53,8 %** (worst) → **Андижон 91,3 %** (best);
  Тошкент вилояти 56,5 %, Жиззах 64,1 %.
* 5 йиллик пенсия хавфи: **Навоий 15,3 %** (best) → **Тошкент шаҳри 30,6 %** (worst).
* Ўриндошлик: Қашқадарё 0,68 → Тошкент шаҳри 1,11.
* Умумий таъминланиш: Тошкент шаҳри 76,1 % (the lower of the **two** regions below 100 % — the
  other is Тошкент вилояти 97,3 %, 45 077 ÷ 46 308,5; an earlier draft of this line said "only
  region below 100 %" and was wrong, which propagated into `10-route-tarkib.md`) →
  Қашқадарё 136,2 %.

**Мутахассисликлар, 01.01.2026** — largest national stavka gaps (штат − жисмоний):
Тез ёрдам врачи **4 094,5** (таъминланиш 63,3 %) · Оила врачи 2 632 (79,4 %) ·
Анестезиолог-реаниматолог 1 925,8 (60,5 %) · СЭО/ЖСХ/дезстанция врачлари 1 871,8
(74,0 %) · Акушер-гинеколог 1 135,3 (79,6 %) · Врач педиатр 1 010,3 (70,8 %) ·
Умумий амалиёт врачи 927,5 (76,3 %) · Врач неонатолог 675 (68,4 %).
Lowest coverage among specialties with ≥300 stavka: Гемодиализ врачи **35,3 %**,
Суд тиббий экспертиза врачи 36,5 %, Бош врач ўринбосари 36,6 %, Шошилинч тиббий
ёрдам врачи 36,8 %.

---

## 5. BENCHMARKS AVAILABLE

The point of this section: can the redesign put context next to every number?
Legend — **N** national average · **R** best/worst region · **T** previous
snapshot (time series) · **L** legal/normative target · **∅** nothing.

### 5.1 Where a real benchmark exists

| Metric | N | R | T | L | Notes |
|---|---|---|---|---|---|
| Уланиш % (region) | ✅ 66,9 % | ✅ 98,8 % / 20,6 % | ✅ manifest history | ✅ **100 % by 15.08.2026** (ministry letter 04.08.2026) | The only metric with a dated legal target |
| Уланмаган count | ✅ | ✅ | ✅ | ✅ (must reach 0) | |
| Тўлдирилиш % (region) | ✅ 48,87 % | ✅ 89,4 % / 21,0 % | ✅ completion manifest | ✅ **100 % by 15.09.2026** | |
| 0 %-даги ташкилотлар | ✅ 343 | ✅ 0 / 71 | ✅ | ✅ (must reach 0) | The honest headline — see §6.2 |
| Тўлдирилиш % (single org) | ✅ vs its region + national | ✅ | ⚠️ only if daily snapshots kept | ✅ | Per-org history is **not** stored — the manifest carries region aggregates only |
| Вакансия % | ✅ 3,64 % | ⚠️ only when a regional CSV is uploaded | ✅ kadrlar manifest | ∅ | |
| Пенсия хавфи % | ✅ 13,60 % | ⚠️ same | ✅ | ∅ | `riskRamp` deliberately uses the observed spread, so **the map key must print its endpoints** |
| Врач таъминоти % | ✅ 74,0 % | ✅ 53,8 % / 91,3 % | ∅ single snapshot | ⚠️ see §5.3 | |
| Таъминланиш % (all staff) | ✅ 107,5 % | ✅ 76,1 % / 136,2 % | ∅ | ∅ | >100 % is normal here, not an error |
| Ўриндошлик коэф. | ✅ 0,87 | ✅ 0,68 / 1,11 | ∅ | ⚠️ 1,0 is the natural reference line, not a legal one | |
| 5 йиллик пенсия хавфи (tarkib) | ✅ 20,4 % | ✅ 15,3 % / 30,6 % | ∅ | ∅ | |
| Мутахассислик таъминоти | ✅ per-specialty national | ✅ 14 region values per specialty | ∅ | ∅ | Also comparable against its own **group** («Врачлар жами» 74,0 %) |
| Туман таъминоти | ✅ vs its region and national | ✅ across 12–23 districts within a region | ∅ | ∅ | 213 district rows in total |
| Малака тоифаси | ✅ 69,5 % тоифасиз | ✅ per region | ∅ | ∅ | |
| Ёш/стаж тақсимоти | ✅ | ✅ per region | ⚠️ kadrlar bands only | ∅ | |

### 5.2 Time series — exactly what history exists

* **Уланиш:** `Manifest.snapshots[]` — full `totals` + `regions` per report date.
  The bundled 02.07.2026 point (66,9 %) is merged back in unless an upload
  covers that same date, because the pre-KV history was lost with the suspended
  Blob store. **In the repo as committed there is exactly one point** — a trend
  line only exists if the operator has uploaded more.
* **Тўлдирилиш:** `CompletionManifest.snapshots[]` — `overall` + `regions` per
  day. Same caveat: one seed point in the repo.
* **Кадрлар:** `KadrlarManifest.snapshots[]` — the whole `KadrlarStat` inline
  (a snapshot is ~15 rows), so a full multi-metric trend is possible **if** more
  than one CSV has been uploaded.
* **Таркиб / мутахассислик:** **single snapshot, no history, no mechanism for
  one.** Any "изменение / ўзгариш" arrow on these pages would be invented.
* Nothing anywhere stores per-organisation history. A "this org improved by
  12 pp" claim is not supportable today.

### 5.3 Normative targets — what is real and what is not

* **Real, documented:** connection 100 % by **15.08.2026**; data completion
  100 % by **15.09.2026**; regional cause-reports due **12.08.2026** (categories
  1–6). These come from the ministry letter of 04.08.2026 and are safe to put on
  screen as the target line.
* **Real by construction:** vacancy target 0; уланмаган target 0; 0 %-organisation
  count target 0.
* **NOT in this repo:** any WHO/JSST staffing norm, any per-10 000-population
  doctor norm, any establishment-vs-population standard, any qualification-share
  target, any pension-replacement target. The dashboard holds **no population
  denominators at all** — there is no way to compute per-10 000 anything from
  these files. If a spec wants «норма бўйича», that number has to be sourced and
  cited separately.
* «Таъминланиш 100 %» looks like a norm but is not one: it is штат ÷ штат, and
  the national figure is already 107,5 % because head-count exceeds established
  stavka. The meaningful reference for coverage is the **doctor** figure
  (74,0 %), and even there 100 % is an arithmetic ceiling, not a legal one.

### 5.4 Metrics with NO honest benchmark today

* Ўриндошлик (moonlighting) — no target; only the 1,0 reference line and the
  regional spread.
* Декрет share (8,9 %) — no target, no comparator, no time series.
* Фан доктори/номзоди counts — no target; regional spread is real but tiny and
  dominated by where the institutes physically are (Бухоро 93+355 vs Сирдарё
  2+3), so a ranking would mislead.
* `tulov` % from the registry — meaning is undocumented, coverage is 44 %, values
  are strings. Not benchmarkable; arguably not presentable.
* `orgType` codes 2/4/6 — no dictionary, so no segment comparison.
* Turnover (қабул/бўшаган) — the two datasets disagree on the reporting window
  (see §6.5), so no rate can be built without stating which window.

---

## 6. KNOWN DATA-QUALITY DEFECTS

### 6.1 Three different national head-counts — never mix them
| Source | Head-count | Why it differs |
|---|---|---|
| Кадрлар (ARGOS constructor, 06.08.2026) | **689 089** | Everything registered in HRM ARGOS |
| Таркиб (14 workbooks, 01.01.2026) | **544 674** | Only the 14 regional systems; republican institutes and the central apparatus are outside it, and it is 7 months older |
| Уланиш / Тўлдирилиш | 3 886 / 1 721 **organisations** | Different unit entirely |

Any layout that puts a tarkib number and a kadrlar number in the same row must
label the as-of date and the population, or it will read as a contradiction.

### 6.2 The average is a trap on completion
`overall.avg` is an **unweighted mean of organisations**, so a 12-person clinic
counts the same as a 2 000-bed hospital. The number that is not a trap is
**343 organisations at 0 %** — those have entered nothing at all. Jizzakh's
21,0 % is really "71 of 114 organisations have not started".

### 6.3 Region assignment on completion is a regex, not a field
`completionRegion()` classifies from the parent-org name, checking the
sanitary-epidemiological committee *first* (its Latin name also starts with the
ministry's), and only assigns a viloyat when the string contains
«управление здравоохранения / соғлиқни сақлаш бошқармаси». Anything unmatched
falls into «Республика марказлари». A renamed parent organisation upstream
silently re-buckets its children. Additionally, `«Туман/шаҳар даражаси»` in the
kadrlar feed is **not a level** — walked on 06.08.2026 it held one misclassified
republican eye hospital — and is folded into «Республика муассасалари».

### 6.4 The unconnected list is mostly empty where it matters most
`/ulanmaganlar` exists to hand a leader a director's name and a phone number.
Registry coverage by status:

| Status | Orgs | with `rahbar` | with `tel` | with `email` |
|---|---|---|---|---|
| Уланган | 2 599 | 2 538 (98 %) | 2 500 | 2 074 |
| **Уланмаган** | **1 012** | **58 (5,7 %)** | **58** | 33 |
| Ўчирилган | 275 | 187 | 187 | 133 |

The registry only really knows the organisations that already signed a contract.
**94 % of the unconnected list renders with a dash where the contact should be.**
Any redesign of that page must either caveat this or drop the columns.
Also: 211 STIRs are shared by more than one organisation row (max 26 rows on one
STIR), so the STIR join is many-to-one — a subdivision inherits its parent legal
entity's contact.

### 6.5 Columns that do not mean their header
* Workbook «кадрлар билан таъминланиш» divides by **occupied** stavka, not by
  штат. That is why `data/tarkib-*.json` was re-derived; never quote the source
  column.
* «Жами лавозимлар» summary row is broken in **every** regional workbook — it is
  excluded from `SpecData` and a test forbids its return. Totals must be built
  from the 6/7 category rows.
* `TarkibDistrict.r5` and `.vrachTaminl` are **already percentages** (15.3 means
  15,3 %), unlike every other share in the codebase which is 0..1. Easy to
  double-multiply.
* `TarkibGap.koef` is **0 on all 12 national gap rows** ("0 where not
  meaningful") while regional gap rows carry a real value. A national gaps table
  must hide that column.
* `KadrlarStat.stavka` is «иш ўринлари», not the workbooks' «штат бирлиги» —
  715 137 integer posts vs 506 809,55 fractional stavka. Different concepts.

### 6.6 Nulls and zeros
* `SpecVals[4..6]` (`pens`, `yaqin`, `dekret`) are **null** on 48 of 3 318
  regional rows and on 4 of 237 national rows — the таҳлил row failed validation
  for `Klinik diagnostika laboratoriya vrachi`, `Klinik–bioximiya vrachi`,
  `Jumladan SEO va JSX oliy maʼlumotli notibbiy mutaxassislari`,
  `Klinik laboratoriya laboranti`. 13 of 14 regions have 3–4 nulled rows.
  `specPensShare` / `specR5Share` correctly return `null`; the UI must render an
  em-dash, never 0.
* 14 specialty categories have `jismoniy = 0` nationally — a real "nobody in
  post" and a divide-by-zero source for coverage.
* **Тошкент шаҳри shows `qabul = boshagan = 4 038`** in the tarkib data, giving a
  net turnover of exactly 0. Identical hire/leave counts in one region and only
  there is almost certainly a source artefact — flag it, do not headline it.
* Three regions show negative net turnover (Сирдарё −212, Жиззах −186,
  Бухоро −60) — those are real and worth showing.
* `КadrlarSnapshot.regions` is `[]` in the committed seed → the regional map,
  board and table on `/pensiya` and `/vakansiya` fall back to an empty state.
  Any redesign mock that shows those maps populated is showing data that only
  exists after an operator upload.

### 6.7 Fragile plumbing worth knowing about
* The kadrlar CSV is read **positionally**; only a 16-column header check stands
  between a reordered export and plausible-but-wrong numbers in front of the
  Minister. The parser throws rather than guess.
* Snapshot dates come **from the file name** (`HRM_..._YYYY-MM-DD.csv`); a
  misnamed file silently dates itself today.
* Upstream writes `Farg‘оna viloyati` with a Cyrillic `о` (U+043E); the parser
  normalises homoglyphs, and a test pins the code point.
* `totals.percent` keeps ўчирилган in the denominator (ARGOS's own formula), so
  «уланиш даражаси» can never reach 100 % while terminated contracts exist. That
  matters directly against the 15.08.2026 100 % target — worth a footnote.
* Everything is `force-dynamic`; there is no ISR/caching layer, so page cost
  scales with KV reads, and the 654 KB / 381 KB seeds are shipped into the server
  bundle regardless.

---

## 7. METRICS WORTH SURFACING THAT NOTHING CURRENTLY SHOWS

All of these are computable **today** from the bundled data — no new source
needed. Ordered by how directly they answer "what must I order done".

1. **Zero-entry organisations, named.** 343 organisations have entered nothing.
   The dashboard shows the count and the regional average; it never shows the
   list. That list *is* the order list. (Data present: `CompletionOrg[]`.)
2. **The hidden doctor vacancy, per region.** `vrachHidden` exists and is used
   only in the national hero strip. Nationally 14 279 stavka are missing from the
   doctor establishment while being reported as neither filled nor vacant. A
   regional ranking of hidden gap would be the single most actionable doctor
   metric on the site.
3. **Specialty × region worst cells.** `SpecData` holds 237 × 14 coverage values
   and only a searchable explorer renders them. A "10 worst specialty–region
   pairs nationally" table is a direct order list (e.g. Гемодиализ 35,3 %,
   Суд-тиббий экспертиза 36,5 %).
4. **Qualification structure.** 69,5 % of the entire workforce holds **no
   category** (`toifa[2] = 378 743`). This is in the data, reconciles exactly,
   and appears nowhere as a headline.
5. **Тоифасиз share by region** — real spread, real lever (Фарғона has the most
   олий тоифа at 12 127; Сирдарё 1 670).
6. **Decree/maternity load.** 48 364 people (8,9 %) are on maternity leave —
   they are inside `jismoniy` and therefore inside every coverage figure. A
   coverage number net of декрет is a different, harder truth
   (`(jismoniy − dekret) / shtat`), and the fields are there.
7. **Tenure churn.** 190 597 staff (35 %) have under 5 years' tenure. Combined
   with 24 851 departures a year, this is the retention story the site does not
   tell.
8. **District-level worst list across all 14 regions.** 213 district rows exist
   with `shtat`, `jismoniy`, `pens`, `r5`, `vrachTaminl`, `sof`; they are only
   ever rendered inside one region's page. A national "20 worst districts" view
   is a pure re-sort of data already loaded.
9. **Doctor pension cliff.** Doctors' 5-year exposure is **39,4 %** (21 082 +
   8 592 of 75 252) versus 20,4 % for all staff — the sharpest number in the
   whole dataset and it is not on any page.
10. **Progress against the two dated targets.** The 15.08 / 15.09 deadlines exist
    and the trend manifests exist; nothing computes "at the current rate, region
    X arrives on date Y", or even days-remaining. That is the one forward-looking
    thing leadership actually asks for, and it needs no new data — only ≥2
    snapshots.
11. **Connection ≠ completion cross-view.** An organisation can be «уланган» and
    still at 0 % completion. The two datasets have **no join key** (STIR vs
    `institutionId`), so this can only be done at region level today — but at
    region level it is free, and the contrast (e.g. a region 86 % connected and
    21 % filled) is the sharpest possible framing of "connected but not working".
12. **Contract coverage.** 77 connected organisations have no contract number
    recorded; 1 265 rows have an empty `contract` field overall. Small, but it is
    a clean compliance list.
