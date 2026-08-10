# 10 — ROUTE `/vakansiya` — бўш иш ўринлари

Implementation spec. Branch `redesign/clarity`. Owner: **route-vakansiya**
(`app/vakansiya/page.tsx`; `components/vakansiya/**` all DELETE).

Governed by `docs/redesign/00-design-system.md` (the constitution) and
`docs/redesign/21-components.md` (the component contract). Where those state a value,
this document does not restate it — it states the props.

Grounded in `audit-route-vakansiya.md` (diagnosis), `audit-data.md` §1.4 / §4 / §5 / §6
(every figure quoted below), `audit-i18n.md` §5 (the glossary).

**Every figure in this document is from `data/seed-kadrlar.json`, 06.08.2026:**
штат 715 137 · ходимлар 689 089 · вакансия 26 048 (3,64 %) · қабул 64 467 ·
бўшаган 8 140 · пенсия ёшида ишлаётган 79 596 · шу йил етадиган 14 113 ·
**`regions: []`**.

---

## 1. THE JOB

**The decision this screen serves:** which regional health administration gets a
hiring order, and how large an order it is.

**The question it answers in three seconds:** *how many established posts is the state
paying for that nobody occupies, and where are they?*

Today the second half of that question has no answer in the committed data, and the
screen's job is to say so out loud rather than look complete. `KadrlarSnapshot.regions`
is `[]` in the seed (audit-data §1.4, §6.6); the regional cut exists only after an
operator uploads a CSV with regional rows. **This spec therefore specifies two states
for every band — POPULATED and NOT-YET — and the NOT-YET state is the one that ships
on the committed data.** A mock showing a filled map is showing data that does not exist.

The secondary job, named in the audit §1: leadership will be asked about 64 467
«қабул» against 8 140 «бўшаган». Those two numbers must be reachable on this screen,
in a table, with their caveat attached — and must never be headlined (audit §4.7,
severity blocking).

**What this screen is not.** It is not a turnover chart, not a staffing-norm
assessment (this repo holds no population denominators at all — audit-data §5.3), and
not a specialty view (kadrlar has no specialty grain; that is `/tarkib/mutaxassislik`).

---

## 2. WIREFRAME

### 2.1 Desktop — 1280 px viewport, 1240 px container, 12 columns / 24 px gap

Reading order is DOM order. `①…⑥` mark the six bands of the reading grammar (D6).
The right-hand column is the height budget at 1366 × 768, the reference laptop.

```
╔═══ NAVY CHROME (shell, not this route) ══════════════════════════════════════╗
║ ⬤ ВАЗИРЛИК · HRM ARGOS                        [ЎЗ|РУ]  [Юклаш]  [Чиқиш]     ║ 56
║   Уланиш · Тўлдирилиш · Ҳудудлар │ Таркиб · Бўш ўринлар · Пенсия             ║ 44
╚══════════════════════════════════════════════════════════════════════════════╝
  ┌─ 1240 ─────────────────────────────────────────────────────────────────────┐
① │ Қайси ҳудудлар иш ўринларини тўлдира олмаяпти?           h1 · PT Serif 28  │ 96
  │ 06.08.2026 ҳолатига · АРГОС расмий статистикаси · 715 137 иш ўрни ·        │
  │ 689 089 ходим  [Захира нусха]                  micro · ink-2 · alarm badge │
  ├────────────────────────────────────────────────────────────────────────────┤ 48
② │ 715 137 иш ўрнидан 26 048 таси бўш — штатнинг 3,6% қисми;                  │
  │ қайси ҳудудда экани номаълум.                            PT Serif 28 · ≤68ch│200
  │                                                                            │
  │ 26 048                                                    Plex Mono 44 ⟵ ★ │
  │ 715 137 иш ўрнидан                                        label · ink-2    │
  │                                                                            │
  │ ┌──────────────────────────────────────────────────────────────────────┃   │
  │ │████████████████████████████████████████████████████████████████████▏ ┃   │
  │ │  ╷    ╷    ┃    ╷    ╷    ┃    ╷    ╷    ┃    ╷    ╷    ╷    ╷    ╷  ┃   │
  │ └──────────────────────────────────────────────────────────────────────┃   │
  │  0        25%           50%           75%                        100% ┘    │
  │  банд 689 089 · бўш 26 048                                    96,4% (label)│
  ├────────────────────────────────────────────────────────────────────────────┤ 48
③ │ Пенсия ёшидаги ва шу     Ҳисобот даврида        Ҳудудий кесим юкланган     │120
  │ йил унга етадиганлар     ишдан бўшаганлар       ҳудудлар          (label)  │
  │ 93 709                   8 140                  0 / 14        (Plex 24 ×3) │
  │ 689 089 ходимнинг        689 089 ходимнинг      жами 14 ҳудуд     (micro)  │
  │ 13,6% қисми —            1,2% қисми            │ мақсад 14 / 14  (chip)    │
  │ 79 596 + 14 113                                                            │
  │ ─────────────────────────────────────────────────────────────────────────  │
  │ Манба ва усул: АРГОС расмий статистикаси, 06.08.2026 ҳолатига. Бўшлик      │ 72
  │ даражаси = бўш ўринлар ÷ иш ўринлари, банд ўринларга эмас.     body · ink-2│
  ├────────────────────────────────────────────────────────────────────────────┤ 48
④ │ ҚАЕРДА — бўшлик даражаси, энг юқоридан              h2 · section · PT Serif│
  │ Чизғич — банд иш ўринлари; фоиз — бўш улуши                  hint · micro  │
  │ ┌──────────────────────── NOT-YET (ships today) ───────────────────────────┐│
  │ │                                                                          ││420
  │ │   Ҳудудлар кесими ҳали юкланмаган: 26 048 бўш иш ўрнининг қайси          ││
  │ │   ҳудудда экани кўрсатилмайди.                                           ││
  │ │                             [Ҳудудий кесимни юклаш ›]                    ││
  │ └──────────────────────────────────────────────────────────────────────────┘│
  ├────────────────────────────────────────────────────────────────────────────┤ 48
⑤ │ ТАФСИЛОТ                                                                   │
  │ ┌── Ҳудудлар бўйича иш ўринлари ва бўшлик ───────── [Excel'га юклаш] ──────┐│
  │ │ [Ҳудуд номи бўйича қидириш… (мас. Сирдарё)]                              ││
  │ │ Ҳудуд    Иш ўринлари  Банд    Бўш   Бўшлик   Ишга қабул  Ишдан бўшаган   ││ var
  │ │             иш ўрни  иш ўрни иш ўрни даражаси  нафар        нафар         ││
  │ │ ⟨14–17 қатор — фақат ҳудудий кесим юкланганда⟩                           ││
  │ │ РЕСПУБЛИКА  715 137  689 089  26 048   3,6%     64 467        8 140       ││
  │ └──────────────────────────────────────────────────────────────────────────┘│
  │ Манба ва усул: … · «Республика муассасалари» — … · ҳудудлар йиғиндиси …    │ 72
  │ ┌── Бу маълумот нимани кўрсатмайди ────────────────────────────────────────┐│
  │ │ · Аҳоли сони йўқ — 10 000 аҳолига норма ҳисобланмайди.                   ││120
  │ │ · «Ишга қабул» АРГОСга дастлабки киритишни ҳам ўз ичига олади.           ││
  │ │ · Ҳисобот даври манбада кўрсатилмаган.                                   ││
  │ │ · Бўш ўрин мутахассислик кесимида берилмайди.                            ││
  │ └──────────────────────────────────────────────────────────────────────────┘│
  ├────────────────────────────────────────────────────────────────────────────┤ 48
⑥ │ ТОПШИРИҚ                                                     h2 · section  │180
  │ 26 048 бўш иш ўрни республика бўйича қайд этилган; ҳудудий тақсимоти       │
  │ юкланмаган. Ҳудудий кесим АРГОСдан юклансин.                               │
  │ Бўш иш ўринлари бўйича ҳужжатлаштирилган муддат йўқ; кўрсаткич 0 га        │
  │ интилиши керак.                                                            │
  │ [Excel'га юклаш]   Пенсия ёши бўйича кесим ›   Штат ва кадрлар таркиби ›   │
  └────────────────────────────────────────────────────────────────────────────┘
╔══════════════════════════════════════════════════════════════════════════════╗
║ NAVY  Соғлиқни сақлаш вазирлиги · Манба: ARGOS HRM · Харита: geoBoundaries    ║ 64
║       (CC BY 4.0) · Ҳолат: 06.08.2026                                         ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

**Band ④ in the POPULATED state** (only after an operator uploads a regional CSV).
`mapBelow` is **true** — the observed vacancy spread is far under 15 pp, so the list is
first and full-width and the map sits under it (D8, §4 «Вакансия даражаси» = relative
regime). No regional figures are drawn here because none exist in the repo; `⟨…⟩` marks
the shape, not data:

```
④ │ ҚАЕРДА — бўшлик даражаси, энг юқоридан                                     │
  │ Чизғич — банд иш ўринлари; фоиз — бўш улуши                                │
  │ ┌──────────────────────────────────────────────────────────────────────────┐│
  │ │ ▌1 ⟨Ҳудуд⟩      ┌──────────────────────┃  ⟨X,X%⟩  ⟨N⟩ бўш ўрин         › ││
  │ │ ▌               │██████████████████████┃                                 ││ ~40
  │ │ ▌2 ⟨Ҳудуд⟩      ┌──────────────────────┃  ⟨X,X%⟩  ⟨N⟩ бўш ўрин         › ││ px
  │ │ ▌               │█████████████████████▏┃                                 ││ per
  │ │  … all rows visible, no inner scroller, no pagination …                  ││ row
  │ │ 15 ⟨Республика муассасалари⟩  ← offMap: «Ҳудуд эмас — марказий муассаса» ││
  │ └──────────────────────────────────────────────────────────────────────────┘│
  │ ┌──────────────────── RegionMap, height 420 ───────────────────────────────┐│
  │ │            [choropleth · 5 classes · 1 px edge stroke]                   ││420
  │ │ Бўшлик даражаси, %  ▤▤▤▤▤  ⟨lo⟩ … ⟨hi⟩ · Шкала нисбий · ╲ маълумот йўқ   ││
  │ └──────────────────────────────────────────────────────────────────────────┘│
