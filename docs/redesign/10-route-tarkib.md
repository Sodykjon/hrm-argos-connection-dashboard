# 10 — ROUTE SPEC: `/tarkib`, `/tarkib/[region]`, `/tarkib/mutaxassislik`

Branch `redesign/clarity`. Owner: **route-tarkib**.
Governed by `docs/redesign/00-design-system.md` (the constitution) and
`docs/redesign/21-components.md` (the component contract). Where those state a value, this document
does not restate it — it states which primitive receives it and where the number comes from.

Grounded in `docs/redesign/audit-route-tarkib.md` (the diagnosis), `docs/redesign/audit-data.md §4`
(the pinned figures), `docs/redesign/audit-i18n.md §5` (the terminology glossary), and a direct read
of `data/tarkib-2026-08-03.json` and `data/mutaxassislik-2026-08-03.json`.

**Every figure quoted below was computed from the bundled JSON on 10.08.2026 and is reproducible.**
Where a figure the design would like does not exist, §8 says so instead of inventing it.

Files owned: `app/tarkib/page.tsx`, `app/tarkib/[region]/page.tsx`,
`app/tarkib/mutaxassislik/page.tsx`, `components/tarkib/**`
(all DELETE except `SpecExplorer.tsx`, rewritten; plus two new route-local components named in §3C).

---

## 1. THE JOB

### 1A — `/tarkib` (national)

**The one decision:** *where to send doctors and where to sign a staffing order.*

The screen exists because the establishment as a whole is over-covered — 544 674 people against
506 810 штат ставка = **107,5 %** — while **doctors sit at 74,0 %** (75 252 people against
101 654,25 doctor ставка). So the leadership question is never "do we have enough staff"; it is
"which region is short of *doctors*, how much of that shortage is declared, and how much is hidden
behind moonlighting."

**First three seconds, in order:** (1) the number **74,0 %**; (2) the sentence beside it saying that
all-staff coverage is 107,5 %, which converts the number from a statistic into a contradiction;
(3) the name **Сирдарё вилояти — 53,8 %** at the top of the worst-first list.

The screen must also make the 26 402 uncovered doctor ставка decompose, on screen, into its two
halves — 12 123 declared vacant and **14 279 hidden** — because that decomposition exists nowhere
else in the ministry's reporting and it is the difference between "post a vacancy" and "nobody is
holding this post and nobody has said so".

### 1B — `/tarkib/[region]`

**The one decision:** *which districts and which lavozims inside this region get the next staffing
order, and is this region the country's problem or its own.*

**First three seconds:** the region's own doctor coverage at `figure-xl`, with **республика 74,0 %**
drawn as a benchmark marker inside the same rule, and the rank «энг пастдан n/14» in the sentence.
Then the worst district in the region, named, with its number.

### 1C — `/tarkib/mutaxassislik`

**The one decision:** *which lavozim to name in a training-intake or recruitment order, and which
regions to name with it.*

**First three seconds:** the selected lavozim's name, its coverage at `figure-xl` with the
**Врачлар бўйича 74,0 %** benchmark inside the rule, and the ставка it is short by.
The page opens on the largest doctor deficit in the country — **Тез ёрдам врачи, 63,3 %,
4 095 ставка етишмайди** — unless `?m=` names another.

---

## 2. WIREFRAME

Reading grammar is the fixed six bands (design system §7): Сарлавҳа → Хулоса → Уч далил → Қаерда →
Тафсилот → Топшириқ. Numbers in the left gutter are the **reading order**; the note beside each says
what draws the eye.

### 2A — `/tarkib`, desktop 1280 px (1240 px container)

```
╔══════════════════════════════════════════════════════════════════════════════╗
║ NAVY CHROME  (shell — not this spec)                                         ║ 100
╚══════════════════════════════════════════════════════════════════════════════╝
   ┌──────────────────────────────────────────────────────────────────────────┐
 0 │ Врач ўринларининг қанчаси эгалланган?              (h1, PT Serif 28 px)  │  96
   │ 01.01.2026 ҳолатига · 14 ҳудудий «Кадр» штат-таҳлил дафтари ·            │
   │ 544 674 нафар ходим                                (micro, ink-2)        │
   ├──────────────────────────────────────────────────────────────────────────┤
 1 │ Врач штатининг 74,0% қисми ходим билан қопланган: 101 654 ставкага       │ 220
   │ 75 252 нафар врач; барча тоифаларда бу кўрсаткич 107,5%.     (PT Serif)  │
   │                                                                          │
   │  74,0%                                              ← ONLY figure-xl     │
   │  (44 px Plex Mono)   101 654 ставкадан                                   │
   │  ┌───────────────────────────────────────────────────────────────────┃   │
   │  │███████████████████████████████████████████████▏                   ┃   │
   │  │   ╷    ╷    ┃    ╷    ╷    ┃    ╷    ╷    ┃    ╷    ╷    ╷    ╷   ┃   │
   │  └───────────────────────────────────────────────────────────────────┃   │
   │   0        25%           50%           75%                       100%    │
   │   врачлар 75 252 нафар · қопланмаган 26 402 ставка                       │
   ├──────────────────────────────────────────────────────────────────────────┤
 2 │ Расман бўш ставка      Яширин бўш ставка      Врачлар: 5 йилда пенсияга  │ 130
   │ 12 123                 14 279                 39,4%                      │
   │ врач штатининг 11,9%   на банд, на бўш деб    21 082 пенсия ёшида +      │
   │                        кўрсатилмаган          8 592 яқин, 75 252 врачдан │
   │ │ барча тоифаларда     │ расман эълон         │ барча ходимларда 20,4%   │
   │ │ 30 780 ставка (6,1%) │ қилинганидан 2 156   │                          │
   │ │                      │ ставка кўп           │                          │
   ├──────────────────────────────────────────────────────────────────────────┤
 3 │ ҚАЕРДА — врач таъминоти, энг пастдан                        (h2 section) │ 470
   │ ┌──── RankedList 5/12 ─────────┐ ┌────────── RegionMap 7/12 ───────────┐ │
   │ │ 1 Сирдарё в.  ███▏    53,8% ›│ │                                     │ │
   │ │   1 682 нафар · 3 127 ставка │ │   choropleth, 5 classes, fixed      │ │
   │ │ 2 Тошкент в.  ███▎    56,5% ›│ │   breaks 60/70/80/90, polygons      │ │
   │ │ 3 Жиззах в.   ████    64,1% ›│ │   stroked 1 px edge                 │ │
   │ │ … all 14 rows, no scroller … │ │                                     │ │
   │ │14 Андижон в.  ██████▎ 91,3% ›│ │ ▤ 60 ─ 70 ─ 80 ─ 90 %   ╲ маълумот  │ │
   │ └──────────────────────────────┘ └───────────────────── йўқ ───────────┘ │
   ├──────────────────────────────────────────────────────────────────────────┤
 4 │ ТАФСИЛОТ                                                                 │
   │ ┌── 4.1 Ҳудудлар кесими — врач ўринлари (14 қатор + РЕСПУБЛИКА) ───────┐ │ 700
   │ │ Ҳудуд      Врач    Врач-  Врач таъми-  Расман  Яширин  5 йилда  70%  │ │
   │ │            штати   лар    ноти         бўш     бўш     пенсияга дан  │ │
   │ │            ставка  нафар  %            ставка  ставка  %        паст │ │
   │ │ Сирдарё в. 3 127   1 682  ███▏  53,8   861     584     44,4     7/12 │ │
   │ │ …                                                          [⭳ Excel] │ │
   │ └──────────────────────────────────────────────────────────────────────┘ │
   │ Манба ва усул: «таъминланиш» дафтар устунидан эмас — ходим ÷ штат …      │
   │                                                                          │
   │ ┌── 4.2 Врач етишмайдиган лавозимлар (12 қатор) ───────── [Барчаси ›] ─┐ │ 420
   │ │ Лавозим              Штат    Ходим  Таъминланиш  Етишмайди  Пенсияда │ │
   │ │ Тез ёрдам врачи     11 151   7 056  ███▏  63,3     4 095      1 375  │ │
   │ └──────────────────────────────────────────────────────────────────────┘ │
   │                                                                          │
   │ ┌── 4.3 Ходимлар таркиби ──────────────────────────────────────────────┐ │ 190
   │ │ ████████████│██████████████████████████████│████████│███████│▏        │ │
   │ │ Врачлар      Ўрта тиббиёт ходимлари         Кичик    Бошқа   Бошқа    │ │
   │ │ 75 252 13,8% 298 521 54,8%                  99 695   64 477  6 729    │ │
   │ └──────────────────────────────────────────────────────────────────────┘ │
   │                                                                          │
   │ ┌ 4.4 Ёш гуруҳлари ─┐ ┌ 4.4 Иш стажи ─────┐ ┌ 4.4 Малака тоифаси ─────┐ │ 300
   │ │ 30 ёшгача ▆ 63 370│ │ 0–4 йил  ▇ 190 597│ │ Олий тоифа  ▂  81 645   │ │
   │ │ 30–39 ▇▇▇ 180 895 │ │ 5–9 йил  ▄ 108 501│ │ 1–2-тоифа   ▂  84 286   │ │
   │ │ …                 │ │ …                 │ │ Тоифасиз ▇▇▇▇▇ 378 743  │ │
   │ └───────────────────┘ └───────────────────┘ └─────────────────────────┘ │
   │                                                                          │
   │ ┌── 4.5 Ҳудудлар кесими — барча ходимлар (14 қатор + РЕСПУБЛИКА) ──────┐ │ 700
   │ │ Ҳудуд   Штат   Ходим  Таъмин-  Расман  Бўшлик  1 ходим-  5 йилда  Соф│ │
   │ │         ставка нафар  ланиш %  бўш     дар. %  га ставка пенсияга оқим│ │
   │ └──────────────────────────────────────────────────────────── [⭳ Excel]┘ │
   │                                                                          │
   │ ┌── Бу маълумот нимани кўрсатмайди ────────────────────────────────────┐ │ 200
   │ │ · Аҳоли сони йўқ … · «Пенсияга яқин» — баҳо … · 01.01.2026 … ·       │ │
   │ │ · Декретдагилар ходимлар ичида …                                     │ │
   │ └──────────────────────────────────────────────────────────────────────┘ │
   ├──────────────────────────────────────────────────────────────────────────┤
 5 │ ТОПШИРИҚ                                                                 │ 190
   │ Врач таъминоти энг паст учта ҳудуд — Сирдарё вилояти (1 445 ставка       │
   │ қопланмаган), Тошкент вилояти (4 332), Жиззах вилояти (1 468) — врач     │
   │ ўринлари бўйича режа топширсин. 220 тумандан 97 таси 70% дан паст.       │
   │ [Врач кесимини Excel'га юклаш]  [Лавозимлар кесими ›]                    │
   └──────────────────────────────────────────────────────────────────────────┘
```

**What draws the eye at each step.**

| # | The isolate | Why it wins the glance |
|---|---|---|
| 0 | Nothing. The `<h1>` is 28 px serif, the only thing above band 1. | Band 0 carries no figure by rule; it establishes the question and the date. |
| 1 | **74,0 %** at 44 px Plex Mono — the only `figure-xl` on the route. | Size isolate, unopposed: no KPI tile row competes with it (D2). The 40 px rule beneath it is the only bar of its size on the page. |
| 2 | Three 24 px figures on one baseline, no cards, no borders. | They read as a set *below* the hero, not as rivals to it: 24 px vs 44 px is a 1.8× step, where the audited page had 1.1×. |
| 3 | The `<h2>` and then row 1 of the list, whose alarm rule is the first `--color-alarm` mark on the page. | Worst-first ordering puts the answer in the first row; the map is illustration and is read second by construction (list is first in DOM). |
| 4 | The 4.1 table's rule column — the only `sm` rule in the whole route. | One bar column, on the `<h1>` metric only. Everything else is bare tabular numerals. |
| 5 | The named regions in the order sentence, in `body` ink. | Recency slot. Nothing else is on screen at that scroll position. |

### 2B — `/tarkib` mobile, 390 px

```
┌──────────────────────────────┐
0│ Врач ўринларининг            │  h1 wraps to 3 lines
 │ қанчаси эгалланган?          │
 │ 01.01.2026 ҳолатига ·        │  stamp wraps, never truncates
 │ 14 ҳудудий «Кадр» дафтари    │
 ├──────────────────────────────┤
1│ Врач штатининг 74,0% қисми   │  sentence, ≤68ch is automatic here
 │ ходим билан қопланган:       │
 │ 101 654 ставкага 75 252      │
 │ нафар врач; барча тоифаларда │
 │ бу кўрсаткич 107,5%.         │
 │                              │
 │ 74%             (still 44 px) │  figure-xl does NOT step down: 7 type
 │ 101 654 ставкадан            │
 │ ┌──────────────────────────┃ │  xl rule keeps 40 px height and its
 │ │████████████████▏         ┃ │  labelled scale; ticks stay at tenths
 │ └──────────────────────────┃ │
 │ 0    25%   50%   75%   100%  │
 │ врачлар 75 252 нафар ·       │
 │ қопланмаган 26 402 ставка    │
 ├──────────────────────────────┤
2│ Расман бўш ставка   12 123   │  facts stack, hairline between,
 │ врач штатининг 11,9%         │  each KEEPS its comparator line
 │ барча тоифаларда 30 780      │
 │ ставка (6,1%)                │
 │ ─────────────────────────    │
 │ Яширин бўш ставка   14 279   │
 │ …                            │
 ├──────────────────────────────┤
3│ ҚАЕРДА — врач таъминоти      │  list FIRST, all 14 rows, no scroller
 │ 1 Сирдарё в. ███▏    53,8% › │
 │   1 682 нафар · 3 127 ставка │
 │ … 14 rows …                  │
 │ ┌──── map, 320 px ─────────┐ │  map below the list at every width
 │ └──────────────────────────┘ │  under 1024 px
 ├──────────────────────────────┤
4│ ТАФСИЛОТ                     │
 │ ┌──────────────────────┐  →  │  each table scrolls sideways inside
 │ │Ҳудуд│Врач │Таъминот  │     │  its own container, «Ҳудуд» frozen.
 │ └──────────────────────┘     │  NO column dropped at any width.
 │ Манба ва усул: …             │
 │ [4.2] [4.3] [4.4 ×3 stacked] │  4.4 becomes one column of three
 │ [4.5 table]                  │
 │ ┌ Бу маълумот … ───────────┐ │
 ├──────────────────────────────┤
5│ ТОПШИРИҚ                     │
 │ … order sentence …           │
 │ [Excel'га юклаш]             │  buttons stack full-width, 44 px tall
 │ [Лавозимлар кесими ›]        │
 └──────────────────────────────┘
```

### 2C — `/tarkib/[region]`, desktop 1280 px

```
 0 │ ‹ Кадрлар таркиби                                        (DrilldownRow up)│  24
   │ Сирдарё вилоятида врач ўринларининг қанчаси эгалланган?          (h1)     │  96
   │ 01.01.2026 ҳолатига · 14 ҳудудий «Кадр» штат-таҳлил дафтари ·             │
   │ 18 609 нафар ходим                                                        │
   ├───────────────────────────────────────────────────────────────────────────┤
 1 │ Сирдарё вилояти: врач штатининг 53,8% қисми қопланган — энг пастдан       │ 220
   │ 1/14-ўрин, республикада 74,0%.                                            │
   │  53,8%     3 127 ставкадан                                                │
   │  ┌──────────────────────┃───────────────────────────────────────────────┃ │
   │  │██████████████████████▏          ▲                                    ┃ │
   │  └──────────────────────────────── │ ──────────────────────────────────-┃ │
   │   0     25%        50%       75%   │  100%   ← benchmark marker, ink 2 px│
   │   врачлар 1 682 нафар ·          республика 74,0%                         │
   │   қопланмаган 1 445 ставка                                                │
   ├───────────────────────────────────────────────────────────────────────────┤
 2 │ Расман бўш ставка   Яширин бўш ставка   Врачлар: 5 йилда пенсияга         │ 130
   │ 861                 584                 44,4%                             │
   │ врач штатининг 27,5% на банд, на бўш …  602 + 144, 1 682 врачдан          │
   │ │ республикада 11,9% │ республикада 14,0% │ республикада 39,4%            │
   ├───────────────────────────────────────────────────────────────────────────┤
 3 │ ҚАЕРДА — туманлар, врач таъминоти бўйича энг пастдан            (h2)      │ 620
   │ ┌── 12 қатор + ЖАМИ, харитасиз ──────────────────────────────[⭳ Excel]─┐  │
   │ │ Туман        Штат  Ходим Таъми- Расман Пенсия 5 йилда Врач    Соф    │  │
   │ │              ставка нафар нлаш%  бўш    ёшида  пенс. % таъм. % оқим   │  │
   │ │ Сардоба        726   853  117,5   86      44    13,1  ███ 37,2   −3   │  │
   │ │ Ширин ш.       400   473  118,3   28      41    16,5  ███ 39,3  −26   │  │
   │ └──────────────────────────────────────────────────────────────────────┘  │
   ├───────────────────────────────────────────────────────────────────────────┤
 4 │ ТАФСИЛОТ                                                                  │
   │ [4.1 Тоифалар кесими — 6 қатор + ЖАМИ]                                    │ 380
   │ [4.2 Ходимлар таркиби — CompositionBar dense]                             │ 160
   │ [4.3 Ёш · Стаж · Малака тоифаси — 3 × DistBars]                           │ 300
   │ [4.4 Врач етишмайдиган лавозимлар — 10 қатор, «1 ходимга ставка» бор]     │ 400
   │ [4.5 Йиллик ҳаракат, жинс ва илмий даража — 8 қатор]                      │ 340
   │ [Бу маълумот нимани кўрсатмайди]                                          │ 200
   ├───────────────────────────────────────────────────────────────────────────┤
 5 │ ТОПШИРИҚ — 12 тумандан 7 таси 70% дан паст: Сардоба (37,2%), Ширин ш.     │ 190
   │ (39,3%), Оқолтин (42,5%). Энг танқис лавозим — Шошилинч тиббий ёрдам      │
   │ врачи: 296 ставкадан 64 нафар (21,6%).                                    │
   │ [Туманлар кесимини Excel'га юклаш] [Лавозимлар кесими ›] [Ҳудудлар ›]     │
```

Mobile 390 px: identical band order; band 1's rule keeps its benchmark marker and its label moves
under the track; band 3's table scrolls sideways with «Туман» frozen.

### 2D — `/tarkib/mutaxassislik`, desktop 1280 px