```

**What draws the eye, step by step.**

| Step | Object | Why it wins the eye there |
|---|---|---|
| ① | The `<h1>` question in PT Serif 28 | Only serif on the top 96 px; it is a question, so it is read, not scanned. |
| ② | The finding sentence, then **26 048** | The sentence is the widest dark mass; the 44 px Plex Mono numeral is the only isolate ★ on the page (D2: exactly one). |
| ② | The `xl` Штат чизғичи | The one full-width horizontal object; the unpainted right end **is** the vacancy (D4). |
| ③ | Three 24 px figures on one baseline | Equal weight, equal size — they are supporting facts, not a KPI row; nothing here is boxed. |
| ④ | The empty-state sentence / the rank-1 row | Rank 1 is at the top-left of a bordered panel with a 2 px alarm left rule. |
| ⑤ | The table's first data row | Default sort is worst-first, so the worst row is adjacent to the caption. |
| ⑥ | The order sentence | Last block, recency slot (D7, att-17). |

### 2.2 Mobile — 390 px viewport, single column, 16 px gutters

```
╔══════════════════════════════╗
║ ⬤ HRM ARGOS      [ЎЗ|РУ] [⏻]║  shell: the nav WRAPS to 2–3
╟──────────────────────────────╢  rows of 32 px. It never scrolls
║ ▉Уланиш▉ Уланмаганлар        ║  sideways, never collapses to a
║ Динамика  Тўлдирилиш         ║  hamburger, and is NOT sticky
║ ──────────────────────────   ║  below 1024 px. Chrome here is
║ Кадрлар алмашинуви           ║  ≈ 168 px, not 100 px — every
║ Бўш ўринлар  Штат ва кадрлар ║  fold budget below counts it.
╚══════════════════════════════╝  Owner: 10-route-shell.md §2.2
 ┌────────────────────────────┐
①│ Қайси ҳудудлар иш          │  h1 wraps to 3 lines at 28 px
 │ ўринларини тўлдира         │
 │ олмаяпти?                  │
 │ 06.08.2026 ҳолатига ·      │  stamp wraps; seed badge on its own line
 │ АРГОС расмий статистикаси  │
 │ [Захира нусха]             │
 ├────────────────────────────┤
②│ 715 137 иш ўрнидан 26 048  │
 │ таси бўш — штатнинг 3,6%   │
 │ қисми; қайси ҳудудда экани │
 │ номаълум.                  │
 │                            │
 │ 26 048                     │  figure-xl stays 44 px — «26 048» is
 │ 715 137 иш ўрнидан         │  6 glyphs ≈ 165 px, fits 358 px of column
 │ ┌────────────────────────┃ │
 │ │███████████████████████▏┃ │  xl rule: track full width, 40 px tall,
 │ └────────────────────────┃ │  scale labels 0/25/50/75/100% kept
 │ 0    25%   50%   75% 100%  │
 │ банд 689 089 · бўш 26 048  │
 │                     96,4%  │
 ├────────────────────────────┤
③│ Пенсия ёшидаги ва шу йил   │  Facts STACK, 24 px apart, each keeps
 │ унга етадиганлар           │  its basis line and its chip.
 │ 93 709                     │  1 px edge/30 hairline between them.
 │ 689 089 ходимнинг 13,6%    │
 │ қисми — 79 596 + 14 113    │
 │ ────────────────────────── │
 │ Ҳисобот даврида ишдан      │
 │ бўшаганлар                 │
 │ 8 140                      │
 │ 689 089 ходимнинг 1,2%     │
 │ ────────────────────────── │
 │ Ҳудудий кесим юкланган     │
 │ ҳудудлар                   │
 │ 0 / 14                     │
 │ жами 14 ҳудуд              │
 │ │ мақсад 14 / 14           │
 │ Манба ва усул: …           │
 ├────────────────────────────┤
④│ ҚАЕРДА — бўшлик даражаси   │  NOT-YET: EmptyState, minHeight 320
 │ ┌────────────────────────┐ │  POPULATED: list first (all rows),
 │ │ Ҳудудлар кесими ҳали   │ │  then map at height 320.
 │ │ юкланмаган…            │ │  The map is NEVER above the list.
 │ │ [Ҳудудий кесимни юклаш]│ │
 │ └────────────────────────┘ │
 ├────────────────────────────┤
⑤│ ТАФСИЛОТ                   │
 │ ┌──────────────────────┐ → │  7 columns, horizontal scroll inside
 │ │Ҳудуд│Иш ўр.│Банд│Бўш │   │  the panel, «Ҳудуд» frozen left on a
 │ └──────────────────────┘   │  white ground. NO column is dropped.
 │ Манба ва усул: …           │
 │ Бу маълумот нимани …       │
 ├────────────────────────────┤