```
 0 │ ‹ Кадрлар таркиби                                                         │  24
   │ Қайси лавозимда врач етишмовчилиги энг катта?                    (h1)     │  96
   │ 01.01.2026 ҳолатига · 14 ҳудудий «Кадр» штат-таҳлил дафтари ·             │
   │ 237 лавозим · 14 ҳудуд                                                    │
   ├───────────────────────────────────────────────────────────────────────────┤
 P │ ┌─ Лавозим танланг ────────────────────────────────────────────────────┐  │ 120
   │ │ [🔍 Лавозим номи бўйича қидириш… (мас. кардиолог)              ]     │  │
   │ │ (Барчаси) (Врачлар) (Ўрта тиббиёт) (Кичик тиббиёт) (Бошқа)           │  │
   │ │ (Олий маълумотли нотиббий) (Провизор ва фармацевт)                   │  │
   │ │ 209 лавозим · етишмаётган ставка бўйича сараланган                   │  │
   │ │ ┌──────────────────────────────────────────────────────────────────┐ │  │
   │ │ │ ▸ Тез ёрдам врачи        11 151 ставка · 7 056 нафар  63,3% −4 095│ │ 420
   │ │ │ ▸ Оила врачи             12 793 ставка · 10 161 нафар 79,4% −2 632│ │
   │ │ │ … 237 rows, page-scrolled, never an inner scroller …             │ │  │
   │ │ └──────────────────────────────────────────────────────────────────┘ │  │
   │ └──────────────────────────────────────────────────────────────────────┘  │
   ├───────────────────────────────────────────────────────────────────────────┤
 1 │ Тез ёрдам врачи: штатнинг 63,3% қисми қопланган — 11 151 ставкага         │ 240
   │ 7 056 нафар ходим, 4 095 ставка етишмайди.                                │
   │  63,3%     11 151 ставкадан                                               │
   │  ┌────────────────────────────────┃──────────────────▲────────────────┃ │ │
   │  │████████████████████████████████▏                  │                ┃ │ │
   │  └───────────────────────────────────────────────────│────────────────┃ │ │
   │   0     25%       50%       75%                      │           100%    │
   │   ходимлар 7 056 нафар · қопланмаган 4 095 ставка   Врачлар бўйича 74,0% │
   ├───────────────────────────────────────────────────────────────────────────┤
 2 │ Расман бўш ставка   1 ходимга ўртача ставка   5 йилда пенсияга            │ 130
   │ 839                 1,46                      28,5%                       │
   │ штатнинг 7,5%       банд ставка ÷ ходим       1 375 пенсия ёшида +        │
   │                     10 312 ÷ 7 056            638 яқин, 7 056 ходимдан    │
   │ │ етишмаётган       │ врачлар бўйича 1,19    │ врачлар бўйича 39,4%       │
   │ │ 4 095 ставкадан                                                         │
   ├───────────────────────────────────────────────────────────────────────────┤
 3 │ ҚАЕРДА — Тез ёрдам врачи, ҳудудлар, энг пастдан                 (h2)      │ 470
   │ ┌──── RankedList 5/12 ─────────┐ ┌────────── RegionMap 7/12 ───────────┐  │
   │ │ 1 Тошкент в.  ██        32,0%│ │ same frozen 60/70/80/90 breaks as    │ │
   │ │   335 нафар · 1 045 ставка   │ │ /tarkib, so two lavozims compare;    │ │
   │ │ 2 Сурхондарё  ██        33,2%│ │ Сирдарё is hatched — 0 ставка        │ │
   │ │ …14 rows; Сирдарё в.  ╲╲╲  — │ │                                      │ │
   │ └──────────────────────────────┘ └──────────────────────────────────────┘ │
   ├───────────────────────────────────────────────────────────────────────────┤
 4 │ ТАФСИЛОТ                                                                  │
   │ [4.1 Ҳудудлар кесими — 14 қатор + ЖАМИ, 9 устун]              [⭳ Excel]  │ 700
   │ [4.2 Туманлар кесими — очилган ҳудуд бўйича]                              │ 320
   │ [Бу маълумот нимани кўрсатмайди]                                          │ 200
   ├───────────────────────────────────────────────────────────────────────────┤
 5 │ ТОПШИРИҚ — Тез ёрдам врачи бўйича 4 095 ставка етишмайди; энг паст        │ 190
   │ учта ҳудуд: Тошкент вилояти, … — тайёрлов ва ишга қабул режаси топширсин. │
   │ [Ҳудудлар кесимини Excel'га юклаш] [Барча лавозимлар ›]                   │
```

Band **P** (the picker) sits between band 0 and band 1 and is the one structural deviation from the
six-band grammar on this route. It is justified in §7 and it carries **no figure that band 1 or
band 3 does not also carry**; it is a navigation control, not an analytical band.

Mobile 390 px: band P collapses to the search field + a horizontally scrollable chip row + the list
capped at the page scroll; band 3's map goes below the list; band 4.2 renders at 320 px.

---

## 3. BAND-BY-BAND SPEC

Conventions for the whole section:

- `n = TARKIB.national`, `R = TARKIB.regions`, `SP = SPEC.cats`, `date = TARKIB.date = "2026-01-01"`.
- Every number reaching the DOM is produced by `lib/format.ts`. `fmtStavka` for ставка,
  `fmtInt` for people/organisations/districts, `fmtPct(v, 1)` in tables, lists and prose,
  `fmtPct(v, 0)` in `figure-*`, map keys and chips.
- Metric functions come from `lib/tarkib-metrics.ts` / `lib/spec-metrics.ts` (both **FROZEN**).
  No new metric is defined by this route.
- `TarkibDistrict.r5` and `.vrachTaminl` **are already percentages** — divide by 100 before
  `fmtPct`. This is the single most likely defect in the region page.
- **Exactly one `sm` ShtatRule column per route**, always on the regional/district cut of the
  `<h1>` metric. Every other numeric column is bare tabular numerals.
- No `benchmark` marker is drawn where the only candidate would be 100 % — the track's right edge
  is already the 100 % rule and 100 % coverage is an arithmetic ceiling, not a ministry target
  (floor 23, audit-data §5.3). A `benchmark` marker is drawn **only** where a real in-data
  comparator exists: the republic figure on `/tarkib/[region]`, the group figure on
  `/tarkib/mutaxassislik`.

---

### 3A — `/tarkib` (`app/tarkib/page.tsx`, Server Component, `dynamic = "force-dynamic"`)

#### Band 0 — Сарлавҳа

```tsx
<PageHead
  title={S.tarkib.h1}
  sources={[{
    asOf: S.ui.asOf(fmtDate(TARKIB.date)),          // «01.01.2026 ҳолатига»
    source: S.tarkib.sourceShort,                    // names BOTH dates — see below
    population: S.tarkib.pop(fmtInt(n.jismoniy)),    // «544 674 нафар ходим»
  }]}
/>
```

- `sourceShort` = «14 ҳудудий «Кадр» штат-таҳлил дафтари, 03.08.2026 да юклаб олинган». Naming the
  extraction date **inside the source clause**, next to the «01.01.2026 ҳолатига» stamp, is how
  audit defect 10 is closed: the reader is told which date is the reporting date and which is the
  download date, in the head, not 1 900 px below.
- **No `seed` badge.** `isSeed` does not exist for this dataset: `lib/tarkib.ts` is a static import,
  never a KV override, so the badge would assert a state the data cannot be in. What the reader must
  be told instead — that this set cannot be refreshed from the UI — is §8 item 1 and lives in the
  limits block, not as a red badge on real data.
- **Empty/missing:** none possible. `TARKIB` is bundled and reconciled by `tests/tarkib.test.ts`.

#### Band 1 — Хулоса

```tsx
const vrachShare = vrachTaminlShare(n);              // 0.74027…  → «74,0%»
const allShare   = taminlShare(n);                   // 1.07461…  → «107,5%»
const uncovered  = n.vrach.shtat - n.vrach.jismoniy; // 26 402,25 ставка

<Verdict
  sentence={allShare >= 1
    ? S.tarkib.finding(fmtPct(vrachShare, 1), fmtStavka(n.vrach.shtat),
                       fmtInt(n.vrach.jismoniy), fmtPct(allShare, 1))
    : S.tarkib.findingUnder(/* same four arguments */)}
  figure={fmtPct(vrachShare, 0)}                     // «74%»  — figure-xl, 0 decimals
  denominator={S.tarkib.ofStavka(fmtStavka(n.vrach.shtat))}   // «101 654 ставкадан»
  rule={{
    shtat: n.vrach.shtat,                            // 101 654,25
    band: n.vrach.jismoniy,                          // 75 252 — PEOPLE, not банд ставка
    valueText: fmtPct(vrachShare, 1),                // «74,0%»
    countsText: S.tarkib.ruleCounts(fmtInt(n.vrach.jismoniy), fmtStavka(uncovered)),
    alt: S.tarkib.ruleAlt(fmtStavka(n.vrach.shtat), fmtInt(n.vrach.jismoniy),
                          fmtPct(vrachShare, 1), fmtStavka(uncovered),
                          fmtPct(uncovered / n.vrach.shtat, 1)),
  }}
/>
```

- **Source of every value:** `lib/tarkib.ts` → `TARKIB.national.vrach.{shtat, jismoniy}` and
  `TARKIB.national.{jismoniy, shtat}`. Derivations: `vrachTaminlShare`, `taminlShare`, both frozen.
- **Why `band = jismoniy` and not `n.vrach.band` (89 531).** The `<h1>` metric is *coverage* —
  people ÷ established posts — because the workbooks' own «таъминланиш» column divides by occupied
  ставка and is therefore unusable (audit-data §6.5). The unpainted part of the track is then
  **26 402,25 ставка**, which decomposes exactly into the two facts of band 2:
  12 123,25 declared + 14 279 hidden = 26 402,25 = 101 654,25 − 75 252. That identity is the spine
  of the screen and it is checkable to the ставка.
- **`ui.rule.alt` is NOT used here.** Its wording is «Банд 75 252», and 75 252 is a head-count, not
  банд ставка (which is 89 531). Passing it would ship a false sentence to screen-reader users. The
  route passes its own `alt` string, `S.tarkib.ruleAlt`, which says «қопланган», not «банд».
  `alt` is a plain `string` prop, so this needs no foundation change.
- **Benchmark:** none inside the rule (see conventions). The comparison is carried by the sentence's
  second clause — 107,5 % for all staff — which is the real benchmark and the actual finding.
- **The `figure-xl` prints 0 decimals** («74%») per the rounding table; the sentence and the rule's
  value block print one («74,0%»). Both are the same number and they never disagree.
- **Empty/missing:** `n.vrach.shtat > 0` is guaranteed by the reconciliation test. If it were 0,
  `vrachTaminlShare` returns 0; the route must then pass `band: null` (renders the hatched
  «Маълумот йўқ» track and «—»), never a 0 % bar.

#### Band 2 — Уч далил

```tsx
const declared = n.vrach.bosh;              // 12 123,25 ставка
const hidden   = vrachHidden(n);            // 14 279 ставка
const vrachR5  = vrachRisk5Share(n);        // 0.39433… → 39,4 %
const allR5    = risk5Share(n);             // 0.20359… → 20,4 %

<FactRow facts={[
  { label: S.tarkib.factBosh,                          // «Расман бўш ставка»
    value: fmtStavka(declared),                        // «12 123»
    basis: S.tarkib.factBoshBasis(fmtPct(declared / n.vrach.shtat, 1)),   // «врач штатининг 11,9%»
    benchmark: { label: S.tarkib.factBoshBench(fmtStavka(n.bosh),
                        fmtPct(vakShare(n), 1)) } },   // «барча тоифаларда 30 780 ставка (6,1%)»
  { label: S.tarkib.factHidden,                        // «Яширин бўш ставка»
    value: fmtStavka(hidden),                          // «14 279»
    basis: S.tarkib.factHiddenBasis,                   // «на банд, на бўш деб кўрсатилмаган»
    benchmark: { label: S.tarkib.factHiddenBench(fmtStavka(hidden - declared)) } },
                                                       // «расман эълон қилинганидан 2 156 ставка кўп»
  { label: S.tarkib.factRisk,                          // «Врачлар: 5 йилда пенсияга»
    value: fmtPct(vrachR5, 0),                         // «39%» — figure-md, 0 decimals
    basis: S.tarkib.factRiskBasis(fmtInt(n.vrach.pens), fmtInt(n.vrach.yaqin),
                                  fmtInt(n.vrach.jismoniy)),
                                  // «21 082 пенсия ёшида + 8 592 яқин (баҳо), 75 252 врачдан»
    benchmark: { label: S.tarkib.factRiskBench(fmtPct(allR5, 0)) } },   // chip ⇒ 0 decimals
                                                       // «барча ходимларда 20,4%»
]} />
```

| Fact | Value | Where it comes from | Benchmark beside it | Real? |
|---|---|---|---|---|
| Расман бўш ставка | **12 123** | `n.vrach.bosh` | барча тоифаларда 30 780 ставка (6,1 %) — `n.bosh`, `vakShare(n)` | yes, in-data |
| Яширин бўш ставка | **14 279** | `vrachHidden(n)` = `max(0, shtat − jismoniy − bosh)` | расман эълон қилинганидан **2 156 ставка кўп** — `hidden − declared` | yes, in-data |
| Врачлар: 5 йилда пенсияга | **39,4 %** | `vrachRisk5Share(n)` = (21 082 + 8 592) ÷ 75 252 | барча ходимларда **20,4 %** — `risk5Share(n)` | yes, in-data |

- Fact 3 is the sharpest number in the dataset and it is currently computed, exported and never
  rendered (audit §7.1). Its `basis` line **must name «(баҳо)»** because `yaqin` is an estimate.
- No fourth fact: the `FactRowProps` tuple type refuses one.
- **Empty/missing:** none of the three can be null in this dataset. `vrachHidden` is already clamped
  at 0; if it were 0 the fact still renders — «0» is a genuine zero here, not missing data.

#### Band 3 — Қаерда

```tsx
const items: RankedItem[] = Object.entries(R)
  .map(([name, r]) => ({ name, r, v: vrachTaminlShare(r) }))
  .sort((a, b) => a.v - b.v)                       // worst-first, ALWAYS
  .map(({ name, r, v }, i) => ({
    name,
    label: regionLabel(name, lang),
    href: `/tarkib/${regionSlug(name)}`,
    value: v,
    valueText: fmtPct(v, 1),
    countText: S.tarkib.listCounts(fmtInt(r.vrach.jismoniy), fmtStavka(r.vrach.shtat)),
    rule: { shtat: r.vrach.shtat, band: r.vrach.jismoniy },
    flag: i < 3,
  }));

const mapData: MapDatum[] = items.map((it) => ({
  name: it.name,
  value: it.value,
  lines: [
    `${S.tarkib.col.vrachTaminl}: ${it.valueText}`,
    it.countText,
    `${S.tarkib.col.hidden}: ${fmtStavka(vrachHidden(R[it.name]))}`,
  ],
}));

<WhereBand
  title={S.tarkib.whereTitle}          // «ҚАЕРДА — врач таъминоти, энг пастдан»
  hint={S.tarkib.whereHint}            // «ходимлар сони ÷ штат бирликлари, 14 ҳудуд»
  mapBelow={spreadPp(items.map((i) => i.value)) < 15}     // 37,5 pp → false
  list={<RankedList id="tarkib-where" items={items} />}
  map={<RegionMap metric="vrachTaminot" data={mapData} hrefBase="/tarkib/"
        metricLabel={S.tarkib.col.vrachTaminl}
        breakLabels={breaksOf("vrachTaminot").map((b) => fmtPct(b, 0))}
        ariaLabel={S.tarkib.mapAria} describedById="tarkib-where" />}
/>
```

- **All 14 rows visible.** `TARKIB.regions` holds exactly the 14 geographic regions and nothing
  else — verified — so there is **no `offMap` row and no `offMapHint`** on this route.
- **Scale:** `metric="vrachTaminot"`, absolute regime, frozen breaks **60 / 70 / 80 / 90 %**
  (`lib/scales.ts`). Observed spread 91,3 − 53,8 = **37,5 pp**, well over the 15 pp floor, so the map
  sits beside the list at ≥ 1024 px. The `RampKey` prints the four break values and the metric name;
  `regime` is `absolute`, so no «Шкала нисбий».
- **The worst three flagged** are Сирдарё вилояти (53,8 %), Тошкент вилояти (56,5 %),
  Жиззах вилояти (64,1 %) — three `--color-alarm` left rules, the route's entire alarm budget.
- **Tooltip discipline:** all three tooltip lines exist elsewhere on the page (list row + table 4.1),
  so no figure lives only in a hover.
- **Empty/missing:** a region whose `vrach.shtat` is 0 gets `value: null`, `valueText: "—"`,
  `rule: { shtat: 0, band: null }` and a hatched polygon. It is **never dropped and never 0**.
  No region is in that state today.

The full ranked list, worst-first, for reference (all values computed from the bundled file):

| # | Ҳудуд | Врач таъминоти | Врачлар | Врач штати | Яширин бўш |
|---|---|---|---|---|---|
| 1 | Сирдарё вилояти | **53,8 %** | 1 682 | 3 127 | 583,8 |
| 2 | Тошкент вилояти | 56,5 % | 5 627 | 9 959 | 3 288,5 |
| 3 | Жиззах вилояти | 64,1 % | 2 625 | 4 093 | 888,5 |
| 4 | Навоий вилояти | 68,2 % | 2 456 | 3 603 | 748,0 |
| 5 | Тошкент шаҳри | 68,9 % | 7 814 | 11 340 | 1 477,8 |
| 6 | Наманган вилояти | 69,2 % | 5 713 | 8 252 | 1 107,5 |
| 7 | Сурхондарё вилояти | 69,9 % | 4 951 | 7 083 | 753,5 |
| 8 | Қашқадарё вилояти | 73,6 % | 6 003 | 8 159 | 1 004,0 |
| 9 | Фарғона вилояти | 77,1 % | 8 154 | 10 570 | 1 745,8 |
| 10 | Қорақалпоғистон Республикаси | 79,9 % | 5 000 | 6 256 | 647,0 |
| 11 | Бухоро вилояти | 80,4 % | 5 229 | 6 504 | 940,3 |
| 12 | Хоразм вилояти | 83,7 % | 4 919 | 5 879 | 397,5 |
| 13 | Самарқанд вилояти | 88,0 % | 7 690 | 8 741 | 384,3 |
| 14 | Андижон вилояти | **91,3 %** | 7 389 | 8 090 | 312,8 |

#### Band 4 — Тафсилот

**4.1 `Panel` → `DataTable` — «Ҳудудлар кесими — врач ўринлари»** *(the primary table; it gets the
full container width)*

| # | Column | Header | Unit | Cell | Source |
|---|---|---|---|---|---|
| 0 | region | Ҳудуд | — | `cellLink(regionLabel(name, lang), "/tarkib/"+regionSlug(name))` | `lib/regions` |
| 1 | vrachShtat | Врач штати | ставка | `cellNum(r.vrach.shtat, fmtStavka(r.vrach.shtat))` | `R[name].vrach.shtat` |
| 2 | vrachPeople | Врачлар | нафар | `cellNum(r.vrach.jismoniy, fmtInt(…))` | `.vrach.jismoniy` |
| 3 | vrachTaminl | Врач таъминоти | % | `cellRule({ sort: v, text: fmtPct(v,1), shtat, band: jismoniy })` | `vrachTaminlShare` |
| 4 | bosh | Расман бўш | ставка | `cellNum(r.vrach.bosh, fmtStavka(…))` | `.vrach.bosh` |
| 5 | hidden | Яширин бўш ставка | ставка | `cellNum(vrachHidden(r), fmtStavka(…))` | `vrachHidden` |
| 6 | vrachRisk5 | Врачлар: 5 йилда пенсияга | % | `cellNum(vrachRisk5Share(r), fmtPct(…,1))` | `vrachRisk5Share` |
| 7 | under70 | 70 % дан паст туманлар | — | `cellNum(under70/total, `${fmtInt(under70)} / ${fmtInt(total)}`)` | `r.districts.filter(d => d.vrachTaminl < 70).length` |

- **No `ruleColumn`.** Band 3 already ranks these same 14 regions on this same metric with an
  `md` rule per row, so a bar in the rate cell here is the fourth encoding of one variable
  (rule, map class, printed number, cell bar). `00 §3` settles this as a property of the
  instrument: the `sm` rule is drawn only where the table's rows are **not** the units the page's
  ranked list already ranks. The district, category and lavozim tables on this route keep it.
- `defaultSort={{ column: 3, direction: "asc" }}` — worst-first on the `<h1>` metric.
- `density="regular"` (40 px), 14 rows, **no pagination, no collapse, no inner scroller.**
- `total`: `{ label: S.ui.units.republic /* «РЕСПУБЛИКА» */, cells: [ … ] }` built from
  `TARKIB.national` — 101 654 · 75 252 · 74,0 % · 12 123 · 14 279 · 39,4 % · **97 / 220**.
  The first six are stored national values, never a re-sum. The seventh is a **count of rows**
  (districts under 70 %), which is a count, not a re-summed aggregate; §8 item 9 discloses it and
  §10 check 21 pins it.
- `hint` on columns 3, 5, 6, 7 carries the definition that used to live in the trailing
  `terms` paragraph (§5 copy table, `tarkib.hint.*`).
- `export`: `{ filename: `tarkib_vrach_${TARKIB.date}`, sheet: S.tarkib.sheet.vrach, columns: […8 headers…], rows: […raw numbers…] }`, rendered as `variant="quiet"` in the table toolbar
  **and** as the primary button in band 5. Same spec object, one truth.
- `note`: `<Note variant="source" items={[S.tarkib.note.recalc, S.tarkib.note.hidden]} />` —
  the recomputation disclosure and the definition of hidden vacancy, **directly beneath this panel**.
- **Empty/missing:** none. Every region has all seven values.

**4.2 `Panel` → `DataTable` — «Врач етишмайдиган лавозимлар»**

Rows: **all 12** of `n.gaps` — the current page slices to 10 and offers no "show all" (audit §7.6).

| # | Column | Header | Unit | Cell |
|---|---|---|---|---|
| 0 | lavozim | Лавозим | — | `cellText(g.name, { title: g.name })` |
| 1 | shtat | Штат | ставка | `cellNum(g.shtat, fmtStavka(g.shtat))` |
| 2 | people | Ходимлар | нафар | `cellNum(g.jismoniy, fmtInt(g.jismoniy))` |
| 3 | taminl | Таъминланиш | % | `cellNum(g.jismoniy/g.shtat, fmtPct(g.jismoniy/g.shtat, 1))` |
| 4 | gap | Етишмаётган ставка | ставка | `cellNum(g.gap, fmtStavka(g.gap))` |
| 5 | pens | Пенсия ёшида | нафар | `cellNum(g.pens, fmtInt(g.pens))` |

- **`koef` is not a column here.** `TarkibGap.koef` is 0 on all 12 national rows
  (audit-data §6.5) — printing it would render twelve zeros that mean "not computed". It **is** a
  column on the region page, where it carries a real value. `S.tarkib.note.koefNat` says so beneath
  this panel.
- `defaultSort={{ column: 4, direction: "desc" }}` — largest deficit first. This is a deliberate
  exception to "worst-first on the `<h1>` metric": the panel's subject is the deficit in ставка,
  which is the quantity an order is written from, and the caption states the applied sort.
- No `ruleColumn`.
- `aside` on the `SectionHead`: `<DrilldownRow links={[{ label: S.tarkib.spec.navBtn,
  href: "/tarkib/mutaxassislik", hint: S.tarkib.spec.navHint }]} />`.
- **Empty/missing:** `g.pens === 0` occurs on «СЭО, ЖСХ ва дезстанция врачлари» — a real 0 in the
  source, rendered as `0`, not `—`. Do not convert it.

**4.3 `Panel` → `CompositionBar` — «Ходимлар таркиби»**

```tsx
segments = [
  { key: "vrach",  label: S.tarkib.cat.vrach,  value: 75252,  cls: 5 },   // 13,8 %
  { key: "orta",   label: S.tarkib.cat.orta,   value: 298521, cls: 4 },   // 54,8 %
  { key: "kichik", label: S.tarkib.cat.kichik, value: 99695,  cls: 3 },   // 18,3 %
  { key: "boshqa", label: S.tarkib.cat.boshqa, value: 64477,  cls: 2 },   // 11,8 %
  { key: "rest",   label: S.tarkib.cat.rest,   value: 6729,   cls: "other" }, // 1,2 %
]
total = n.jismoniy   // 544 674 — the STORED head-count, never a re-sum
```

- Source: `n.cats[i].jismoniy` by `key`. `rest` = `notibbiy` 5 230 + `provfarm` 1 499 = **6 729**,
  labelled «Олий маълумотли нотиббий ва фармацевт» — a named aggregate, not an anonymous "бошқа"
  («Бошқа ходимлар» is already a real category of 64 477 and the two must never collide).
- The five values sum to 544 674 exactly.
- Classes run 5→2 in **category order, not size order**, so врачлар — the subject of the page — is
  the darkest. Colour carries nothing: every segment is direct-labelled beneath the bar with its
  count and share.
- `dense={false}`; `ariaLabel = S.tarkib.compAria`.
- **Empty/missing:** none.

**4.4 Three `Panel`s → `DistBars` — «Ёш гуруҳлари», «Иш стажи», «Малака тоифаси»**
*(3-up grid at ≥ 1024 px, stacked below)*

| Panel | `bands` | Source | Natural order |
|---|---|---|---|
| Ёш гуруҳлари | 5 | `n.yosh` = 63 370 · 180 895 · 160 123 · 110 257 · 30 029 | `S.tarkib.yosh`, never re-sorted |
| Иш стажи | 4 | `n.staj` = 190 597 · 108 501 · 123 887 · 121 689 | `S.tarkib.staj` |
| Малака тоифаси | 3 | `n.toifa` = 81 645 · 84 286 · **378 743** | `S.tarkib.toifa` |

- Every band: `cls: 4` (single hue), `countText = fmtInt(v)`,
  `shareText = fmtPctOf(v, n.jismoniy, 1)`, `unit = S.tarkib.unit.people` printed once.
- `axisMax` = `max(count)` within each panel; zero baseline; each of the three vectors sums to
  `n.jismoniy` exactly, which is what makes the shares safe.
- The «Тоифасиз 378 743 — 69,5 %» band is the point of the third panel: it is the largest single
  fact in the dataset and appears nowhere in the product today (audit §7.4, audit-data §7.4).
- No band is structurally empty here, so none is dropped.
- **Empty/missing:** none.

**4.5 `Panel` → `DataTable` — «Ҳудудлар кесими — барча ходимлар»**

| # | Column | Header | Unit | Cell |
|---|---|---|---|---|
| 0 | region | Ҳудуд | — | `cellLink(...)` |
| 1 | shtat | Штат | ставка | `cellNum(r.shtat, fmtStavka(r.shtat))` |
| 2 | people | Ходимлар | нафар | `cellNum(r.jismoniy, fmtInt(r.jismoniy))` |
| 3 | taminl | Таъминланиш | % | `cellNum(taminlShare(r), fmtPct(taminlShare(r), 1))` |
| 4 | bosh | Расман бўш | ставка | `cellNum(r.bosh, fmtStavka(r.bosh))` |
| 5 | boshRate | Бўшлик даражаси | % | `cellNum(vakShare(r), fmtPct(vakShare(r), 1))` |
| 6 | perPerson | 1 ходимга ўртача ставка | — | `cellNum(koef(r), fmtRatio(koef(r)))` |
| 7 | risk5 | 5 йилда пенсияга | % | `cellNum(risk5Share(r), fmtPct(risk5Share(r), 1))` |
| 8 | net | Соф йиллик оқим | нафар | `cellNum(r.qabul - r.boshagan, fmtSigned(r.qabul - r.boshagan, 0))` |

- **No `ruleColumn`.** «Умумий таъминланиш» is not the `<h1>` metric, and it is the one metric the
  design system forbids mapping at all (two directions around 100 %). It ships as a numeral.
- `defaultSort={{ column: 3, direction: "asc" }}` — lowest overall coverage first, which puts
  **Тошкент шаҳри 76,1 %** in row 1. It is the lowest of the **two** regions under 100 %; the other
  is **Тошкент вилояти 97,3 %** (45 077 ÷ 46 308,5), which sorts second. The caption states the
  sort. (`audit-data.md §4` says «the only region below 100 %» and is wrong; corrected there too.
  It matters because the >100 %/<100 % boundary is the whole point of this column, and a leader
  told only one region is under-covered would not ask about the second-worst.)
- `total`: РЕСПУБЛИКА — 506 810 · 544 674 · 107,5 % · 30 780 · 6,1 % · **0,87** · 20,4 % · **+5 029**,
  all stored national values.
- Column 8 uses `fmtSigned`, so −212 (Сирдарё), −186 (Жиззах), −60 (Бухоро) print with an explicit
  U+2212 and the positives with an explicit `+`. **No arrow glyph** — the sign is the direction.
- `note`: `<Note variant="source" items={[S.tarkib.note.tashkentFlow(fmtInt(R["Тошкент шаҳри"].qabul)),
  S.tarkib.note.dekretInside(fmtInt(n.dekret))]} />` — the Тошкент шаҳри `qabul = boshagan = 4 038`
  artefact and the fact that the 48 364 people on maternity leave sit **inside** every coverage
  figure. **Both keys are `(n: string) => string`** (20-i18n-manifest §3.5 templated them so no
  figure is hard-coded in a string); `NoteProps.items` is `string[]`, so they are called here, on
  the server, not handed over as functions.
- `export`: `tarkib_umumiy_${TARKIB.date}`, `variant="quiet"` in the toolbar.
- **`fmtRatio(n)` → «0,87» / «1,19» / «2,25» is a blocking foundation request** (§11). A ratio is
  neither a percentage nor a ставка, and no component may call `.toFixed()` (floor 34). Column 6,
  the region page's Тоифалар column and the lavozim page's band-2 fact all depend on it; the route
  ships when it lands. Nothing on any of the three screens renders a ratio any other way.

**4.6 `Note variant="limits"` — «Бу маълумот нимани кўрсатмайди»** (closes band 4, exactly 4 items —
verbatim text in §5, keys `tarkib.limits.1…4`).

#### Band 5 — Топшириқ

```tsx
const worst3 = items.slice(0, 3);                 // already sorted worst-first
const uncoveredOf = (name) => R[name].vrach.shtat - R[name].vrach.jismoniy;
const distTotal = Object.values(R).reduce((s, r) => s + r.districts.length, 0);         // 220
const distUnder = Object.values(R).reduce(
  (s, r) => s + r.districts.filter((d) => d.vrachTaminl < 70).length, 0);               // 97

<OrderBand
  title={S.tarkib.orderTitle}
  order={S.tarkib.order(
    worst3.map((w) => `${w.label} (${fmtStavka(uncoveredOf(w.name))})`).join(", "),
    fmtInt(distUnder), fmtInt(distTotal))}
  export={vrachExportSpec}
  links={[{ label: S.tarkib.spec.navBtn, href: "/tarkib/mutaxassislik",
            hint: S.tarkib.spec.navHint }]}
/>
```

- Rendered: «Врач таъминоти энг паст учта ҳудуд — Сирдарё вилояти (1 445 ставка), Тошкент вилояти
  (4 332 ставка), Жиззах вилояти (1 468 ставка) — врач ўринлари бўйича режа топширсин.
  220 тумандан 97 таси 70 % дан паст.»
- **`deadline` is omitted.** The only two dated ministry targets in this repo are 100 % уланиш by
  15.08.2026 and 100 % тўлдирилиш by 15.09.2026; neither applies to establishment coverage, and
  inventing one would breach floor 23.
- Every rate in the sentence carries an absolute count. Every named unit is computed from the live
  data, never hard-coded.

---

### 3B — `/tarkib/[region]` (`app/tarkib/[region]/page.tsx`, Server Component)

Worked example throughout: **Сирдарё вилояти**, `slug = "sirdaryo"`, rank 1 of 14. Every figure is
from the bundled file.

Route setup — unchanged from today and must survive:

```tsx
const known = Object.keys(TARKIB.regions);
const name  = regionFromSlug(slug, known);   if (!name) notFound();
const r     = TARKIB.regions[name];          if (!r)    notFound();
const rank  = known.map((k) => ({ k, v: vrachTaminlShare(TARKIB.regions[k]) }))
                   .sort((a, b) => a.v - b.v)
                   .findIndex((x) => x.k === name) + 1;      // 1 = worst
```

#### Band 0 — Сарлавҳа

- `PageHead title={S.tarkib.h1Region(regionLabel(name, lang))}` →
  «Сирдарё вилоятида врач ўринларининг қанчаси эгалланган?». Unique per region and distinct from
  `/tarkib`'s `<h1>`.
- Same single `SourceStamp` as `/tarkib`, with `population: S.tarkib.pop(fmtInt(r.jismoniy))` —
  «18 609 нафар ходим». The population **changes per region**; it is never the national one.
- A `DrilldownRow` with one link — `{ label: S.tarkib.backToNational, href: "/tarkib" }` — sits
  above the `<h1>`, 24 px tall, whole row the target.

#### Band 1 — Хулоса

```tsx
const v       = vrachTaminlShare(r);          // 0.53797…  → «53,8%»
const nat     = vrachTaminlShare(n);          // 0.74027…  → «74,0%»
const deltaPp = (v - nat) * 100;              // −20,23 фоиз пункти
const gap     = r.vrach.shtat - r.vrach.jismoniy;   // 1 444,5 ставка

<Verdict
  sentence={S.tarkib.regionFinding(regionLabel(name, lang), fmtPct(v, 1),
                                   fmtInt(rank), fmtInt(known.length), fmtPct(nat, 1))}
  figure={fmtPct(v, 0)}                                     // «54%»
  denominator={S.tarkib.ofStavka(fmtStavka(r.vrach.shtat))} // «3 127 ставкадан»
  rule={{
    shtat: r.vrach.shtat, band: r.vrach.jismoniy,
    benchmark: nat,                                          // 0,740 of the track
    benchmarkLabel: S.tarkib.benchRepublicShort(fmtPct(nat, 1)),  // «республика 74,0%»
    valueText: fmtPct(v, 1),
    countsText: S.tarkib.ruleCounts(fmtInt(r.vrach.jismoniy), fmtStavka(gap)),
    alt: S.tarkib.ruleAltBench(/* … + the republic value … */),
  }}
  benchmark={isNearlyUnchanged(deltaPp)
    ? { label: S.tarkib.benchRepublic(fmtPct(nat, 1)), delta: S.tarkib.benchNearly }
    : { label: S.tarkib.benchRepublic(fmtPct(nat, 1)),
        delta: `${fmtPp(deltaPp, 1)} ${S.ui.units.pp}` }}
/>
```

- **The benchmark marker is real here.** It sits at the republic's 74,0 % inside this region's own
  track — bullet-graph geometry, the only way a comparator is drawn. `targetMet` is **never** set:
  the national average is a comparison, not a stated target, and green means "target met" only.
- **The near-unchanged branch is live.** `Қашқадарё вилояти` is at 73,6 % against 74,0 % —
  `deltaPp = −0,45`, so `isNearlyUnchanged` is true and the chip prints
  «республикадан деярли фарқ қилмайди (±0,5 фоиз пунктидан кам)» with **no signed delta and no
  arrow**. Every other region prints an explicit signed delta in «фоиз пункти».
- The rank in the sentence is always written with its direction — «энг пастдан 1/14-ўрин» — closing
  audit-i18n §3.2's `region.rankOf` ambiguity.
- **Empty/missing:** if `r.vrach.shtat === 0` the rule takes `band: null` and the figure prints «—»;
  the sentence switches to `S.tarkib.regionFindingNone`. No region is in that state today.

#### Band 2 — Уч далил

The **same three facts as `/tarkib`, in the same order** — the reader learns the screen once — each
now carrying a republic comparator instead of an all-staff one.

| Fact | Сирдарё value | Derivation | Benchmark |
|---|---|---|---|
| Расман бўш ставка | **861** | `r.vrach.bosh` = 860,75 | `basis` «врач штатининг 27,5%»; chip «республикада 11,9%» |
| Яширин бўш ставка | **583,8** | `vrachHidden(r)` = 3 126,5 − 1 682 − 860,75 | `basis` «на банд, на бўш деб кўрсатилмаган»; chip «республикада 14,0%» — the chip compares **shares**, so pass `fmtPct(hidden / r.vrach.shtat, 1)` on the fact's `basis` too (Сирдарё 18,7 %) |
| Врачлар: 5 йилда пенсияга | **44,4 %** | `vrachRisk5Share(r)` = (602 + 144) ÷ 1 682 | chip «республикада 39,4%» |

- Two of the three facts are absolute ставка counts and their comparator is a **share**, so each
  fact's `basis` must print its own share first — otherwise the chip compares an unlike quantity.
  Спец: `basis = S.tarkib.factBoshBasis(fmtPct(bosh / vrachShtat, 1))` and
  `S.tarkib.factHiddenBasisPct(fmtPct(hidden / vrachShtat, 1))`.
- **Empty/missing:** `vrachHidden` is clamped at 0. A 0 renders «0», which is a genuine zero.

#### Band 3 — Қаерда — `Panel` → `DataTable` — «Туманлар кесими»

The band-3 object on a region page is the **district table**, not a `RankedList` + map.
Two reasons, both structural: districts have no page to link to (`RankedItem.href` is required) and
they are not in the bundled GeoJSON, which draws the 14 regions only. The band therefore ships
`WhereBand`-less, as a `SectionHead` + `Panel`, with the worst-first sort doing the ranking work.

| # | Column | Header | Unit | Cell | Source |
|---|---|---|---|---|---|
| 0 | district | Туман (шаҳар) | — | `cellText(d.name, { title: d.name })` → `<th scope="row">` | `r.districts[].name` |
| 1 | shtat | Штат | ставка | `cellNum(d.shtat, fmtStavka(d.shtat))` | `.shtat` |
| 2 | people | Ходимлар | нафар | `cellNum(d.jismoniy, fmtInt(d.jismoniy))` | `.jismoniy` |
| 3 | taminl | Таъминланиш | % | `cellNum(d.jismoniy/d.shtat, fmtPct(d.jismoniy/d.shtat, 1))` | computed |
| 4 | bosh | Расман бўш | ставка | `cellNum(d.bosh, fmtStavka(d.bosh))` | `.bosh` |
| 5 | pens | Пенсия ёшида | нафар | `cellNum(d.pens, fmtInt(d.pens))` | `.pens` |
| 6 | risk5 | 5 йилда пенсияга | % | `cellNum(d.r5/100, fmtPct(d.r5/100, 1))` | **`.r5` is already a percent** |
| 7 | vrachTaminl | Врач таъминоти | % | `cellNum(d.vrachTaminl/100, fmtPct(d.vrachTaminl/100, 1))` | **already a percent** |
| 8 | net | Соф йиллик оқим | нафар | `cellNum(d.sof, fmtSigned(d.sof, 0))` | `.sof` |

- `defaultSort={{ column: 7, direction: "asc" }}` — worst doctor coverage first, matching the
  `<h1>` metric and the parent page's list direction.
- **No `ruleColumn`.** `TarkibDistrict` carries doctor coverage as a bare percentage with no
  numerator/denominator pair, and `ShtatRule` may not be fed a fabricated establishment. This is
  disclosed in §8 item 6 and it is why the district-level doctor deficit in ставка cannot be printed
  anywhere in this product.
- `total`: `S.ui.units.totalRow` = «ЖАМИ» (manifest §3.4 folded `units.*` into `ui.units.*`) — the *region's own stored* aggregates
  (16 756 · 18 609 · 111,1 % · 1 670 · 1 655 · 17,5 % · 53,8 % · −212), which
  `tests/tarkib.test.ts` already proves reconcile to the district rows.
- Rows: 12–23 depending on the region; ≤ 25 always, so **no pagination and no `collapse`.**
- `export`: `tarkib_${regionSlug(name)}_tumanlar_${TARKIB.date}`, `variant="quiet"`, and repeated as
  the primary button in band 5. Closes audit §7.12 — this table could not be exported at all before.
- `note`: `<Note variant="source" items={[S.tarkib.note.districtPct, S.tarkib.note.recalc]} />`.
- **Empty/missing:** a district with `shtat === 0` renders `cellNone()` in columns 3 and 7 («—»,
  sorted last in both directions), never 0 %. None is in that state today.

#### Band 4 — Тафсилот

**4.1 «Тоифалар кесими»** — `DataTable`, 6 category rows + ЖАМИ. Preserves audit must-survive #6
column for column.