⑥│ ТОПШИРИҚ                   │
 │ 26 048 бўш иш ўрни …       │
 │ [Excel'га юклаш]           │  Buttons full width, 44 px tall,
 │ Пенсия ёши бўйича кесим ›  │  stacked 8 px apart.
 │ Штат ва кадрлар таркиби ›  │
 └────────────────────────────┘
```

---

## 3. BAND-BY-BAND SPEC

`page.tsx` is a **Server Component** (`export const dynamic = "force-dynamic"` stays).
It reads:

```tsx
const S    = await getS();
const lang = await getLang();
const { snapshot, isSeed } = await getLatestKadrlar();   // isSeed MUST be destructured
const history = await getKadrlarHistory();               // for the one comparator
const m = vacancyMetrics(snapshot.overall);              // FROZEN module, do not touch
```

`vacancyMetrics` is frozen (§5.2 of the contract) and already carries both guards that
must survive: `rate = vacant / stavka` clamped to `[0,1]`, and `stavka > 0` before any
division.

### Band 0 — Сарлавҳа

| | |
|---|---|
| Primitive | `PageHead` |
| Props | `title={S.vakansiya.h1}` · `sources={[stamp]}` |
| `stamp` | `{ asOf: S.ui.asOf(fmtDate(snapshot.date)), source: S.vakansiya.sourceShort, population: S.vakansiya.population(fmtInt(m.stavka), fmtInt(m.filled)), seed: isSeed, seedLabel: S.ui.seed, seedHint: S.ui.seedHint }` |
| Values | `snapshot.date` = `"2026-08-06"` → «06.08.2026 ҳолатига». `population` → «715 137 иш ўрни · 689 089 ходим». |
| Copy | h1: «Қайси ҳудудлар иш ўринларини тўлдира олмаяпти?» |
| Benchmark | none — Band 0 carries no figure. |
| Empty behaviour | `isSeed` false ⇒ no badge, nothing else changes. `snapshot` is never null (`lib/data.ts` never throws). |

**This route mixes exactly one dataset.** No tarkib figure, no completion figure, no
connection figure appears anywhere on this screen — so floor 27 (three national
head-counts never in one row) is satisfied by construction, and there is exactly one
`SourceStamp`.

### Band 1 — Хулоса

| | |
|---|---|
| Primitive | `Verdict` inside `Band id="xulosa"` |
| `sentence` | branch, see §4 |
| `figure` | `fmtInt(m.vacant)` → **«26 048»** — the count, because a percentage is a statistic and a count is a problem someone must solve (audit §5.1). This is the route's **only** `figure-xl`. |
| `denominator` | `S.vakansiya.ofPosts(fmtInt(m.stavka))` → «715 137 иш ўрнидан» |
| `rule` | `{ shtat: m.stavka, band: m.filled, targetMet: m.vacant === 0, valueText: fmtPct(1 - m.rate, 1), countsText: \`${S.vakansiya.occupied} ${fmtInt(m.filled)} · ${S.vakansiya.vacant} ${fmtInt(m.vacant)}\`, alt: S.ui.rule.alt(fmtInt(m.stavka), fmtInt(m.filled), fmtPct(1 - m.rate, 1), fmtInt(m.vacant), fmtPct(m.rate, 1)) }` |
| Rendered rule | track = 715 137 posts; fill = 689 089 (96,4 %); **the unpainted 3,6 % is the vacancy** (D4). 100 % rule in 2 px ink is the target «100% банд». |
| `benchmark` | present **only** when `history.length ≥ 2`: `{ label: S.vakansiya.benchPrev(fmtDate(prev.date)), delta: isNearlyUnchanged(pp) ? S.vakansiya.benchUnchanged : \`${fmtPp(pp, 1)} ${S.ui.units.pp}\`, state: "neutral" }` where `pp = (rate − prevRate) × 100`, `prev` = the newest entry whose `date !== snapshot.date`. Otherwise **omitted** — never invented. |
| Empty behaviour | `m.stavka === 0` ⇒ `rule.band = null` (whole track hatched), `valueText = "—"`, `figure` still prints `fmtInt(m.vacant)`. Cannot happen on real data; the guard survives from `vacancyMetrics`. |

Band 1 contains no panel, no link, no control, no second figure — grouped by whitespace.

### Band 2 — Уч далил

`FactRow` with a three-tuple. Facts 1 and 2 are fixed; fact 3 branches on
`snapshot.regions.length`.

**Fact 1 — the pressure that will widen the hole.**

| | |
|---|---|
| `label` | «Пенсия ёшидаги ва шу йил унга етадиганлар» |
| `value` | `fmtInt(s.pensionWorking + s.reaching)` = **93 709** |
| `basis` | `S.vakansiya.factPensionBasis(fmtInt(s.total), fmtPct((s.pensionWorking + s.reaching) / s.total, 1), fmtInt(s.pensionWorking), fmtInt(s.reaching))` → «689 089 ходимнинг 13,6% қисми — 79 596 + 14 113» |
| `benchmark` | none. No target, no prior period, no rank exists for this in the committed data; ship without rather than invent (§ Band 2, num-tradeoff-6). |
| Why here | Same row, same snapshot, same date. 26 048 posts are empty **today**; 93 709 people can leave within the year. `audit-vakansiya §7.6` names this join as the site's biggest unused fact. |

**Fact 2 — the only trustworthy movement figure.**

| | |
|---|---|
| `label` | «Ҳисобот даврида ишдан бўшаганлар» |
| `value` | `fmtInt(m.dismissed)` = **8 140** |
| `basis` | `S.vakansiya.factDismissedBasis(fmtInt(m.filled), fmtPct(m.dismissed / m.filled, 1))` → «689 089 ходимнинг 1,2% қисми» |
| `benchmark` | none. |
| Why here and not `accepted` | `accepted` is inflated by bulk onboarding into ARGOS (`app/vakansiya/page.tsx:85-89`, verified 06.08.2026); `dismissed` is not (audit §7.7). 64 467 is **never** given a Band-2 slot — it lives in the table with its caveat directly beneath (audit §4.7 blocking). |

**Fact 3a — NOT-YET branch (`regions.length === 0`; this is what ships).**

| | |
|---|---|
| `label` | «Ҳудудий кесим юкланган ҳудудлар» |
| `value` | `fmtPctOf(snapshot.regions.filter(isGeographicRegion).length, 14)` → denominator < 20, so the formatter prints **«0 / 14»** and suppresses the percentage (num-12). |
| `basis` | «жами 14 ҳудуд» |
| `benchmark` | `{ label: S.vakansiya.factLoadedTarget, state: "below" }` → «мақсад 14 / 14» — a target the data itself defines, permitted by floor 23. |

**Fact 3b — POPULATED branch.**

| | |
|---|---|
| `label` | «Энг юқори бўшлик даражаси» |
| `value` | `fmtPct(worst.rate, 1)` |
| `basis` | `S.vakansiya.factWorstBasis(regionLabel(worst.name, lang), fmtInt(worst.vacant))` → «⟨Ҳудуд⟩ — ⟨N⟩ бўш ўрин» |
| `benchmark` | `{ label: S.vakansiya.factWorstBench(fmtPct(m.rate, 0)), state: "neutral" }` → «республика 4%» — a chip, so 0 decimals (00 §5) |
| `worst` | the geographic region with the highest `vacancyMetrics(r).rate`; non-geographic rows are excluded from this fact for the same reason they are excluded from the map (audit §5.6). |

**Directly beneath the `FactRow`, still inside Band 2:** `<Note variant="source">` with
`items = [S.vakansiya.srcMethod(fmtDate(snapshot.date)), S.vakansiya.srcUnit]`. This is
the caveat that qualifies the figures in Bands 1–2, sitting against them, not in a
footer (D7). It carries the denominator claim that audit §5.2 requires on screen: the
rate is `bўш ÷ иш ўринлари`, **not** `бўш ÷ банд`.

### Band 3 — Қаерда

Wrapper: `WhereBand` with `id="qaerda"`, `title={S.vakansiya.whereTitle}`,
`hint={S.vakansiya.whereHint}`, `mapBelow={true}`.

`mapBelow` is computed — `spreadPp(values) < 15` — and for this metric it is always
true on real data: the national rate is 3,64 % and the regional spread is a few
percentage points (audit-data §4, §5.1). Write it as the computation, not as `true`.

**NOT-YET state (ships today):**

```tsx
<WhereBand
  id="qaerda"
  title={S.vakansiya.whereTitle}
  hint={S.vakansiya.whereHint}
  list={
    <EmptyState
      kind="not-yet"
      message={S.vakansiya.noRegions(fmtInt(m.vacant))}
      action={{ label: S.vakansiya.noRegionsAction, href: "/admin" }}
      minHeight={420}
    />
  }
/>
```

No `map` prop. `minHeight={420}` reserves exactly the height the map would have taken,
so the page does not reflow when the data arrives and the print/no-JS capture is stable
(floor 18, CLS 0.0). At `< sm` the reserved height is 320.

**POPULATED state:**

```tsx
const geo    = snapshot.regions.filter((r) => isGeographicRegion(r.name));
const ranked = [...snapshot.regions]
  .map((r) => ({ r, v: vacancyMetrics(r) }))
  .sort((a, b) => b.v.rate - a.v.rate);            // worst = highest vacancy first
const worstGeoNames = new Set(
  [...geo].map((r) => ({ r, v: vacancyMetrics(r) }))
          .sort((a, b) => b.v.rate - a.v.rate)
          .slice(0, 3).map(({ r }) => r.name),
);

// The relative ramp is computed ONCE, over the geographic rows the map draws, and is
// the source of both the polygon classes and the two numbers RampKey prints.
const ramp = relativeRamp(
  ranked.filter(({ r }) => isGeographicRegion(r.name) && r.stavka > 0)
        .map(({ v }) => v.rate));

const items: RankedItem[] = ranked.map(({ r, v }) => ({
  name: r.name,
  label: regionLabel(r.name, lang),
  href: `/tarkib/${regionSlug(r.name)}`,
  value: v.rate,
  valueText: r.stavka > 0 ? fmtPct(v.rate, 1) : "—",
  countText: S.vakansiya.rankCount(fmtInt(v.vacant)),      // «⟨N⟩ бўш ўрин»
  rule: r.stavka > 0 ? { shtat: v.stavka, band: v.filled } : null,   // no benchmark at 100 %
  flag: worstGeoNames.has(r.name),
  offMap: !isGeographicRegion(r.name),
}));
```

| Decision | Value and reason |
|---|---|
| Bar geometry | `rule`, **not** `value` + `axisMax`. The row draws an `md` Штат чизғичи of that region's own establishment; the vacancy is the unpainted tail. This is the only encoding on the page that needs no relative-scale note, so the relative disclosure lives in exactly **one** place — the map's `RampKey` (audit §5.7 requires "in one place"). It also kills the old defect where bars were normalised to the worst region and a full bar never meant full (`VakansiyaBoard.tsx:73-76`). |
| Consequence, disclosed | Fill differences between regions are ~1–3 % of track width, i.e. visually small. That is the truth: no region is dramatically worse. The ranking order and the printed numbers carry the decision; `hint` says «Чизғич — банд иш ўринлари; фоиз — бўш улуши» so the bar and the percentage are never confused. |
| `flag` | The worst **three geographic** regions only. A non-geographic row may sort to the top of the list, but it never carries the alarm rule and never enters the order sentence — an order goes to a place. This preserves audit §5.6 without dropping the row. |
| `offMap` | `Республика муассасалари` stays in the list, marked, with `offMapHint={S.kadrlar.republicShort}`. Its full definition is under the table (audit §5.8). |
| `href` | `/tarkib/${regionSlug(name)}` — the only per-region workforce page in the product. There is no `/vakansiya/[region]`; the old code was right that vacancy is one number per region. The destination's different snapshot date is disclosed at the affordance, in Band 5's link hint («штат ва туман кесими, 01.01.2026»). See §11. |
| `axisMax` / `axisNote` | not passed — rows use `rule` geometry, so `axisMax` stays at its default and no note is required. |

Map:

```tsx
<RegionMap
  metric="vakansiya"                       // relative regime, frozen in lib/scales.ts
  data={geo.map((r) => {
    const v = vacancyMetrics(r);
    return {
      name: r.name,
      value: r.stavka > 0 ? v.rate : null,       // null ⇒ hatched polygon, never 0
      lines: [
        `${S.vakansiya.col.rate}: ${fmtPct(v.rate, 1)}`,
        `${S.vakansiya.col.vacant}: ${fmtInt(v.vacant)}`,
      ],
    };
  })}
  hrefBase="/tarkib/"
  metricLabel={S.vakansiya.mapMetric}
  breakLabels={[]}                        // relative regime ⇒ breaksOf() is []
  endpoints={[fmtPct(ramp.min, 1), fmtPct(ramp.max, 1)]}   // REQUIRED when relative:
                                          // RampKey prints these two numbers + «Шкала нисбий»
  ariaLabel={S.map.ariaVacancy}
  describedById="qaerda-list"
  height={420}
/>
```

Both tooltip lines exist in the ranked list (`valueText`, `countText`) — no figure lives
only in a hover. Percentages are 1 decimal **everywhere on this route**, including the
tooltip; the old map printed `fmtPct(share)` with 0 decimals 8 px from a 1-decimal list
(audit §4.11).

### Band 4 — Тафсилот

One `Panel` containing one `DataTable`, then the panel's `note`, then the limits block.
The table is the primary data object of the page and gets the full 12 columns of width
(§6 of the constitution).

```tsx
<Panel
  title={S.vakansiya.tableTitle}
  titleAs="h3"
  note={<Note variant="source" items={sourceItems} />}
>
  <DataTable
    id="hududlar-jadvali"
    caption={S.vakansiya.tableCaption}
    columns={[
      { key: "region",   header: S.vakansiya.col.region,    align: "start", sortable: true },
      { key: "posts",    header: S.vakansiya.col.posts,     unit: S.ui.units.posts },
      { key: "occupied", header: S.vakansiya.col.occupied,  unit: S.ui.units.posts },
      { key: "vacant",   header: S.vakansiya.col.vacant,    unit: S.ui.units.posts },
      { key: "rate",     header: S.vakansiya.col.rate,      unit: "%",
        hint: S.vakansiya.colHint.rate },
      { key: "accepted", header: S.vakansiya.col.accepted,  unit: S.ui.units.people,
        hint: S.vakansiya.colHint.accepted },
      { key: "dismissed",header: S.vakansiya.col.dismissed, unit: S.ui.units.people,
        hint: S.vakansiya.colHint.dismissed },
    ]}
    rows={rows}
    total={totalRow}
    defaultSort={{ column: 4, direction: "desc" }}
    density="regular"
    filter={{ placeholder: S.vakansiya.search, empty: S.ui.table.filterEmpty }}
    export={exportSpec}
  />
</Panel>
```

Row construction:

```tsx
const rows: DataRow[] = ranked.map(({ r, v }) => ({
  key: r.name,
  cells: [
    cellLink(regionLabel(r.name, lang), `/tarkib/${regionSlug(r.name)}`),
    cellNum(r.stavka,   fmtInt(r.stavka)),
    cellNum(r.total,    fmtInt(r.total)),
    cellNum(r.vacant,   fmtInt(r.vacant)),
    r.stavka > 0 ? cellNum(v.rate, fmtPct(v.rate, 1)) : cellNone(),
    cellNum(r.accepted, fmtInt(r.accepted),  { tone: "ink-2" }),
    cellNum(r.dismissed,fmtInt(r.dismissed), { tone: "ink-2" }),
  ],
}));

// STORED national row — never a client re-sum (constitution §6).
const o = snapshot.overall;
const totalRow: TotalRow = {
  label: S.ui.units.republic,          // «РЕСПУБЛИКА» — column 0 (manifest §3.4)
  // SIX cells for SEVEN columns: `label` is column 0 (21-components §1.22).
  cells: [ /* columns 1..6, from `o` and `m`, in header order */ ],
};
```

| Rule | Value |
|---|---|
| `ruleColumn` | **not passed.** The audit's cut list is explicit: the bar inside the rate cell was a fourth encoding of one variable (§6, `VakansiyaTable.tsx:221-226`). The rule lives in Band 1 and Band 3 only. |
| Default sort | column 4 (`rate`), `desc` — worst-first on the metric named in the `<h1>` (floor: num-17). |
| `flag` on rows | **none.** The worst three are marked once, in the ranked list; the ≤3 alarm marks per viewport rule is then satisfied without arithmetic. |
| Dropped columns | none, at any width. The old table hid `stavka`/`accepted`/`dismissed` behind `md:`/`lg:` while exporting all eight — on-screen truth ≠ exported truth (audit §4.6). |
| Pagination / inner scroller | none. 14–17 rows. |
| `cellNone()` | rendered `—` with an `sr-only` «маълумот йўқ», sorts last in both directions. Used when `stavka === 0`. |
| Empty behaviour | `regions.length === 0` ⇒ **the whole `Panel` is not rendered.** The national figures are already stated in Bands 1–2; a one-row table repeating them is the KPI-row defect in table clothing. Band 4 then contains only the limits block. |

`sourceItems` (a `Note variant="source"`, directly beneath the panel, `body`/`ink-2`):

1. `S.vakansiya.srcMethod(fmtDate(snapshot.date))`
2. `S.vakansiya.srcUnit`
3. `S.kadrlar.republicNote` — only when a non-geographic row is present
4. `S.vakansiya.srcReconcile(fmtInt(Math.abs(diff)))` — only when
   `diff = sum(regions[].vacant) − overall.vacant` is non-zero. This is the parts-to-whole
   check audit §7.4 asks for; it is computed, not asserted.

Closing the band: `<Note variant="limits" title={S.vakansiya.limitsTitle} items={[…4]}/>`
— exactly the four items in the wireframe, each naming the consequence for the reading.

### Band 5 — Топшириқ

```tsx
<OrderBand
  id="topshiriq"
  title={S.vakansiya.orderTitle}
  order={orderText}
  export={exportSpec}
  links={links}
/>
```

| | NOT-YET | POPULATED |
|---|---|---|
| `orderText` | `S.vakansiya.orderNoRegions(fmtInt(m.vacant))` + `S.vakansiya.orderNoDeadline` | `S.vakansiya.orderWorst(n1, v1, n2, v2, n3, v3)` + `S.vakansiya.orderNoDeadline`, names from `worstGeoNames` in rank order with `fmtInt(vacant)` each |
| `deadline` | **omitted** | **omitted** |
| `export` | `exportSpec` with one row (`РЕСПУБЛИКА`) | `exportSpec` with every visible row + the total |
| `links` | `[pension, tarkib, admin]` | `[pension, tarkib]` |

`deadline` is omitted in both states, deliberately. The two documented dated targets
(100 % уланиш by 15.08.2026, 100 % тўлдирилиш by 15.09.2026) belong to other datasets;
this repo holds **no** dated target for vacancy (audit-data §5.3). `orderNoDeadline`
says that in words instead of drawing a fabricated line.

`exportSpec`:

```ts
{
  filename: `HRM_bosh_ish_orinlari_${snapshot.date}`,   // ASCII filename
  sheet: S.vakansiya.sheet,
  columns: [7 headers, identical to the on-screen ones, in the same order],
  rows: [...visible rows as raw numbers..., totalRow],
  widths: [34, 14, 14, 12, 12, 16, 16],
  label: S.ui.export.label,
}
```

Region names go through `regionLabel(name, lang)`; the canonical Cyrillic key is never
exported (audit §5.10). Numbers stay numbers so Excel can sum them.

---

## 4. THE CONCLUSION LINE

Computed, never hand-written (D5). Two templates in `lib/i18n/uz.ts`, selected by the
data, plus one comparator chip.

### Branch C — `snapshot.regions.length === 0` (true for the committed seed)

> **«715 137 иш ўрнидан 26 048 таси бўш — штатнинг 3,6% қисми; қайси ҳудудда экани номаълум.»**

> RU: **«Из 715 137 рабочих мест 26 048 вакантны — 3,6% штата; в каких регионах — неизвестно.»**

13 words. Every figure is `data/seed-kadrlar.json` as committed: `stavka` 715 137,
`vacant` 26 048, `vacant/stavka` = 3,64 % → `fmtPct(…, 1)` = «3,6%». The second clause is
not decoration: it is the finding. The screen's own limitation is the most
decision-relevant fact it has today, and it is what Band 5 orders fixed.

### Branch A — `snapshot.regions.length ≥ 1`

> **«715 137 иш ўрнидан 26 048 таси бўш — штатнинг 3,6% қисми; энг юқори улуш: ⟨Ҳудуд⟩ — ⟨X,X%⟩.»**

> RU: **«Из 715 137 рабочих мест 26 048 вакантны — 3,6% штата; наибольшая доля: ⟨Регион⟩ — ⟨X,X%⟩.»**

`⟨Ҳудуд⟩` = `regionLabel(worst.name, lang)` where `worst` is the highest-rate
**geographic** region; `⟨X,X%⟩` = `fmtPct(worst.rate, 1)`. The region name is never
suffixed (no «…да») — Uzbek locative suffixing of an arbitrary data string is a
grammatical trap («Тошкент шаҳри» → «шаҳрида»), so the template uses a colon.

### Signatures

```ts
finding:      (posts: string, vacant: string, rate: string) => string,
findingWorst: (posts: string, vacant: string, rate: string,
               region: string, regionRate: string) => string,
```

All arguments arrive **pre-formatted** from `lib/format.ts` (the audit-i18n §1.6 rule:
strings when they carry locale formatting).

### Branching thresholds

| Condition | Sentence | Chip (`Verdict.benchmark`) |
|---|---|---|
| `regions.length === 0` | `finding(...)` | prior-snapshot chip if `history.length ≥ 2`, else **none** |
| `regions.length ≥ 1` | `findingWorst(...)` | same rule |
| `history.length ≥ 2` and `\|pp\| > 0,5` | — | `benchPrev(date)` + `fmtPp(pp,1) + " " + S.ui.units.pp` |
| `history.length ≥ 2` and `\|pp\| ≤ 0,5` (`isNearlyUnchanged`) | — | `benchPrev(date)` + `benchUnchanged`, **no arrow, no sign glyph** |
| `history.length < 2` (true today) | — | chip omitted entirely |

`pp = (m.rate − vacancyMetrics(prev.overall).rate) × 100`, `prev` = newest history entry
with `date !== snapshot.date`. Change between two percentages is stated in **фоиз пункти**,
never `%` (num-19; and never «фоиз банди», which collides with «банд» = occupied).

The 100 % marker on the `xl` rule is the standing target-by-construction (0 vacancies)
drawn on the instrument; it is not the comparator chip. There is at most one chip.

---

## 5. COPY TABLE

Namespaced per the contract. `lib/i18n/uz.ts` is the source of truth; `ru.ts` must
mirror the shape exactly. **All of `vakansiya.*` is rewritten**: the old namespace is
deleted, not amended. `NEW` = key does not exist today; `REPL` = replaces an existing key
whose text changes; `KEEP` = unchanged text.

Terminology decisions applied throughout (audit-i18n §5): one word for a vacant post —
**бўш** / **бўш ўрин**; one word for an occupied post — **банд** (never «тўлдирилган»,
which collides with data-completeness on `/toldirilish`); one word for the establishment
unit on this route — **иш ўрни** (integer posts, `KadrlarStat.stavka`), explicitly *not*
«штат бирлиги», which is the fractional unit on `/tarkib` (audit-data §6.5); **фоиз
пункти**, never «фоиз банди»; **АРГОС расмий статистикаси**, never «статистика
конструктори».

### 5.1 `vakansiya.*`

| # | Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|---|
| 1 | `navTitle` REPL | Бўш иш ўринлари | Вакантные места | Nav item (shell) |
| 2 | `h1` REPL | Қайси ҳудудлар иш ўринларини тўлдира олмаяпти? | Какие регионы не могут заполнить рабочие места? | Band 0 `<h1>`, `<title>` |
| 3 | `sourceShort` NEW | АРГОС расмий статистикаси | Официальная статистика АРГОС | Band 0 stamp |
| 4 | `population(posts, staff)` NEW | `${posts} иш ўрни · ${staff} ходим` | `${posts} рабочих мест · ${staff} работников` | Band 0 stamp |
| 5 | `finding(posts, vacant, rate)` NEW | `${posts} иш ўрнидан ${vacant} таси бўш — штатнинг ${rate} қисми; қайси ҳудудда экани номаълум.` | `Из ${posts} рабочих мест ${vacant} вакантны — ${rate} штата; в каких регионах — неизвестно.` | Band 1 sentence |
| 6 | `findingWorst(posts, vacant, rate, region, regionRate)` NEW | `${posts} иш ўрнидан ${vacant} таси бўш — штатнинг ${rate} қисми; энг юқори улуш: ${region} — ${regionRate}.` | `Из ${posts} рабочих мест ${vacant} вакантны — ${rate} штата; наибольшая доля: ${region} — ${regionRate}.` | Band 1 sentence |
| 7 | `ofPosts(n)` NEW | `${n} иш ўрнидан` | `из ${n} рабочих мест` | `Figure.denominator` |
| 8 | `occupied` NEW | банд | занято | Rule `countsText`, table header |
| 9 | `vacant` REPL | бўш | вакантно | Rule `countsText` |
| 10 | `ruleTarget` **CUT** | — | — | Was `benchmarkLabel` on the xl rule. No marker is drawn at 100 % (00 §3): the 100 % rule is the marker, and `targetMet` turns it `--color-target` when `m.vacant === 0`. |
| 11 | `benchPrev(date)` NEW | `${date} ҳисоботига нисбатан` | `к отчёту от ${date}` | Band 1 chip |
| 12 | `benchUnchanged` NEW | деярли ўзгармаган (0,5 фоиз пунктидан кам) | почти без изменений (менее 0,5 процентного пункта) | Band 1 chip |
| 13 | `factPension` NEW | Пенсия ёшидаги ва шу йил унга етадиганлар | В пенсионном возрасте и достигающие его в этом году | Band 2 fact 1 label |
| 14 | `factPensionBasis(total, pct, working, reaching)` NEW | `${total} ходимнинг ${pct} қисми — ${working} + ${reaching}` | `${pct} от ${total} работников — ${working} + ${reaching}` | Band 2 fact 1 basis |
| 15 | `factDismissed` NEW | Ҳисобот даврида ишдан бўшаганлар | Уволено за отчётный период | Band 2 fact 2 label |
| 16 | `factDismissedBasis(total, pct)` NEW | `${total} ходимнинг ${pct} қисми` | `${pct} от ${total} работников` | Band 2 fact 2 basis |
| 17 | `factLoaded` NEW | Ҳудудий кесим юкланган ҳудудлар | Регионы с загруженным разрезом | Band 2 fact 3a label |
| 18 | `factLoadedBasis` NEW | жами 14 ҳудуд | всего 14 регионов | Band 2 fact 3a basis |
| 19 | `factLoadedTarget` NEW | мақсад 14 / 14 | цель 14 / 14 | Band 2 fact 3a chip |
| 20 | `factWorst` NEW | Энг юқори бўшлик даражаси | Наибольший уровень вакантности | Band 2 fact 3b label |
| 21 | `factWorstBasis(region, vacant)` NEW | `${region} — ${vacant} бўш ўрин` | `${region} — ${vacant} вакантных мест` | Band 2 fact 3b basis |
| 22 | `factWorstBench(rate)` NEW | `республика ${rate}` | `по республике ${rate}` | Band 2 fact 3b chip |
| 23 | `whereTitle` REPL | ҚАЕРДА — бўшлик даражаси, энг юқоридан | ГДЕ — уровень вакантности, от наибольшего | Band 3 `<h2>` |
| 24 | `whereHint` REPL | Чизғич — банд иш ўринлари; фоиз — бўш улуши | Линейка — занятые места; процент — доля вакантных | Band 3 hint |
| 25 | `mapMetric` REPL | Бўшлик даражаси, % | Уровень вакантности, % | `RampKey.metricLabel` |
| 26 | `rankCount(vacant)` NEW | `${vacant} бўш ўрин` | `${vacant} вакантных мест` | `RankedItem.countText` |
| 27 | `noRegions(vacant)` REPL | `Ҳудудлар кесими ҳали юкланмаган: ${vacant} бўш иш ўрнининг қайси ҳудудда экани кўрсатилмайди.` | `Разрез по регионам ещё не загружен: в каких регионах ${vacant} вакантных мест — не показано.` | Band 3 `EmptyState.message` |
| 28 | `noRegionsAction` NEW | Ҳудудий кесимни юклаш | Загрузить разрез по регионам | `EmptyState.action.label` → `/admin` |
| 29 | `tableTitle` REPL | Ҳудудлар бўйича иш ўринлари ва бўшлик | Рабочие места и вакантность по регионам | Band 4 `Panel.title` |
| 30 | `tableCaption` NEW | Ҳудудлар бўйича иш ўринлари, банд ва бўш ўринлар | Рабочие места, занятые и вакантные по регионам | `<caption>` (the component appends row count + sort) |
| 31 | `col.region` KEEP | Ҳудуд | Регион | Table header |
| 32 | `col.posts` REPL | Иш ўринлари | Рабочие места | Table header |
| 33 | `col.occupied` REPL | Банд | Занято | Table header |
| 34 | `col.vacant` KEEP | Бўш | Вакантно | Table header |
| 35 | `col.rate` REPL | Бўшлик даражаси | Уровень вакантности | Table header, map tooltip |
| 36 | `col.accepted` REPL | Ишга қабул қилинган | Принято на работу | Table header |
| 37 | `col.dismissed` REPL | Ишдан бўшаган | Уволено | Table header |
| 38 | `colHint.rate` NEW | бўш ўринлар ÷ иш ўринлари | вакантные места ÷ рабочие места | Header `title` |
| 39 | `colHint.accepted` NEW | АРГОСга дастлабки киритиш ҳам шу устунда | сюда попадает и первичный ввод в АРГОС | Header `title` |
| 40 | `colHint.dismissed` NEW | ҳисобот даври манбада кўрсатилмаган | отчётный период в источнике не указан | Header `title` |
| 41 | `search` REPL | Ҳудуд номи бўйича қидириш… (мас. Сирдарё) | Поиск по названию региона… (напр. Сырдарья) | Table filter placeholder |
| 42 | `sheet` REPL | Бўш иш ўринлари | Вакантные места | xlsx sheet name |
| 43 | `srcMethod(date)` REPL | `Манба: АРГОС расмий статистикаси, ${date} ҳолатига. Бўшлик даражаси = бўш ўринлар ÷ иш ўринлари, банд ўринларга эмас.` | `Источник: официальная статистика АРГОС, на ${date}. Уровень вакантности = вакантные ÷ рабочие места, а не ÷ занятые.` | Band 2 note, Band 4 note |
| 44 | `srcUnit` NEW | Иш ўрни — бутун сон. Бу «Кадрлар таркиби» саҳифасидаги каср штат бирлигидан бошқа ўлчов. | Рабочее место — целое число. Это иная единица, чем дробная штатная единица на странице «Кадровый состав». | Band 2 note, Band 4 note |
| 45 | `srcReconcile(diff)` NEW | `Ҳудудлар йиғиндиси республика қаторидан ${diff} иш ўрнига фарқ қилади.` | `Сумма по регионам отличается от строки «Республика» на ${diff} рабочих мест.` | Band 4 note, conditional |
| 46 | `limitsTitle` NEW | Бу маълумот нимани кўрсатмайди | Чего эти данные не показывают | Band 4 limits block |
| 47 | `limitPopulation` NEW | Аҳоли сони йўқ — 10 000 аҳолига норма ҳисобланмайди, «етарлими» саволига жавоб берилмайди. | Численности населения нет — норматив на 10 000 населения не считается, ответа «достаточно ли» нет. | Limits item 1 |
| 48 | `limitAccepted` NEW | «Ишга қабул» сони АРГОСга дастлабки киритишни ҳам ўз ичига олади; уни ишга олиш кўрсаткичи сифатида ўқиб бўлмайди. | Число «принято» включает первичный ввод в АРГОС; читать его как показатель найма нельзя. | Limits item 2 |
| 49 | `limitPeriod` NEW | Ҳисобот даври манбада кўрсатилмаган: қабул ва бўшаган сонлари қайси ойларни қамраганини айтолмаймиз. | Отчётный период в источнике не указан: какие месяцы охватывают «принято» и «уволено» — неизвестно. | Limits item 3 |
| 50 | `limitSpecialty` NEW | Бўш ўрин мутахассислик кесимида берилмайди — қайси лавозим бўшлиги бу маълумотдан кўринмайди. | Вакансии не даны в разрезе специальностей — какие именно должности пусты, здесь не видно. | Limits item 4 |
| 51 | `orderTitle` NEW | ТОПШИРИҚ | ПОРУЧЕНИЕ | Band 5 `<h2>` |
| 52 | `orderNoRegions(vacant)` NEW | `Республика бўйича ${vacant} бўш иш ўрни қайд этилган, ҳудудий тақсимоти юкланмаган. Ҳудудий кесим АРГОСдан юклансин.` | `По республике учтено ${vacant} вакантных мест, разрез по регионам не загружен. Загрузить региональный разрез из АРГОС.` | Band 5 order |
| 53 | `orderWorst(r1, v1, r2, v2, r3, v3)` NEW | `Бўшлик даражаси энг юқори учта ҳудуд — ${r1} (${v1} бўш ўрин), ${r2} (${v2}), ${r3} (${v3}) — тўлдириш режасини топширсин.` | `Три региона с наибольшей вакантностью — ${r1} (${v1} вакансий), ${r2} (${v2}), ${r3} (${v3}) — представят план заполнения.` | Band 5 order |
| 54 | `orderNoDeadline` NEW | Бўш иш ўринлари бўйича ҳужжатлаштирилган муддат йўқ; кўрсаткич 0 га интилиши керак. | Документированного срока по вакансиям нет; показатель должен стремиться к 0. | Band 5, second sentence |
| 55 | `linkPension` NEW | Пенсия ёши бўйича кесим | Разрез по пенсионному возрасту | Band 5 link → `/pensiya` |
| 56 | `linkPensionHint` NEW | шу ҳисоботдаги 93 709 нафар | 93 709 человек в этом же отчёте | Band 5 link hint |
| 57 | `linkTarkib` NEW | Штат ва кадрлар таркиби | Штат и кадровый состав | Band 5 link → `/tarkib` |
| 58 | `linkTarkibHint` NEW | мутахассислик ва туман кесими, 01.01.2026 ҳолатига | разрез по специальностям и районам, на 01.01.2026 | Band 5 link hint |
| 59 | `linkAdmin` NEW | Маълумот юклаш | Загрузка данных | Band 5 link → `/admin`, NOT-YET only |
| 60 | `linkAdminHint` NEW | ҳудудий CSV юкланса, харита ва рейтинг очилади | после загрузки регионального CSV появятся карта и рейтинг | Band 5 link hint |

### 5.2 Keys requested outside this namespace

| Key | Uzbek Cyrillic | Russian | Note |
|---|---|---|---|
| `kadrlar.republicNote` REPL | Республика муассасалари — вилоятга бириктирилмаган марказий ташкилотлар: илмий-текшириш институтлари, республика шифохоналари, вазирлик аппарати. Ҳудуд бўлмагани учун харитада кўрсатилмайди. | Республиканские учреждения — центральные организации вне областей: НИИ, республиканские больницы, аппарат министерства. Не регион, поэтому на карте не показаны. | Shortened from ~40 to 17 words to clear the 25-word build gate; the definition itself survives (audit §5.8). Shared with `/pensiya`. |
| `kadrlar.republicShort` NEW | Ҳудуд эмас — марказий тобе муассасалар | Не регион — центральные учреждения | `RankedList.offMapHint` |
| `ui.table.republic` NEW | РЕСПУБЛИКА | РЕСПУБЛИКА | `TotalRow.label`; the glossary reserves «ЖАМИ» for subtotals and «РЕСПУБЛИКА» for the national row. If `foundation-i18n` places it elsewhere, this route follows. |

### 5.3 `ui.*` consumed unchanged

`ui.asOf(date)` · `ui.seed` · `ui.rule.alt(...)` · `ui.units.posts` · `ui.units.people` ·
`ui.units.pp` · `ui.export.label` · `ui.note.source` · `ui.note.limits` ·
`ui.table.rows/sortedBy/asc/desc/sortBy/worst/noData/searchLabel/filterEmpty` ·
`ui.map.hint/loading/noData/relativeScale` · `ui.empty.notYet`.
`map.ariaVacancy` («Ўзбекистон ҳудудлари бўйича бўшлик даражаси харитаси») is reused as-is.

### 5.4 Deleted keys

`heroEyebrow`, `heroTail`, `stavkaHint`, `filled`, `filledHint`, `vacantHint`, `rate`,
`rateHint`, `ringCaption`, `mapTitle`, `mapHint`, `mapKey`, `rankingTitle`, `rankingHint`,
`count`, `empty`, `col.n`, `export`, `subtitle`, `title`, `noRegionsHint`.
Reasons: the ring is gone (§7), `mapKey` is now `RampKey`'s job, `count`/`empty`/`export`
are `ui.table.*`/`ui.export.*`, `col.n` is gone with the rank column, `vacantHint`/`rate`/
`rateHint` were never rendered at all (audit §4.15), and `mapHint` promised a click-through
that did not exist (audit §4.12).

---

## 6. INTERACTION

### 6.1 Focus order (Tab from the top of `<main>`)

1. Band 3 — `EmptyState` action «Ҳудудий кесимни юклаш» (NOT-YET) **or** ranked-list rows
   1…N in visual rank order (POPULATED). Each row is one `<a>` covering the whole row.
2. Band 4 — the filter `<input>`.
3. Band 4 — the seven sortable column-header `<button>`s, left to right.
4. Band 4 — the region link in each body row, top to bottom in the current sort order.
5. Band 4 — the table's `ExportButton` (`variant="quiet"`), if the toolbar renders one.
6. Band 5 — `ExportButton` (`variant="primary"`).
7. Band 5 — the 2–3 drilldown links, in DOM order.

Bands 0, 1 and 2 contain **no focusable element**. The map is `role="img"` and is not a
tab stop; the ranked list beside it is the keyboard path (a11y-15, floor 8). Nothing lands
under the sticky chrome (`scroll-margin-top: 7rem`, global).

### 6.2 Pointer and hover

| Trigger | Effect | Duration |
|---|---|---|
| Hover/focus a ranked-list row | row background → `--color-paper`; `useRegionHover().setActive(name)` | 120 ms ease-out |
| Hover a map polygon | polygon gains a 2 px `--color-ink` outline; the paired list row highlights | 120 ms |
| Hover/focus a list row | the paired polygon gains the same 2 px outline (two-way linkage — an existing behaviour that must survive) | 120 ms |
| Hover a table row | background → `--color-paper` | 120 ms |
| Map tooltip | `confine: true`, `enterable: true`, dismissed with `Escape` (`hideTip`) | — |
| `:focus-visible` | 2 px `--color-blue` ring, 2 px offset | instant |

Nothing else moves. No entrance choreography, no count-up, no orbiting border, no
pulsing dot (D11 — all three existed on this route).

### 6.3 Click targets and URLs

| Object | URL | Note |
|---|---|---|
| Ranked-list row | `/tarkib/<slug>` | `slug = regionSlug(canonicalName)`; the display label is never a key |
| Map polygon | `/tarkib/<slug>` | `hrefBase="/tarkib/"`; same target as the row |
| Table region cell | `/tarkib/<slug>` | same |
| Band 3 empty-state action | `/admin` | the action that makes the missing data appear |
| Band 5 links | `/pensiya`, `/tarkib`, `/admin` | ≤ 4 links; each carries a hint clause |

Non-geographic rows (`offMap`) link to `/tarkib/<slug>` only when
`isGeographicRegion(name)`; otherwise the row renders without a link and shows
`offMapHint`.

### 6.4 Sorting

Default: column 4 «Бўшлик даражаси», `desc` — worst first. Every numeric column is
sortable; the region column sorts alphabetically by the **displayed** label. Sortable
headers are `<button>`s inside `<th>`; `aria-sort` is set on the sorted column only, with
a visible ▲/▼. `cellNone()` sorts last in both directions. The `<caption>` states the
applied sort, so a screenshot of a re-sorted table is self-describing.

### 6.5 Filtering and expansion

Client-side filter over the region column, matching both the canonical name and the
displayed label (so «Сирдарё» and «Сырдарья» both hit). Empty result → `ui.table.filterEmpty`.
**No collapse** — the table has 14–17 rows, far under the 25-row threshold, so it is always
fully rendered; pagination would guarantee an incomplete paste into a report.

### 6.6 Export

`ExportButton` dynamically imports `xlsx`. One spec, used by both the table toolbar and
Band 5, so on-screen truth and exported truth are the same seven columns in the same order
plus the stored `РЕСПУБЛИКА` row. Filename `HRM_bosh_ish_orinlari_2026-08-06.xlsx`.

### 6.7 Language switch

`LangSwitch` writes the cookie in a Server Function and calls `router.refresh()`; the
server tree re-renders, so every string prop of `RegionMap`/`RankedList`/`DataTable`
arrives already translated and ECharts redraws with the new labels (audit §5.12). Region
names come from `regionLabel(name, lang)`; organisation and specialty names are never
translated; canonical keys never move.

---

## 7. WHAT WAS CUT AND WHY

### 7.1 The audit's protection list, item by item

| # | Must survive | Where it lives now |
|---|---|---|
| 1 | 26 048 as a **count**, not only as 3,6 % | Band 1 `Figure size="xl"` — the route's single 44 px numeral |
| 2 | The denominator 715 137 beside the headline, and the explicit statement that the rate is `vacant ÷ stavka` | `Figure.denominator` «715 137 иш ўрнидан»; `srcMethod` note in Band 2 **and** Band 4; `colHint.rate` |
| 3 | Named source + snapshot date | `PageHead` stamp: «06.08.2026 ҳолатига · АРГОС расмий статистикаси» |
| 4 | Filled 689 089 and the fill share, correctly captioned | Rule `countsText` «банд 689 089 · бўш 26 048» + `valueText` «96,4%»; the caption is now the word «банд» in `label` type, not a 0,62 rem uppercase eyebrow |
| 5 | Per-region rate, worst-first, with the absolute vacant count beside it | `RankedList` `valueText` + `countText`, all rows visible |
| 6 | Geographic-only rule for map and ranking | `mapData` filtered by `isGeographicRegion`; `flag` and the Band-5 order computed over geographic rows only; non-geographic rows stay in the list marked `offMap` |
| 7 | Relative-scale disclosure | `RampKey` with `regime="relative"`, both endpoints and «Шкала нисбий» — in exactly one place, because the list uses rule geometry and needs no second scale note |
| 8 | Non-geographic rows visible with their explanation | `offMap` row + `offMapHint`; full `kadrlar.republicNote` under the table |
| 9 | Raw `accepted`/`dismissed` columns, deliberately not charted | Table columns 6 and 7, with `colHint` and two limits items. No chart exists |
| 10 | Excel export of the full regional cut | `ExportSpec`, seven columns + stored total, `regionLabel` for names |
| 11 | Region search and sort toggle | `DataTable.filter` + sortable headers with `aria-sort` |
| 12 | Full UZ/RU parity incl. chart redraw on switch | §6.7 |
| 13 | The `stavka = 0` guard and the `Math.min(1, …)` clamp | `vacancyMetrics` is frozen; `stavka === 0` ⇒ `rule.band = null` (hatched), `valueText "—"`, `cellNone()` |
| 14 | `prefers-reduced-motion` honoured | Global rule; this route has nothing to suppress |

Nothing on the list was lost. Two items changed **form**:

- **#4** the fill share is no longer a 208 px ring; it is the `valueText` of the Band-1
  rule and the unpainted tail of the same rule. The misreading risk the ring's caption
  was guarding is gone with the ring.
- **#6** the ranking now *includes* non-geographic rows (the contract requires it,
  D8/`RankedList`), but they can never be flagged as one of the worst three and can never
  appear in an order sentence — which is what the original geographic-only rule was
  protecting.

### 7.2 Cut, with the reason

| Cut | Reason |
|---|---|
| The 4-tile KPI row (`page.tsx:38-66`) | Three of four tiles repeated the hero verbatim (audit §4.1). Replaced by three facts that are each new information. |
| The 208 px `ReadinessRing` | `1 − rate`, always green at 96 %, never varies; 208 px and the page's worst misreading risk to restate one number twice (audit §4.3, §6). |
| The green gradient on the vacancy count | The same fact was green in the hero and red in the tile 30 px below (audit §4.2, blocking). Colour now carries one meaning; the figure is ink. |
| The rate bar inside the table's rate cell | Fourth encoding of one variable (audit §6). `ruleColumn` is not passed. |
| The map's hardcoded `RAMP` and `riskColor` | Two colour systems for one dataset. Both are gone; class assignment is `classOf("vakansiya", …)` from `lib/scales.ts`. |
| The duplicate scale label (`mapKey` prose **and** `visualMap.text`) | Two labels 8 px apart for one scale (audit §4.11). `visualMap` no longer exists; `RampKey` is the single key. |
| `border-live`, the aurora, the 46 px grid, `AnimatedNumber`, `Reveal` | D11 and the delete list. The page rendered «0» in the largest type for 1,2 s of every visit. |
| The `mapHint` «Ҳудуд устига босиб, батафсил кўринг» | It promised a click-through that did not exist (audit §4.12, blocking). Polygons and rows now really navigate, so the promise is not needed as a caption. |
| The rank `№` column and `col.n` | Row order plus the caption's stated sort carry it; the export loses one non-data column. Accepted loss, recorded here. |
| `max-h-[420px]` on the ranking and `max-h-[70vh]` on the table | Inner scrollers hide rows from a screenshot (audit §4.11 of the overview; `ex-tradeoff-5`). |
| `hidden md:/sm:/lg:table-cell` on four data columns | On-screen truth ≠ exported truth (audit §4.6). No column is dropped at any width. |
| The one-row national table in the NOT-YET state | It would restate Bands 1–2 in table clothing. |

### 7.3 Foundation requests (`components/ui/*` — not editable by this route)

| Primitive | Prop needed | Why a local adaptation is not enough | Exact TypeScript |
|---|---|---|---|
| `ShtatRule` / `Verdict` | The `xl` rule must not render its own value block at `figure-xl` when `Verdict` already renders `<Figure size="xl">` | Otherwise the route paints **two** 44 px numerals (26 048 and 96,4 %), breaking D2 and quality-floor "exactly one `figure-xl` per route". Cannot be fixed at the call site: the value block is inside the primitive. Affects every route that passes both `figure` and `rule` (tarkib, pensiya, overview). | **GRANTED, and simpler than proposed — no prop.** `00 §3` now states it as a rule of the instrument: at `xl` the rule **never** draws a value block, because the `xl` rule always lives inside `Verdict` and `Verdict`'s `<Figure size="xl">` is the value block. `valueText` stays required at `xl` and feeds the `title` attribute and the sr-only sentence. A boolean would have made the correct behaviour opt-in; this makes it unconditional. |
| `RankedList` | Confirmation that a row with `offMap: true` renders without an `<a>` when the route passes no reachable target | The contract types `href` as required; a non-geographic group has no `/tarkib/` page. | `RankedItem.href?: string; // absent => the row renders as a non-interactive <li> and must set offMap` |

The first is resolved in the design system and needs no fallback. Until the second lands, the route
gives `offMap` rows `href="/tarkib"` (the national page) rather than a broken slug.

---

## 8. DATA-QUALITY DISCLOSURE

What this screen must admit about its own numbers, and the exact slot for each admission.

| # | The admission | Exact location | Source |
|---|---|---|---|
| 1 | **The regional cut is missing.** 26 048 vacancies exist nationally and the screen cannot say where. | Band 1 sentence (second clause), Band 2 fact 3a «0 / 14», Band 3 `EmptyState`, Band 5 order | `regions: []` in the seed; audit-data §1.4, §6.6 |
| 2 | **These may be sample figures.** | Band 0 `SeedBadge` «Захира нусха» in `--color-alarm`, driven by the `isSeed` flag the current page discards (audit §4.13) | `getLatestKadrlar().isSeed` |
| 3 | **The rate's denominator is the establishment, not the filled posts.** 26 048 ÷ 715 137 = 3,64 %; ÷ 689 089 would give 3,78 % and read identically. | `srcMethod` note in Band 2 **and** beneath the table; `colHint.rate` | `lib/vakansiya-metrics.ts:22-29` |
| 4 | **«Иш ўрни» here is not «штат бирлиги» on `/tarkib`.** 715 137 integer posts vs 506 809,55 fractional stavka — different concepts, different dates, different populations. | `srcUnit` note in Band 2 and Band 4; the Band-5 link hint dates the `/tarkib` destination | audit-data §6.5, §6.1 |
| 5 | **«Ишга қабул» is contaminated.** It includes bulk first-entry into ARGOS, so 64 467 is not a hiring figure. | `colHint.accepted` on the header; `limitAccepted` in the limits block; the number is never headlined | `app/vakansiya/page.tsx:85-89`, verified 06.08.2026 |
| 6 | **The reporting window is undocumented.** Neither «қабул» nor «бўшаган» states which months it covers, so no turnover *rate* is built from them. | `colHint.dismissed`; `limitPeriod` | audit-data §5.4 |
| 7 | **The parts may not sum to the whole.** | `srcReconcile(diff)`, rendered only when `Σ regions[].vacant ≠ overall.vacant`, with the difference printed | audit §7.4 |
| 8 | **«Республика муассасалари» is not a place.** It is on no map and takes no order, but it is large and stays visible. | `offMapHint` on the row; full `republicNote` beneath the table | audit §5.8; audit-data §6.3 |
| 9 | **The map's colour scale is relative.** With a spread of a few pp, a fitted ramp makes small differences look categorical. | `RampKey` prints both observed endpoints and «Шкала нисбий»; the map sits **below** the list | D8; audit §5.7 |
| 10 | **There is no dated target for vacancy.** | `orderNoDeadline` in Band 5; `OrderBand.deadline` omitted | audit-data §5.3 |

### Numbers this screen needs and does not have — stated, never invented

- **A staffing norm.** No population denominators exist anywhere in this repo, so
  «10 000 аҳолига норма», any WHO/JSST standard, and any per-capita comparison are
  impossible. `limitPopulation` says so; nothing on screen implies an adequacy judgement.
- **A vacancy trend.** `getKadrlarHistory()` returns exactly one point in the repo as
  committed. The Band-1 comparator chip therefore does not render, rather than rendering
  a zero delta or a fabricated direction. It appears automatically at the second upload.
- **A per-specialty vacancy.** `KadrlarStat` has no specialty grain. `limitSpecialty`
  says so and Band 5 links to `/tarkib` where specialty coverage does exist — at a
  different date, which the link hint states.
- **A per-organisation vacancy.** Not in this dataset at any date.
- **`net = accepted − dismissed` (+56 327).** Computed by the frozen module and
  deliberately **not rendered**: its numerator is contaminated (admission 5), so a "net
  gain" headline would be a false claim. Recorded here so the omission is a decision, not
  an oversight.

---

## 9. RESPONSIVE AND PRINT

### 9.1 What changes below `lg` (1024 px)

- `FactRow` goes 3 → 1 column, facts stacked 24 px apart with a 1 px `--color-edge/30`
  hairline between; every fact keeps its basis line and its chip.
- `WhereBand` is already stacked (`mapBelow` is true at every width for this metric).
- Map height 420 → **320** below `sm`.
- Panel padding 24 → 16 px below `sm`.

### 9.2 What changes at 390 px

- The `<h1>` wraps to three lines; the stamp wraps and the seed badge takes its own line.
- `figure-xl` stays **44 px**: «26 048» is six glyphs plus a U+00A0, ≈ 165 px in Plex Mono
  600 at 44 px, inside a 358 px column. No new type step is introduced for mobile.
- The `xl` rule keeps its full scale labels `0 / 25% / 50% / 75% / 100%`; the value block
  sits above the track.
- The table scrolls horizontally **inside its own panel**, «Ҳудуд» frozen left on a
  `--color-panel` ground. **No column is dropped.** The page body never scrolls sideways.
- Band 5 buttons and links become full-width, ≥ 44 px tall, 8 px apart.
- Everything except the table reflows to 320 px with no horizontal page scroll.

### 9.3 Print / screenshot

A leader screenshots a band and pastes it into a Word memo, or prints the page for the
minister's folder. Therefore:

- **Header and footer print** (they carry the ministry name, «Манба: ARGOS HRM» and the
  **geoBoundaries CC BY 4.0** credit, which is a licence obligation). Only `nav` and
  `.no-print` are hidden.
- Every panel gets `break-inside: avoid`, so the table never splits mid-row across a page
  and the limits block never splits from the table.
- Ground goes white; the light canvas already matches paper, so nothing inverts and no
  ink-heavy fill is printed.
- **The greyscale test:** the ramp is monotonic in luminance and vacancy is unpainted, so
  a black-and-white print loses no fact. There is no red/green pair anywhere on this route.
- **The JavaScript-disabled test:** Bands 0, 1, 2, the limits block and Band 5 are pure
  server HTML at their true values. The table renders its rows server-side (sorting and
  filtering are the only client behaviours); the map's container renders at its exact
  420 px with the empty bordered box, never a spinner or a collapsed div.

**What a pasted screenshot must show, at minimum:** the question, the date, the seed badge
if any, the figure with its denominator, and — for a band cut out of the middle of the
page — its own source note, because every panel carries one.

---

## 10. ACCEPTANCE CHECKS

Run against the built page. Each is decidable from a screenshot, a keyboard, or a grep.

1. Exactly **one** 44 px numeral exists on the route, it is «26 048», and it answers the
   `<h1>`.
2. The `<h1>` is a question, is unique across all routes, and is not the string the active
   nav item shows.
3. Band 0 shows «06.08.2026 ҳолатига», the named source, and the population line; with
   `isSeed` true it also shows «Захира нусха» in `--color-alarm`.
4. The Band-1 sentence is produced by `S.vakansiya.finding*`, not by a literal — grep the
   route for Cyrillic string literals and find none.
5. The Band-1 sentence is ≤ 20 words and every figure in it matches
   `data/seed-kadrlar.json` (715 137 · 26 048 · 3,6 %).
6. Every percentage on screen shows its denominator inside the same component
   (`Figure.denominator`, `Fact.basis`, the table's count columns).
7. The `xl` rule's fill is 96,4 % of the track; the vacancy is **unpainted**; there is no
   second colour, no ring and no donut anywhere on the page.
8. Band 2 has exactly three facts, no cards, no borders, no accent dots, and no figure
   already stated in Band 1.
9. `64 467` appears **only** in the table, with a column hint and a limits item; it appears
   in no figure slot and no chart.
10. With the committed seed, Band 3 renders an `EmptyState kind="not-yet"` of 420 px
    reserved height containing the count 26 048 and an action linking to `/admin` — and
    no map, no zero-filled ranking.
11. With a regional CSV uploaded: all rows are visible (no inner scroller, no pagination),
    the map sits **below** the list, and the `RampKey` prints both observed endpoints plus
    «Шкала нисбий».
12. At most three alarm marks are visible in any one viewport, and they are the worst-three
    left rules in the ranked list — each accompanied by an `sr-only` word.
13. The table has a `<caption>` naming the rows, the row count and the applied sort, and
    `scope` on every header cell.
14. No data column is hidden at 1280, 1024, 768 or 390 px; the exported xlsx has exactly
    the same seven columns in the same order, plus the stored `РЕСПУБЛИКА` row.
15. Default sort is worst-first on «Бўшлик даражаси»; sortable headers are `<button>`s with
    `aria-sort` on the sorted column only and a visible arrow.
16. A `stavka = 0` row renders `—` with an `sr-only` «маълумот йўқ», never `0` and never a
    dropped row; it sorts last in both directions.
17. Tabbing reaches every ranked-list row and every table row link in visual order; nothing
    is focusable only by hover; the map is not a tab stop and the list beside it carries the
    same values in the same order.
18. The map tooltip is dismissible with `Escape`, is hoverable, and contains no figure that
    is absent from the ranked list; its percentages carry one decimal, matching the list.
19. Every panel carries its own «Манба ва усул» note **inside or directly beneath it**; no
    caveat lives only in the footer, a tooltip or an image.
20. Band 4 closes with «Бу маълумот нимани кўрсатмайди» containing exactly four items, each
    naming a consequence for the reading.
21. Band 5 is the last block, names counts and units, carries the export, carries no
    fabricated deadline, and states that no dated target exists.
22. Six seconds after load with no input, nothing on the screen is moving; with
    `prefers-reduced-motion: reduce` nothing changes, because nothing loops.
23. Screenshot with JavaScript disabled: complete and correct — every figure at its true
    value, the map box at its full reserved height, no blank region.
24. Greyscale conversion loses no fact; the printed page keeps the header, the footer and
    the geoBoundaries CC BY 4.0 credit.
25. `npm test` green (including the new `tests/i18n.test.ts` key-set parity), `next build`
    green, and no `.toFixed`/`.toLocaleString`/`String(n)` on any rendered value in
    `app/vakansiya/`.