`Тоифа` · `Штат бирлиги` (ставка) · `Расман бўш` (ставка) · `Бўшлик даражаси` (%) ·
`Ходимлар` (нафар) · `Таъминланиш` (%) · `1 ходимга ўртача ставка` · `Декрет таътилида` (нафар).

- Rows come from `r.cats[]`, labelled through `S.tarkib.cat[key]` — the label is translated, the
  `key` is data and is never translated.
- `defaultSort={{ column: 5, direction: "asc" }}`; `total` = ЖАМИ from the region's stored fields.
- Сирдарё row 1 is `vrach`: 3 126,5 · 860,75 · 27,5 % · 1 682 · 53,8 % · 1,35 · 47.
- No `ruleColumn` (the route's rule budget is spent in band 1).
- **Empty/missing:** `notibbiy` and `provfarm` can be tiny (Сирдарё: 30 and 51,75 ставка) but never
  null. Where `jismoniy === 0`, columns «Таъминланиш» and «1 ходимга ўртача ставка» are `cellNone()`.

**4.2 «Ходимлар таркиби»** — `CompositionBar dense`, identical construction to `/tarkib` 4.3, fed
from `r.cats` and `total = r.jismoniy`. Сирдарё: врачлар 1 682 (9,0 %), ўрта 10 446 (56,1 %),
кичик 4 066 (21,8 %), бошқа 2 344 (12,6 %), нотиббий+фармацевт 71 (0,4 %). Sums to 18 609.

**4.3 «Ёш гуруҳлари» · «Иш стажи» · «Малака тоифаси»** — three `DistBars`, identical construction to
`/tarkib` 4.4, fed from `r.yosh` / `r.staj` / `r.toifa`, each summing to `r.jismoniy`.
Сирдарё тоифасиз = 14 091 → **75,7 %**, against 69,5 % nationally.

**4.4 «Врач етишмайдиган лавозимлар»** — `DataTable` over `r.gaps` (10 rows), same columns as
`/tarkib` 4.2 **plus** a `1 ходимга ўртача ставка` column, because `TarkibGap.koef` is a real value
on regional rows (Сирдарё's worst lavozim is at 2,25) and 0 only on the national ones. That column
is what distinguishes «ҳеч ким йўқ» from «бир киши икки ўринни олиб турибди» — audit must-survive #7.
`defaultSort` on «Етишмаётган ставка» desc.

**4.5 «Йиллик ҳаракат, жинс ва илмий даража»** — `DataTable`, 7 rows, 3 columns
(`Кўрсаткич` · `Сони` нафар · `Ходимлардан улуши` %). Caption names the denominator.

| Кўрсаткич | Сони | Улуши | Source |
|---|---|---|---|
| Ишга қабул қилинган | 1 259 | 6,8 % | `r.qabul` |
| Ишдан бўшаган | 1 471 | 7,9 % | `r.boshagan` |
| Соф йиллик оқим | −212 | −1,1 % | `r.qabul − r.boshagan`, `fmtSigned` |
| Декрет таътилида | 2 230 | 12,0 % | `r.dekret` |
| Аёллар | 14 905 | 80,1 % | `r.ayol` |
| Эркаклар | 3 704 | 19,9 % | `r.erkak` |
| Илмий даражали | 5 | 0,1 % дан кам | `r.fanD + r.fanN` = 2 + 3 |

- `ayol + erkak = jismoniy` exactly, which is what makes the gender rows safe without a second
  composition bar.
- The last row's share cell is `cellText(S.tarkib.lessThanTenth)` — «0,1 % дан кам» — because
  5 ÷ 18 609 rounds to 0,0 %, and a printed 0,0 % beside a non-zero count is a lie by rounding.
  It is **not** `cellNone()`: the value is known, it is small.
- `note`: `<Note variant="source" items={[S.tarkib.note.dekretInside(fmtInt(r.dekret))]} />` — the
  key is a template, so it takes **this region's** 2 230, not the national 48 364.
- **Empty/missing:** `fanD = fanN = 0` is possible in principle; then the row prints «0» and «0 %».

**4.6 `Note variant="limits"`** — the same four items as `/tarkib`, with item 3 naming this region's
own as-of date. Identical keys, so there is one place to fix them.

#### Band 5 — Топшириқ

```tsx
const under = r.districts.filter((d) => d.vrachTaminl < 70)
                         .sort((a, b) => a.vrachTaminl - b.vrachTaminl);
const top   = r.gaps[0];                       // already deficit-sorted in the data

order = S.tarkib.regionOrder(regionLabel(name, lang), fmtInt(under.length),
          fmtInt(r.districts.length),
          under.slice(0, 3).map((d) => `${d.name} (${fmtPct(d.vrachTaminl/100, 1)})`).join(", "))
      + " " +
        S.tarkib.regionOrderSpec(top.name, fmtStavka(top.shtat), fmtInt(top.jismoniy),
                                 fmtPct(top.jismoniy / top.shtat, 1));
```

Rendered for Сирдарё: «Сирдарё вилоятининг 12 туманидан 7 таси врач таъминоти бўйича 70 % дан
паст: Сардоба (37,2 %), Ширин ш. (39,3 %), Оқолтин (42,5 %). Энг танқис лавозим — Шошилинч тиббий
ёрдам врачи: 296 ставкага 64 нафар (21,6 %).»

- `deadline` omitted (no dated target applies).
- `export` = the district-table spec. `links` = «Лавозимлар кесими ›» (`/tarkib/mutaxassislik`) and
  «Барча ҳудудлар ›» (`/tarkib`).
- **Empty/missing:** if `under.length === 0` the sentence switches to `S.tarkib.regionOrderNone`
  («Барча N туманда врач таъминоти 70 % дан юқори.»). Andijon is closest to that state today with
  1 of 17.

---

### 3C — `/tarkib/mutaxassislik` (`app/tarkib/mutaxassislik/page.tsx`, Server Component)

**`page.tsx` is a Server Component and stays one.** It reads two search params and resolves the
whole screen on the server, so every figure is in the server HTML:

```tsx
const { m, t } = await searchParams;          // Promise<{ m?: string; t?: string }> in this Next
const pickable = SPEC.cats.filter((c) => !c.agg);          // 235 of 237
const fallback = [...pickable].filter((c) => c.grp === "vrach")
                  .sort((a, b) => specGap(b.nat) - specGap(a.nat))[0];   // tez-yordam-vrachi
const cat = pickable.find((c) => c.slug === m) ?? fallback;
const open = t ? SPEC.regionOrder.find((r) => regionSlug(r) === t) : undefined;
```

- **`agg` rows are never selectable and never ranked.** «Врачлар» and «Ўрта тиббиёт ходимлари» are
  group totals; ranking them beside their own members is audit defect 11. They surface instead as
  the **benchmark** in band 1 — which is the only honest use of a group total.
- Two worked examples are used below: **Тез ёрдам врачи** (the default) and, for the null branch,
  `Klinik diagnostika laboratoriya vrachi`.

#### Band 0 — Сарлавҳа

`PageHead title={S.tarkib.h1Spec}` → «Қайси лавозимда врач етишмовчилиги энг катта?».
`sources[0].population = S.tarkib.spec.pop(fmtInt(pickable.length), fmtInt(14))` →
«235 лавозим · 14 ҳудуд». Same `asOf` and `sourceShort` as the other two routes — `SPEC.date` and
`TARKIB.date` are both `2026-01-01`, from the same workbooks, so one stamp is correct.
A `DrilldownRow` «‹ Кадрлар таркиби» → `/tarkib` sits above the `<h1>`.

#### Band P — the picker (`components/tarkib/SpecPicker.tsx`, **client**, route-local)

```tsx
"use client";
export interface SpecPick {
  slug: string; name: string; src: string; grp: SpecCat["grp"];
  pct: number | null;          // geometry + sort only
  pctText: string;             // «63,3%» or «—»
  countsText: string;          // «11 151 ставка · 7 056 нафар»
  gapText: string | null;      // «−4 095» or null when gap <= 0.5
}
export function SpecPicker(props: {
  items: SpecPick[];           // ALREADY sorted by deficit desc, on the server
  selected: string;
  openRegion?: string;         // carried into every href so ?t= survives a switch
  labels: { search: string; all: string; empty: string; sorted: string;
            groups: Array<{ key: string; label: string }>;
            count: (n: string) => never };   // count arrives PRE-CALLED, see below
  countText: string;           // «235 лавозим» for the unfiltered list; recomputed client-side
}): React.ReactElement;
```

- Renders inside one `Panel` (it is a link target list, which justifies a surface): a search
  `<input>`, a wrapped row of seven group `<button>` chips, a count + sort caption, then an `<ol>`
  of `next/link` rows — `href = /tarkib/mutaxassislik?m={slug}` (+ `&t={openRegion}` when set),
  `scroll={false}`.
- **Every row is a real `<a href>` rendered on the server**, so with JavaScript disabled all 235
  lavozims are listed and clickable. Only the search box and the chips are inert. That is what makes
  floor 18 pass on this route.
- Search matches **both** `name` (Cyrillic) and `src` (the Latin workbook spelling), with the same
  apostrophe/whitespace normalisation the current component uses — audit must-survive #19.
  `src` is also printed under the name at `micro`/ink-2 when it differs from `name`, closing
  audit §7.13: an HR officer can verify the match against the source workbook without opening it.
- **No inner scroller.** The list is as tall as it is; the page scrolls. `max-h`/`overflow-y` on a
  list of names is forbidden (design system §6).
- The selected row carries `aria-current="true"` and a 2 px `--color-blue` left rule — never a fill.
- `S.ui.table.rows`-style function strings are **called on the server** and passed as plain strings;
  the live filtered count is recomputed client-side from `useS()`.
- **Empty/missing:** zero matches → `EmptyState kind="zero"` with
  `message = S.tarkib.spec.empty` and `action = { label: S.tarkib.spec.clearFilter, href: "/tarkib/mutaxassislik" }`.

#### Band 1 — Хулоса

```tsx
const v    = cat.nat;
const cov  = specTaminl(v);                    // 0.63279…  → «63,3%»
const gap  = specGap(v);                       // 4 094,5 ставка
const grpAgg = SPEC.cats.find((c) => c.agg && c.grp === cat.grp);   // Врачлар | Ўрта | undefined
const grpCov = grpAgg ? specTaminl(grpAgg.nat) : null;              // 0.740 | 1.194 | null

<Verdict
  sentence={
    v[SV.jismoniy] === 0 ? S.tarkib.spec.findingNone(cat.name, fmtStavka(v[SV.shtat]))
    : gap > 0            ? S.tarkib.spec.finding(cat.name, fmtPct(cov, 1),
                             fmtStavka(v[SV.shtat]), fmtInt(v[SV.jismoniy]), fmtStavka(gap))
    :                      S.tarkib.spec.findingFull(cat.name, fmtPct(cov, 1),
                             fmtStavka(v[SV.shtat]), fmtInt(v[SV.jismoniy]))}
  figure={v[SV.shtat] > 0 ? fmtPct(cov, 0) : "—"}
  denominator={S.tarkib.ofStavka(fmtStavka(v[SV.shtat]))}
  rule={{
    shtat: v[SV.shtat], band: v[SV.shtat] > 0 ? v[SV.jismoniy] : null,
    benchmark: grpCov !== null && grpCov <= 1 ? grpCov : undefined,
    benchmarkLabel: grpCov !== null && grpCov <= 1
      ? S.tarkib.spec.benchGroupShort(S.tarkib.cat[cat.grp], fmtPct(grpCov, 1)) : undefined,
    valueText: v[SV.shtat] > 0 ? fmtPct(cov, 1) : "—",
    countsText: S.tarkib.spec.ruleCounts(fmtInt(v[SV.jismoniy]), fmtStavka(Math.max(0, gap))),
    alt: /* S.tarkib.ruleAlt or ruleAltBench, as on the region page */,
  }}
  benchmark={grpCov !== null && grpCov > 1
    ? { label: S.tarkib.spec.benchGroup(S.tarkib.cat[cat.grp], fmtPct(grpCov, 1)) }
    : undefined}
/>
```

- Rendered for Тез ёрдам врачи: «Тез ёрдам врачи: штатнинг 63,3 % қисми қопланган — 11 151 ставкага
  7 056 нафар ходим, 4 095 ставка етишмайди.» Figure «63 %», rule with the **Врачлар бўйича 74,0 %**
  marker drawn inside the track.
- **Benchmark rule, exhaustively:** `vrach` group → marker at the «Врачлар» agg coverage
  **74,0 %**. `orta` group → the «Ўрта тиббиёт ходимлари» agg coverage is **119,4 %**, past the
  100 % rule, so it is shown as a `Benchmark` **chip only** and no marker is drawn. `kichik`,
  `boshqa`, `notibbiy`, `farm` have **no agg row in the dataset**, so they ship with **no
  benchmark at all** rather than an invented one (num-tradeoff-6).
- **Overfill is real here.** Андижон holds 1 152 people against 900,75 ставка for Тез ёрдам врачи
  (127,9 %); nationally 15 lavozims exceed 100 %. In band 1 the `xl` rule draws the hatched overflow
  zone past the ink 100 % rule, clipped at 125 % with `»`, and the exact value is always printed.
- **Empty/missing:** 14 lavozims have `jismoniy = 0` nationally. The figure prints «—», the rule
  hatches the whole track, and `findingNone` says «N ставка тасдиқланган, ходим йўқ» — **never 0 %**,
  which would read as a measured value.

#### Band 2 — Уч далил

| Fact | Тез ёрдам врачи | Derivation | Benchmark |
|---|---|---|---|
| Расман бўш ставка | **839** | `v[SV.bosh]` = 838,75; basis «штатнинг 7,5 %» | «етишмаётган 4 095 ставканинг 20,5 %и» — `bosh / gap` |
| 1 ходимга ўртача ставка | **1,46** | `specKoef(v)` = 10 311,75 ÷ 7 056; basis prints both numbers | «врачлар бўйича 1,19» — `koef(n.vrach)` = 89 531 ÷ 75 252 |
| 5 йилда пенсияга | **28,5 %** | `specR5Share(v)` = (1 375 + 638) ÷ 7 056; basis names «(баҳо)» | «врачлар бўйича 39,4 %» — `vrachRisk5Share(n)` |

- Fact 1's benchmark is the whole point of the pair: only **one fifth** of this lavozim's shortage is
  declared as vacant. That contrast is the specialty-level version of the national hidden-vacancy
  finding and it is computable for every one of the 235 rows.
- Fact 2's comparator is fixed at the **doctor** ratio 1,19 for `vrach`-group lavozims and at the
  `orta` group's own ratio (239 204,3 ÷ 298 521 = **0,80**) for `orta`; for the four groups with no
  agg row the fact ships **without** a comparator.
- **Empty/missing:** `specR5Share` returns `null` on 4 of 237 national rows
  (`Klinik diagnostika laboratoriya vrachi`, `Klinik–bioximiya vrachi`,
  `Jumladan SEO va JSX oliy ma'lumotli notibbiy mutaxassislari`, `Klinik laboratoriya laboranti`).
  Fact 3 then renders `value = "—"`, `basis = S.tarkib.spec.brokenShort`, and **keeps** its
  benchmark, which is still true. It is never 0 and the fact is never dropped.

#### Band 3 — Қаерда

```tsx
const rows = SPEC.regionOrder.map((name, i) => ({ name, rv: cat.r[i] }));
const items: RankedItem[] = rows
  .map(({ name, rv }) => ({ name, rv, v: rv[SV.shtat] > 0 ? specTaminl(rv) : null }))
  .sort((a, b) => (a.v ?? 2) - (b.v ?? 2))     // nulls last
  .map(({ name, rv, v }, i) => ({
    name, label: regionLabel(name, lang),
    href: `/tarkib/mutaxassislik?m=${cat.slug}&t=${regionSlug(name)}`,
    value: v,
    valueText: v === null ? "—" : fmtPct(v, 1),
    countText: S.tarkib.listCounts(fmtInt(rv[SV.jismoniy]), fmtStavka(rv[SV.shtat])),
    rule: rv[SV.shtat] > 0 ? { shtat: rv[SV.shtat], band: rv[SV.jismoniy] } : null,
    flag: i < 3 && v !== null,
  }));

<WhereBand
  title={S.tarkib.spec.whereTitle(cat.name)}
  hint={S.tarkib.spec.whereHint}
  mapBelow={spreadPp(items.map((i) => i.value).filter((x) => x !== null)) < 15}
  list={<RankedList id="spec-where" items={items} />}
  map={<RegionMap metric="vrachTaminot" data={mapData}
        hrefBase={`/tarkib/mutaxassislik?m=${cat.slug}&t=`}
        metricLabel={S.tarkib.col.taminl}
        breakLabels={breaksOf("vrachTaminot").map((b) => fmtPct(b, 0))}
        ariaLabel={S.tarkib.spec.mapAria(cat.name)} describedById="spec-where" />}
/>
```

- **All 14 regions are always listed.** A region with `shtat = 0` for this lavozim (Сирдарё has no
  Тез ёрдам врачи establishment at all) renders `value: null`, «—», a hatched `md` rule and a hatched
  polygon. It is never dropped, never sorted as 0, never flagged as worst.
- **The class breaks are the same frozen 60 / 70 / 80 / 90 % as `/tarkib`** — deliberately, so two
  lavozims are comparable and so a lavozim is comparable with the national doctor map. Where a
  lavozim's 14 values all fall in one class the map is honestly uniform and the ranked list carries
  the order; that is the correct behaviour of a frozen classifier, not a defect (enc-18).
  `metricLabel` is «Таъминланиш», not «Врач таъминоти» — the scale id is a scale, not a population.
  A `taminot` alias for the `MetricId` is a **non-blocking** foundation request (§11).
- `mapBelow` is computed per lavozim. Тез ёрдам врачи spreads 32,0 → 127,9 % = **95,8 pp**, so the
  map sits beside the list; a lavozim under 15 pp puts the map below.
- Clicking a region — in the list or on the map — opens that region's **district cut for this
  lavozim** in band 4.2, keeping the reader on the lavozim. That is the drilldown the page is for.
- Worst three for Тез ёрдам врачи: Тошкент вилояти **32,0 %** (335 нафар · 1 045 ставка),
  Сурхондарё вилояти 33,2 %, Наманган вилояти 47,9 %.

#### Band 4 — Тафсилот

**4.1 `Panel` → `DataTable` — «Ҳудудлар кесими»** (14 rows + ЖАМИ)

`Ҳудуд` · `Штат` (ставка) · `Ходимлар` (нафар) · `Таъминланиш` (%) · `Расман бўш` (ставка) ·
`Етишмаётган ставка` · `1 ходимга ўртача ставка` · `Пенсия ёшида` (нафар) · `5 йилда пенсияга` (%)

- **No `ruleColumn`.** The shtat/jismoniy pair is real here, so the rule *could* be drawn — but
  band 3 above already ranks these same 14 regions on this same per-lavozim coverage with an `md`
  rule per row, and `00 §3` condition 3 forbids repeating that length in the table. Band 4.2's
  **district** table is a different set of units and keeps its rule.
- `defaultSort={{ column: 3, direction: "asc" }}`, `density="regular"`.
- `total` = **ЖАМИ** built from `cat.nat` — the stored national tuple, never a re-sum of the 14.
- **Null discipline:** `cellNone()` in columns 7 and 8 wherever `v[SV.pens]` or `v[SV.yaqin]` is
  `null` — 48 of the 3 318 regional rows, 13 of 14 regions carrying 3–4 each. `cellNone` sorts last
  in both directions and carries an `sr-only` «маълумот йўқ». **Never 0.**
- Where `v[SV.shtat] === 0`: columns 3, 5 and 6 are `cellNone()`; columns 1, 2 and 4 print a real
  `0`. Coverage is not computable, the counts genuinely are zero, and the table says exactly that.
- `note`: `<Note variant="source" items={[S.tarkib.spec.brokenNote, S.tarkib.note.recalc]} />`,
  the first item rendered **only when** `rows.some(r => r.rv[SV.pens] === null && r.rv[SV.jismoniy] > 0)`.
  Its wording is rewritten from the current build-vocabulary version — see §5.
- `export`: `lavozim_${cat.slug}_${SPEC.date}`, `variant="quiet"`, sheet `S.tarkib.spec.sheet`.
  This closes audit §7.12 for the second of the two un-exportable tables.

**4.2 `Panel` → `components/tarkib/SpecDistricts.tsx` (client, route-local) — «Туманлар кесими»**

- A row of 14 region links, `href = ?m={slug}&t={regionSlug}`, the open one marked with
  `aria-current`. The open region comes from the **URL**, so it survives a lavozim switch
  (audit must-survive #22) and the state is shareable (must-survive #21).
- The panel's **server HTML**, and therefore the no-JavaScript rendering, is
  `<EmptyState kind="not-yet" minHeight={320} message={S.tarkib.spec.distServer}
  action={{ label: S.tarkib.spec.distRegionLink, href: `/tarkib/${t}` }} />` — a complete, correct,
  height-reserved panel with a working escape hatch, never a blank box and never a false figure.
- With JavaScript, one `fetch("/spec-dist/{slug}.json")` per region per session (the existing
  `distCache` map survives) populates a `DataTable`:
  `Туман (шаҳар)` · `Штат` (ставка) · `Ходимлар` (нафар) · `Таъминланиш` (%) · `Расман бўш` (ставка)
  · `Пенсия ёшида` (нафар), sorted worst-first on coverage, with a `<caption>` naming the region and
  the lavozim, and its own `export`.
- Three distinct states, three messages: in flight → `S.tarkib.spec.distLoading` in `body`/ink-2 at
  the reserved height; `data.cats[slug]` absent or empty → `EmptyState kind="zero"`
  (`S.tarkib.spec.distEmpty` — «Бу ҳудудда ушбу лавозим бўйича штат киритилмаган»); fetch rejected →
  `EmptyState kind="failed"` (`S.tarkib.spec.distError`). One never stands in for another.
- **This panel is the only JavaScript-dependent content on any of the three routes.** It asserts no
  figure that band 3, band 4.1 or the region page does not otherwise make available. Recorded as a
  deliberate deviation in §7.

**4.3 `Note variant="limits"`** — the same four `tarkib.limits.*` items, so all three screens carry
one maintained disclosure.

#### Band 5 — Топшириқ

```tsx
const worst = items.filter((i) => i.value !== null).slice(0, 3);
order = S.tarkib.spec.order(cat.name, fmtStavka(Math.max(0, gap)),
          worst.map((w) => `${w.label} (${w.valueText})`).join(", "));
```

Rendered: «Тез ёрдам врачи бўйича 4 095 ставка етишмайди; энг паст учта ҳудуд — Тошкент вилояти
(32,0 %), Сурхондарё вилояти (33,2 %), Наманган вилояти (47,9 %) — тайёрлов ва ишга қабул режасини
топширсин.»

- When `gap <= 0.5` the sentence switches to `S.tarkib.spec.orderFull` («… бўйича штат тўлиқ
  қопланган; ҳудудлар орасидаги фарқ: …»), naming the worst three anyway, because a nationally
  covered lavozim can still be empty in three regions.
- `deadline` omitted. `export` = the 4.1 spec. `links` = «Барча лавозимлар ›» (clears `?m=`) and
  «Кадрлар таркиби ›» (`/tarkib`).

---

## 4. THE CONCLUSION LINE

One computed sentence per route, produced by a template in `lib/i18n/uz.ts` and selected by the
data (D5). No literal is written into a component. All arguments arrive **pre-formatted** from
`lib/format.ts` (audit-i18n §1.6: strings when they carry locale formatting).

### 4A — `/tarkib`

Branch selected by `allShare = taminlShare(n)`. Today `allShare = 1,0747`, so branch A ships.

**Branch A — `allShare >= 1` (true on the bundled data):**

> **«Врач штатининг 74,0% қисми ходим билан қопланган: 101 654 ставкага 75 252 нафар врач;
> барча тоифаларда бу кўрсаткич 107,5%.»**

> RU: **«Врачебные ставки укомплектованы на 74,0%: на 101 654 ставки 75 252 врача;
> по всем категориям тот же показатель — 107,5%.»**

17 UZ words, 18 RU. Every figure is `data/tarkib-2026-08-03.json` as committed:
`national.vrach.shtat` 101 654,25 → `fmtStavka` «101 654»; `national.vrach.jismoniy` 75 252;
75 252 ÷ 101 654,25 = 74,027 % → `fmtPct(…,1)` «74,0%»; 544 674 ÷ 506 809,55 = 107,47 % → «107,5%».

The second clause is the finding, not decoration. It is the contrast the audit calls the finding of
the whole dataset (audit §4.18) and it is the reason the route exists: the establishment as a whole
is over-covered while doctors are not. It is also the route's **only** comparator — `Verdict` gets no
`benchmark` chip on this page, because the comparison is already inside the sentence and floor 22
allows exactly one.

**Branch B — `allShare < 1` (cannot occur today; ships as the guard):**

> **«Врач штатининг ⟨X,X%⟩ қисми ходим билан қопланган: ⟨N⟩ ставкага ⟨M⟩ нафар врач;
> барча тоифаларда бу кўрсаткич ⟨Y,Y%⟩ — у ҳам штатдан паст.»**

> RU: **«Врачебные ставки укомплектованы на ⟨X,X%⟩: на ⟨N⟩ ставки ⟨M⟩ врача;
> по всем категориям — ⟨Y,Y%⟩, тоже ниже штата.»**

```ts
finding:      (pct: string, shtat: string, people: string, allPct: string) => string,
findingUnder: (pct: string, shtat: string, people: string, allPct: string) => string,
```

| Condition | Sentence | `figure` | `rule.band` | Chip |
|---|---|---|---|---|
| `n.vrach.shtat > 0` and `allShare >= 1` | `finding(...)` | `fmtPct(v,0)` = «74%» | `n.vrach.jismoniy` | none |
| `n.vrach.shtat > 0` and `allShare < 1` | `findingUnder(...)` | same | same | none |
| `n.vrach.shtat === 0` | `findingUnder` is not reachable; the route renders `figure="—"` | «—» | `null` (hatched track) | none |

### 4B — `/tarkib/[region]`

> **«Сирдарё вилояти: врач штатининг 53,8% қисми қопланган — энг пастдан 1/14-ўрин,
> республикада 74,0%.»**

> RU: **«Сырдарьинская область: врачебные ставки укомплектованы на 53,8% — 1/14 снизу,
> по республике 74,0%.»**

The region name is followed by a **colon**, never a case suffix: the RU label comes from
`regionLabel(name, "ru")` and Russian region names are not declined by the app.
(The `<h1>` is the one place the UZ locative is used — `${region}да` — and it is safe because all
14 canonical names end in «вилояти», «шаҳри» or «Республикаси», each of which takes «-да»
invariantly. The RU `<h1>` uses the colon form for the same reason as the sentence.)

The rank always carries its direction — «энг пастдан 1/14-ўрин» — closing audit-i18n §3.2's
`region.rankOf` ambiguity, which printed a bare «n / 14».

```ts
regionFinding:     (region: string, pct: string, rank: string,
                    total: string, natPct: string) => string,
regionFindingNone: (region: string, shtat: string) => string,
```

| Condition | Sentence | Chip (`Verdict.benchmark`) |
|---|---|---|
| `r.vrach.shtat > 0`, `\|deltaPp\| > 0,5` | `regionFinding(...)` | `benchRepublic(natPct)` + `` `${fmtPp(deltaPp,1)} ${S.ui.units.pp}` ``, explicit sign both directions |
| `r.vrach.shtat > 0`, `\|deltaPp\| <= 0,5` (`isNearlyUnchanged`) | `regionFinding(...)` | `benchRepublic(natPct)` + `benchNearly`, **no signed delta, no arrow** |
| `r.vrach.shtat === 0` | `regionFindingNone(region, shtat)` | none |

`deltaPp = (vrachTaminlShare(r) − vrachTaminlShare(n)) × 100`, stated in **фоиз пункти**, never `%`
(num-19). Live today: Қашқадарё вилояти −0,45 pp takes the «деярли» branch; the other 13 print a
signed delta (Сирдарё −20,2, Андижон +17,3).

### 4C — `/tarkib/mutaxassislik`

> **«Тез ёрдам врачи: штатнинг 63,3% қисми қопланган — 11 151 ставкага 7 056 нафар ходим,
> 4 095 ставка етишмайди.»**

> RU: **«Врач скорой помощи: штат укомплектован на 63,3% — на 11 151 ставку 7 056 работников,
> не хватает 4 095 ставок.»**

`cat.name` is a **lavozim name — a data string, never translated**; the RU template inserts the same
Uzbek-Cyrillic display name (audit-i18n §1.5, floor: organisation and specialty names are data).

```ts
spec.finding:     (name: string, pct: string, shtat: string,
                   people: string, gap: string) => string,
spec.findingFull: (name: string, pct: string, shtat: string, people: string) => string,
spec.findingNone: (name: string, shtat: string) => string,
```

| Condition | Sentence | `figure` |
|---|---|---|
| `v[SV.jismoniy] === 0` (14 of 237 nationally) | `findingNone` — «⟨Лавозим⟩: ⟨N⟩ ставка тасдиқланган, ходим йўқ.» | «—», whole track hatched |
| `gap > 0,5` (the default and 194 of 235 selectable rows) | `finding` | `fmtPct(cov,0)` |
| `gap <= 0,5` (nationally covered, incl. the 15 over 100 %) | `findingFull` — «… қопланган — ⟨N⟩ ставкага ⟨M⟩ нафар ходим; етишмовчилик йўқ.» | `fmtPct(cov,0)`, overfill hatch past the 100 % rule |

The threshold is **0,5 ставка**, not 0: `shtat` is fractional (0,25 / 0,5 posts are normal), so a gap
of 0,25 ставка is a rounding residue and «1 ставка етишмайди» would be a false claim after
`fmtStavka` rounds it to «0».

---

## 5. COPY TABLE

`lib/i18n/uz.ts` is the source of truth; `ru.ts` mirrors the shape exactly (`satisfies Strings`).
**The whole of `tarkib.*` is rewritten** — the old namespace is deleted, not amended.
`NEW` = key does not exist today · `REPL` = key exists, text changes · `KEEP` = unchanged.

Terminology applied throughout (audit-i18n §5): the fractional post is **штат бирлиги**, its unit is
**ставка**; a declared vacancy is **расман бўш**, its rate is **бўшлик даражаси**; an occupied post
is **банд**; people are **ходим** in prose and **ходимлар** in table headers (never «жисмоний
шахслар»); the ratio is **1 ходимга ўртача ставка**, never «Ўриндошлик» as a column label;
**малака тоифаси** for qualification and **ходимлар тоифаси** for staff category, so «тоифа» never
means two things on one screen; **фоиз пункти**, never «фоиз банди»; **лавозим** for a staffing-table
row, **мутахассислик** only for a clinical discipline; **ЖАМИ** for a subtotal, **РЕСПУБЛИКА** for
the national row.

### 5.1 `tarkib.*` — page furniture, bands 0–2 (all three routes)

| # | Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|---|
| 1 | `navTitle` KEEP | Кадрлар таркиби | Кадровый состав | Nav item (shell) |
| 2 | `h1` REPL | Врач ўринларининг қанчаси эгалланган? | Насколько заняты врачебные ставки? | `/tarkib` band 0 `<h1>`, `<title>` |
| 3 | `h1Region(region)` NEW | `${region}да врач ўринларининг қанчаси эгалланган?` | `${region}: насколько заняты врачебные ставки?` | `/tarkib/[region]` band 0 `<h1>` |
| 4 | `h1Spec` NEW | Қайси лавозимда врач етишмовчилиги энг катта? | В какой должности дефицит врачей наибольший? | `/tarkib/mutaxassislik` band 0 `<h1>` |
| 5 | `sourceShort` REPL | 14 ҳудудий «Кадр» штат-таҳлил дафтари, 03.08.2026 да юклаб олинган | 14 региональных штатно-аналитических файлов «Кадр», выгружены 03.08.2026 | Band 0 stamp, all three routes |
| 6 | `pop(n)` NEW | `${n} нафар ходим` | `${n} работников` | Band 0 stamp, `/tarkib` + region |
| 7 | `backToNational` NEW | Кадрлар таркиби | Кадровый состав | `DrilldownRow` above `<h1>`, region + spec |
| 8 | `finding(pct, shtat, people, allPct)` NEW | `Врач штатининг ${pct} қисми ходим билан қопланган: ${shtat} ставкага ${people} нафар врач; барча тоифаларда бу кўрсаткич ${allPct}.` | `Врачебные ставки укомплектованы на ${pct}: на ${shtat} ставки ${people} врача; по всем категориям тот же показатель — ${allPct}.` | `/tarkib` band 1 |
| 9 | `findingUnder(pct, shtat, people, allPct)` NEW | `Врач штатининг ${pct} қисми ходим билан қопланган: ${shtat} ставкага ${people} нафар врач; барча тоифаларда бу кўрсаткич ${allPct} — у ҳам штатдан паст.` | `Врачебные ставки укомплектованы на ${pct}: на ${shtat} ставки ${people} врача; по всем категориям — ${allPct}, тоже ниже штата.` | `/tarkib` band 1, guard branch |
| 10 | `regionFinding(region, pct, rank, total, natPct)` NEW | `${region}: врач штатининг ${pct} қисми қопланган — энг пастдан ${rank}/${total}-ўрин, республикада ${natPct}.` | `${region}: врачебные ставки укомплектованы на ${pct} — ${rank}/${total} снизу, по республике ${natPct}.` | Region band 1 |
| 11 | `regionFindingNone(region, shtat)` NEW | `${region}: врач штати ${shtat} ставка, ходим йўқ — таъминланиш ҳисобланмайди.` | `${region}: врачебный штат ${shtat} ставок, работников нет — обеспеченность не считается.` | Region band 1, guard |
| 12 | `ofStavka(n)` NEW | `${n} ставкадан` | `из ${n} ставок` | `Figure.denominator`, all three routes |
| 13 | `ruleCounts(people, gap)` NEW | `врачлар ${people} нафар · қопланмаган ${gap} ставка` | `врачей ${people} · не покрыто ${gap} ставок` | `xl` rule `countsText`, `/tarkib` + region |
| 14 | `ruleAlt(shtat, people, pct, unc, uncPct)` NEW | `Штат ${shtat} ставка; ${people} нафар ходим билан қопланган — ${pct}; қопланмаган ${unc} ставка — ${uncPct}.` | `Штат ${shtat} ставок; покрыто ${people} работниками — ${pct}; не покрыто ${unc} ставок — ${uncPct}.` | `ShtatRule.alt`, `/tarkib` + spec |
| 15 | `ruleAltBench(shtat, people, pct, unc, uncPct, bench)` NEW | `Штат ${shtat} ставка; ${people} нафар ходим билан қопланган — ${pct}; қопланмаган ${unc} ставка — ${uncPct}. Таққослаш белгиси: ${bench}.` | `Штат ${shtat} ставок; покрыто ${people} работниками — ${pct}; не покрыто ${unc} ставок — ${uncPct}. Метка сравнения: ${bench}.` | `ShtatRule.alt` where a benchmark marker is drawn |
| 16 | `benchRepublic(pct)` NEW | `республика ўртачаси ${pct}` | `в среднем по республике ${pct}` | Region band 1 chip label |
| 17 | `benchRepublicShort(pct)` NEW | `республика ${pct}` | `республика ${pct}` | Region band 1 `benchmarkLabel` on the rule |
| 18 | `benchNearly` NEW | республикадан деярли фарқ қилмайди (±0,5 фоиз пунктидан кам) | почти не отличается от республики (менее ±0,5 процентного пункта) | Region band 1 chip delta |
| 19 | `benchInRepublic(pct)` NEW | `республикада ${pct}` | `по республике ${pct}` | Region band 2, all three fact chips |
| 20 | `factBosh` NEW | Расман бўш ставка | Официально вакантные ставки | Band 2 fact 1 label, `/tarkib` + region + spec |
| 21 | `factBoshBasis(pct)` NEW | `врач штатининг ${pct}` | `${pct} врачебного штата` | Band 2 fact 1 basis, `/tarkib` + region |
| 22 | `factBoshBench(stavka, pct)` NEW | `барча тоифаларда ${stavka} ставка (${pct})` | `по всем категориям ${stavka} ставок (${pct})` | `/tarkib` band 2 fact 1 chip |
| 23 | `factHidden` NEW | Яширин бўш ставка | Скрытые вакантные ставки | Band 2 fact 2 label, `/tarkib` + region |
| 24 | `factHiddenBasis` NEW | на банд, на бўш деб кўрсатилмаган | не показаны ни занятыми, ни вакантными | `/tarkib` band 2 fact 2 basis |
| 25 | `factHiddenBasisPct(pct)` NEW | `врач штатининг ${pct} — на банд, на бўш деб кўрсатилмаган` | `${pct} врачебного штата — не показаны ни занятыми, ни вакантными` | Region band 2 fact 2 basis |
| 26 | `factHiddenBench(stavka)` NEW | `расман эълон қилинганидан ${stavka} ставка кўп` | `на ${stavka} ставок больше, чем объявлено официально` | `/tarkib` band 2 fact 2 chip |
| 27 | `factRisk` NEW | Врачлар: 5 йилда пенсияга | Врачи: на пенсию за 5 лет | Band 2 fact 3 label, `/tarkib` + region |
| 28 | `factRiskBasis(pens, yaqin, total)` NEW | `${pens} пенсия ёшида + ${yaqin} яқин (баҳо), ${total} врачдан` | `${pens} в пенсионном возрасте + ${yaqin} приближаются (оценка), из ${total} врачей` | Band 2 fact 3 basis |
| 29 | `factRiskBench(pct)` NEW | `барча ходимларда ${pct}` | `по всем работникам ${pct}` | `/tarkib` band 2 fact 3 chip |

### 5.2 `tarkib.*` — bands 3–5 on `/tarkib`

| # | Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|---|
| 30 | `whereTitle` REPL | ҚАЕРДА — врач таъминоти, энг пастдан | ГДЕ — обеспеченность врачами, от наименьшей | `/tarkib` band 3 `<h2>` |
| 31 | `whereHint` NEW | ходимлар сони ÷ штат бирликлари, 14 ҳудуд | число работников ÷ штатные единицы, 14 регионов | `/tarkib` band 3 hint |
| 32 | `listCounts(people, shtat)` NEW | `${people} нафар · ${shtat} ставка` | `${people} чел. · ${shtat} ставок` | `RankedItem.countText`, `/tarkib` + spec |
| 33 | `mapAria` REPL | Ўзбекистон ҳудудлари бўйича врач таъминоти харитаси | Карта обеспеченности врачами по регионам Узбекистана | `RegionMap.ariaLabel`, `/tarkib` |
| 34 | `tableVrachTitle` NEW | Ҳудудлар кесими — врач ўринлари | Разрез по регионам — врачебные ставки | Band 4.1 `Panel.title` |
| 35 | `captionVrach` NEW | Ҳудудлар бўйича врач штати, врачлар сони ва таъминот | Врачебный штат, число врачей и обеспеченность по регионам | Band 4.1 `<caption>` |
| 36 | `tableGapsTitle` REPL | Врач етишмайдиган лавозимлар | Должности с дефицитом врачей | Band 4.2 `Panel.title` |
| 37 | `captionGaps` NEW | Етишмаётган ставка бўйича сараланган лавозимлар | Должности, отсортированные по нехватке ставок | Band 4.2 `<caption>` |
| 38 | `compTitle` KEEP | Ходимлар таркиби | Состав работников | Band 4.3 `Panel.title` |
| 39 | `compAria` NEW | Ходимлар таркиби: врачлар, ўрта ва кичик тиббиёт ходимлари, бошқалар | Состав работников: врачи, средний и младший медперсонал, прочие | `CompositionBar.ariaLabel` |
| 40 | `bandsYosh` KEEP | Ёш гуруҳлари | Возрастные группы | Band 4.4 panel 1 title |
| 41 | `bandsStaj` KEEP | Иш стажи | Стаж работы | Band 4.4 panel 2 title |
| 42 | `bandsToifa` KEEP | Малака тоифаси | Квалификационная категория | Band 4.4 panel 3 title |
| 43 | `yosh[5]` KEEP | 30 ёшгача · 30–39 ёш · 40–49 ёш · 50–59 ёш · 60 ёш ва катта | До 30 лет · 30–39 лет · 40–49 лет · 50–59 лет · 60 лет и старше | `DistBars` band labels |
| 44 | `staj[4]` KEEP | 0–4 йил · 5–9 йил · 10–19 йил · 20 йилдан юқори | 0–4 года · 5–9 лет · 10–19 лет · более 20 лет | `DistBars` band labels |
| 45 | `toifa[3]` KEEP | Олий тоифа · 1 ва 2-тоифа · Тоифасиз | Высшая категория · 1 и 2 категория · Без категории | `DistBars` band labels |
| 46 | `tableAllTitle` NEW | Ҳудудлар кесими — барча ходимлар | Разрез по регионам — все работники | Band 4.5 `Panel.title` |
| 47 | `captionAll` NEW | Ҳудудлар бўйича штат, ходимлар, бўшлик ва йиллик оқим | Штат, работники, вакантность и годовой поток по регионам | Band 4.5 `<caption>` |
| 48 | `orderTitle` NEW | ТОПШИРИҚ | ПОРУЧЕНИЕ | Band 5 `<h2>`, all three routes |
| 49 | `order(list, under, total)` NEW | `Врач таъминоти энг паст учта ҳудуд — ${list} — врач ўринлари бўйича режа топширсин. ${total} тумандан ${under} таси 70% дан паст.` | `Три региона с наименьшей обеспеченностью врачами — ${list} — представят план по врачебным ставкам. Из ${total} районов ${under} ниже 70%.` | `/tarkib` band 5 |
| 50 | `exportVrachLabel` NEW | Врач кесимини Excel'га юклаш | Выгрузить врачебный разрез в Excel | `/tarkib` band 5 primary button |
| 51 | `totalRow` **→ `ui.units.republic`** (manifest §3.4) | РЕСПУБЛИКА | РЕСПУБЛИКА | `TotalRow.label`, `/tarkib` tables 4.1 and 4.5 |

### 5.3 `tarkib.col.*` — every column header on the route

One dictionary, shared by all three routes and by every `ExportSpec`, so the on-screen header and
the xlsx header are the same string.

| # | Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|---|
| 52 | `col.region` KEEP | Ҳудуд | Регион | 4.1, 4.5, spec 4.1 |
| 53 | `col.district` REPL | Туман (шаҳар) | Район (город) | Region band 3, spec 4.2 |
| 54 | `col.lavozim` NEW | Лавозим | Должность | 4.2, region 4.4 |
| 55 | `col.cat` KEEP | Тоифа | Категория | Region 4.1 |
| 56 | `col.shtat` KEEP | Штат | Штат | 4.2, 4.5, region 3/4.1/4.4, spec 4.1/4.2 |
| 57 | `col.vrachShtat` NEW | Врач штати | Врачебный штат | 4.1 |
| 58 | `col.people` REPL | Ходимлар | Работники | 4.2, 4.5, region 3/4.1/4.4, spec 4.1/4.2 |
| 59 | `col.vrachPeople` NEW | Врачлар | Врачи | 4.1 |
| 60 | `col.taminl` REPL | Таъминланиш | Обеспеченность | 4.2, 4.5, region 3/4.1, spec 4.1/4.2 |
| 61 | `col.vrachTaminl` REPL | Врач таъминоти | Обеспеченность врачами | 4.1, region band 3, `/tarkib` map tooltip + `RampKey` |
| 62 | `col.bosh` KEEP | Расман бўш | Официально вакантно | 4.1, 4.5, region 3/4.1, spec 4.1/4.2 |
| 63 | `col.boshRate` REPL | Бўшлик даражаси | Уровень вакантности | 4.5, region 4.1 |
| 64 | `col.hidden` NEW | Яширин бўш ставка | Скрытые вакантные ставки | 4.1, `/tarkib` map tooltip |
| 65 | `col.gap` REPL | Етишмаётган ставка | Не хватает ставок | 4.2, region 4.4, spec 4.1 |
| 66 | `col.pens` KEEP | Пенсия ёшида | В пенсионном возрасте | 4.2, region 3/4.4, spec 4.1/4.2 |
| 67 | `col.risk5` REPL | 5 йилда пенсияга | На пенсию за 5 лет | 4.5, region band 3, spec 4.1 |
| 68 | `col.vrachRisk5` NEW | Врачлар: 5 йилда пенсияга | Врачи: на пенсию за 5 лет | 4.1 |
| 69 | `col.perPerson` REPL | 1 ходимга ўртача ставка | Ставок на одного работника | 4.5, region 4.1/4.4, spec 4.1 |
| 70 | `col.dekret` KEEP | Декрет таътилида | В декретном отпуске | Region 4.1 |
| 71 | `col.net` REPL | Соф йиллик оқим | Чистый годовой поток | 4.5, region band 3 |
| 72 | `col.under70` NEW | 70% дан паст туманлар | Районов ниже 70% | 4.1 |
| 73 | `col.indicator` NEW | Кўрсаткич | Показатель | Region 4.5 |
| 74 | `col.count` NEW | Сони | Количество | Region 4.5 |
| 75 | `col.share` NEW | Ходимлардан улуши | Доля от работников | Region 4.5 |

### 5.4 `tarkib.hint.*` — column definitions, on the header `title`

These carry the definitions that used to live 1 900 px away in the trailing `terms` paragraph
(audit §4.9, §5 «Highest-value consolidations» item 6). Each is a definition, never a judgement.

| # | Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|---|
| 76 | `hint.taminl` NEW | ходимлар ÷ штат бирликлари | работники ÷ штатные единицы | Header `title` on `col.taminl` |
| 77 | `hint.vrachTaminl` NEW | врачлар ÷ врач штат бирликлари | врачи ÷ врачебные штатные единицы | Header `title` on `col.vrachTaminl` |
| 78 | `hint.hidden` NEW | штат − ходимлар − расман бўш | штат − работники − официально вакантно | Header `title` on `col.hidden` |
| 79 | `hint.risk5` NEW | пенсия ёшида + пенсияга яқин (баҳо) ÷ ходимлар | в пенсионном возрасте + приближающиеся (оценка) ÷ работники | Header `title` on `col.risk5`, `col.vrachRisk5` |
| 80 | `hint.under70` NEW | шу ҳудуддаги туманлардан нечтаси 70% дан паст | сколько районов региона ниже 70% | Header `title` on `col.under70` |
| 81 | `hint.perPerson` NEW | банд ставка ÷ ходимлар сони | занятые ставки ÷ число работников | Header `title` on `col.perPerson` |
| 82 | `hint.boshRate` NEW | расман бўш ÷ штат бирликлари | официально вакантно ÷ штатные единицы | Header `title` on `col.boshRate` |
| 83 | `hint.net` NEW | қабул қилинган − ишдан бўшаган | принято − уволено | Header `title` on `col.net` |
| 84 | `hint.gap` NEW | штат бирликлари − ходимлар сони | штатные единицы − число работников | Header `title` on `col.gap` |

### 5.5 `tarkib.note.*`, `tarkib.limits.*`, `tarkib.unit.*`, `tarkib.sheet.*`

Every one is ≤ 25 words (build gate 32) and none contains «хатолик», «нотўғри» or an intensifier.

| # | Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|---|
| 85 | `note.recalc` REPL | Таъминланиш = ходимлар ÷ штат бирликлари. Манба дафтардаги шу номли устун банд ставкага бўлгани учун кўрсаткич қайта ҳисобланган. | Обеспеченность = работники ÷ штатные единицы. Одноимённая колонка исходного файла делит на занятые ставки, поэтому показатель пересчитан. | Under 4.1, region band 3, spec 4.1 |
| 86 | `note.hidden` NEW | Яширин бўш ставка = штат − ходимлар − расман бўш: на банд, на бўш деб кўрсатилмаган ставкалар. | Скрытые вакантные ставки = штат − работники − официально вакантно: не показаны ни занятыми, ни вакантными. | Under 4.1 |
| 87 | `note.koefNat` NEW | «1 ходимга ўртача ставка» республика лавозим қаторларида ҳисобланмаган, шу боис бу жадвалда бу устун йўқ. | «Ставок на одного работника» не рассчитано в республиканских строках должностей, поэтому этой колонки здесь нет. | Under 4.2 |
| 88 | `note.tashkentFlow` NEW | Тошкент шаҳрида қабул ва бўшаган сони бир хил — 4 038 нафар; соф оқим 0 деб ўқилмасин. | В городе Ташкенте принято и уволено поровну — 4 038; читать это как нулевой поток не следует. | Under 4.5 |
| 89 | `note.dekretInside` NEW | Декрет таътилидаги 48 364 нафар ходим ҳар бир таъминланиш кўрсаткичи ичида ҳисобга олинган. | 48 364 работника в декретном отпуске учтены внутри каждого показателя обеспеченности. | Under 4.5, region 4.5 |
| 90 | `note.districtPct` NEW | Туман бўйича таъминланиш манбада тайёр фоиз сифатида берилган; ставкадаги етишмовчилик туман даражасида ҳисобланмайди. | Обеспеченность по районам дана в источнике готовым процентом; нехватка в ставках на уровне района не считается. | Under region band 3 |
| 91 | `limitsTitle` NEW | Бу маълумот нимани кўрсатмайди | Чего эти данные не показывают | `Note variant="limits"`, all three routes |
| 92 | `limits.1` NEW | Аҳоли сони йўқ — 10 000 аҳолига норма ҳисобланмайди; бу маълумот «етарлими» саволига жавоб бермайди. | Численности населения нет — норматив на 10 000 населения не считается; на вопрос «достаточно ли» эти данные не отвечают. | Limits item 1 |
| 93 | `limits.2` NEW | «Пенсияга яқин» — баҳо: 50–59 ёш гуруҳининг ярми, туғилган сана бўйича эмас (эркак 60 / аёл 55). | «Приближающиеся к пенсии» — оценка: половина группы 50–59 лет, не по дате рождения (муж. 60 / жен. 55). | Limits item 2 |
| 94 | `limits.3(date)` NEW | `Маълумот ${date} ҳолатига — сайтдаги энг эски тўплам; уни фақат янги деплой билан янгилаш мумкин.` | `Данные по состоянию на ${date} — самый старый набор на сайте; обновляется только новым деплоем.` | Limits item 3 |
| 95 | `limits.4` NEW | Декрет таътилидагилар ходимлар сони ичида: иш жойида эмас, лекин таъминланиш кўрсаткичига киради. | Находящиеся в декрете входят в число работников: они не на рабочем месте, но учтены в обеспеченности. | Limits item 4 |
| 96 | `unit.people` NEW | нафар | чел. | `DistBars.unit`, printed once per panel |
| 97 | `unit.stavka` NEW | ставка | ставок | Column units in 4.1, 4.2, 4.5 |
| 98 | `sheet.vrach` NEW | Врач ўринлари | Врачебные ставки | xlsx sheet, 4.1 |
| 99 | `sheet.umumiy` NEW | Барча ходимлар | Все работники | xlsx sheet, 4.5 |
| 100 | `sheet.tumanlar` NEW | Туманлар кесими | Разрез по районам | xlsx sheet, region band 3 |
| 101 | `lessThanTenth` NEW | 0,1% дан кам | менее 0,1% | Region 4.5, «Илмий даражали» share cell |

### 5.6 `tarkib.*` — region page only

| # | Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|---|
| 102 | `districtsTitle` NEW | ҚАЕРДА — туманлар, врач таъминоти бўйича энг пастдан | ГДЕ — районы, от наименьшей обеспеченности врачами | Region band 3 `<h2>` |
| 103 | `districtsHint` NEW | манба дафтардан тайёр фоиз; ставкадаги етишмовчилик берилмаган | готовый процент из источника; нехватка в ставках не дана | Region band 3 hint |
| 104 | `captionDistricts(region)` NEW | `${region} туманлари: штат, ходимлар, таъминланиш ва пенсия юки` | `Районы: ${region} — штат, работники, обеспеченность и пенсионная нагрузка` | Region band 3 `<caption>` |
| 105 | `catsTitle` KEEP | Тоифалар кесими | Разрез по категориям | Region 4.1 `Panel.title` |
| 106 | `captionCats` NEW | Ходимлар тоифалари бўйича штат, бўшлик, таъминланиш ва декрет | Штат, вакантность, обеспеченность и декрет по категориям персонала | Region 4.1 `<caption>` |
| 107 | `regionGapsTitle` NEW | Врач етишмайдиган лавозимлар | Должности с дефицитом врачей | Region 4.4 `Panel.title` |
| 108 | `captionRegionGaps` NEW | Ушбу ҳудудда етишмаётган ставка бўйича сараланган лавозимлар | Должности региона, отсортированные по нехватке ставок | Region 4.4 `<caption>` |
| 109 | `movementTitle` NEW | Йиллик ҳаракат, жинс ва илмий даража | Годовое движение, пол и учёная степень | Region 4.5 `Panel.title` |
| 110 | `captionMovement(total)` NEW | `Кўрсаткичлар ва уларнинг ${total} нафар ходимдан улуши` | `Показатели и их доля от ${total} работников` | Region 4.5 `<caption>` |
| 111 | `mv.qabul` REPL | Ишга қабул қилинган | Принято на работу | Region 4.5 row |
| 112 | `mv.boshagan` REPL | Ишдан бўшаган | Уволено | Region 4.5 row |
| 113 | `mv.net` NEW | Соф йиллик оқим | Чистый годовой поток | Region 4.5 row |
| 114 | `mv.dekret` KEEP | Декрет таътилида | В декретном отпуске | Region 4.5 row |
| 115 | `mv.ayol` KEEP | Аёллар | Женщины | Region 4.5 row |
| 116 | `mv.erkak` KEEP | Эркаклар | Мужчины | Region 4.5 row |
| 117 | `mv.fan` REPL | Илмий даражали | С учёной степенью | Region 4.5 row |
| 118 | `regionOrder(region, under, total, list)` NEW | `${region}нинг ${total} туманидан ${under} таси врач таъминоти бўйича 70% дан паст: ${list}.` | `${region}: из ${total} районов ${under} ниже 70% по обеспеченности врачами — ${list}.` | Region band 5, sentence 1 |
| 119 | `regionOrderNone(total)` NEW | `Барча ${total} туманда врач таъминоти 70% дан юқори.` | `Во всех ${total} районах обеспеченность врачами выше 70%.` | Region band 5, guard |
| 120 | `regionOrderSpec(name, shtat, people, pct)` NEW | `Энг танқис лавозим — ${name}: ${shtat} ставкага ${people} нафар (${pct}).` | `Самая дефицитная должность — ${name}: на ${shtat} ставок ${people} чел. (${pct}).` | Region band 5, sentence 2 |
| 121 | `exportDistrictsLabel` NEW | Туманлар кесимини Excel'га юклаш | Выгрузить разрез по районам в Excel | Region band 5 primary button |
| 122 | `allRegions` NEW | Барча ҳудудлар | Все регионы | Region band 5 link → `/tarkib` |
| 123 | `allRegionsHint` NEW | 14 ҳудуд, врач таъминоти бўйича рейтинг | 14 регионов, рейтинг по обеспеченности врачами | Region band 5 link hint |

`regionOrder` is the one place a case suffix is attached to a data string. It is safe: all 14
canonical names end in «вилояти», «шаҳри» or «Республикаси», and every one of those takes «-нинг»
unchanged. The RU template uses the colon form instead, because Russian names are not declined.

### 5.7 `tarkib.spec.*` — `/tarkib/mutaxassislik`

| # | Key | Uzbek Cyrillic | Russian | Where it appears |
|---|---|---|---|---|
| 124 | `spec.pop(n, regions)` NEW | `${n} лавозим · ${regions} ҳудуд` | `${n} должностей · ${regions} регионов` | Band 0 stamp |
| 125 | `spec.pickTitle` NEW | Лавозим танланг | Выберите должность | Band P `Panel.title` |
| 126 | `spec.search` REPL | Лавозим номи бўйича қидириш… (мас. кардиолог) | Поиск по названию должности… (напр. кардиолог) | Band P search `<input>` placeholder + `aria-label` |
| 127 | `spec.all` KEEP | Барчаси | Все | Band P chip 1 |
| 128 | `spec.grp.vrach` NEW | Врачлар | Врачи | Band P chip |
| 129 | `spec.grp.orta` NEW | Ўрта тиббиёт | Средний медперсонал | Band P chip |
| 130 | `spec.grp.kichik` NEW | Кичик тиббиёт | Младший медперсонал | Band P chip |
| 131 | `spec.grp.boshqa` NEW | Бошқа | Прочие | Band P chip |
| 132 | `spec.grp.notibbiy` NEW | Олий маълумотли нотиббий | Немедицинские с высшим образованием | Band P chip |
| 133 | `spec.grp.farm` NEW | Провизор ва фармацевт | Провизоры и фармацевты | Band P chip |
| 134 | `spec.count(n)` REPL | `${n} лавозим` | `${n} должностей` | Band P caption; counts the selectable rows only (`agg` excluded) |
| 135 | `spec.sortedByGap` REPL | етишмаётган ставка бўйича сараланган | отсортировано по нехватке ставок | Band P caption |
| 136 | `spec.empty` REPL | Мос лавозим топилмади | Подходящих должностей не найдено | Band P `EmptyState kind="zero"` |
| 137 | `spec.clearFilter` NEW | Барча лавозимларни кўрсатиш | Показать все должности | Band P empty-state action → `/tarkib/mutaxassislik` |
| 138 | `spec.finding(name, pct, shtat, people, gap)` NEW | `${name}: штатнинг ${pct} қисми қопланган — ${shtat} ставкага ${people} нафар ходим, ${gap} ставка етишмайди.` | `${name}: штат укомплектован на ${pct} — на ${shtat} ставок ${people} работников, не хватает ${gap} ставок.` | Spec band 1 |
| 139 | `spec.findingFull(name, pct, shtat, people)` NEW | `${name}: штатнинг ${pct} қисми қопланган — ${shtat} ставкага ${people} нафар ходим; етишмовчилик йўқ.` | `${name}: штат укомплектован на ${pct} — на ${shtat} ставок ${people} работников; нехватки нет.` | Spec band 1 |
| 140 | `spec.findingNone(name, shtat)` NEW | `${name}: ${shtat} ставка тасдиқланган, ходим йўқ.` | `${name}: утверждено ${shtat} ставок, работников нет.` | Spec band 1, 14 lavozims |
| 141 | `spec.ruleCounts(people, gap)` NEW | `ходимлар ${people} нафар · қопланмаган ${gap} ставка` | `работников ${people} · не покрыто ${gap} ставок` | Spec `xl` rule `countsText` |
| 142 | `spec.benchGroupShort(group, pct)` NEW | `${group} бўйича ${pct}` | `по группе «${group}» ${pct}` | Spec band 1 `benchmarkLabel` on the rule |
| 143 | `spec.benchGroup(group, pct)` NEW | `${group} бўйича таъминланиш ${pct}` | `обеспеченность по группе «${group}» ${pct}` | Spec band 1 chip, used when the group figure exceeds 100 % |
| 144 | `spec.factBoshBasis(pct)` NEW | `штатнинг ${pct}` | `${pct} штата` | Spec band 2 fact 1 basis |
| 145 | `spec.factBoshBench(pct, gap)` NEW | `етишмаётган ${gap} ставканинг ${pct}и` | `${pct} от недостающих ${gap} ставок` | Spec band 2 fact 1 chip |
| 146 | `spec.factKoefBasis(band, people)` NEW | `банд ставка ÷ ходим — ${band} ÷ ${people}` | `занятые ставки ÷ работники — ${band} ÷ ${people}` | Spec band 2 fact 2 basis |
| 147 | `spec.benchKoef(group, ratio)` NEW | `${group} бўйича ${ratio}` | `по группе «${group}» ${ratio}` | Spec band 2 fact 2 chip |
| 148 | `spec.factRisk` NEW | 5 йилда пенсияга | На пенсию за 5 лет | Spec band 2 fact 3 label |
| 149 | `spec.factRiskBasis(pens, yaqin, total)` NEW | `${pens} пенсия ёшида + ${yaqin} яқин (баҳо), ${total} ходимдан` | `${pens} в пенсионном возрасте + ${yaqin} приближаются (оценка), из ${total} работников` | Spec band 2 fact 3 basis |
| 150 | `spec.benchRisk(group, pct)` NEW | `${group} бўйича ${pct}` | `по группе «${group}» ${pct}` | Spec band 2 fact 3 chip |
| 151 | `spec.whereTitle(name)` NEW | `ҚАЕРДА — ${name}, ҳудудлар, энг пастдан` | `ГДЕ — ${name}, регионы, от наименьшей` | Spec band 3 `<h2>` |
| 152 | `spec.whereHint` NEW | ходимлар ÷ штат бирликлари; шкала /tarkib билан бир хил | работники ÷ штатные единицы; шкала та же, что на /tarkib | Spec band 3 hint |
| 153 | `spec.mapAria(name)` NEW | `${name} бўйича ҳудудлар таъминоти харитаси` | `Карта обеспеченности по регионам: ${name}` | Spec `RegionMap.ariaLabel` |
| 154 | `spec.tableTitle` KEEP | Ҳудудлар кесими | Разрез по регионам | Spec 4.1 `Panel.title` |
| 155 | `spec.captionRegions(name)` NEW | `${name} бўйича 14 ҳудуд: штат, ходимлар, таъминланиш ва етишмовчилик` | `14 регионов по должности «${name}»: штат, работники, обеспеченность и нехватка` | Spec 4.1 `<caption>` |
| 156 | `spec.brokenNote` REPL | «—» — бу лавозимнинг айрим ҳудудлардаги манба қатори текширувдан ўтмади; пенсия ва декрет сони кўрсатилмади. Штат ва ходим сони ишончли. | «—» — в некоторых регионах исходная строка этой должности не прошла проверку; пенсия и декрет не показаны. Штат и число работников достоверны. | Under spec 4.1, conditional |
| 157 | `spec.brokenShort` NEW | манба қатори текширувдан ўтмади | исходная строка не прошла проверку | Spec band 2 fact 3 basis, null branch |
| 158 | `spec.distTitle` NEW | Туманлар кесими | Разрез по районам | Spec 4.2 `Panel.title` |
| 159 | `spec.distServer` NEW | Туман кесимини кўриш учун юқоридаги рўйхатдан ёки харитадан ҳудудни танланг. | Чтобы увидеть разрез по районам, выберите регион в списке выше или на карте. | Spec 4.2 server HTML / no-JS `EmptyState` |
| 160 | `spec.distRegionLink` NEW | Ҳудуд саҳифасига ўтиш | Перейти на страницу региона | Spec 4.2 empty-state action → `/tarkib/{t}` |
| 161 | `spec.distLoading` KEEP | Туманлар юкланмоқда… | Загрузка районов… | Spec 4.2, in flight |
| 162 | `spec.distEmpty` KEEP | Бу ҳудудда ушбу лавозим бўйича штат киритилмаган | В этом регионе штат по данной должности не заведён | Spec 4.2 `EmptyState kind="zero"` |
| 163 | `spec.distError` KEEP | Туманлар маълумотини юклаб бўлмади | Не удалось загрузить данные по районам | Spec 4.2 `EmptyState kind="failed"` |
| 164 | `spec.captionDistricts(region, name)` NEW | `${region} туманлари, ${name} бўйича` | `Районы: ${region}, должность «${name}»` | Spec 4.2 `<caption>` |
| 165 | `spec.order(name, gap, list)` NEW | `${name} бўйича ${gap} ставка етишмайди; энг паст учта ҳудуд — ${list} — тайёрлов ва ишга қабул режасини топширсин.` | `По должности «${name}» не хватает ${gap} ставок; три региона с наименьшей обеспеченностью — ${list} — представят план подготовки и найма.` | Spec band 5 |
| 166 | `spec.orderFull(name, list)` NEW | `${name} бўйича штат тўлиқ қопланган; ҳудудлар орасидаги фарқ: ${list}.` | `По должности «${name}» штат покрыт полностью; разброс по регионам: ${list}.` | Spec band 5, `gap <= 0,5` |
| 167 | `spec.exportLabel` NEW | Ҳудудлар кесимини Excel'га юклаш | Выгрузить разрез по регионам в Excel | Spec band 5 primary button |
| 168 | `spec.sheet` NEW | Лавозим кесими | Разрез по должности | xlsx sheet, spec 4.1 |
| 169 | `spec.navBtn` REPL | Лавозимлар кесими | Разрез по должностям | 4.2 `aside`, `/tarkib` + region band 5 link |
| 170 | `spec.navHint` NEW | ҳар бир лавозим бўйича таъминланиш ва етишмаётган ставка | обеспеченность и нехватка ставок по каждой должности | link hint beside `spec.navBtn` |
| 171 | `spec.allLavozims` NEW | Барча лавозимлар | Все должности | Spec band 5 link, clears `?m=` |
| 172 | `spec.allLavozimsHint` NEW | танланган лавозим тозаланади | выбранная должность сбрасывается | Spec band 5 link hint |

`spec.grp.*` exists because `SpecCat.grp` uses the key `farm` while `tarkib.cat.*` uses `provfarm`;
the chip row is keyed by `grp` and must not depend on that mismatch. Band 1's benchmark label still
reads `S.tarkib.cat[cat.grp]`, which is only ever evaluated for `vrach` and `orta` — the only two
groups that carry an `agg` row — so it never reaches the missing `farm` key.

### 5.8 Keys consumed outside the `tarkib` namespace

| Key | Uzbek Cyrillic | Russian | Note |
|---|---|---|---|
| `units.totalRow` KEEP | ЖАМИ | ИТОГО | `TotalRow.label` on the region tables and spec 4.1. `tarkib.totalRow` («РЕСПУБЛИКА») is used on the two national tables only. The glossary's rule — ЖАМИ for a subtotal, РЕСПУБЛИКА for the national row — is what decides which. |
| `ui.asOf(date)` | `${date} ҳолатига` | `по состоянию на ${date}` | Band 0 stamp |
| `ui.units.pp` | фоиз пункти | процентного пункта | Region band 1 chip delta |
| `ui.units.people` · `ui.units.stavka` | нафар · ставка | чел. · ставок | Column units |
| `ui.export.label` | Excel'га юклаш | Выгрузить в Excel | `variant="quiet"` toolbar buttons on all five exporting tables |
| `ui.table.rows` · `sortedBy` · `asc` · `desc` · `sortBy` · `worst` · `noData` · `searchLabel` · `filterEmpty` | — | — | `DataTable` chrome; `noData` is the `sr-only` on every `cellNone()` |
| `ui.map.hint` · `loading` · `noData` | — | — | `RegionMap` chrome. `ui.map.relativeScale` is **not** used on this route — both maps are absolute |
| `ui.note.source` · `ui.note.limits` | — | — | `Note` titles |
| `ui.empty.notYet` · `zero` · `failed` | — | — | `EmptyState` kinds in band P and spec 4.2 |
| `regionLabel(name, lang)` | — | — | Not a dictionary key. Region names come from `lib/regions.ts`; district, lavozim and organisation names are **never** translated |

`ui.rule.alt` is deliberately **not** consumed (§3A band 1): its wording says «Банд», and this
route's rule is fed a head-count, not банд ставка. The route passes `tarkib.ruleAlt` /
`tarkib.ruleAltBench` instead.

### 5.9 Deleted keys

`title`, `subtitle`, `asOf`, `sourceNote`, `shtat`, `shtatHint`, `jismoniy`, `jismoniyHint`,
`pensTile`, `pensTileHint`, `riskTile`, `riskTileHint`, `heroEyebrow`, `heroTail`, `heroBosh`,
`heroHidden`, `mapTitle`, `mapHint`, `mapKey`, `rankingTitle`, `rankingHint`, `vrachUnit`, `rankOf`,
`compHint`, `catCol.*`, `gapsTitle`, `gapsHint`, `gapUnit`, `gapCol.*`, `distTitle`, `distHint`,
`distCol.*`, `tableTitle`, `export`, `sheet` (scalar), `col.n`, `col.vak`, `col.vrach`, `col.r5`,
`col.sof`, `facts.*`, `gender.*`, `terms`, `qualityNote`, `cat.notibbiy`, `cat.provfarm`,
`spec.title`, `spec.subtitle`, `spec.grpShort.*`, `spec.kpi.*` (16 keys), `spec.listUnit`,
`spec.clickHint`, `spec.pensShort`, `spec.regionsTitle`, `spec.barNote`.

Reasons, grouped: the KPI tiles are gone (§7), so all eight tile labels and all sixteen `spec.kpi.*`
go with them; `terms` and `qualityNote` are redistributed into `hint.*`, `note.*` and `limits.*` next
to the numbers they qualify (audit §4.9); `mapKey`/`barNote` are `RampKey`'s job; `mapHint` and
`clickHint` promised click-throughs that the primitives now really provide; `rankOf` printed a rank
with no direction; `col.vak` / `distCol.vak` / `catCol.vak` were three names for one quantity;
`pensShort` («пенсияда») stated a fact the data does not support; `gender.*` and `facts.*` are
absorbed by the region page's 4.5 table; `cat.notibbiy` and `cat.provfarm` are replaced by the single
named aggregate `cat.rest`; `gapUnit`, `facts.ayol`, `gapCol.koef` and `pensTileHint` were shipped,
translated and never rendered (audit §4.22).

**Key count added by this route: 172 in `tarkib.*` (including the three array-valued band-label keys
counted once each), plus 2 reused (`ui.units.totalRow`, `ui.units.republic`) and the `ui.*` set the primitives own.**

---

## 6. INTERACTION

### 6.1 Focus order

**`/tarkib`** (Tab from the top of `<main>`): (1) ranked-list rows 1…14, each one `<a>` covering the
whole row, in visual rank order; (2) 4.1 sortable header `<button>`s, left to right; (3) 4.1 region
links, top to bottom in the current sort; (4) 4.1 `ExportButton`; (5) 4.2 «Лавозимлар кесими ›»;
(6) 4.2 headers, then 4.5 headers, region links and `ExportButton`; (7) band 5 `ExportButton`
(primary), then the drilldown link.

**`/tarkib/[region]`:** (1) the `DrilldownRow` back-link above the `<h1>`; (2) band 3 district-table
headers and `ExportButton` — district name cells are **not** links, there is no district page;
(3) 4.1, 4.4, 4.5 headers in DOM order; (4) band 5 export + two links.

**`/tarkib/mutaxassislik`:** (1) back-link; (2) band P search `<input>`; (3) the seven group chips;
(4) the lavozim rows, in the displayed (deficit-sorted, then filtered) order; (5) band 3 ranked-list
rows; (6) 4.1 headers, `ExportButton`; (7) 4.2 region tabs, then its table; (8) band 5.

Bands 0, 1 and 2 contain no focusable element on any of the three routes. Maps are `role="img"` and
are never tab stops; the ranked list beside them is the keyboard path (floor 8). Nothing lands under
the sticky chrome (`scroll-margin-top: 7rem`).

### 6.2 Pointer and hover

| Trigger | Effect | Duration |
|---|---|---|
| Hover/focus a ranked-list row | row ground → `--color-paper`; `useRegionHover().setActive(name)` | 120 ms ease-out |
| Hover a map polygon | 2 px `--color-ink` outline; the paired list row highlights | 120 ms |
| Hover/focus a list row | the paired polygon takes the same outline — the two-way linkage of `TarkibBoard.tsx:25` survives | 120 ms |
| Hover a table row | ground → `--color-paper` | 120 ms |
| Map tooltip | `confine: true`, `enterable: true`, `Escape` dismisses | — |
| `:focus-visible` | 2 px `--color-blue` ring, 2 px offset | instant |

Nothing else moves. No `Reveal`, no `RevealGroup`, no `AnimatedNumber` count-up, no aurora — the
three defects audit §4.14/§4.15 names, and the reason `/tarkib` and its two children behaved
differently from each other.

### 6.3 Click targets and URLs

| Object | URL |
|---|---|
| `/tarkib` list row · map polygon · 4.1 region cell · 4.5 region cell | `/tarkib/{regionSlug(name)}` |
| `/tarkib` 4.2 aside and band 5 link | `/tarkib/mutaxassislik` |
| Region page back-link and band 5 «Барча ҳудудлар ›» | `/tarkib` |
| Region page band 5 «Лавозимлар кесими ›» | `/tarkib/mutaxassislik` |
| Spec band P row | `/tarkib/mutaxassislik?m={slug}` (+ `&t={openRegion}` when a region is open) |
| Spec band 3 list row · map polygon | `/tarkib/mutaxassislik?m={slug}&t={regionSlug(name)}` |
| Spec 4.2 region tab | same, `t` only |
| Spec 4.2 no-JS escape hatch | `/tarkib/{t}` |
| Spec band 5 «Барча лавозимлар ›» | `/tarkib/mutaxassislik` (clears `?m=`) |

`?m=` and `?t=` are the whole client state: the selection is deep-linkable (must-survive #21) and the
open region survives a lavozim switch (must-survive #22) because it lives in the URL, not in
`useState`. All picker and list rows are `next/link` with `scroll={false}`, so switching a lavozim
does not throw the reader back to the top of the page.

### 6.4 Sorting

| Table | Default | Direction |
|---|---|---|
| 4.1 Ҳудудлар — врач ўринлари | col 3 «Врач таъминоти» | `asc` — worst first |
| 4.2 Лавозимлар | col 4 «Етишмаётган ставка» | `desc` — largest deficit first (the panel's subject; the caption states it) |
| 4.5 Ҳудудлар — барча ходимлар | col 3 «Таъминланиш» | `asc` — Тошкент шаҳри 76,1 % first |
| Region band 3 Туманлар | col 7 «Врач таъминоти» | `asc` |
| Region 4.1 Тоифалар | col 5 «Таъминланиш» | `asc` |
| Region 4.4 Лавозимлар | «Етишмаётган ставка» | `desc` |
| Spec 4.1 Ҳудудлар | col 3 «Таъминланиш» | `asc` |
| Spec 4.2 Туманлар | «Таъминланиш» | `asc` |

Every numeric column is sortable; name columns sort alphabetically by the **displayed** label.
Sortable headers are `<button>`s inside `<th>`; `aria-sort` is set on the sorted column only, with a
visible ▲/▼. `cellNone()` sorts last in both directions. Every `<caption>` states the applied sort,
so a re-sorted screenshot is self-describing (floor 29). Region 4.5 «Йиллик ҳаракат» is **not**
sortable: its seven rows are a fixed narrative order, not a ranking.

### 6.5 Filtering and expansion

Band P is the only filter on the route: free text over `name` (Cyrillic) **and** `src` (the Latin
workbook spelling), with the current component's apostrophe/whitespace normalisation, plus seven
mutually exclusive group chips (must-survive #19, #20). Everything else is unfiltered.

**No collapse and no pagination anywhere.** Row counts are 12–14 (4.1, 4.5, spec 4.1), 12 (4.2),
12–23 (districts), 6 (cats), 7 (movement), 235 (band P) — the picker is a link list on the page
scroll, never an inner scroller (design system §6). The `max-h-[420px]` trap on the 14-row ranking
(audit §4.24) does not return. Spec 4.2's district table is the only lazily loaded object; it
expands in place at its reserved 320 px.

### 6.6 Export

`ExportButton` dynamically imports `xlsx`. **Five exports, one spec object each**, used both by the
table toolbar (`variant="quiet"`) and, where one exists, by the band-5 primary button — so on-screen
truth and exported truth are the same columns in the same order plus the stored total row:

`tarkib_vrach_2026-01-01` · `tarkib_umumiy_2026-01-01` ·
`tarkib_{region}_tumanlar_2026-01-01` · `lavozim_{slug}_2026-01-01` ·
`lavozim_{slug}_{region}_tumanlar_2026-01-01`.

Filenames are ASCII. Region names go through `regionLabel(name, lang)`; canonical Cyrillic keys are
never exported. Numbers stay numbers so Excel can sum them. This closes audit §7.12 — today only
`TarkibTable` can export, and the district and specialty tables, the two most letter-bound artefacts
on the route, cannot.

### 6.7 Language switch

`LangSwitch` writes the cookie in a Server Function and calls `router.refresh()`. All three pages are
Server Components, so every string prop of `RegionMap` / `RankedList` / `DataTable` / `SpecPicker`
arrives already translated and ECharts redraws with new labels. `SpecPicker` and `SpecDistricts` are
the two client components; both read `useS()` and both receive their function-derived strings
pre-called from the server. Region names come from `regionLabel`; **district, lavozim and
organisation names are never translated** (must-survive #24), and `?m=` / `?t=` slugs are language
independent, so a link pasted from the RU site opens the same lavozim on the UZ site.

---

## 7. WHAT WAS CUT AND WHY

### 7.1 The audit's protection list, item by item

| # | Must survive | Where it lives now |
|---|---|---|
| 1 | Doctor coverage as people ÷ stavka, recomputed; national 74,0 % | Band 1 `figure-xl` + `xl` rule on all three routes; `note.recalc` under 4.1, region band 3 and spec 4.1 |
| 2 | Hidden vacancy 14 279 | Band 2 fact 2 (its own 24 px figure), 4.1 column 5, the `/tarkib` map tooltip, `note.hidden` |
| 3 | Declared vacancy kept separate from hidden | Two separate facts, two separate columns; the two are never summed on screen — only the identity 12 123 + 14 279 = 26 402 is stated |
| 4 | The 107,5 % vs 74,0 % contrast | §4 branch A — it **is** the conclusion sentence, no longer derivable only by the reader |
| 5 | `pens`, `pens + yaqin`, `risk5Share`, and the estimate disclosure | Band 2 fact 3 (all-staff comparator), 4.1 col 6, 4.5 col 7, region 4.5; the basis line prints «(баҳо)» and `limits.2` names the method |
| 6 | Per-category table, 7 columns + reconciled ЖАМИ | Region 4.1 «Тоифалар кесими», column for column, `total` from the region's stored fields |
| 7 | Moonlighting `koef` | Renamed «1 ходимга ўртача ставка»: 4.5 col 6, region 4.1, region 4.4, spec band 2 fact 2, spec 4.1. Blocked on `fmtRatio` (§3A 4.5) |
| 8 | District rows worst-first, incl. `sof` and `r5` | Region band 3, promoted from band 4 to band 3 — it is the region page's «Қаерда» |
| 9 | Specialty deficits with `gap`, gap share and pension count | 4.2 (all 12 rows), region 4.4, spec 4.1 |
| 10 | 237 × 14 + district drill-down | Band P + spec band 3 + spec 4.1 + spec 4.2 |
| 11 | `null` / «—» honesty markers | `cellNone()` everywhere; spec 4.1 columns 7–8, spec band 2 fact 3, `spec.brokenNote`; §8 items 10–11 |
| 12 | Rank out of 14 | Region band 1 sentence, with its direction stated |
| 13 | Gender, `dekret`, `qabul`/`boshagan`/net, `toifa`, degrees, age, tenure | Region 4.5 (7 rows) + 4.4/region 4.3 `DistBars`; `toifa`, `yosh`, `staj` now also exist **nationally**, closing audit §7.8–7.9 |
| 14 | Reconciling total row on every table | `TotalRow` on all seven tables, built from stored aggregates, never a client re-sum |
| 15 | Provenance, and "this is not the ARGOS constructor" | `sourceShort` in band 0 names the workbooks and both dates; §8 item 5 keeps the two populations apart |
| 16 | Map/ranking hover linkage | §6.2, `useRegionHover`, both directions |
| 17 | Region click-through from map, ranking and table | §6.3, all four entry points |
| 18 | XLSX export of the regional cross-section | §6.6, and four more exports besides |
| 19 | Search over Cyrillic name **and** Latin `src` | Band P; `src` is now also **displayed** at `micro`, closing audit §7.13 |
| 20 | Group filter chips | Band P, `spec.grp.*` |
| 21 | Deep-linkable `?m=` | §6.3 |
| 22 | Region expansion persisting across specialty switches | `?t=` in the URL, §6.3 |
| 23 | Sort toggle on doctor coverage | §6.4, `aria-sort` + visible arrow |
| 24 | UZ/RU parity, data strings untranslated | §6.7 |
| 25 | Print stylesheet behaviour | §9.3 — extended: the header and footer now print |

Nothing on the list was lost. Four items changed **form**: #7 `koef` is never again labelled
«Ўриндошлик» as a column head; #8 district rows move up a band; #12 the rank moves from the faintest
style on the page into the conclusion sentence; #25 print stops hiding the ministry attribution.

### 7.2 Cut, with the reason

| Cut | Reason |
|---|---|
| The 4 KPI tiles on `/tarkib` and on `[region]`, and the 8 on the spec page | 12 equal-weight figures against one hero that was only 10 % larger (audit §4.5, §4.12). Replaced by three facts that are each new information |
| `TarkibHero`'s gradient progress bar | Gradient applied to the filled element, so it rescaled with the value: every bar started red and ended green (audit §4.4). Replaced by the `xl` `ShtatRule` |
| `TarkibMap`'s local `RAMP` and `coverageColor`/`rampColor` | Two colour scales for one metric 40 px apart (audit §4.1, blocking). One class function, `classOf("vrachTaminot", …)` |
| Three of the four coverage colour scales (0,80/0,95 · 60/85 · 0,50→1,00) | Audit §4.2, blocking. Frozen breaks 60/70/80/90 serve the whole route, and are the same on `/tarkib` and on the spec map so two lavozims compare |
| Six unlabelled bar normalisations | Audit §4.3. Bars are either `ShtatRule` geometry (a real establishment denominator) or `DistBars` with a printed `axisMax`; a full bar always means full |
| Status hues as categorical fills in `CompositionPanel`/`CompositionStack`/`BandBars` | Audit §4.6. One hue ramp, classes assigned in category order, every segment direct-labelled |
| `CompositionStack.tsx` as a second file | It duplicated `SEGMENTS` and promised to agree with `CompositionPanel` (audit §4.16). One `CompositionBar` with `dense` |
| The choropleth **or** the list — the audit offered a choice; both are kept | The list is first in DOM and carries every value; the map is illustration. Kept because the spread is 37,5 pp, well over the 15 pp floor, and because the spec map's frozen breaks make lavozims comparable at a glance |
| The rank `№` column, `col.n` | Row order plus the caption's stated sort carry it |
| `hidden sm:/md:/lg:table-cell` on data columns | On-screen truth ≠ exported truth (audit §4.8). No column is dropped at any width |
| `max-h-[420px]` on the ranking, `max-h` + sticky on the 237-row picker | Inner scrollers hide rows from a screenshot (audit §4.24) |
| `Reveal`, `RevealGroup`, `AnimatedNumber`, the aurora, the 46 px grid, `backdrop-filter` | Design system §10; also the reason sibling pages behaved differently (audit §4.15) |
| The 1 px `bg-white/40` 100 % tick | The only benchmark on the route was its faintest mark (audit §4.13). Benchmarks are now 2 px ink markers with their value printed — and only where a real comparator exists |
| `agg` rows in the ranked picker | A group total necessarily outranks every member of its own group (audit §4.11). They surface as the band-1 benchmark instead |
| `koef` column on the **national** gaps table | 0 on all 12 rows (audit-data §6.5); twelve printed zeros would mean "not computed". `note.koefNat` says so |
| The trailing `terms` + `qualityNote` paragraphs on all three pages | Audit §4.9. Redistributed into `hint.*` on the columns they define, `note.*` under the panels they qualify, and one `limits` block per page |

### 7.3 Foundation requests

| Primitive | Prop needed | Why not local | Exact TypeScript |
|---|---|---|---|
| `lib/format.ts` | **`fmtRatio`** — **BLOCKING** | A ratio is neither a percentage nor a ставка, and floor 34 forbids `.toFixed()` at a call site. 4.5 col 6, region 4.1, region 4.4 and spec band 2 fact 2 all depend on it | `export function fmtRatio(n: number): string; // 0,87 · 1,19 · 2,25 — one decimal, Uzbek comma, U+00A0 grouping` |
| `ShtatRule` / `Verdict` | `valueInline` — shared with `/vakansiya` | Otherwise band 1 paints two 44 px numerals and breaks D2 | `ShtatRuleProps` gains `valueInline?: boolean` |
| `lib/scales.ts` | a `taminot` alias for `MetricId` — **non-blocking** | The spec map uses `metric="vrachTaminot"` for a scale that also classes non-doctor lavozims; the id reads as a population | `type MetricId = … \| "taminot"; // alias of vrachTaminot, identical breaks` |

Until `fmtRatio` lands the route does not ship: the four ratio cells are the only unsatisfiable
requirement on it, and rendering them any other way breaks the build gate.

---

## 8. DATA-QUALITY DISCLOSURE

What these three screens must admit about their own numbers, and the exact slot for each admission.

| # | The admission | Exact location | Source |
|---|---|---|---|
| 1 | **This dataset cannot be refreshed from the UI.** `lib/tarkib.ts` / `lib/spec.ts` are static imports — no KV, no upload path; a new figure needs a developer and a deploy. It is also the oldest data on the site. | `limits.3(date)` in the limits block of all three pages | audit-data §0, §1.5 |
| 2 | **The workbooks' own «таъминланиш» column is not this number.** It divides by *occupied* ставка; every coverage figure here was recomputed as people ÷ штат. | `note.recalc` beneath 4.1, region band 3 and spec 4.1; `hint.taminl` / `hint.vrachTaminl` on the headers | audit-data §6.5 |
| 3 | **Two dates, both real.** 01.01.2026 is the reporting date; 03.08.2026 is the day the files were downloaded. | Both inside band 0, in one clause: `ui.asOf(01.01.2026)` + `sourceShort` naming 03.08.2026 — not 1 900 px apart as today | audit §4.10 |
| 4 | **«Пенсияга яқин» is an estimate**, not a measurement: half the 50–59 band. | `factRiskBasis` prints «(баҳо)» inside the fact; `hint.risk5` on both risk columns; `limits.2` gives the method | audit-data §2.5; uz.ts:520–521 |
| 5 | **544 674 is not 689 089.** This is the 14 regional systems at 01.01.2026; republican institutes and the central apparatus are outside it. The two national head-counts must never be added or compared. | Band 0 `population` states the head-count next to the date and the source, on every page; no ARGOS figure appears anywhere on these three routes | audit-data §6.1; floor 27 |
| 6 | **District coverage arrives as a bare percentage.** `TarkibDistrict.vrachTaminl` and `.r5` carry no numerator/denominator pair, so no ставка deficit can be printed at district level and no `ShtatRule` may be drawn there — a rule needs a real establishment. | `note.districtPct` and `districtsHint` under region band 3; the district table has **no** `ruleColumn` | audit-data §2.5, §6.5 |
| 7 | **`TarkibGap.koef` is 0 on all 12 national rows** — "not computed", not "no moonlighting". | The column does not exist on 4.2; `note.koefNat` says why. It **does** exist on region 4.4, where the value is real (Сирдарё's worst lavozim: 2,25) | audit-data §6.5 |
| 8 | **Тошкент шаҳри reports `qabul = boshagan = 4 038`**, a net flow of exactly 0 in one region and only there — a source artefact. | `note.tashkentFlow` beneath 4.5, where the column lives. It is never headlined and never enters an order sentence | audit-data §6.6 |
| 9 | **«70 % дан паст туманлар» is a count of rows, not an aggregate.** The РЕСПУБЛИКА cell prints **97 / 220**: 97 district rows below 70 %, out of 220 district rows across the 14 regions. It is the one total-row cell not read from a stored national field. | `hint.under70` on the header; the caption states it; §10 check 21 pins the pair | computed from `TARKIB.regions[*].districts` |
| 10 | **48 of 3 318 regional spec rows and 4 of 237 national rows failed source validation** — `pens`, `yaqin` and `dekret` are `null` there. | `cellNone()` («—», `sr-only` «маълумот йўқ») in spec 4.1 columns 7–8; `spec.brokenNote` beneath the panel, rendered only when such a row is on screen; `spec.brokenShort` in band 2 fact 3 | audit-data §6.6 |
| 11 | **14 lavozims have no one in post nationally.** Coverage is not computable, not 0 %. | `spec.findingNone` in band 1, hatched track, `figure` «—»; `cellNone()` in the coverage columns | audit-data §6.6 |
| 12 | **48 364 people on maternity leave sit inside every coverage figure.** A coverage number net of декрет is a different, harder truth. | `note.dekretInside` beneath 4.5 and region 4.5; `limits.4`; the count itself is a row of region 4.5 | audit-data §7.6 |

**No `isSeed` badge exists for this data** (§3A band 0). `isSeed` is a property of the KV-backed
datasets; asserting it here would claim a state this data cannot be in. Admission 1 is what replaces
it, and it says something truer.

### Numbers these screens need and do not have — stated, never invented

- **A staffing norm.** This repo holds no population denominators at all: no per-10 000 figure, no
  WHO/JSST standard, no adequacy judgement is possible. `limits.1` says so, and nothing on screen
  implies one (floor 23).
- **A trend.** Таркиб and мутахассислик are a single snapshot with no mechanism for a second one, so
  no arrow, no delta and no «ўзгариш» appears on any of the three pages. The only signed number on
  the route is `sof` — a stored annual flow, not a change between two of our snapshots.
- **A district-level ставка deficit** (admission 6) — the sentence «Сардоба needs N ставка» cannot be
  written from this data at all. The order sentence names districts with their percentage instead.
- **A doctor `koef` per district**, and `dekret` per district — neither field exists.
- **A target for coverage.** 100 % is an arithmetic ceiling, not a ministry target; the two dated
  ministry targets in this repo (уланиш 15.08.2026, тўлдирилиш 15.09.2026) belong to other datasets.
  `OrderBand.deadline` is omitted on all three pages, and no 100 % benchmark marker is drawn.
- **A per-organisation grain.** Таркиб stops at the district; the 3 886-organisation registry has no
  join key to it.

---

## 9. RESPONSIVE AND PRINT

### 9.1 Below `lg` (1024 px)

`FactRow` goes 3 → 1 column, facts stacked 24 px apart with a 1 px `--color-edge/30` hairline
between; every fact keeps its basis line and its chip. `WhereBand` stacks — **the map goes below the
list at every width under 1024 px, on both maps**. 4.4's three `DistBars` panels go 3-up → 1-up.
Map height 420 → 320 below `sm`; spec 4.2 renders at 320. Panel padding 24 → 16 px below `sm`.

### 9.2 At 390 px

- `<h1>` wraps to three lines; the stamp wraps and never truncates — both dates stay visible.
- `figure-xl` **stays 44 px** at every width. This route originally asked for a 44 → 36 px step below
  `sm`, "the one type-step exception the route takes, because «74,0%» sits beside a 40 px rule and
  its labelled scale in a 358 px column". **RESOLVED against the request by `00 §5`:** floor 36
  forbids an eighth type size, four other route specs budgeted for 44 px, and the premise no longer
  holds — the hero prints «74%» (three glyphs, ≈ 95 px), which fits a 358 px column beside nothing.
  `Figure` gets no responsive prop.
- The `xl` rule keeps its 40 px height, its `0 / 25 / 50 / 75 / 100 %` scale and its benchmark
  marker; on the region and spec pages the marker's label moves under the track.
- Every table scrolls horizontally **inside its own panel** with the first column («Ҳудуд», «Туман
  (шаҳар)», «Лавозим», «Тоифа», «Кўрсаткич») frozen on a `--color-panel` ground. **No data column is
  dropped at any width** — this is the direct repair of audit §4.8.
- Band P: search full-width, chips become one horizontally scrollable row, the lavozim list runs at
  page scroll with no cap.
- Band 5 buttons and links go full-width, ≥ 44 px tall, 8 px apart.
- Everything except a table reflows to 320 px with no horizontal **page** scroll.

### 9.3 Print and screenshot

A leader screenshots a band into a Word memo or prints the page for the minister's folder.

- **Header and footer print.** Only `nav` and `.no-print` are hidden. The footer carries the ministry
  name, «Манба: ARGOS HRM» and the **geoBoundaries CC BY 4.0** credit — a licence obligation.
- Every `Panel` gets `break-inside: avoid`, so a table never splits mid-row and a limits block never
  separates from the table it qualifies.
- Ground goes white; the light canvas already matches paper, so nothing inverts.
- **Greyscale test:** the ramp is monotonic in luminance, uncovered establishment is unpainted, and
  every map class is also printed as a number in the list beside it. A black-and-white print of any
  of the three pages loses no fact.
- **JavaScript-disabled test:** bands 0, 1, 2, 5, every table and both ranked lists are pure server
  HTML at their true values; band P renders all 235 lavozims as real `<a href>`s; the maps render
  their container at full reserved height. The only degraded object on the route is spec 4.2, which
  serves a complete `EmptyState` with a working link to `/tarkib/{region}` — never a blank box, never
  a spinner, never a false figure.

**What a screenshot pasted into a ministry report must show, at minimum:** the question; both dates
and the population; the figure with its denominator; and — for a band cut out of the middle — that
band's own source note, because every panel carries one. A cut of band 1 alone must still be
publishable: it contains «74,0%», «101 654 ставкадан», the counts under the track and the sentence
naming 107,5 %.

---

## 10. ACCEPTANCE CHECKS

Run against the built pages. Each is decidable from a screenshot, a keyboard, or a grep.

1. Exactly **one** 44 px numeral exists on each of the three routes; on `/tarkib` it is «74%» and it
   answers the `<h1>`.
2. Each `<h1>` is a question, is unique across the product, and differs from the nav label
   «Кадрлар таркиби».
3. Band 0 shows «01.01.2026 ҳолатига», the named workbooks **and** «03.08.2026 да юклаб олинган» in
   one clause, plus the population; there is no seed badge on any of the three pages.
4. `grep -rE "[А-Яа-яЎўҚқҒғҲҳ]" app/tarkib components/tarkib` returns no rendered string literal —
   every sentence comes from `S.tarkib.*`.
5. The identity holds on screen: 12 123 + 14 279 = 26 402 = 101 654 − 75 252, readable across
   band 1's `countsText` and band 2's facts 1–2.
6. Band 2 has exactly three facts on each page, no cards and no borders; fact 3's basis contains
   «(баҳо)»; no fact repeats a figure already in band 1.
7. Every percentage on screen shows its denominator inside the same component.
8. `/tarkib` band 3 lists all 14 regions with no inner scroller, worst-first, Сирдарё вилояти 53,8 %
   in row 1 and Андижон вилояти 91,3 % in row 14; the map is beside the list at ≥ 1024 px.
9. Both maps use the same absolute breaks 60 / 70 / 80 / 90 %; `RampKey` prints all four values and
   the metric name; the words «Шкала нисбий» appear nowhere on the route.
10. At most three `--color-alarm` marks are in any one viewport, and they are the worst-three left
    rules of a ranked list, each with an `sr-only` word.
11. Exactly one `sm` rule column exists per route — 4.1 col 3 on `/tarkib`, spec 4.1 col 3 — and 4.5,
    the district table and the cats table have none.
12. 4.2 shows all **12** gap rows, has no «1 ходимга ўртача ставка» column, and carries
    `note.koefNat`; region 4.4 **has** that column and it is non-zero.
13. 4.4's third panel shows «Тоифасиз 378 743 · 69,5%», and 4.3's five segments sum to 544 674.
14. 4.5 col 8 prints −212 / −186 / −60 with U+2212 and positives with an explicit `+`; there is no
    arrow glyph anywhere on the route.
15. No data column is hidden at 1280, 1024, 768 or 390 px; each of the five xlsx exports has exactly
    the on-screen columns in the on-screen order plus the stored total row.
16. No pagination, no `max-h`, no inner scroller on any list or table at any width.
17. Every panel carries its own «Манба ва усул» note inside or directly beneath it; no caveat lives
    only in a footer, a tooltip or an image.
18. Each of the three pages closes band 4 with «Бу маълумот нимани кўрсатмайди» containing exactly
    four items, from the same four `tarkib.limits.*` keys.
19. Band 5 is the last block on each page, names its units and counts, carries the export, and
    carries **no** `deadline`.
20. On `/tarkib/sirdaryo` the `xl` rule draws a 2 px benchmark marker at 74,0 % with «республика
    74,0%» printed, and it is not green; on `/tarkib/qashqadaryo` the chip reads «деярли фарқ
    қилмайди» with no sign and no arrow.
21. The РЕСПУБЛИКА row of 4.1 prints **97 / 220** in the last column, and recounting
    `TARKIB.regions[*].districts.filter(d => d.vrachTaminl < 70)` gives 97 out of 220.
22. Region band 3 prints Сардоба «37,2%», not «3 720%» — `r5` and `vrachTaminl` are divided by 100
    exactly once.
23. On the spec page «Врачлар» and «Ўрта тиббиёт ходимлари» appear in no ranked list and cannot be
    selected; the `vrach` benchmark is a marker at 74,0 %, the `orta` one (119,4 %) is a chip and
    draws no marker; `kichik`/`boshqa`/`notibbiy`/`farm` show no benchmark at all.
24. Spec 4.1 renders «—» with `sr-only` «маълумот йўқ» on every null `pens`/`yaqin` cell and on every
    `shtat = 0` coverage cell; no `0` and no dropped row anywhere; `spec.brokenNote` appears only
    when such a row is visible.
25. With JavaScript disabled, band P lists 235 lavozims as working links, spec 4.2 shows its
    height-reserved `EmptyState` with a link to `/tarkib/{region}`, and every figure on all three
    pages is at its true value.
26. `?m=tez-yordam-vrachi&t=sirdaryo` restores both the lavozim and the open region; changing `?m=`
    keeps `?t=`; the page does not scroll to the top on either change.
27. Tabbing reaches every ranked-list row, every picker row and every table region link in visual
    order; nothing is reachable only by hover; neither map is a tab stop and each has a list beside it
    with the same values in the same order.
28. Map tooltips are dismissible with `Escape`, are hoverable, print percentages to one decimal
    matching the list, and contain no figure absent from the list or the table below.
29. Six seconds after load nothing is moving on any of the three pages; `prefers-reduced-motion`
    changes nothing, because nothing loops.
30. Greyscale conversion loses no fact; the printed page keeps the header, the footer and the
    geoBoundaries CC BY 4.0 credit; no panel splits across a page break.
31. `npm test` green (including `tests/tarkib.test.ts` and the new `tests/i18n.test.ts` key-set
    parity), `next build` green, `fmtRatio` exists, and there is no `.toFixed` / `.toLocaleString` /
    `String(n)` on any rendered value under `app/tarkib/` or `components/tarkib/`.
