# 20 — i18n manifest: the consolidated dictionary

Owner: **foundation-i18n**. Files: `lib/i18n/uz.ts` (source of truth) and `lib/i18n/ru.ts`
(`satisfies Strings`). `lib/i18n/index.ts`, `server.ts`, `client.tsx`, `actions.ts` are **frozen**
[21-components §5.3].

Inputs: the seven route copy tables (`10-route-shell.md §5`, `10-route-overview.md §5`,
`10-route-secondary.md §5`, `10-route-toldirilish.md §5`, `10-route-pensiya.md §5`,
`10-route-vakansiya.md §5`, `10-route-tarkib.md §5`), the `ui` namespace shape
[21-components §3.5], and `audit-i18n.md` §1 (mechanics) and §5 (glossary).

**Totals: 735 leaf keys · 18 namespaces + 4 bare top-level strings · 7 routes + shell.**

Governing rules this file applies to every string:

1. **One term per concept**, taken from the `audit-i18n §5` glossary. Where two route specs used
   different words, §3 names the winner and every key that changed as a result.
2. **Uzbek Cyrillic only**, plain answer-first register. No system vocabulary («статистика
   конструктори», «snapshot», «bookmarklet», «Vercel Blob», repository paths, `ID`).
3. **≤ 25 words per string**; no «хатолик», «нотўғри», no error code, no intensifier in data copy
   (build gate 32).
4. **No figure is hard-coded in a value** unless the dataset behind it can only change by a deploy
   (gate 26). Everything else arrives as a pre-formatted argument.
5. **Function arguments are pre-formatted strings**, never raw `number` — `lib/format.ts` is the only
   place a number becomes a string (gate 30). **There is exactly one non-string argument in the whole
   dictionary and it is not a number:** `nearly: boolean` on `pension.finding` / `pension.findingRegion`
   (see §2.16). `notFound.hint` was the second exception and has been withdrawn — it now takes
   `(n: string)` like everything else, because `10-route-shell.md §4.2` already writes the call as
   `S.notFound.hint(fmtInt(GEO_REGIONS.length))` and a one-key carve-out buys nothing but a
   `tsc` error (§3.7).
6. Region, organisation, district, specialty and lavozim names are **never** in this dictionary.
   Region display names come from `regionLabel(name, lang)` / `regionLabelShort(name, lang)` in
   `lib/regions.ts`; the canonical Cyrillic name stays the data key
   [`"Тошкент шаҳри"`, `CENTRAL = "Марказий аппарат"` — audit-i18n §1.6 item 6].

---

## 1. STRUCTURE

```
UZ
├── appTitle                    KEEP-key/REWRITE-text · <title> via generateMetadata()
├── appDescription              KEEP-key/REWRITE-text · <meta name="description">
├── ministry                    KEEP · ministry name, header ≥1024 px · footer · /login
├── argosDomain                 KEEP · "hrm.argos.uz", identical in both languages
│
├── ui            NEW · the only strings the primitives own; every route consumes them
│   ├── table     DataTable chrome: row count, sort words, flags, disclosure, filter
│   ├── map       RegionMap chrome: click hint, loading, missing value, relative-scale note
│   ├── rule      ShtatRule alt text and its benchmark/overflow words
│   ├── export    the single Excel button label and the fallback sheet name
│   ├── units     unit nouns printed in header unit slots, plus the two total-row labels
│   ├── empty     the three EmptyState kinds
│   ├── note      the two Note headings — «Манба ва усул» and «Бу маълумот нимани кўрсатмайди»
│   ├── order     the band-5 heading, shared by all seven routes
│   ├── seed      the bundled-fallback badge
│   └── asOf      the as-of stamp
│
├── chrome        NEW · header/footer identity, skip link, nav aria, language toggle, admin, logout
├── nav           REWRITE · exactly seven destination labels, nothing else
├── footer        KEEP · source line + geoBoundaries licence line (text fixed by licence)
├── login         REWRITE · password gate, minus the theatre (eyebrow, success state)
├── notFound      REWRITE · 404 with a real recovery route
├── status        REWRITE · the three organisation connection states
├── map           REDUCED · three map aria-labels; every other map string is now ui.map.*
├── kadrlar       REWRITE · the shared «Республика муассасалари» definition, long and short
│
├── overview      REWRITE · `/` — who is still not connected
├── region        REWRITE · `/hududlar/[region]` — connection detail for one region
├── unconnected   REWRITE · `/ulanmaganlar` — the register of organisations left to connect
├── trend         REWRITE · `/trend` — is the connection rate on schedule
├── completion    REWRITE · `/toldirilish` + `/toldirilish/[region]` — employee-data completeness
├── pension       REWRITE · `/pensiya` + `/pensiya/[region]` — pension exposure and replacement need
├── vakansiya     REWRITE · `/vakansiya` — vacant posts and staff movement
├── tarkib        REWRITE · `/tarkib`, `/tarkib/[region]`, `/tarkib/mutaxassislik` — establishment
│                  and workforce structure; the largest namespace, with col/hint/note/limits/
│                  unit/sheet/mv/spec sub-namespaces
└── admin         REWRITE · `/admin` — the three upload consoles
```

**Deleted namespaces (their screen or component no longer exists):**

| Namespace | Why |
|---|---|
| `live` | `LiveStatus` and the `/login` live strip are deleted [shell §5.7, secondary §5.7]. |
| `goal` | The gold goal chip is deleted; the target now lives in the finding sentence and `OrderBand.deadline` [secondary §5.7, overview §5.4]. |
| `kpi` | The `StatTile` grid is deleted on every route that had one; `/admin` uses its own `admin.*` preview labels [secondary §5.7]. |
| `units` | Folded into `ui.units.*` — `units.of` («дан») was a bare postposition, `units.org`/`units.orgs` were the RU plural-agreement bug, `units.totalRow` is now `ui.units.totalRow`. |

---

## 2. THE DICTIONARY

Type column: `string`, `string[]`, or the exact TypeScript signature. Every function returns
`string`. A dagger † marks a value that differs from its route spec because §3 resolved a conflict.

### 2.1 Top-level (bare strings)

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `appTitle` | `string` | HRM ARGOS — тиббиёт кадрлари мониторинги | HRM ARGOS — мониторинг медицинских кадров | shell (all) |
| `appDescription` | `string` | Соғлиқни сақлаш вазирлиги: тиббиёт ташкилотларининг HRM ARGOS тизимига уланиши ва кадрлар ҳолати | Министерство здравоохранения: подключение медицинских организаций к HRM ARGOS и состояние кадров | shell (all) |
| `ministry` | `string` | Ўзбекистон Республикаси Соғлиқни сақлаш вазирлиги | Министерство здравоохранения Республики Узбекистан | shell, `/login` |
| `argosDomain` | `string` | hrm.argos.uz | hrm.argos.uz | shell, `/login` |

### 2.2 `ui` — the primitives' namespace (38 keys)

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `ui.table.rows` | `(n: string) => string` | `${n} қатор` | `строк: ${n}` | all tables |
| `ui.table.sortedBy` | `(col: string, dir: string) => string` | `саралаш: ${col} — ${dir}` | `сортировка: ${col} — ${dir}` | all tables |
| `ui.table.asc` | `string` | ўсиш бўйича | по возрастанию | all tables |
| `ui.table.desc` | `string` | камайиш бўйича | по убыванию | all tables |
| `ui.table.sortBy` | `(col: string) => string` | `${col} бўйича саралаш` | `Сортировать по столбцу «${col}»` | header button `aria-label` |
| `ui.table.worst` | `string` | эътибор талаб қилади | требует внимания | flagged rows, `sr-only` † |
| `ui.table.noData` | `string` | маълумот йўқ | нет данных | `cellNone()`, `kind:"none"` |
| `ui.table.showAll` | `(n: string) => string` | `Барча қаторларни кўрсатиш (${n})` | `Показать все строки (${n})` | `collapse` disclosure |
| `ui.table.showLess` | `string` | Рўйхатни йиғиш | Свернуть список | `collapse` disclosure |
| `ui.table.searchLabel` | `string` | Жадвал бўйича қидириш | Поиск по таблице | filter `<label>` |
| `ui.table.filterEmpty` | `string` | Бу шарт бўйича қатор топилмади. Қидирувни тозаланг. | По этому условию строк не найдено. Очистите поиск. | filter zero-match |
| `ui.map.hint` | `string` | Ҳудуд устига босинг — ўша ҳудуд саҳифаси очилади | Нажмите на регион — откроется его страница | every map † |
| `ui.map.loading` | `string` | Харита юкланмоқда… | Загрузка карты… | every map |
| `ui.map.noData` | `string` | маълумот йўқ | нет данных | unpainted polygon |
| `ui.map.relativeScale` | `string` | Шкала нисбий | Шкала относительная | `RampKey`, relative regime |
| `ui.rule.alt` | `(shtat: string, band: string, bandPct: string, bosh: string, boshPct: string) => string` | `Штат ${shtat}; банд ${band} — ${bandPct}; бўш ${bosh} — ${boshPct}.` | `Штат ${shtat}; занято ${band} — ${bandPct}; вакантно ${bosh} — ${boshPct}.` | `/vakansiya`, `/hududlar/[region]` |
| `ui.rule.altUnknown` | `(shtat: string) => string` | `Штат ${shtat}; банд ва бўш улуши берилмаган.` | `Штат ${shtat}; распределение на занятые и вакантные не дано.` | `/hududlar/[region]` |
| `ui.rule.altCount` | `(total: string, unit: string, filled: string, filledPct: string, rest: string, restPct: string) => string` | `Жами ${total} ${unit}; шундан ${filled} — ${filledPct}; қолган ${rest} — ${restPct}.` | `Всего ${total} ${unit}; из них ${filled} — ${filledPct}; остальные ${rest} — ${restPct}.` | `/` |
| `ui.rule.target` | `(v: string) => string` | `Таққослаш белгиси: ${v}.` | `Метка сравнения: ${v}.` | any rule with a benchmark |
| `ui.rule.over` | `string` | штатдан юқори | выше штата | rule overflow marker |
| `ui.rule.unknown` | `string` | номаълум | неизвестно | rule with no split |
| `ui.export.label` | `string` | Excel файлга юклаш | Скачать в Excel | every export button † |
| `ui.export.sheetDefault` | `string` | Маълумотлар | Данные | xlsx fallback sheet |
| `ui.units.pp` | `string` | фоиз пункти | процентного пункта | every delta |
| `ui.units.people` | `string` | нафар | чел. | head-count header units |
| `ui.units.orgs` | `string` | ташкилот | организаций | organisation-count units |
| `ui.units.stavka` | `string` | ставка | ставок | `/tarkib` header units |
| `ui.units.posts` | `string` | иш ўрни | рабочих мест | `/vakansiya` header units |
| `ui.units.totalRow` | `string` | ЖАМИ | ИТОГО | subtotal row, all tables † |
| `ui.units.republic` | `string` | РЕСПУБЛИКА | РЕСПУБЛИКА | stored national row † |
| `ui.empty.notYet` | `string` | Ҳали юкланмаган | Ещё не загружено | `EmptyState kind="notYet"` |
| `ui.empty.zero` | `string` | Мос маълумот йўқ | Подходящих данных нет | `EmptyState kind="zero"` |
| `ui.empty.failed` | `string` | Маълумотни юклаб бўлмади | Не удалось загрузить данные | `EmptyState kind="failed"` |
| `ui.note.source` | `string` | Манба ва усул | Источник и метод | `Note variant="source"` |
| `ui.note.limits` | `string` | Бу маълумот нимани кўрсатмайди | Чего эти данные не показывают | `Note variant="limits"` † |
| `ui.order.title` | `string` | Топшириқ | Поручение | band 5 `<h2>`, all routes † |
| `ui.seed` | `string` | Захира нусха | Резервная копия | `SeedBadge` label — alarm ink, 1 px border, **sentence case** † |
| `ui.seedHint` | `string` | тизимга юкланмаган | не загружено в систему | `AsOf` line, `ink-2`, beside the badge † |
| `ui.asOf` | `(date: string) => string` | `${date} ҳолатига` | `по состоянию на ${date}` | `PageHead` stamp |

### 2.3 `chrome` (16 keys) — shell

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `chrome.brand` | `string` | HRM ARGOS | HRM ARGOS | header identity |
| `chrome.ministryShort` | `string` | Соғлиқни сақлаш вазирлиги | Министерство здравоохранения | header 640–1023 px |
| `chrome.skip` | `string` | Асосий мазмунга ўтиш | Перейти к основному содержанию | skip link |
| `chrome.homeAria` | `string` | Бош саҳифа — HRM ARGOS | Главная — HRM ARGOS | identity link `aria-label` |
| `chrome.navAria` | `string` | Асосий бўлимлар | Основные разделы | `<nav>` `aria-label` |
| `chrome.groupRollout` | `string` | Уланиш ва тўлдирилиш | Подключение и заполнение | nav group 1 `aria-label` |
| `chrome.groupWorkforce` | `string` | Кадрлар таҳлили | Анализ кадров | nav group 2 `aria-label` |
| `chrome.langAria` | `string` | Тил / Язык | Тил / Язык | `LangSwitch` group label |
| `chrome.langUz` | `string` | ЎЗ | ЎЗ | language button |
| `chrome.langRu` | `string` | РУ | РУ | language button |
| `chrome.langUzAria` | `string` | Ўзбекча | Ўзбекча | language button `aria-label` |
| `chrome.langRuAria` | `string` | Русский | Русский | language button `aria-label` |
| `chrome.admin` | `string` | Маълумот юклаш | Загрузить данные | header chip ≥768 px |
| `chrome.adminShort` | `string` | Юклаш | Загрузка | header chip 640–767 px |
| `chrome.adminHint` | `string` | Янги ҳисобот файлини тизимга юклаш | Загрузка нового файла отчёта в систему | admin chip `title` |
| `chrome.logout` | `string` | Чиқиш | Выход | logout chip |

### 2.4 `nav` (7 keys) — shell, the single source for every destination name

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `nav.overview` | `string` | Уланиш | Подключение | → `/` |
| `nav.unconnected` | `string` | Уланмаганлар | Не подключены | → `/ulanmaganlar` |
| `nav.trend` | `string` | Динамика | Динамика | → `/trend` |
| `nav.completion` | `string` | Маълумотлар тўлиқлиги | Полнота данных | → `/toldirilish` † |
| `nav.pension` | `string` | Кадрлар алмашинуви | Замещение кадров | → `/pensiya` |
| `nav.vakansiya` | `string` | Бўш ўринлар | Вакансии | → `/vakansiya` |
| `nav.tarkib` | `string` | Штат ва кадрлар | Штат и кадры | → `/tarkib` |

### 2.5 `footer` (2 keys) — shell

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `footer.source` | `string` | Манба: HRM ARGOS ҳисоботи | Источник: отчёт HRM ARGOS | footer |
| `footer.map` | `string` | Харита: geoBoundaries (CC BY 4.0) | Карта: geoBoundaries (CC BY 4.0) | footer — licence obligation, text fixed |

### 2.6 `login` (11 keys) — `/login`

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `login.title` | `string` | HRM ARGOS — тиббиёт кадрлари мониторинги | HRM ARGOS — мониторинг медицинских кадров | `<h1>` |
| `login.subtitle` | `string` | Давом этиш учун паролни киритинг. | Введите пароль для продолжения. | under the ministry line |
| `login.passwordLabel` | `string` | Парол | Пароль | `<label>` |
| `login.passwordPh` | `string` | Паролни киритинг | Введите пароль | placeholder |
| `login.submit` | `string` | Кириш | Войти | submit, idle |
| `login.submitting` | `string` | Текширилмоқда… | Проверка… | submit, loading |
| `login.errorWrong` | `string` | Парол мос келмади. Қайта киритинг. | Пароль не подошёл. Введите ещё раз. | `role="alert"` |
| `login.errorGeneric` | `string` | Тизимга уланиб бўлмади. Қайта уриниб кўринг. | Не удалось соединиться с системой. Попробуйте ещё раз. | `role="alert"` |
| `login.show` | `string` | Кўрсатиш | Показать | show/hide `aria-label` |
| `login.hide` | `string` | Яшириш | Скрыть | show/hide `aria-label` |
| `login.protected` | `string` | Ушбу тизим фақат ваколатли фойдаланувчилар учун | Система предназначена только для уполномоченных пользователей | footnote |

### 2.7 `notFound` (5 keys) — `app/not-found.tsx` (shell-owned)

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `notFound.code` | `string` | 404 | 404 | mono line above the `<h1>` |
| `notFound.title` | `string` | Саҳифа топилмади | Страница не найдена | `<h1>` |
| `notFound.hint` | `(n: string) => string` | `Сўралган манзилда саҳифа йўқ. Ҳудуд саҳифалари ${n} та ҳудуд номи асосида тузилади.` | `По этому адресу страницы нет. Адреса регионов строятся из названий ${n} регионов.` | body line |
| `notFound.home` | `string` | Бош саҳифага қайтиш | Вернуться на главную | `DrilldownRow` label |
| `notFound.homeHint` | `string` | Уланиш ҳолати ва ҳудудлар рейтинги | Состояние подключения и рейтинг регионов | `DrilldownRow` hint |

### 2.8 `status` (3 keys) — `/`, `/trend`, `/hududlar/[region]`, `/ulanmaganlar`

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `status.ulangan` | `string` | Уланган | Подключено | table header, map tooltip, fact label |
| `status.ulanmagan` | `string` | Уланмаган | Не подключено | table header, map tooltip, fact label |
| `status.ochirilgan` | `string` | Рўйхатдан чиқарилган | Снято с учёта | status column, `?holat=` option |

### 2.9 `map` (3 keys) — the only map strings that are metric-specific

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `map.ariaConnection` | `string` | Ўзбекистон ҳудудлари бўйича уланиш харитаси | Карта подключения по регионам Узбекистана | `/` |
| `map.ariaPension` | `string` | Ўзбекистон ҳудудлари бўйича пенсия ёшига яқинлик харитаси | Карта близости к пенсионному возрасту по регионам Узбекистана | `/pensiya` † |
| `map.ariaVacancy` | `string` | Ўзбекистон ҳудудлари бўйича бўшлик даражаси харитаси | Карта уровня вакантности по регионам Узбекистана | `/vakansiya` |

`/toldirilish` and `/tarkib` carry their own aria strings (`completion.mapAria`, `tarkib.mapAria`,
`tarkib.spec.mapAria`) because theirs are parameterised or route-specific.

### 2.10 `kadrlar` (2 keys) — shared by `/pensiya` and `/vakansiya`

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `kadrlar.republicNote` | `string` | Республика муассасалари — вилоятга бириктирилмаган марказий ташкилотлар: илмий-текшириш институтлари, республика шифохоналари, вазирлик аппарати. Ҳудуд бўлмагани учун харитада кўрсатилмайди. | Республиканские учреждения — центральные организации вне областей: НИИ, республиканские больницы, аппарат министерства. Не регион, поэтому на карте не показаны. | `/pensiya`, `/vakansiya` table notes |
| `kadrlar.republicShort` | `string` | Ҳудуд эмас — марказий тобе муассасалар | Не регион — центральные учреждения | `RankedList.offMapHint` |

### 2.11 `overview` (62 keys) — `/`

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `overview.h1` | `string` | Қайси ҳудудлар ҳали уланмаган? | Какие регионы ещё не подключены? | band 0 `<h1>` |
| `overview.source` | `string` | HRM ARGOS уланиш ҳисоботи | Отчёт о подключении HRM ARGOS | band 0 stamp |
| `overview.finding` | `(total: string, unconnected: string, pct: string, gapPp: string, date: string) => string` | `${total} ташкилотдан ${unconnected} таси ҳали уланмаган: уланиш ${pct} — ${date} даги 100% мақсаддан ${gapPp} фоиз пункти паст.` | `Из ${total} организаций ${unconnected} ещё не подключены: уровень подключения ${pct} — на ${gapPp} процентного пункта ниже цели 100% к ${date}.` | band 1 |
| `overview.findingCeiling` | `(total: string, connected: string, pct: string, deregistered: string) => string` | `Уланмаган ташкилот қолмади: ${total} дан ${connected} таси уланган — ${pct}; қолган ${deregistered} таси рўйхатдан чиқарилган, шунинг учун кўрсаткич шу ерда тўхтайди.` | `Неподключённых организаций не осталось: из ${total} подключены ${connected} — ${pct}; остальные ${deregistered} сняты с учёта, поэтому показатель здесь останавливается.` | band 1 |
| `overview.findingMet` | `(total: string, date: string) => string` | `Барча ${total} ташкилот уланган — ${date} мақсади бажарилди.` | `Все ${total} организаций подключены — цель к ${date} выполнена.` | band 1 |
| `overview.ofOrgs` | `(n: string) => string` | `${n} ташкилотдан` | `из ${n} организаций` | band 1 denominator |
| `overview.ruleCounts` | `(connected: string, unconnected: string, deregistered: string) => string` | `уланган ${connected} · уланмаган ${unconnected} · рўйхатдан чиқарилган ${deregistered}` | `подключено ${connected} · не подключено ${unconnected} · снято с учёта ${deregistered}` | `ShtatRule.countsText` |
| `overview.emptyTotals` | `string` | Уланиш ҳисоботида ташкилотлар сони нол — ҳисобот ҳали юкланмаган. | В отчёте о подключении ноль организаций — отчёт ещё не загружен. | band 1 empty |
| `overview.fact.unconnected` | `string` | Ҳали уланмаган | Ещё не подключены | band 2 fact 1 |
| `overview.fact.unconnectedBasis` | `(pct: string, total: string) => string` | `${total} ташкилотдан ${pct}` | `${pct} из ${total} организаций` | band 2 fact 1 |
| `overview.fact.unconnectedTarget` | `(date: string) => string` | `мақсад 0 — ${date} гача` | `цель 0 — до ${date}` | band 2 fact 1 |
| `overview.fact.unchanged` | `string` | аввалги ҳисоботдан ўзгармаган | без изменений к предыдущему отчёту | band 2 fact 1 |
| `overview.fact.delta` | `(v: string) => string` | `аввалги ҳисоботдан ${v}` | `к предыдущему отчёту ${v}` | band 2 fact 1 |
| `overview.fact.worst3` | `string` | Энг паст учта ҳудуд | Три региона с самым низким уровнем | band 2 fact 2 |
| `overview.fact.worst3Mixed` | `string` | Рейтингнинг қуйи учта сатри | Три нижние строки рейтинга | band 2 fact 2 |
| `overview.fact.worst3Basis` | `(pct: string) => string` | `барча уланмаганларнинг ${pct} и` | `${pct} всех неподключённых` | band 2 fact 2 |
| `overview.fact.worst3Rest` | `(n: string) => string` | `қолган рўйхатда ${n}` | `в остальном списке ${n}` | band 2 fact 2 |
| `overview.fact.deregistered` | `string` | Рўйхатдан чиқарилган | Снято с учёта | band 2 fact 3 |
| `overview.fact.deregisteredBasis` | `(pct: string, total: string) => string` | `${total} ташкилотдан ${pct}, махражда қолади` | `${pct} из ${total} организаций, остаются в знаменателе` | band 2 fact 3 |
| `overview.fact.ceiling` | `(pct: string) => string` | `шунинг учун кўрсаткич шифти ${pct}` | `поэтому потолок показателя ${pct}` | band 2 fact 3 |
| `overview.whereTitle` | `string` | Қаерда — уланиш даражаси, энг пастдан | Где — уровень подключения, от самого низкого | band 3 `<h2>` † |
| `overview.whereHint` | `string` | Барча 15 сатр кўринади; энг паст учтаси белгиланган | Видны все 15 строк; три самые низкие отмечены | band 3 hint |
| `overview.republicHint` | `string` | Ҳудудий эмас — марказий тобе муассасалар | Не региональные — учреждения центрального подчинения | `RankedList.offMapHint` |
| `overview.emptyRegions` | `string` | Ҳудудлар кесими ҳали юкланмаган: уланиш ҳисоботида ҳудуд сатрлари йўқ. | Разрез по регионам ещё не загружен: в отчёте о подключении нет строк регионов. | band 3 empty |
| `overview.tableTitle` | `string` | Ҳудудлар кесими | Разрез по регионам | band 4a `Panel.title` |
| `overview.tableHint` | `string` | Ҳар бир сатр — битта ҳудуд; барча сонлар ташкилот сонида | Каждая строка — один регион; все числа — в организациях | band 4a hint |
| `overview.tableCaption` | `string` | Ҳудудлар бўйича уланиш ҳолати | Состояние подключения по регионам | `<caption>` |
| `overview.col.region` | `string` | Ҳудуд | Регион | table col 1 |
| `overview.col.total` | `string` | Жами ташкилот | Всего организаций | table col 2 |
| `overview.col.percent` | `string` | Уланиш, % | Подключение, % | table col 4, map tooltip |
| `overview.col.percentHint` | `string` | Уланган ÷ жами; рўйхатдан чиқарилганлар махражда қолади | Подключено ÷ всего; снятые с учёта остаются в знаменателе | col 4 header `title` |
| `overview.col.deregistered` | `string` | Рўйхатдан чиқарилган | Снято с учёта | table col 6 |
| `overview.note.method` | `string` | Уланиш даражаси = уланган ÷ жами, ARGOS формуласи бўйича; рўйхатдан чиқарилган ташкилотлар махражда қолади. | Уровень подключения = подключено ÷ всего, по формуле ARGOS; снятые с учёта организации остаются в знаменателе. | band 4a note |
| `overview.note.totals` | `string` | ЖАМИ сатри сақланган миллий йиғиндини кўрсатади — жадвал қайта ҳисобламайди. | Строка ИТОГО показывает сохранённый национальный итог — таблица его не пересчитывает. | band 4a note |
| `overview.crossTitle` | `string` | Бошқа икки ҳисобот | Два других отчёта | band 4b `<h3>` |
| `overview.crossHint` | `string` | Бошқа сана, бошқа популяция — бу сонлар уланиш сонларига қўшилмайди | Другая дата, другая совокупность — эти числа не складываются с числами подключения | band 4b hint |
| `overview.cross.zeroLabel` | `string` | 0% да турган ташкилотлар | Организации на 0% | band 4b fact 1 |
| `overview.cross.zeroBasis` | `(pct: string, orgs: string, date: string) => string` | `${orgs} ташкилотдан ${pct} · ${date} ҳолатига · маълумотлар тўлиқлиги ҳисоботи` | `${pct} из ${orgs} организаций · на ${date} · отчёт о полноте данных` | band 4b fact 1 |
| `overview.cross.zeroTarget` | `(date: string) => string` | `мақсад 0 — ${date} гача` | `цель 0 — до ${date}` | band 4b fact 1 |
| `overview.cross.zeroEmpty` | `string` | Маълумотлар тўлиқлиги ҳисоботи ҳали юкланмаган. | Отчёт о полноте данных ещё не загружен. | band 4b fact 1 |
| `overview.cross.pensionLabel` | `string` | Пенсия ёшида ва унга шу йил етадиганлар | В пенсионном возрасте и достигающие его в этом году | band 4b fact 2 |
| `overview.cross.pensionBasis` | `(pct: string, staff: string, date: string) => string` | `${staff} ходимдан ${pct} · ${date} ҳолатига · HRM ARGOS кадрлар ҳисоботи` | `${pct} из ${staff} работников · на ${date} · кадровый отчёт HRM ARGOS` | band 4b fact 2 |
| `overview.cross.pensionSplit` | `(working: string, reaching: string) => string` | `пенсия ёшида ишлаётган ${working} · шу йил етадиган ${reaching}` | `в пенсионном возрасте работают ${working} · достигнут в этом году ${reaching}` | band 4b fact 2 |
| `overview.cross.pensionEmpty` | `string` | Кадрлар ҳисоботи ҳали юкланмаган. | Кадровый отчёт ещё не загружен. | band 4b fact 2 |
| `overview.link.completion` | `string` | Маълумотлар тўлиқлиги | Полнота данных | → `/toldirilish` |
| `overview.link.completionHint` | `string` | ҳар бир ташкилот бўйича тўлиқлик даражаси ва 0% рўйхати | уровень полноты по каждой организации и список на 0% | link hint |
| `overview.link.pension` | `string` | Кадрлар алмашинуви | Замещение кадров | → `/pensiya` † |
| `overview.link.pensionHint` | `string` | ёш таркиби, 5 ва 10 йиллик прогноз | возрастная структура, прогноз на 5 и 10 лет | link hint |
| `overview.limits.formula` | `(deregistered: string, ceiling: string) => string` | `100% мақсади ARGOS формуласи билан эришиб бўлмайди: рўйхатдан чиқарилган ${deregistered} ташкилот махражда қолгани учун шифт ${ceiling}.` | `Цель 100% недостижима по формуле ARGOS: ${deregistered} снятых с учёта организаций остаются в знаменателе, поэтому потолок ${ceiling}.` | band 4c |
| `overview.limits.notWorking` | `string` | Уланиш — тизимга уланганлик, ундан фойдаланиш эмас: уланган ташкилотнинг ходим маълумотлари бўш бўлиши мумкин. | Подключение — это факт подключения к системе, а не работа в ней: у подключённой организации данные сотрудников могут быть пустыми. | band 4c |
| `overview.limits.oneReport` | `string` | Битта ҳисобот санаси бор: бу саҳифа ўсиш ёки тўхташ ҳақида ҳеч нима демайди. | Есть только одна дата отчёта: эта страница ничего не говорит о росте или остановке. | band 4c, `history.length < 2` |
| `overview.limits.legalEntity` | `(total: string) => string` | `${total} — юридик шахс мақомидаги ташкилотлар; филиал ва бўлинмалар алоҳида саналмайди, шунинг учун бу сон ходимлар сони билан таққосланмайди.` | `${total} — организации со статусом юридического лица; филиалы и подразделения отдельно не считаются, поэтому это число не сопоставимо с числом сотрудников.` | band 4c |
| `overview.order` | `(names: string, pct: string, date: string) => string` | `${names} — уланмаганларнинг ${pct} и шу учтада; ${date} гача улаш режаси талаб қилинсин.` | `${names} — на эти три приходится ${pct} всех неподключённых; потребовать план подключения до ${date}.` | band 5 |
| `overview.orderDone` | `(date: string) => string` | `${date} ҳолатига уланмаган ташкилот қолмади; рўйхатдан чиқарилганлар бўйича қарор талаб қилинади.` | `На ${date} неподключённых организаций не осталось; требуется решение по снятым с учёта.` | band 5 |
| `overview.orderDeadline` | `string` | Уланиш мақсади | Цель по подключению | `OrderBand.deadline.label` |
| `overview.exportSheet` | `string` | Уланиш | Подключение | xlsx sheet name |
| `overview.link.unconnected` | `string` | Уланмаган ташкилотлар рўйхати | Список неподключённых организаций | → `/ulanmaganlar` |
| `overview.link.unconnectedHint` | `(n: string) => string` | `${n} ташкилот — номи, СТИРи ва ҳудуди` | `${n} организаций — название, ИНН и регион` | link hint |
| `overview.link.trend` | `string` | Динамика | Динамика | → `/trend` |
| `overview.link.trendHint` | `(n: string) => string` | `${n} ҳисобот санаси — уланиш даражасининг ўзгариши` | `${n} дат отчётов — изменение уровня подключения` | link hint, `history ≥ 2` |
| `overview.link.trendSingle` | `string` | Ҳозирча битта ҳисобот — ўзгариш ҳисобланмайди | Пока один отчёт — изменение не рассчитывается | link hint, `history < 2` |

### 2.12 `region` (28 keys) — `/hududlar/[region]`

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `region.back` | `string` | Барча ҳудудлар | Все регионы | back link |
| `region.h1` | `(label: string) => string` | `${label}: улаш иши қанча қолди?` | `${label}: сколько осталось подключить?` | band 0 `<h1>` |
| `region.finding` | `(label: string, total: string, ulangan: string, rate: string, left: string) => string` | `${label}: ${total} ташкилотдан ${ulangan} таси уланган (${rate}), ${left} таси уланмаган.` | `${label}: из ${total} организаций подключены ${ulangan} (${rate}), ${left} — нет.` | band 1 |
| `region.findingDone` | `(label: string, total: string) => string` | `${label}: ${total} ташкилотнинг барчаси уланган.` | `${label}: все ${total} организаций подключены.` | band 1 |
| `region.findingEmpty` | `(label: string) => string` | `${label}: бу гуруҳда ҳисоботда ташкилот кўрсатилмаган.` | `${label}: в отчёте по этой группе нет организаций.` | band 1 |
| `region.cmpNational` | `(rate: string) => string` | `республика ${rate}` | `Республика ${rate}` | band 1 chip |
| `region.cmpNearly` | `string` | республика даражасидан деярли фарқ қилмайди (±0,5 фоиз пунктидан кам) | почти не отличается от республиканского уровня (менее ±0,5 п. п.) | band 1 chip |
| `region.factLeftBasis` | `(total: string, share: string) => string` | `${total} ташкилотдан ${share}` | `${share} из ${total} организаций` | band 2 fact 1 |
| `region.factRank` | `string` | Ҳудудлар орасида | Среди регионов | band 2 fact 3 |
| `region.rankBasis` | `string` | уланиш даражаси бўйича 14 ҳудуд ичида; 1-ўрин — энг юқори | среди 14 регионов по уровню подключения; 1-е место — наивысшее | band 2 fact 3 |
| `region.orgList` | `string` | Ташкилотлар рўйхати | Список организаций | band 4 `Panel.title` |
| `region.tableCaption` | `(label: string) => string` | `${label} ташкилотлари, ҳолат бўйича — уланмагандан бошлаб` | `Организации: ${label}, по статусу — начиная с неподключённых` | `<caption>` |
| `region.tableCaptionScoped` | `(label: string, holat: string) => string` | `${label} ташкилотлари — ${holat}` | `Организации: ${label} — ${holat}` | `<caption>`, `?holat=` |
| `region.statusLabel` | `string` | Ҳолат | Статус | status form label + column |
| `region.allStatuses` | `string` | Барча ҳолатлар | Все статусы | status form option 1 |
| `region.statusOption` | `(label: string, n: string) => string` | `${label} — ${n}` | `${label} — ${n}` | status form option |
| `region.search` | `string` | Ном, СТИР ёки раҳбар бўйича қидириш… | Поиск по названию, ИНН или руководителю… | table filter |
| `region.empty` | `string` | Бу ҳудуд бўйича ташкилотлар топилмади. | По этому региону организации не найдены. | band 4 empty |
| `region.sourceNote1` | `string` | Ҳудуд ташкилот ҳисоботидаги «Ҳудуд» устунидан олинади; ташкилот номлари таржима қилинмайди. | Регион берётся из столбца «Регион» отчёта по организациям; названия организаций не переводятся. | band 4 note |
| `region.limit1` | `string` | Ҳисоботда туман кесими йўқ — энг майда даража ташкилотнинг ўзи. | В отчёте нет разреза по районам — наименьший уровень это сама организация. | limits |
| `region.limit2` | `string` | Уланиш даражаси махражида рўйхатдан чиқарилганлар қолади, шунинг учун улар нолга тушмагунча 100% мумкин эмас. | Снятые с учёта остаются в знаменателе, поэтому 100% недостижимо, пока их число не станет нулевым. | limits |
| `region.limit3` | `(date: string) => string` | `Ҳудуд динамикаси алоҳида саҳифада; бу саҳифада фақат ${date} ҳолати.` | `Динамика региона — на отдельной странице; здесь только состояние на ${date}.` | limits |
| `region.order` | `(label: string, left: string, date: string) => string` | `${label}да ${left} ташкилот ${date} гача уланиши шарт.` | `${label}: ${left} организаций должны подключиться до ${date}.` | band 5 |
| `region.orderDone` | `(label: string, total: string) => string` | `${label}: ${total} ташкилотнинг барчаси уланган; назорат сақланади.` | `${label}: все ${total} организаций подключены; контроль сохраняется.` | band 5 |
| `region.linkTrend` | `string` | Ҳудуднинг динамикаси | Динамика региона | band 5 link |
| `region.linkTrendHint` | `string` | шу ҳудуд бўйича вақт чизиғи | временной ряд по этому региону | band 5 link hint |
| `region.linkUnconnected` | `string` | Ҳудуднинг уланмаганлари | Неподключённые в регионе | band 5 link |
| `region.linkOverview` | `string` | Умумий кўриниш | Общий обзор | band 5 link |

### 2.13 `unconnected` (56 keys) — `/ulanmaganlar`

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `unconnected.h1` | `string` | Қайси ташкилотларни улаш қолди? | Какие организации осталось подключить? | band 0 `<h1>` |
| `unconnected.sourceShort` | `string` | HRM ARGOS уланиш ҳисоботи | Отчёт о подключении HRM ARGOS | band 0 stamp |
| `unconnected.population` | `(n: string) => string` | `Ташкилотлар: ${n}` | `Организации: ${n}` | band 0 stamp |
| `unconnected.finding` | `(left: string, top3: string, names: string) => string` | `${left} ташкилот ҳали уланмаган; шундан ${top3} таси уч ҳудудда — ${names}.` | `${left} организаций ещё не подключены; из них ${top3} — в трёх регионах: ${names}.` | band 1 |
| `unconnected.findingSpread` | `(left: string, groups: string) => string` | `${left} ташкилот ҳали уланмаган; улар ${groups} ҳудудга тарқалган, бирортаси ярмини тутмайди.` | `${left} организаций ещё не подключены; они рассредоточены по ${groups} регионам, ни один не даёт половины.` | band 1 |
| `unconnected.findingDone` | `(date: string) => string` | `Уланмаган ташкилот қолмади — барчаси ${date} ҳолатига уланган.` | `Неподключённых организаций не осталось — все подключены на ${date}.` | band 1 |
| `unconnected.ofTotal` | `(n: string) => string` | `${n} ташкилотдан` | `из ${n} организаций` | band 1 denominator |
| `unconnected.targetChip` | `(date: string) => string` | `Мақсад — 0; муддат ${date}` | `Цель — 0; срок ${date}` | band 1 chip |
| `unconnected.daysLeft` | `(n: string, date: string) => string` | `${date} гача ${n} кун` | `до ${date} осталось дней: ${n}` | chip delta, band 5 |
| `unconnected.daysToday` | `(date: string) => string` | `Муддат — бугун, ${date}` | `Срок — сегодня, ${date}` | same slot |
| `unconnected.daysPast` | `(date: string) => string` | `Муддат ўтди — ${date}` | `Срок прошёл — ${date}` | same slot |
| `unconnected.factTop3` | `string` | Учта ҳудудда | В трёх регионах | band 2 fact 1 |
| `unconnected.factTop3Basis` | `(share: string) => string` | `уланмаганларнинг ${share} и` | `${share} от неподключённых` | band 2 fact 1 |
| `unconnected.factTop3Cmp` | `(n: string) => string` | `қолган ҳудудларда ${n}` | `в остальных регионах ${n}` | band 2 fact 1 |
| `unconnected.factContact` | `string` | Раҳбар ва телефони маълум | Известны руководитель и телефон | band 2 fact 2 |
| `unconnected.factContactBasis` | `(share: string) => string` | `уланмаганларнинг ${share} и` | `${share} от неподключённых` | band 2 fact 2 |
| `unconnected.factContactCmp` | `(share: string) => string` | `уланганларда ${share}` | `у подключённых ${share}` | band 2 fact 2 |
| `unconnected.factRemoved` | `string` | Рўйхатдан чиқарилган | Снято с учёта | band 2 fact 3 |
| `unconnected.factRemovedBasis` | `(n: string) => string` | `${n} ташкилотдан; бу рўйхатга кирмайди` | `из ${n} организаций; в список не входят` | band 2 fact 3 |
| `unconnected.whereTitle` | `string` | Қаерда — уланмаган ташкилотлар, кўпдан камга | Где — неподключённые организации, от большего к меньшему | band 3 `<h2>` † |
| `unconnected.whereHint` | `string` | уланмаган ташкилотлар сони бўйича, кўпдан камга | по числу неподключённых организаций, от большего к меньшему | band 3 hint |
| `unconnected.rowCount` | `(total: string, rate: string) => string` | `${total} дан · уланиш ${rate}` | `из ${total} · подключение ${rate}` | band 3 row |
| `unconnected.axisNote` | `(max: string) => string` | `Шкала нисбий — устун узунлиги энг катта қиймат (${max}) га нисбатан.` | `Шкала относительная — длина полосы задана наибольшим значением (${max}).` | band 3 |
| `unconnected.noRegions` | `string` | Ҳисоботда ҳудудлар кесими йўқ. | В отчёте нет разреза по регионам. | band 3 empty |
| `unconnected.tableTitle` | `string` | Уланмаган ташкилотлар рўйхати | Список неподключённых организаций | band 4 `Panel.title` |
| `unconnected.tableCaption` | `string` | Уланмаган ташкилотлар, ҳудуд бўйича — уланмагани кўп ҳудуддан бошлаб | Неподключённые организации, по регионам — начиная с региона с наибольшим числом | `<caption>` |
| `unconnected.tableCaptionScoped` | `(label: string) => string` | `Уланмаган ташкилотлар — ${label}` | `Неподключённые организации — ${label}` | `<caption>`, `?hudud=` |
| `unconnected.scopeLabel` | `string` | Ҳудуд | Регион | scope form label |
| `unconnected.scopeApply` | `string` | Кўрсатиш | Показать | scope form submit |
| `unconnected.allRegions` | `string` | Барча ҳудудлар | Все регионы | scope form option 1 |
| `unconnected.search` | `string` | Ном, СТИР ёки раҳбар бўйича қидириш… (мас. 305) | Поиск по названию, ИНН или руководителю… (напр. 305) | table filter |
| `unconnected.filterEmpty` | `string` | Бу шарт бўйича ташкилот топилмади. Қидирувни тозаланг ёки бошқа ҳудудни танланг. | По этому условию организации не найдены. Очистите поиск или выберите другой регион. | table zero-match |
| `unconnected.allDone` | `string` | Уланмаган ташкилот қолмади. | Неподключённых организаций не осталось. | table, `un.length === 0` |
| `unconnected.stirHint` | `string` | Солиқ тўловчининг идентификация рақами — ташкилотларни таққослаш калити | Идентификационный номер налогоплательщика — ключ сопоставления организаций | СТИР header `title` |
| `unconnected.col.n` | `string` | № | № | export only |
| `unconnected.col.name` | `string` | Ташкилот номи | Название организации | table + export |
| `unconnected.col.region` | `string` | Ҳудуд | Регион | table + export |
| `unconnected.col.stir` | `string` | СТИР | ИНН | table + export |
| `unconnected.col.rahbar` | `string` | Раҳбар | Руководитель | table + export |
| `unconnected.col.tel` | `string` | Телефон | Телефон | table + export |
| `unconnected.col.email` | `string` | Электрон почта | Электронная почта | export only |
| `unconnected.col.manzil` | `string` | Манзил | Адрес | table + export |
| `unconnected.col.status` | `string` | Ҳолат | Статус | export only |
| `unconnected.col.contract` | `string` | Шартнома рақами | Номер договора | export only |
| `unconnected.sheet` | `string` | Ташкилотлар | Организации | xlsx sheet |
| `unconnected.sourceNote1` | `string` | Раҳбар, телефон ва манзил алоҳида реестрдан СТИР бўйича қўшилади. | Руководитель, телефон и адрес подставляются из отдельного реестра по ИНН. | band 4 note |
| `unconnected.sourceNote2` | `(withContact: string, left: string, share: string) => string` | `Уланмаган ${left} ташкилотдан ${withContact} тасида раҳбар ва телефон бор — ${share}.` | `Из ${left} неподключённых организаций руководитель и телефон есть у ${withContact} — ${share}.` | band 4 note |
| `unconnected.limit1` | `(n: string) => string` | `Рўйхатда рўйхатдан чиқарилган ${n} ташкилот йўқ — улар улаш режасига кирмайди.` | `В списке нет ${n} снятых с учёта организаций — они не входят в план подключения.` | limits |
| `unconnected.limit2` | `string` | Бир СТИР бир нечта ташкилотга тегишли бўлиши мумкин: қуйи бўлинма бош ташкилотнинг раҳбари ва телефонини олади. | Один ИНН может относиться к нескольким организациям: подразделение наследует руководителя и телефон головной организации. | limits |
| `unconnected.limit3` | `(date: string) => string` | `Маълумот ${date} ҳисоботидан; ундан кейин уланганлар бу рўйхатда кўринмайди.` | `Данные из отчёта от ${date}; подключившиеся позже в этом списке не отражены.` | limits |
| `unconnected.order` | `(names: string, sum: string, date: string, rest: string) => string` | `${names} — жами ${sum} ташкилот ${date} гача уланиши шарт; қолган ҳудудларда ${rest} ташкилот.` | `${names} — всего ${sum} организаций должны подключиться до ${date}; в остальных регионах ${rest}.` | band 5 |
| `unconnected.orderDone` | `(date: string) => string` | `${date} ҳолатига улаш иши тугалланган; рўйхат назорат учун сақланади.` | `На ${date} подключение завершено; список сохраняется для контроля.` | band 5 |
| `unconnected.deadlineLabel` | `string` | 100% уланиш муддати | Срок 100% подключения | band 5 deadline |
| `unconnected.linkTrend` | `string` | Уланиш динамикаси | Динамика подключения | band 5 link |
| `unconnected.linkTrendHint` | `string` | суръат муддатга етадими | успевает ли темп к сроку | band 5 link hint |
| `unconnected.linkOverview` | `string` | Умумий кўриниш | Общий обзор | band 5 link |

### 2.14 `trend` (48 keys) — `/trend`

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `trend.h1` | `string` | Уланиш суръати муддатга етадими? | Успевает ли темп подключения к сроку? | band 0 `<h1>` |
| `trend.sourceShort` | `string` | HRM ARGOS уланиш ҳисоботлари | Отчёты о подключении HRM ARGOS | band 0 stamp |
| `trend.reports` | `(n: string) => string` | `Ҳисоботлар: ${n}` | `Отчёты: ${n}` | band 0 stamp |
| `trend.findingSingle` | `(date: string, rate: string) => string` | `Ҳозирча битта ҳисобот бор — ${date}: уланиш даражаси ${rate}. Ўзгаришни ҳисоблаш учун иккинчи ҳисобот керак.` | `Пока есть один отчёт — ${date}: уровень подключения ${rate}. Для расчёта изменения нужен второй отчёт.` | band 1 |
| `trend.findingUp` | `(from: string, to: string, pp: string, gap: string) => string` | `Уланиш даражаси ${from} дан ${to} га — ${pp} фоиз пунктига ошди; 100% гача ${gap} фоиз пункти қолди.` | `Уровень подключения вырос с ${from} до ${to} — на ${pp} процентных пункта; до 100% осталось ${gap}.` | band 1 |
| `trend.findingDown` | `(from: string, to: string, pp: string, gap: string) => string` | `Уланиш даражаси ${from} дан ${to} га — ${pp} фоиз пунктига пасайди; 100% гача ${gap} фоиз пункти қолди.` | `Уровень подключения снизился с ${from} до ${to} — на ${pp} процентных пункта; до 100% осталось ${gap}.` | band 1 |
| `trend.findingFlat` | `(rate: string, gap: string) => string` | `Уланиш даражаси деярли ўзгармаган (±0,5 фоиз пунктидан кам): ${rate}; 100% гача ${gap} фоиз пункти қолди.` | `Уровень подключения почти не изменился (менее ±0,5 п. п.): ${rate}; до 100% осталось ${gap}.` | band 1 |
| `trend.ofTotal` | `(ulangan: string, total: string) => string` | `${total} ташкилотдан ${ulangan} таси уланган` | `из ${total} организаций подключены ${ulangan}` | band 1 denominator |
| `trend.ofTotalShort` | `(total: string) => string` | `${total} ташкилотдан` | `из ${total} организаций` | band 2 fact basis |
| `trend.counts` | `(ul: string, un: string, och: string) => string` | `уланган ${ul} · уланмаган ${un} · рўйхатдан чиқарилган ${och}` | `подключено ${ul} · не подключено ${un} · снято с учёта ${och}` | band 1 rule |
| `trend.targetZero` | `(date: string) => string` | `мақсад 0 — ${date}` | `цель 0 — ${date}` | band 2 fact 1 chip |
| `trend.factStep` | `string` | Охирги икки ҳисобот орасида | Между двумя последними отчётами | band 2 fact 2 |
| `trend.factStepBasis` | `(from: string, to: string) => string` | `${from} → ${to}` | `${from} → ${to}` | band 2 fact 2 |
| `trend.nearlyUnchanged` | `string` | деярли ўзгармаган | почти без изменений | band 2 |
| `trend.nearlyBasis` | `string` | ўзгариш ±0,5 фоиз пунктидан кам | изменение менее ±0,5 п. п. | band 2 |
| `trend.factDeadline` | `string` | Муддатгача | До срока | band 2 fact 3 |
| `trend.whereTitle` | `string` | Қаерда — уланиш даражасининг ўзгариши, энг камдан | Где — изменение уровня подключения, от наименьшего | band 3 `<h2>` † |
| `trend.whereHint` | `string` | ўзгариши энг кам ҳудуддан бошлаб; устун ҳам ўзгаришни кўрсатади | начиная с региона с наименьшим изменением; полоса показывает то же изменение | band 3 hint ‡ |
| `trend.rowLevel` | `(pct: string, ulangan: string, total: string) => string` | `жорий даража ${pct} · ${ulangan} / ${total}` | `текущий уровень ${pct} · ${ulangan} / ${total}` | band 3 `countText` ‡ (was `trend.rowDelta`; the Δ moved to `valueText`) |
| `trend.axisNote` | `(lo: string, hi: string) => string` | `Шкала нисбий: ўзгариш ${lo} — ${hi} оралиғида. Абсолют шкала эмас.` | `Шкала относительная: изменение в диапазоне ${lo} — ${hi}. Не абсолютная шкала.` | `RankedList.axisNote` ‡ |
| `trend.rowNew` | `(ulangan: string, total: string) => string` | `биринчи ҳисоботда йўқ · ${ulangan} / ${total}` | `отсутствует в первом отчёте · ${ulangan} / ${total}` | band 3 row |
| `trend.noHistory` | `string` | Ҳудудлар кесимидаги ўзгариш иккита ҳисоботдан бошлаб кўринади. Ҳозир битта ҳисобот бор. | Изменение по регионам видно начиная со второго отчёта. Сейчас есть один отчёт. | band 3 empty |
| `trend.noHistoryAction` | `string` | Уланмаганлар рўйхати | Список неподключённых | band 3 empty action |
| `trend.chartTitle` | `string` | Уланиш даражасининг вақт бўйича ўзгариши | Изменение уровня подключения во времени | band 4 `Panel.title` |
| `trend.chartAria` | `string` | Уланиш даражасининг ҳисобот саналари бўйича чизиқли графиги | Линейный график уровня подключения по датам отчётов | chart `aria-label` |
| `trend.targetLine` | `(date: string) => string` | `Мақсад 100% — ${date}` | `Цель 100% — ${date}` | `markLine` label |
| `trend.single` | `string` | Ҳозирча битта ҳисобот мавжуд. Янги ҳисоботлар юкланган сари динамика тўлдирилиб боради. | Пока есть один отчёт. По мере загрузки новых отчётов динамика будет дополняться. | `TrendLine.singleNote` |
| `trend.scopeLabel` | `string` | Кўлам | Охват | scope form label |
| `trend.scopeAll` | `string` | Жами — Республика бўйича | Итого — по Республике | scope form option 1 |
| `trend.scopeApply` | `string` | Кўрсатиш | Показать | scope form submit |
| `trend.tableTitle` | `string` | Ҳисоботлар | Отчёты | band 4 table panel |
| `trend.tableCaption` | `string` | Юкланган ҳисоботлар, санадан бошлаб | Загруженные отчёты, начиная с даты | `<caption>` |
| `trend.col.date` | `string` | Ҳисобот санаси | Дата отчёта | table |
| `trend.col.uploaded` | `string` | Юкланган вақти | Время загрузки | table |
| `trend.col.total` | `string` | Жами ташкилотлар | Всего организаций | table |
| `trend.col.ulangan` | `string` | Уланган | Подключено | table |
| `trend.col.rate` | `string` | Уланиш | Подключение | table (unit `%`) |
| `trend.col.ulanmagan` | `string` | Уланмаган | Не подключено | table |
| `trend.col.delta` | `string` | Ўзгариш | Изменение | table (unit `ui.units.pp`) |
| `trend.sheet` | `string` | Ҳисоботлар | Отчёты | xlsx sheet |
| `trend.sourceNote1` | `string` | Ҳар нуқта — HRM ARGOS ҳисоботининг санаси; чизиқ фақат ҳисобот бўлган саналарни бирлаштиради. | Каждая точка — дата отчёта HRM ARGOS; линия соединяет только те даты, по которым есть отчёт. | band 4 note † |
| `trend.sourceNote2` | `string` | Уланиш даражаси = уланган ÷ жами; рўйхатдан чиқарилганлар махражда қолади, шунинг учун 100% фақат улар нолга тушганда мумкин. | Уровень подключения = подключено ÷ всего; снятые с учёта остаются в знаменателе, поэтому 100% достижимо только при их нулевом числе. | band 4 note |
| `trend.limit1` | `string` | Ташкилот кесимидаги тарих сақланмайди — фақат ҳудуд ва республика йиғиндиси. | История по отдельным организациям не хранится — только по регионам и Республике. | limits |
| `trend.limit2` | `string` | Икки ҳисобот орасидаги оралиқ тенг эмас; чизиқ ораликдаги қийматни кўрсатмайди. | Интервалы между отчётами неодинаковы; линия не показывает промежуточные значения. | limits |
| `trend.limit3` | `string` | Суръат бўйича башорат ҳисобланмайди — бунинг учун камида уч ҳисобот керак. | Прогноз по темпу не рассчитывается — для него нужно минимум три отчёта. | limits |
| `trend.order` | `(left: string, date: string, reports: string) => string` | `${date} гача ${left} ташкилот уланиши шарт; ҳозирча ${reports} ҳисобот юкланган, кейинги ҳисобот муддатдан олдин келиши керак.` | `До ${date} должны подключиться ${left} организаций; загружено отчётов: ${reports}, следующий отчёт нужен до срока.` | band 5 |
| `trend.deadlineLabel` | `string` | 100% уланиш муддати | Срок 100% подключения | band 5 deadline |
| `trend.linkUnconnected` | `string` | Уланмаганлар рўйхати | Список неподключённых | band 5 link |
| `trend.linkOverview` | `string` | Умумий кўриниш | Общий обзор | band 5 link |

### 2.15 `completion` (86 keys) — `/toldirilish`, `/toldirilish/[region]`

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `completion.h1` | `string` | Қайси ташкилотлар ҳали маълумот киритмаган? | Какие организации ещё не внесли данные? | band 0 `<h1>`, national |
| `completion.regionH1` | `(region: string) => string` | `${region}: қанча ташкилот ҳали маълумот киритмаган?` | `${region}: сколько организаций ещё не внесли данные?` | band 0 `<h1>`, region |
| `completion.sourceShort` | `string` | hrm.argos.uz — ташкилотлар бўйича тўлиқлик ҳисоботи | hrm.argos.uz — отчёт о полноте данных по организациям | `PageHead` stamp |
| `completion.loadedAt` | `(date: string) => string` | `тизимга ${date} да юкланган` | `загружено в систему ${date}` | `PageHead` stamp |
| `completion.finding` | `(total: string, zero: string, ratio: string, date: string) => string` | `${total} ташкилотдан ${zero} таси ҳали бирорта маълумот киритмаган — ${ratio}; мақсад: ${date} га 0 та.` | `Из ${total} организаций ${zero} не внесли ни одной записи — ${ratio}; цель: 0 к ${date}.` | band 1 |
| `completion.findingNone` | `(total: string, date: string) => string` | `Барча ${total} ташкилот маълумот киритишни бошлаган; ${date} гача 100 % тўлиқлик талаб этилади.` | `Все ${total} организаций начали вносить данные; к ${date} требуется полнота 100 %.` | band 1, `zero === 0` |
| `completion.findingPast` | `(total: string, zero: string) => string` | `${total} ташкилотдан ${zero} таси ҳали бирорта маълумот киритмаган — 15.09.2026 муддати ўтган.` | `Из ${total} организаций ${zero} не внесли ни одной записи — срок 15.09.2026 истёк.` | band 1, past due |
| `completion.ratioNearly` | `(n: string) => string` | `деярли ҳар ${n} тадан бири` | `почти одна из ${n}` | inside `finding` |
| `completion.ratioExact` | `(n: string) => string` | `ҳар ${n} тадан бири` | `одна из ${n}` | inside `finding` |
| `completion.ratioShare` | `(p: string) => string` | `ташкилотларнинг ${p} и` | `${p} организаций` | inside `finding` |
| `completion.regionFinding` | `(region: string, total: string, zero: string, share: string, nat: string) => string` | `${region}: ${total} ташкилотдан ${zero} таси ҳали бирорта маълумот киритмаган — ${share}, республика бўйича ${nat}.` | `${region}: из ${total} организаций ${zero} не внесли ни одной записи — ${share}, по республике ${nat}.` | region band 1 |
| `completion.regionFindingNone` | `(region: string, total: string, nat: string) => string` | `${region}: барча ${total} ташкилот маълумот киритишни бошлаган — республика бўйича ${nat} бошламаган.` | `${region}: все ${total} организаций начали вносить данные — по республике не начали ${nat}.` | region band 1 |
| `completion.ofOrgs` | `(n: string) => string` | `${n} ташкилотдан` | `из ${n} организаций` | `Verdict.denominator` |
| `completion.targetZero` | `(date: string) => string` | `мақсад: 0 та — ${date}` | `цель: 0 — ${date}` | band 1 benchmark |
| `completion.cmpNational` | `(p: string) => string` | `республика бўйича ${p}` | `по республике ${p}` | region band 1 benchmark |
| `completion.cmpSame` | `string` | республика даражасидан деярли фарқ қилмайди (±0,5 фоиз пункти) | почти не отличается от республиканского уровня (±0,5 п. п.) | region band 1 delta |
| `completion.factBlock` | `string` | Энг катта тўплам | Самый крупный блок | band 2 fact 1 |
| `completion.factBlockBasis` | `(region: string, n: string) => string` | `${region} — ${n} ташкилотдан` | `${region} — из ${n} организаций` | band 2 fact 1 |
| `completion.factBlockCmp` | `(p: string, total: string) => string` | `республикадаги ${total} танинг ${p} и` | `${p} от ${total} по республике` | band 2 fact 1 |
| `completion.factAvg` | `string` | Ўртача тўлиқлик | Средняя полнота | band 2 fact 2 |
| `completion.factAvgBasis` | `(n: string) => string` | `${n} ташкилот фоизининг оддий ўртачаси` | `простое среднее по ${n} организациям` | band 2 fact 2 |
| `completion.factAvgCmp` | `(date: string) => string` | `мақсад 100 % — ${date}` | `цель 100 % — ${date}` | band 2 fact 2 |
| `completion.factBelow50` | `string` | 50 % дан паст | Ниже 50 % | band 2 fact 3 |
| `completion.factBelow50Basis` | `(zero: string) => string` | `шундан ${zero} таси умуман бошламаган` | `из них ${zero} не начинали вовсе` | band 2 fact 3 |
| `completion.factBelow50None` | `string` | бирорта ташкилот 50 % дан паст эмас | ни одна организация не ниже 50 % | band 2 fact 3 |
| `completion.factOrgOwn` | `string` | Ташкилотнинг тўлиқлиги | Полнота данных организации | band 2 fact 2, group of one |
| `completion.factOrgOwnBasis` | `string` | битта ташкилот — бу ўртача эмас | одна организация — это не среднее | band 2 fact 2, group of one |
| `completion.factRank` | `string` | Ҳудудлар орасидаги ўрни | Место среди регионов | band 2 fact 3, region |
| `completion.factRankBasis` | `string` | энг пастдан саналади; 17 гуруҳ — 14 ҳудуд ва 3 марказий гуруҳ | считается снизу; 17 групп — 14 регионов и 3 центральные группы | band 2 fact 3, region |
| `completion.whereTitle` | `string` | Қаерда — ҳудудлар бўйича маълумотлар тўлиқлиги, энг пастдан | Где — полнота данных по регионам, снизу вверх | band 3 `<h2>` † |
| `completion.whereHint` | `string` | ўртача тўлиқлик бўйича, энг пастдан | по средней полноте, снизу вверх | band 3 hint ‡ (the flag rule moved to `flagNote`, beneath the list where the marks are) |
| `completion.flagNote` | `string` | Қизил чизиқ — ҳеч нарса киритмаган ташкилоти энг кўп уч ҳудуд, ўртачаси энг паст учтаси эмас. | Красная линия — три региона с наибольшим числом ничего не внёсших организаций, а не три с самой низкой средней. | `RankedList.flagNote` ‡ |
| `completion.zeroOf` | `(zero: string, total: string) => string` | `${zero} / ${total} бошламаган` | `${zero} / ${total} не начали` | `RankedItem.countText` |
| `completion.offMapHint` | `string` | Ҳудудий эмас — марказий тобе гуруҳ, харитада кўрсатилмайди. «Марказий аппарат» — битта ташкилот. | Не регион — центральная подведомственная группа, на карте не показана. «Центральный аппарат» — одна организация. | `RankedList.offMapHint` |
| `completion.mapMetric` | `string` | Маълумотлар тўлиқлиги, % | Полнота данных, % | `RegionMap.metricLabel` |
| `completion.mapAria` | `string` | Ҳудудлар бўйича маълумотлар тўлиқлиги харитаси; аниқ қийматлар ёнидаги рўйхатда | Карта полноты данных по регионам; точные значения в списке рядом | `RegionMap.ariaLabel` |
| `completion.noteAvg` | `string` | Ҳудуд кўрсаткичи — ўша ҳудуддаги ташкилотлар фоизларининг оддий ўртачаси: 12 кишилик амбулатория ҳам, 2 000 ўринли шифохона ҳам бир хил вазн олади. | Показатель региона — простое среднее процентов его организаций: небольшая амбулатория и больница на 2 000 коек весят одинаково. | band 3 note |
| `completion.noteRegionAssign` | `string` | Ташкилотнинг ҳудуди манбада алоҳида майдон эмас — у бош ташкилот номидан аниқланади; мос келмаганлари «Республика марказлари» гуруҳига тушади. | Регион организации — не отдельное поле источника; он определяется по названию головной организации, несовпавшие попадают в «Республиканские центры». | band 3 + table note |
| `completion.noRegions` | `string` | Ҳудудлар кесими ҳали юкланмаган. | Разрез по регионам ещё не загружен. | band 3 empty |
| `completion.distTitle` | `string` | Тўлиқлик даражаси бўйича тақсимот | Распределение по уровню полноты | panel A title |
| `completion.distHint` | `string` | ҳар бир даражадаги ташкилотлар сони | число организаций на каждом уровне | panel A hint |
| `completion.distAria` | `string` | Тўлиқлик даражаси бўйича ташкилотлар тақсимоти | Распределение организаций по уровню полноты | `DistBars.ariaLabel` |
| `completion.band.b0` | `string` | 0 % | 0 % | `DistBand.label` |
| `completion.band.b25` | `string` | 25–50 % | 25–50 % | `DistBand.label` |
| `completion.band.b50` | `string` | 50–75 % | 50–75 % | `DistBand.label` |
| `completion.band.b75` | `string` | 75–99 % | 75–99 % | `DistBand.label` |
| `completion.band.b100` | `string` | 100 % | 100 % | `DistBand.label` |
| `completion.noteFloor` | `(min: string) => string` | `1–25 % оралиғи кўрсатилмаган: бу ҳисоботда ундай ташкилот йўқ. Бошлаганлар орасида энг паст кўрсаткич — ${min}. Манба нима учун шундай пол ҳосил қилишини биз билмаймиз.` | `Диапазон 1–25 % не показан: в этом отчёте таких организаций нет. Минимум среди начавших — ${min}. Почему источник даёт такой порог, нам неизвестно.` | panel A note † |
| `completion.trendTitle` | `string` | Тўлиқлик динамикаси | Динамика полноты | panel B title |
| `completion.trendHint` | `string` | ҳисобот кунлари бўйича ўртача тўлиқлик | средняя полнота по датам отчётов | panel B hint |
| `completion.trendSeries` | `string` | Ўртача тўлиқлик | Средняя полнота | `TrendLine.seriesLabel` |
| `completion.trendTarget` | `string` | мақсад 100 % — 15.09.2026 | цель 100 % — 15.09.2026 | `TrendLine.target.label` |
| `completion.trendAria` | `string` | Ўртача тўлиқликнинг ҳисобот кунлари бўйича ўзгариши | Изменение средней полноты по датам отчётов | `TrendLine.ariaLabel` |
| `completion.trendSingle` | `string` | Ҳозирча битта кунлик маълумот мавжуд. Ҳар куни янги CSV юкланган сари динамика тўлдирилиб боради. | Пока есть данные только за один день. С каждым новым CSV динамика будет пополняться. | `TrendLine.singleNote` |
| `completion.trendCaption` | `string` | Ҳисобот кунлари бўйича ўртача тўлиқлик | Средняя полнота по датам отчётов | trend `DataTable` `<caption>` — the chart's `describedById` target ‡ |
| `completion.colDate` | `string` | Ҳисобот санаси | Дата отчёта | trend table col 0 ‡ |
| `completion.colAvg` | `string` | Ўртача тўлиқлик | Средняя полнота | trend table col 1 (unit `%`) ‡ |
| `completion.colDelta` | `string` | Олдинги ҳисоботдан фарқ | Разница с предыдущим отчётом | trend table col 2 (unit `ui.units.pp`) ‡ |
| `completion.noteTrend` | `string` | Мақсад — 15.09.2026 га 100 % тўлиқлик (вазирликнинг 04.08.2026 даги хати). | Цель — полнота 100 % к 15.09.2026 (письмо министерства от 04.08.2026). | panel B note |
| `completion.orgTitle` | `string` | Ташкилотлар рўйхати | Список организаций | panel C title |
| `completion.orgCaption` | `string` | Ташкилотлар кесимида маълумотлар тўлиқлиги | Полнота данных в разрезе организаций | `DataTable.caption` |
| `completion.orgSearch` | `string` | Ташкилот номи бўйича қидириш… (мас. Джизакский) | Поиск по названию организации… (напр. Джизакский) | table filter |
| `completion.colName` | `string` | Ташкилот номи | Название организации | table + export |
| `completion.colRegion` | `string` | Ҳудуд | Регион | table + export |
| `completion.colId` | `string` | АРГОС рақами | Номер в АРГОС | table + export |
| `completion.colIdHint` | `string` | hrm.argos.uz даги ташкилот рақами — СТИР эмас | Номер организации в hrm.argos.uz — не ИНН | `DataColumn.hint` |
| `completion.colRate` | `string` | Тўлиқлик | Полнота | table + export (unit `%`) |
| `completion.colRateHint` | `string` | ходим маълумотларининг тўлдирилган улуши, hrm.argos.uz ҳисоблайди | доля заполненных данных сотрудников, считает hrm.argos.uz | `DataColumn.hint` |
| `completion.noteId` | `string` | «АРГОС рақами» — hrm.argos.uz нинг ички рақами. У СТИР эмас, шунинг учун уланиш маълумотлари билан бирлаштириб бўлмайди. | «Номер в АРГОС» — внутренний номер hrm.argos.uz. Это не ИНН, поэтому объединить с данными о подключении нельзя. | table note |
| `completion.noOrgs` | `string` | Ташкилотлар рўйхати ҳали юкланмаган. | Список организаций ещё не загружен. | `EmptyState` |
| `completion.limit1` | `string` | Ташкилот ортида неча ходим борлиги бу маълумотда йўқ, шунинг учун ходимлар бўйича вазнланган тўлиқлик ҳисобланмайди. | В этих данных нет числа сотрудников за организацией, поэтому взвешенную по людям полноту посчитать нельзя. | limits |
| `completion.limit2` | `string` | Ҳозирча битта кунлик маълумот бор, шунинг учун «15.09 га улгуриш учун кунига қанча» суръати ҳисобланмайди. | Пока есть данные за один день, поэтому темп «сколько в день, чтобы успеть к 15.09» не рассчитывается. | limits |
| `completion.limit3` | `string` | Ташкилот уланганми — бу ердан кўринмайди: уланиш ва тўлиқлик маълумотларида умумий калит йўқ (СТИР ва АРГОС рақами). | Подключена ли организация — отсюда не видно: у данных о подключении и о полноте нет общего ключа (ИНН и номер в АРГОС). | limits |
| `completion.limit4` | `string` | Ташкилот тури (манбадаги 2 / 4 / 6 кодлари) изоҳланмаган, шунинг учун турлар кесимида таққослаш берилмайди. | Тип организации (коды 2 / 4 / 6 в источнике) не расшифрован, поэтому сравнение по типам не приводится. | limits |
| `completion.order` | `(zero: string, sum: string, r1: string, n1: string, r2: string, n2: string, r3: string, n3: string) => string` | `${zero} та ташкилот ҳали бирорта маълумот киритмаган; уларнинг ${sum} таси ${r1} (${n1}), ${r2} (${n2}) ва ${r3} (${n3}) да.` | `${zero} организаций ещё не внесли ни одной записи; ${sum} из них — ${r1} (${n1}), ${r2} (${n2}) и ${r3} (${n3}).` | band 5 |
| `completion.orderDone` | `(total: string, date: string) => string` | `Барча ${total} ташкилот маълумот киритишни бошлаган; ${date} гача 100 % тўлиқликка эришиш талаб этилади.` | `Все ${total} организаций начали вносить данные; к ${date} требуется достичь полноты 100 %.` | band 5, `zero === 0` |
| `completion.regionOrder` | `(region: string, total: string, zero: string) => string` | `${region}: ${total} ташкилотдан ${zero} таси ҳали бирорта маълумот киритмаган — рўйхат юқорида ва Excel файлида.` | `${region}: из ${total} организаций ${zero} не внесли ни одной записи — список выше и в файле Excel.` | band 5, region |
| `completion.deadlineLabel` | `(days: string) => string` | `100 % тўлиқлик — ҳисобот санасидан ${days} кун қолди` | `Полнота 100 % — от даты отчёта осталось ${days} дн.` | `OrderBand.deadline.label` |
| `completion.deadlinePast` | `string` | 100 % тўлиқлик — муддат ўтган | Полнота 100 % — срок истёк | deadline after 15.09.2026 |
| `completion.linkZeroHint` | `(n: string) => string` | `${n} та бошламаган ташкилот` | `${n} не начавших организаций` | `DrilldownLink.hint` |
| `completion.linkOrgList` | `string` | Ташкилотлар рўйхати | Список организаций | `DrilldownLink.label` |
| `completion.linkOrgListHint` | `(n: string) => string` | `${n} қатор, энг пастдан` | `${n} строк, снизу вверх` | `DrilldownLink.hint` |
| `completion.linkAllRegions` | `string` | Барча ҳудудлар кесими | Разрез по всем регионам | link, region page |
| `completion.linkAllRegionsHint` | `string` | 17 гуруҳ, энг пастдан | 17 групп, снизу вверх | link hint, region page |
| `completion.exportRegions` | `string` | Ҳудудлар кесимини Excel файлга юклаш | Скачать разрез по регионам в Excel | `ExportSpec.label` † |
| `completion.sheetRegions` | `string` | Ҳудудлар кесими | Разрез по регионам | xlsx sheet |
| `completion.sheetOrgs` | `string` | Ташкилотлар | Организации | xlsx sheet |
| `completion.colRegionName` | `string` | Ҳудуд | Регион | region-export header |
| `completion.colOrgs` | `string` | Ташкилотлар сони | Число организаций | region-export header |
| `completion.colZero` | `string` | Бошламаган | Не начали | region-export header |
| `completion.colBelow50` | `string` | 50 % дан паст | Ниже 50 % | region-export header |

### 2.16 `pension` (76 keys) — `/pensiya`, `/pensiya/[region]`

The `nearly` flag is the dictionary's **only** non-string argument, full stop (§0 rule 5). It is a
`boolean`, not a pre-built fragment, because Russian must capitalise «Почти к…» / «К…» inside the
template — a pre-built «Почти » fragment would produce «Почти Каждый».

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `pension.h1` | `string` | Қанча ходим пенсия ёшига етиб келмоқда? | Сколько сотрудников подходит к пенсионному возрасту? | band 0 `<h1>` |
| `pension.regionH1` | `(where: string) => string` | `${where}да қанча ходим пенсия ёшига етиб келмоқда?` | `${where}: сколько сотрудников подходит к пенсионному возрасту?` | region `<h1>` |
| `pension.source` | `string` | АРГОС расмий статистикаси | Официальная статистика АРГОС | `PageHead` stamp |
| `pension.finding` | `(oneIn: string, nearly: boolean, exposed: string, total: string) => string` | `Ҳар ${oneIn} ходимдан ${nearly ? "деярли " : ""}биттаси — ${total} дан ${exposed} нафари — йил охиригача пенсия ёшида бўлади.` | `${nearly ? "Почти к" : "К"}аждый ${oneIn}-й сотрудник — ${exposed} из ${total} — к концу года будет в пенсионном возрасте.` | band 1 |
| `pension.findingPlain` | `(exposed: string, total: string) => string` | `${total} ходимдан ${exposed} нафари йил охиригача пенсия ёшида бўлади.` | `${exposed} сотрудников из ${total} к концу года будут в пенсионном возрасте.` | band 1, `oneIn < 2` |
| `pension.findingRegion` | `(where: string, oneIn: string, nearly: boolean, exposed: string, total: string) => string` | `${where}да ҳар ${oneIn} ходимдан ${nearly ? "деярли " : ""}биттаси — ${total} дан ${exposed} нафари — йил охиригача пенсия ёшида бўлади.` | `${where}: ${nearly ? "почти к" : "к"}аждый ${oneIn}-й сотрудник — ${exposed} из ${total} — к концу года будет в пенсионном возрасте.` | region band 1 |
| `pension.findingRegionPlain` | `(where: string, exposed: string, total: string) => string` | `${where}да ${total} ходимдан ${exposed} нафари йил охиригача пенсия ёшида бўлади.` | `${where}: ${exposed} сотрудников из ${total} к концу года будут в пенсионном возрасте.` | region band 1 |
| `pension.ofPeople` | `(total: string) => string` | `${total} ходимдан` | `из ${total} сотрудников` | `Verdict.denominator` |
| `pension.sourceMethod` | `string` | Кўрсаткич АРГОСнинг «Амалдаги ходимлар сони» устунидан олинган; тизимнинг бошқа ҳисоботларида ходимлар қамрови фарқ қилиши мумкин. | Показатель взят из столбца АРГОС «Фактическая численность сотрудников»; в других отчётах системы охват может отличаться. | band 1 note |
| `pension.prevSnapshot` | `(date: string, pct: string) => string` | `олдинги ҳисобот ${date}: ${pct}` | `предыдущий отчёт ${date}: ${pct}` | band 1 benchmark |
| `pension.vsNational` | `(pct: string) => string` | `республика бўйича ${pct}` | `по республике ${pct}` | region band 1 benchmark |
| `pension.unchanged` | `string` | деярли ўзгармаган (±0,5 фоиз пунктидан кам) | практически без изменений (менее ±0,5 процентного пункта) | band 1 delta |
| `pension.working` | `string` | Пенсия ёшида, ишламоқда | В пенсионном возрасте, работает | fact 1, map tooltip |
| `pension.reaching` | `string` | Шу йили пенсия ёшига етади | Достигнет пенсионного возраста в этом году | fact 2, map tooltip |
| `pension.women` | `string` | Шундан хотин-қизлар | Из них женщины | fact 3 |
| `pension.ofStaffShare` | `(total: string, pct: string) => string` | `${total} ходимнинг ${pct} и` | `${pct} от ${total} сотрудников` | facts 1–2 basis |
| `pension.ofExposedShare` | `(exposed: string, pct: string) => string` | `${exposed} нафарнинг ${pct} и` | `${pct} от ${exposed} человек` | fact 3 basis |
| `pension.womenBaseRate` | `(pct: string) => string` | `барча ходимларда ${pct}` | `среди всех сотрудников ${pct}` | fact 3 benchmark |
| `pension.prevCount` | `(date: string, count: string) => string` | `олдинги ҳисобот ${date}: ${count}` | `предыдущий отчёт ${date}: ${count}` | facts 1–2 benchmark |
| `pension.whereTitle` | `string` | Қаерда — пенсия ёшига яқинлик, энг юқоридан | Где — близость к пенсионному возрасту, сверху вниз | band 3 `<h2>` † |
| `pension.whereHint` | `(n: string) => string` | `${n} ҳудуд · 1-ўрин = энг юқори хавф` | `${n} регионов · 1-е место = самый высокий риск` | band 3 hint |
| `pension.countOf` | `(exposed: string, total: string) => string` | `${exposed} / ${total} нафар` | `${exposed} / ${total} чел.` | `RankedItem.countText` |
| `pension.axisNote` | `(lo: string, hi: string) => string` | `Шкала нисбий: ${lo} — ${hi} оралиғи. Абсолют шкала эмас.` | `Шкала относительная: диапазон ${lo} — ${hi}. Не абсолютная шкала.` | `RankedList.axisNote` |
| `pension.exposedShareLabel` | `string` | Пенсия ёшида ва шу йили етадиганлар улуши | Доля в пенсионном возрасте и достигающих в этом году | `RegionMap.metricLabel` |
| `pension.exposed` | `string` | Пенсия ёшида ёки шу йили етади | В пенсионном возрасте или достигнет в этом году | map tooltip, table column |
| `pension.noRegions` | `string` | Ҳудудлар кесими ҳали юкланмаган | Разрез по регионам ещё не загружен | `EmptyState` heading |
| `pension.noRegionsHint` | `string` | Ҳозирча фақат республика бўйича кўрсаткич мавжуд. АРГОС статистикасидан ҳудудий CSV юклангач, рейтинг ва харита кўринади. | Пока доступен только показатель по республике. После загрузки регионального CSV из статистики АРГОС появятся рейтинг и карта. | `EmptyState.message` |
| `pension.uploadAction` | `string` | Маълумот юклаш | Загрузить данные | `EmptyState.action.label` |
| `pension.regionRankTitle` | `string` | Республика ичидаги ўрни | Место среди регионов | region band 3 `<h2>` † |
| `pension.rankOf` | `(n: string, total: string) => string` | `Пенсия ёшига яқинлик бўйича: ${n} / ${total} · 1-ўрин — энг юқори` | `По близости к пенсионному возрасту: ${n} / ${total} · 1-е место — самое высокое` | region band 3 hint |
| `pension.ageTitle` | `string` | Ёш таркиби | Возрастной состав | panel 4a title |
| `pension.ageHint` | `string` | Ходимларнинг ёш гуруҳлари, ёшдан катталикка | Возрастные группы сотрудников, от младших к старшим | panel 4a hint |
| `pension.ageAria` | `string` | Ходимларнинг ёш гуруҳлари бўйича тақсимоти | Распределение сотрудников по возрастным группам | `DistBars.ariaLabel` |
| `pension.ageNote` | `string` | АРГОС ходимларнинг ёш гуруҳларини жинс кесимида бермайди — шунинг учун ёш бўйича эркак/аёл тақсимоти кўрсатилмайди. | АРГОС не публикует возрастные группы в разрезе пола — поэтому распределение мужчин и женщин по возрасту не показано. | panel 4a note |
| `pension.band.u30` | `string` | 30 ёшгача | До 30 лет | `DistBars` label |
| `pension.band.a3040` | `string` | 30–40 ёш | 30–40 лет | `DistBars` label |
| `pension.band.a4050` | `string` | 40–50 ёш | 40–50 лет | `DistBars` label |
| `pension.band.a5060` | `string` | 50–60 ёш | 50–60 лет | `DistBars` label |
| `pension.band.a60p` | `string` | 60 ёшдан юқори | Старше 60 лет | `DistBars` label |
| `pension.forecastTitle` | `string` | Пенсия ёшига етиш прогнози | Прогноз достижения пенсионного возраста | panel 4b title |
| `pension.forecastHint` | `(total: string) => string` | `бугунги ${total} ходимга нисбатан; ишга қабул ва ишдан бўшаш ҳисобга олинмаган` | `по отношению к сегодняшним ${total} сотрудникам; приём и увольнение не учитываются` | panel 4b hint |
| `pension.forecastNow` | `string` | Бугун пенсия ёшида | Сегодня в пенсионном возрасте | `ForecastBars` row 1 |
| `pension.forecastEoy` | `string` | Йил охиригача | К концу года | `ForecastBars` row 2 |
| `pension.forecastY5` | `string` | +5 йил* | +5 лет* | `ForecastBars` row 3 |
| `pension.forecastY10` | `string` | +10 йил* | +10 лет* | `ForecastBars` row 4 |
| `pension.forecastEstimate` | `string` | тахминий баҳо | оценка | label beside hatched bars, `sr-only` |
| `pension.forecastAria` | `string` | Пенсия ёшидагилар сонининг тўрт даврдаги прогнози | Прогноз численности в пенсионном возрасте на четыре горизонта | `ForecastBars.ariaLabel` |
| `pension.forecastMethod` | `string` | +5 ва +10 йил — тахминий баҳо: 50–60 ёш гуруҳи ичида ёшлар текис тақсимланган деб олинди (пенсия ёши: аёллар 55, эркаклар 60). Ҳозир 40–50 ёшдаги аёллар ҳисобга олинмаган, ходимлар алмашинуви инобатга олинмайди — баҳо консерватив. Дастлабки икки устун — АРГОСнинг ўлчанган рақамлари. | +5 и +10 лет — оценка: принято, что внутри группы 50–60 лет возраст распределён равномерно (пенсионный возраст: женщины 55, мужчины 60). Женщины, которым сейчас 40–50 лет, не учтены, движение кадров не учитывается — оценка консервативна. Первые два столбца — измеренные данные АРГОС. | panel 4b note |
| `pension.tableTitle` | `string` | Ҳудудлар кесими | Разрез по регионам | panel 4c title |
| `pension.tableCaption` | `string` | Ҳудудлар бўйича пенсия ёшига яқинлик | Близость к пенсионному возрасту по регионам | `DataTable.caption` |
| `pension.col.region` | `string` | Ҳудуд | Регион | table header |
| `pension.col.total` | `string` | Жами ходим | Всего сотрудников | table header |
| `pension.col.women` | `string` | Хотин-қизлар | Женщины | table header |
| `pension.col.working` | `string` | Пенсия ёшида | В пенсионном возрасте | table header |
| `pension.col.reaching` | `string` | Шу йили етади | Достигнет в этом году | table header |
| `pension.col.exposed` | `string` | Хавф остида | В зоне замещения | table header |
| `pension.col.share` | `string` | Улуши | Доля | table header (unit `%`) |
| `pension.colHint.working` | `string` | Пенсия ёшига етган, аммо ишлаб турган ходимлар | Сотрудники, достигшие пенсионного возраста и продолжающие работать | header `title` |
| `pension.colHint.reaching` | `string` | Жорий йил ичида пенсия ёшига етадиганлар | Достигающие пенсионного возраста в текущем году | header `title` |
| `pension.colHint.exposed` | `string` | Пенсия ёшидагилар ва шу йили етадиганлар йиғиндиси | Сумма находящихся в пенсионном возрасте и достигающих его в этом году | header `title` |
| `pension.colHint.share` | `string` | Хавф остидагиларнинг жами ходимларга нисбати | Отношение находящихся в зоне замещения к общей численности | header `title` |
| `pension.search` | `string` | Ҳудуд номи бўйича қидириш… (мас. Сирдарё) | Поиск по названию региона… (напр. Сырдарья) | table filter |
| `pension.empty` | `string` | Мос ҳудуд топилмади. Қидирувни тозаланг. | Регион не найден. Очистите поиск. | `filter.empty` |
| `pension.sheet` | `string` | Пенсия ёши | Пенсионный возраст | xlsx sheet |
| `pension.limits.notRetiring` | `string` | Пенсияга чиқиш мажбурий эмас: пенсия ёшидагиларнинг кўпчилиги ишлаб турибди — бу рақам кетадиганлар сони эмас, ўрин алмаштиришга тайёр туриш керак бўлганлар сони. | Выход на пенсию не обязателен: большинство достигших пенсионного возраста продолжают работать — это не число уходящих, а число тех, для кого нужна готовая замена. | limits |
| `pension.limits.decades` | `string` | АРГОС ёшни фақат ўн йиллик гуруҳларда беради, шунинг учун +5 ва +10 йиллик рақамлар ўлчов эмас, баҳо; улар бутун фоизгача яхлитланади. | АРГОС публикует возраст только десятилетними группами, поэтому цифры на +5 и +10 лет — оценка, а не измерение; они округлены до целого процента. | limits |
| `pension.limits.noTarget` | `string` | Бу кўрсаткич учун норматив мақсад йўқ — тизимда пенсия ўрнини қоплаш бўйича тасдиқланган меъёр мавжуд эмас, шунинг учун экранда мақсад чизиғи чизилмаган. | Для этого показателя нет нормативной цели — утверждённого норматива замещения в системе нет, поэтому целевая линия на экране не рисуется. | limits |
| `pension.limits.noPopulation` | `string` | Аҳоли сони йўқ, шунинг учун 10 000 аҳолига нисбатан ҳисоб-китоб қилинмайди. | Численности населения нет, поэтому расчёт на 10 000 населения не выполняется. | limits |
| `pension.order` | `(r1: string, c1: string, r2: string, c2: string, r3: string, c3: string, natCount: string) => string` | `Энг юқори учта ҳудуд — ${r1} (${c1} нафар), ${r2} (${c2} нафар), ${r3} (${c3} нафар) — ўрин алмаштириш режасини топширсин. Республика бўйича ${natCount} нафар.` | `Три региона с наибольшим показателем — ${r1} (${c1} чел.), ${r2} (${c2} чел.), ${r3} (${c3} чел.) — должны представить план замещения. По республике ${natCount} чел.` | band 5 |
| `pension.orderNoRegions` | `(natCount: string) => string` | `Республика бўйича ${natCount} нафар ходим йил охиригача пенсия ёшида бўлади. Ҳудудий тақсимот АРГОСдан юкланмаган — топшириқни манзилли қилиш учун ҳудудий кесим юкланиши керак.` | `По республике ${natCount} сотрудников к концу года будут в пенсионном возрасте. Разрез по регионам из АРГОС не загружен — чтобы адресовать поручение, нужно загрузить региональный разрез.` | band 5, no regions |
| `pension.orderRegion` | `(where: string, exposed: string, working: string, reaching: string) => string` | `${where}да ${exposed} нафар — ${working} нафар аллақачон пенсия ёшида, ${reaching} нафар шу йили етади — ўрин алмаштириш режаси талаб қилинади.` | `В ${where} ${exposed} чел. — ${working} уже в пенсионном возрасте, ${reaching} достигнут его в этом году — требуется план замещения.` | band 5, region |
| `pension.linkVakansiya` | `string` | Бўш ўринлар ва кадрлар ҳаракати | Вакансии и движение кадров | → `/vakansiya` † |
| `pension.linkVakansiyaHint` | `string` | Шу ҳисоботдаги вакансия, қабул ва бўшаш рақамлари | Вакансии, приём и увольнение из этого же отчёта | link hint |
| `pension.linkTarkib` | `string` | Штат ва кадрлар | Штат и кадры | → `/tarkib` † |
| `pension.linkTarkibHint` | `string` | Бошқа манба ва бошқа сана — 01.01.2026 ҳолатидаги ҳудудий «Кадр» дафтарлари | Другой источник и другая дата — региональные кадровые книги на 01.01.2026 | link hint |
| `pension.backToNational` | `string` | Барча ҳудудлар | Все регионы | → `/pensiya`, region page |

### 2.17 `vakansiya` (57 keys) — `/vakansiya`

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `vakansiya.h1` | `string` | Қайси ҳудудлар иш ўринларини тўлдира олмаяпти? | Какие регионы не могут заполнить рабочие места? | band 0 `<h1>` |
| `vakansiya.sourceShort` | `string` | АРГОС расмий статистикаси | Официальная статистика АРГОС | band 0 stamp |
| `vakansiya.population` | `(posts: string, staff: string) => string` | `${posts} иш ўрни · ${staff} ходим` | `${posts} рабочих мест · ${staff} работников` | band 0 stamp |
| `vakansiya.finding` | `(posts: string, vacant: string, rate: string) => string` | `${posts} иш ўрнидан ${vacant} таси бўш — штатнинг ${rate} қисми; қайси ҳудудда экани номаълум.` | `Из ${posts} рабочих мест ${vacant} вакантны — ${rate} штата; в каких регионах — неизвестно.` | band 1 |
| `vakansiya.findingWorst` | `(posts: string, vacant: string, rate: string, region: string, regionRate: string) => string` | `${posts} иш ўрнидан ${vacant} таси бўш — штатнинг ${rate} қисми; энг юқори улуш: ${region} — ${regionRate}.` | `Из ${posts} рабочих мест ${vacant} вакантны — ${rate} штата; наибольшая доля: ${region} — ${regionRate}.` | band 1 |
| `vakansiya.ofPosts` | `(n: string) => string` | `${n} иш ўрнидан` | `из ${n} рабочих мест` | `Figure.denominator` |
| `vakansiya.occupied` | `string` | банд | занято | rule `countsText`, header |
| `vakansiya.vacant` | `string` | бўш | вакантно | rule `countsText` |
| `vakansiya.benchPrev` | `(date: string) => string` | `${date} ҳисоботига нисбатан` | `к отчёту от ${date}` | band 1 chip |
| `vakansiya.benchUnchanged` | `string` | деярли ўзгармаган (0,5 фоиз пунктидан кам) | почти без изменений (менее 0,5 процентного пункта) | band 1 chip |
| `vakansiya.factPension` | `string` | Пенсия ёшидаги ва шу йил унга етадиганлар | В пенсионном возрасте и достигающие его в этом году | band 2 fact 1 |
| `vakansiya.factPensionBasis` | `(total: string, pct: string, working: string, reaching: string) => string` | `${total} ходимнинг ${pct} қисми — ${working} + ${reaching}` | `${pct} от ${total} работников — ${working} + ${reaching}` | band 2 fact 1 |
| `vakansiya.factDismissed` | `string` | Ҳисобот даврида ишдан бўшаганлар | Уволено за отчётный период | band 2 fact 2 |
| `vakansiya.factDismissedBasis` | `(total: string, pct: string) => string` | `${total} ходимнинг ${pct} қисми` | `${pct} от ${total} работников` | band 2 fact 2 |
| `vakansiya.factLoaded` | `string` | Ҳудудий кесим юкланган ҳудудлар | Регионы с загруженным разрезом | band 2 fact 3a |
| `vakansiya.factLoadedBasis` | `string` | жами 14 ҳудуд | всего 14 регионов | band 2 fact 3a |
| `vakansiya.factLoadedTarget` | `string` | мақсад 14 / 14 | цель 14 / 14 | band 2 fact 3a |
| `vakansiya.factWorst` | `string` | Энг юқори бўшлик даражаси | Наибольший уровень вакантности | band 2 fact 3b |
| `vakansiya.factWorstBasis` | `(region: string, vacant: string) => string` | `${region} — ${vacant} бўш ўрин` | `${region} — ${vacant} вакантных мест` | band 2 fact 3b |
| `vakansiya.factWorstBench` | `(rate: string) => string` | `республика ${rate}` | `по республике ${rate}` | band 2 fact 3b |
| `vakansiya.whereTitle` | `string` | Қаерда — бўшлик даражаси, энг юқоридан | Где — уровень вакантности, от наибольшего | band 3 `<h2>` † |
| `vakansiya.whereHint` | `string` | Чизғич — банд иш ўринлари; фоиз — бўш улуши | Линейка — занятые места; процент — доля вакантных | band 3 hint |
| `vakansiya.mapMetric` | `string` | Бўшлик даражаси, % | Уровень вакантности, % | `RampKey.metricLabel` |
| `vakansiya.rankCount` | `(vacant: string) => string` | `${vacant} бўш ўрин` | `${vacant} вакантных мест` | `RankedItem.countText` |
| `vakansiya.noRegions` | `(vacant: string) => string` | `Ҳудудлар кесими ҳали юкланмаган: ${vacant} бўш иш ўрнининг қайси ҳудудда экани кўрсатилмайди.` | `Разрез по регионам ещё не загружен: в каких регионах ${vacant} вакантных мест — не показано.` | band 3 empty |
| `vakansiya.noRegionsAction` | `string` | Ҳудудий кесимни юклаш | Загрузить разрез по регионам | band 3 empty action |
| `vakansiya.tableTitle` | `string` | Ҳудудлар бўйича иш ўринлари ва бўшлик | Рабочие места и вакантность по регионам | band 4 `Panel.title` |
| `vakansiya.tableCaption` | `string` | Ҳудудлар бўйича иш ўринлари, банд ва бўш ўринлар | Рабочие места, занятые и вакантные по регионам | `<caption>` |
| `vakansiya.col.region` | `string` | Ҳудуд | Регион | table header |
| `vakansiya.col.posts` | `string` | Иш ўринлари | Рабочие места | table header |
| `vakansiya.col.occupied` | `string` | Банд | Занято | table header |
| `vakansiya.col.vacant` | `string` | Бўш | Вакантно | table header |
| `vakansiya.col.rate` | `string` | Бўшлик даражаси | Уровень вакантности | table header, map tooltip |
| `vakansiya.col.accepted` | `string` | Ишга қабул қилинган | Принято на работу | table header |
| `vakansiya.col.dismissed` | `string` | Ишдан бўшаган | Уволено | table header |
| `vakansiya.colHint.rate` | `string` | бўш ўринлар ÷ иш ўринлари | вакантные места ÷ рабочие места | header `title` |
| `vakansiya.colHint.accepted` | `string` | АРГОСга дастлабки киритиш ҳам шу устунда | сюда попадает и первичный ввод в АРГОС | header `title` |
| `vakansiya.colHint.dismissed` | `string` | ҳисобот даври манбада кўрсатилмаган | отчётный период в источнике не указан | header `title` |
| `vakansiya.search` | `string` | Ҳудуд номи бўйича қидириш… (мас. Сирдарё) | Поиск по названию региона… (напр. Сырдарья) | table filter |
| `vakansiya.sheet` | `string` | Бўш иш ўринлари | Вакантные места | xlsx sheet |
| `vakansiya.srcMethod` | `(date: string) => string` | `Манба: АРГОС расмий статистикаси, ${date} ҳолатига. Бўшлик даражаси = бўш ўринлар ÷ иш ўринлари, банд ўринларга эмас.` | `Источник: официальная статистика АРГОС, на ${date}. Уровень вакантности = вакантные ÷ рабочие места, а не ÷ занятые.` | bands 2 and 4 notes |
| `vakansiya.srcUnit` | `string` | Иш ўрни — бутун сон. Бу «Штат ва кадрлар» саҳифасидаги каср штат бирлигидан бошқа ўлчов. | Рабочее место — целое число. Это иная единица, чем дробная штатная единица на странице «Штат и кадры». | bands 2 and 4 notes † |
| `vakansiya.srcReconcile` | `(diff: string) => string` | `Ҳудудлар йиғиндиси республика қаторидан ${diff} иш ўрнига фарқ қилади.` | `Сумма по регионам отличается от строки «Республика» на ${diff} рабочих мест.` | band 4 note, conditional |
| `vakansiya.limitPopulation` | `string` | Аҳоли сони йўқ — 10 000 аҳолига норма ҳисобланмайди, «етарлими» саволига жавоб берилмайди. | Численности населения нет — норматив на 10 000 населения не считается, ответа «достаточно ли» нет. | limits |
| `vakansiya.limitAccepted` | `string` | «Ишга қабул» сони АРГОСга дастлабки киритишни ҳам ўз ичига олади; уни ишга олиш кўрсаткичи сифатида ўқиб бўлмайди. | Число «принято» включает первичный ввод в АРГОС; читать его как показатель найма нельзя. | limits |
| `vakansiya.limitPeriod` | `string` | Ҳисобот даври манбада кўрсатилмаган: қабул ва бўшаган сонлари қайси ойларни қамраганини айтолмаймиз. | Отчётный период в источнике не указан: какие месяцы охватывают «принято» и «уволено» — неизвестно. | limits |
| `vakansiya.limitSpecialty` | `string` | Бўш ўрин мутахассислик кесимида берилмайди — қайси лавозим бўшлиги бу маълумотдан кўринмайди. | Вакансии не даны в разрезе специальностей — какие именно должности пусты, здесь не видно. | limits |
| `vakansiya.orderNoRegions` | `(vacant: string) => string` | `Республика бўйича ${vacant} бўш иш ўрни қайд этилган, ҳудудий тақсимоти юкланмаган. Ҳудудий кесим АРГОСдан юклансин.` | `По республике учтено ${vacant} вакантных мест, разрез по регионам не загружен. Загрузить региональный разрез из АРГОС.` | band 5 |
| `vakansiya.orderWorst` | `(r1: string, v1: string, r2: string, v2: string, r3: string, v3: string) => string` | `Бўшлик даражаси энг юқори учта ҳудуд — ${r1} (${v1} бўш ўрин), ${r2} (${v2}), ${r3} (${v3}) — тўлдириш режасини топширсин.` | `Три региона с наибольшей вакантностью — ${r1} (${v1} вакансий), ${r2} (${v2}), ${r3} (${v3}) — представят план заполнения.` | band 5 |
| `vakansiya.orderNoDeadline` | `string` | Бўш иш ўринлари бўйича ҳужжатлаштирилган муддат йўқ; кўрсаткич 0 га интилиши керак. | Документированного срока по вакансиям нет; показатель должен стремиться к 0. | band 5 |
| `vakansiya.linkPension` | `string` | Кадрлар алмашинуви | Замещение кадров | → `/pensiya` † |
| `vakansiya.linkPensionHint` | `(n: string) => string` | `шу ҳисоботдаги ${n} нафар` | `${n} человек в этом же отчёте` | link hint † |
| `vakansiya.linkTarkib` | `string` | Штат ва кадрлар | Штат и кадры | → `/tarkib` † |
| `vakansiya.linkTarkibHint` | `string` | мутахассислик ва туман кесими, 01.01.2026 ҳолатига | разрез по специальностям и районам, на 01.01.2026 | link hint |
| `vakansiya.linkAdmin` | `string` | Маълумот юклаш | Загрузка данных | → `/admin`, NOT-YET only |
| `vakansiya.linkAdminHint` | `string` | ҳудудий CSV юкланса, харита ва рейтинг очилади | после загрузки регионального CSV появятся карта и рейтинг | link hint |

### 2.18 `tarkib` (173 keys) — `/tarkib`, `/tarkib/[region]`, `/tarkib/mutaxassislik`

#### 2.18.1 Page furniture, bands 0–2 (28 keys)

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `tarkib.h1` | `string` | Врач ўринларининг қанчаси эгалланган? | Насколько заняты врачебные ставки? | `/tarkib` `<h1>` |
| `tarkib.h1Region` | `(region: string) => string` | `${region}да врач ўринларининг қанчаси эгалланган?` | `${region}: насколько заняты врачебные ставки?` | region `<h1>` |
| `tarkib.h1Spec` | `string` | Қайси лавозимда врач етишмовчилиги энг катта? | В какой должности дефицит врачей наибольший? | spec `<h1>` |
| `tarkib.sourceShort` | `string` | 14 ҳудудий «Кадр» штат-таҳлил дафтари, 03.08.2026 да юклаб олинган | 14 региональных штатно-аналитических файлов «Кадр», выгружены 03.08.2026 | band 0 stamp, all three |
| `tarkib.pop` | `(n: string) => string` | `${n} нафар ходим` | `${n} работников` | band 0 stamp |
| `tarkib.backToNational` | `string` | Штат ва кадрлар | Штат и кадры | `DrilldownRow`, region + spec † |
| `tarkib.finding` | `(pct: string, shtat: string, people: string, allPct: string) => string` | `Врач штатининг ${pct} қисми ходим билан қопланган: ${shtat} ставкага ${people} нафар врач; барча тоифаларда бу кўрсаткич ${allPct}.` | `Врачебные ставки укомплектованы на ${pct}: на ${shtat} ставки ${people} врача; по всем категориям тот же показатель — ${allPct}.` | `/tarkib` band 1 |
| `tarkib.findingUnder` | `(pct: string, shtat: string, people: string, allPct: string) => string` | `Врач штатининг ${pct} қисми ходим билан қопланган: ${shtat} ставкага ${people} нафар врач; барча тоифаларда бу кўрсаткич ${allPct} — у ҳам штатдан паст.` | `Врачебные ставки укомплектованы на ${pct}: на ${shtat} ставки ${people} врача; по всем категориям — ${allPct}, тоже ниже штата.` | `/tarkib` band 1 |
| `tarkib.regionFinding` | `(region: string, pct: string, rank: string, total: string, natPct: string) => string` | `${region}: врач штатининг ${pct} қисми қопланган — энг пастдан ${rank}/${total}-ўрин, республикада ${natPct}.` | `${region}: врачебные ставки укомплектованы на ${pct} — ${rank}/${total} снизу, по республике ${natPct}.` | region band 1 |
| `tarkib.regionFindingNone` | `(region: string, shtat: string) => string` | `${region}: врач штати ${shtat} ставка, ходим йўқ — таъминланиш ҳисобланмайди.` | `${region}: врачебный штат ${shtat} ставок, работников нет — обеспеченность не считается.` | region band 1 |
| `tarkib.ofStavka` | `(n: string) => string` | `${n} ставкадан` | `из ${n} ставок` | `Figure.denominator` |
| `tarkib.ruleCounts` | `(people: string, gap: string) => string` | `врачлар ${people} нафар · қопланмаган ${gap} ставка` | `врачей ${people} · не покрыто ${gap} ставок` | `xl` rule |
| `tarkib.ruleAlt` | `(shtat: string, people: string, pct: string, unc: string, uncPct: string) => string` | `Штат ${shtat} ставка; ${people} нафар ходим билан қопланган — ${pct}; қопланмаган ${unc} ставка — ${uncPct}.` | `Штат ${shtat} ставок; покрыто ${people} работниками — ${pct}; не покрыто ${unc} ставок — ${uncPct}.` | `ShtatRule.alt` |
| `tarkib.ruleAltBench` | `(shtat: string, people: string, pct: string, unc: string, uncPct: string, bench: string) => string` | `Штат ${shtat} ставка; ${people} нафар ходим билан қопланган — ${pct}; қопланмаган ${unc} ставка — ${uncPct}. Таққослаш белгиси: ${bench}.` | `Штат ${shtat} ставок; покрыто ${people} работниками — ${pct}; не покрыто ${unc} ставок — ${uncPct}. Метка сравнения: ${bench}.` | `ShtatRule.alt` |
| `tarkib.benchRepublic` | `(pct: string) => string` | `республика ўртачаси ${pct}` | `в среднем по республике ${pct}` | region band 1 chip |
| `tarkib.benchRepublicShort` | `(pct: string) => string` | `республика ${pct}` | `республика ${pct}` | region band 1 rule |
| `tarkib.benchNearly` | `string` | республикадан деярли фарқ қилмайди (±0,5 фоиз пунктидан кам) | почти не отличается от республики (менее ±0,5 процентного пункта) | region band 1 delta |
| `tarkib.benchInRepublic` | `(pct: string) => string` | `республикада ${pct}` | `по республике ${pct}` | region band 2 chips |
| `tarkib.factBosh` | `string` | Расман бўш ставка | Официально вакантные ставки | band 2 fact 1 |
| `tarkib.factBoshBasis` | `(pct: string) => string` | `врач штатининг ${pct}` | `${pct} врачебного штата` | band 2 fact 1 |
| `tarkib.factBoshBench` | `(stavka: string, pct: string) => string` | `барча тоифаларда ${stavka} ставка (${pct})` | `по всем категориям ${stavka} ставок (${pct})` | band 2 fact 1 |
| `tarkib.factHidden` | `string` | Яширин бўш ставка | Скрытые вакантные ставки | band 2 fact 2 |
| `tarkib.factHiddenBasis` | `string` | на банд, на бўш деб кўрсатилмаган | не показаны ни занятыми, ни вакантными | band 2 fact 2 |
| `tarkib.factHiddenBasisPct` | `(pct: string) => string` | `врач штатининг ${pct} — на банд, на бўш деб кўрсатилмаган` | `${pct} врачебного штата — не показаны ни занятыми, ни вакантными` | region band 2 fact 2 |
| `tarkib.factHiddenBench` | `(stavka: string) => string` | `расман эълон қилинганидан ${stavka} ставка кўп` | `на ${stavka} ставок больше, чем объявлено официально` | band 2 fact 2 |
| `tarkib.factRisk` | `string` | Врачлар: 5 йилда пенсияга | Врачи: на пенсию за 5 лет | band 2 fact 3 |
| `tarkib.factRiskBasis` | `(pens: string, yaqin: string, total: string) => string` | `${pens} пенсия ёшида + ${yaqin} яқин (баҳо), ${total} врачдан` | `${pens} в пенсионном возрасте + ${yaqin} приближаются (оценка), из ${total} врачей` | band 2 fact 3 |
| `tarkib.factRiskBench` | `(pct: string) => string` | `барча ходимларда ${pct}` | `по всем работникам ${pct}` | band 2 fact 3 |

#### 2.18.2 Bands 3–5 on `/tarkib`, and the staff-category names (25 keys)

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `tarkib.whereTitle` | `string` | Қаерда — врач таъминоти, энг пастдан | Где — обеспеченность врачами, от наименьшей | band 3 `<h2>` † |
| `tarkib.whereHint` | `string` | ходимлар сони ÷ штат бирликлари, 14 ҳудуд | число работников ÷ штатные единицы, 14 регионов | band 3 hint |
| `tarkib.listCounts` | `(people: string, shtat: string) => string` | `${people} нафар · ${shtat} ставка` | `${people} чел. · ${shtat} ставок` | `RankedItem.countText` |
| `tarkib.mapAria` | `string` | Ўзбекистон ҳудудлари бўйича врач таъминоти харитаси | Карта обеспеченности врачами по регионам Узбекистана | `RegionMap.ariaLabel` |
| `tarkib.tableVrachTitle` | `string` | Ҳудудлар кесими — врач ўринлари | Разрез по регионам — врачебные ставки | band 4.1 title |
| `tarkib.captionVrach` | `string` | Ҳудудлар бўйича врач штати, врачлар сони ва таъминот | Врачебный штат, число врачей и обеспеченность по регионам | band 4.1 `<caption>` |
| `tarkib.tableGapsTitle` | `string` | Врач етишмайдиган лавозимлар | Должности с дефицитом врачей | band 4.2 title |
| `tarkib.captionGaps` | `string` | Етишмаётган ставка бўйича сараланган лавозимлар | Должности, отсортированные по нехватке ставок | band 4.2 `<caption>` |
| `tarkib.compTitle` | `string` | Ходимлар таркиби | Состав работников | band 4.3 title |
| `tarkib.compAria` | `string` | Ходимлар таркиби: врачлар, ўрта ва кичик тиббиёт ходимлари, бошқалар | Состав работников: врачи, средний и младший медперсонал, прочие | `CompositionBar.ariaLabel` |
| `tarkib.cat.vrach` | `string` | Врачлар | Врачи | composition segment |
| `tarkib.cat.orta` | `string` | Ўрта тиббиёт ходимлари | Средний медперсонал | composition segment |
| `tarkib.cat.kichik` | `string` | Кичик тиббиёт ходимлари | Младший медперсонал | composition segment |
| `tarkib.cat.boshqa` | `string` | Бошқа ходимлар | Прочие работники | composition segment |
| `tarkib.cat.rest` | `string` | Нотиббий ва фармацевтика ходимлари | Немедицинские и фармацевтические работники | composition segment † |
| `tarkib.bandsYosh` | `string` | Ёш гуруҳлари | Возрастные группы | band 4.4 panel 1 |
| `tarkib.bandsStaj` | `string` | Иш стажи | Стаж работы | band 4.4 panel 2 |
| `tarkib.bandsToifa` | `string` | Малака тоифаси | Квалификационная категория | band 4.4 panel 3 |
| `tarkib.yosh` | `string[]` (5) | 30 ёшгача · 30–39 ёш · 40–49 ёш · 50–59 ёш · 60 ёш ва катта | До 30 лет · 30–39 лет · 40–49 лет · 50–59 лет · 60 лет и старше | `DistBars` labels |
| `tarkib.staj` | `string[]` (4) | 0–4 йил · 5–9 йил · 10–19 йил · 20 йилдан юқори | 0–4 года · 5–9 лет · 10–19 лет · более 20 лет | `DistBars` labels |
| `tarkib.toifa` | `string[]` (3) | Олий тоифа · 1 ва 2-тоифа · Тоифасиз | Высшая категория · 1 и 2 категория · Без категории | `DistBars` labels |
| `tarkib.tableAllTitle` | `string` | Ҳудудлар кесими — барча ходимлар | Разрез по регионам — все работники | band 4.5 title |
| `tarkib.captionAll` | `string` | Ҳудудлар бўйича штат, ходимлар, бўшлик ва йиллик оқим | Штат, работники, вакантность и годовой поток по регионам | band 4.5 `<caption>` |
| `tarkib.order` | `(list: string, under: string, total: string) => string` | `Врач таъминоти энг паст учта ҳудуд — ${list} — врач ўринлари бўйича режа топширсин. ${total} тумандан ${under} таси 70% дан паст.` | `Три региона с наименьшей обеспеченностью врачами — ${list} — представят план по врачебным ставкам. Из ${total} районов ${under} ниже 70%.` | `/tarkib` band 5 |
| `tarkib.exportVrachLabel` | `string` | Врач кесимини Excel файлга юклаш | Скачать врачебный разрез в Excel | band 5 primary button † |

#### 2.18.3 `tarkib.col.*` — every column header (24 keys)

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `tarkib.col.region` | `string` | Ҳудуд | Регион | 4.1, 4.5, spec 4.1 |
| `tarkib.col.district` | `string` | Туман (шаҳар) | Район (город) | region band 3, spec 4.2 |
| `tarkib.col.lavozim` | `string` | Лавозим | Должность | 4.2, region 4.4 |
| `tarkib.col.cat` | `string` | Тоифа | Категория | region 4.1 |
| `tarkib.col.shtat` | `string` | Штат | Штат | 4.2, 4.5, region, spec |
| `tarkib.col.vrachShtat` | `string` | Врач штати | Врачебный штат | 4.1 |
| `tarkib.col.people` | `string` | Ходимлар | Работники | 4.2, 4.5, region, spec |
| `tarkib.col.vrachPeople` | `string` | Врачлар | Врачи | 4.1 |
| `tarkib.col.taminl` | `string` | Таъминланиш | Обеспеченность | 4.2, 4.5, region, spec |
| `tarkib.col.vrachTaminl` | `string` | Врач таъминоти | Обеспеченность врачами | 4.1, region band 3, map |
| `tarkib.col.bosh` | `string` | Расман бўш | Официально вакантно | 4.1, 4.5, region, spec |
| `tarkib.col.boshRate` | `string` | Бўшлик даражаси | Уровень вакантности | 4.5, region 4.1 |
| `tarkib.col.hidden` | `string` | Яширин бўш ставка | Скрытые вакантные ставки | 4.1, map tooltip |
| `tarkib.col.gap` | `string` | Етишмаётган ставка | Не хватает ставок | 4.2, region 4.4, spec 4.1 |
| `tarkib.col.pens` | `string` | Пенсия ёшида | В пенсионном возрасте | 4.2, region, spec |
| `tarkib.col.risk5` | `string` | 5 йилда пенсияга | На пенсию за 5 лет | 4.5, region band 3, spec 4.1 |
| `tarkib.col.vrachRisk5` | `string` | Врачлар: 5 йилда пенсияга | Врачи: на пенсию за 5 лет | 4.1 |
| `tarkib.col.perPerson` | `string` | 1 ходимга ўртача ставка | Ставок на одного работника | 4.5, region, spec 4.1 |
| `tarkib.col.dekret` | `string` | Декрет таътилида | В декретном отпуске | region 4.1 |
| `tarkib.col.net` | `string` | Соф йиллик оқим | Чистый годовой поток | 4.5, region band 3 |
| `tarkib.col.under70` | `string` | 70% дан паст туманлар | Районов ниже 70% | 4.1 |
| `tarkib.col.indicator` | `string` | Кўрсаткич | Показатель | region 4.5 |
| `tarkib.col.count` | `string` | Сони | Количество | region 4.5 |
| `tarkib.col.share` | `string` | Ходимлардан улуши | Доля от работников | region 4.5 |

#### 2.18.4 `tarkib.hint.*` — column definitions on the header `title` (9 keys)

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `tarkib.hint.taminl` | `string` | ходимлар ÷ штат бирликлари | работники ÷ штатные единицы | on `col.taminl` |
| `tarkib.hint.vrachTaminl` | `string` | врачлар ÷ врач штат бирликлари | врачи ÷ врачебные штатные единицы | on `col.vrachTaminl` |
| `tarkib.hint.hidden` | `string` | штат − ходимлар − расман бўш | штат − работники − официально вакантно | on `col.hidden` |
| `tarkib.hint.risk5` | `string` | пенсия ёшида + пенсияга яқин (баҳо) ÷ ходимлар | в пенсионном возрасте + приближающиеся (оценка) ÷ работники | on `col.risk5`, `col.vrachRisk5` |
| `tarkib.hint.under70` | `string` | шу ҳудуддаги туманлардан нечтаси 70% дан паст | сколько районов региона ниже 70% | on `col.under70` |
| `tarkib.hint.perPerson` | `string` | банд ставка ÷ ходимлар сони | занятые ставки ÷ число работников | on `col.perPerson` |
| `tarkib.hint.boshRate` | `string` | расман бўш ÷ штат бирликлари | официально вакантно ÷ штатные единицы | on `col.boshRate` |
| `tarkib.hint.net` | `string` | қабул қилинган − ишдан бўшаган | принято − уволено | on `col.net` |
| `tarkib.hint.gap` | `string` | штат бирликлари − ходимлар сони | штатные единицы − число работников | on `col.gap` |

#### 2.18.5 `tarkib.note.*`, `limits.*`, `unit.*`, `sheet.*` (16 keys)

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `tarkib.note.recalc` | `string` | Таъминланиш = ходимлар ÷ штат бирликлари. Манба дафтардаги шу номли устун банд ставкага бўлгани учун кўрсаткич қайта ҳисобланган. | Обеспеченность = работники ÷ штатные единицы. Одноимённая колонка исходного файла делит на занятые ставки, поэтому показатель пересчитан. | 4.1, region band 3, spec 4.1 |
| `tarkib.note.hidden` | `string` | Яширин бўш ставка = штат − ходимлар − расман бўш: на банд, на бўш деб кўрсатилмаган ставкалар. | Скрытые вакантные ставки = штат − работники − официально вакантно: не показаны ни занятыми, ни вакантными. | under 4.1 |
| `tarkib.note.koefNat` | `string` | «1 ходимга ўртача ставка» республика лавозим қаторларида ҳисобланмаган, шу боис бу жадвалда бу устун йўқ. | «Ставок на одного работника» не рассчитано в республиканских строках должностей, поэтому этой колонки здесь нет. | under 4.2 |
| `tarkib.note.tashkentFlow` | `(n: string) => string` | `Тошкент шаҳрида қабул ва бўшаган сони бир хил — ${n} нафар; соф оқим 0 деб ўқилмасин.` | `В городе Ташкенте принято и уволено поровну — ${n}; читать это как нулевой поток не следует.` | under 4.5 † |
| `tarkib.note.dekretInside` | `(n: string) => string` | `Декрет таътилидаги ${n} нафар ходим ҳар бир таъминланиш кўрсаткичи ичида ҳисобга олинган.` | `${n} работников в декретном отпуске учтены внутри каждого показателя обеспеченности.` | under 4.5, region 4.5 † |
| `tarkib.note.districtPct` | `string` | Туман бўйича таъминланиш манбада тайёр фоиз сифатида берилган; ставкадаги етишмовчилик туман даражасида ҳисобланмайди. | Обеспеченность по районам дана в источнике готовым процентом; нехватка в ставках на уровне района не считается. | under region band 3 |
| `tarkib.limits.1` | `string` | Аҳоли сони йўқ — 10 000 аҳолига норма ҳисобланмайди; бу маълумот «етарлими» саволига жавоб бермайди. | Численности населения нет — норматив на 10 000 населения не считается; на вопрос «достаточно ли» эти данные не отвечают. | limits |
| `tarkib.limits.2` | `string` | «Пенсияга яқин» — баҳо: 50–59 ёш гуруҳининг ярми, туғилган сана бўйича эмас (эркак 60 / аёл 55). | «Приближающиеся к пенсии» — оценка: половина группы 50–59 лет, не по дате рождения (муж. 60 / жен. 55). | limits |
| `tarkib.limits.3` | `(date: string) => string` | `Маълумот ${date} ҳолатига — сайтдаги энг эски тўплам; уни фақат янги деплой билан янгилаш мумкин.` | `Данные по состоянию на ${date} — самый старый набор на сайте; обновляется только новым деплоем.` | limits |
| `tarkib.limits.4` | `string` | Декрет таътилидагилар ходимлар сони ичида: иш жойида эмас, лекин таъминланиш кўрсаткичига киради. | Находящиеся в декрете входят в число работников: они не на рабочем месте, но учтены в обеспеченности. | limits |
| `tarkib.unit.people` | `string` | нафар | чел. | `DistBars.unit` |
| `tarkib.unit.stavka` | `string` | ставка | ставок | column units 4.1, 4.2, 4.5 |
| `tarkib.sheet.vrach` | `string` | Врач ўринлари | Врачебные ставки | xlsx sheet, 4.1 |
| `tarkib.sheet.umumiy` | `string` | Барча ходимлар | Все работники | xlsx sheet, 4.5 |
| `tarkib.sheet.tumanlar` | `string` | Туманлар кесими | Разрез по районам | xlsx sheet, region band 3 |
| `tarkib.lessThanTenth` | `string` | 0,1% дан кам | менее 0,1% | region 4.5 share cell |

#### 2.18.6 Region page only (22 keys)

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `tarkib.districtsTitle` | `string` | Қаерда — туманлар, врач таъминоти бўйича энг пастдан | Где — районы, от наименьшей обеспеченности врачами | region band 3 `<h2>` † |
| `tarkib.districtsHint` | `string` | манба дафтардан тайёр фоиз; ставкадаги етишмовчилик берилмаган | готовый процент из источника; нехватка в ставках не дана | region band 3 hint |
| `tarkib.captionDistricts` | `(region: string) => string` | `${region} туманлари: штат, ходимлар, таъминланиш ва пенсия юки` | `Районы: ${region} — штат, работники, обеспеченность и пенсионная нагрузка` | region band 3 `<caption>` |
| `tarkib.catsTitle` | `string` | Тоифалар кесими | Разрез по категориям | region 4.1 title |
| `tarkib.captionCats` | `string` | Ходимлар тоифалари бўйича штат, бўшлик, таъминланиш ва декрет | Штат, вакантность, обеспеченность и декрет по категориям персонала | region 4.1 `<caption>` |
| `tarkib.regionGapsTitle` | `string` | Врач етишмайдиган лавозимлар | Должности с дефицитом врачей | region 4.4 title |
| `tarkib.captionRegionGaps` | `string` | Ушбу ҳудудда етишмаётган ставка бўйича сараланган лавозимлар | Должности региона, отсортированные по нехватке ставок | region 4.4 `<caption>` |
| `tarkib.movementTitle` | `string` | Йиллик ҳаракат, жинс ва илмий даража | Годовое движение, пол и учёная степень | region 4.5 title |
| `tarkib.captionMovement` | `(total: string) => string` | `Кўрсаткичлар ва уларнинг ${total} нафар ходимдан улуши` | `Показатели и их доля от ${total} работников` | region 4.5 `<caption>` |
| `tarkib.mv.qabul` | `string` | Ишга қабул қилинган | Принято на работу | region 4.5 row |
| `tarkib.mv.boshagan` | `string` | Ишдан бўшаган | Уволено | region 4.5 row |
| `tarkib.mv.net` | `string` | Соф йиллик оқим | Чистый годовой поток | region 4.5 row |
| `tarkib.mv.dekret` | `string` | Декрет таътилида | В декретном отпуске | region 4.5 row |
| `tarkib.mv.ayol` | `string` | Аёллар | Женщины | region 4.5 row |
| `tarkib.mv.erkak` | `string` | Эркаклар | Мужчины | region 4.5 row |
| `tarkib.mv.fan` | `string` | Илмий даражали | С учёной степенью | region 4.5 row |
| `tarkib.regionOrder` | `(region: string, under: string, total: string, list: string) => string` | `${region}нинг ${total} туманидан ${under} таси врач таъминоти бўйича 70% дан паст: ${list}.` | `${region}: из ${total} районов ${under} ниже 70% по обеспеченности врачами — ${list}.` | region band 5 |
| `tarkib.regionOrderNone` | `(total: string) => string` | `Барча ${total} туманда врач таъминоти 70% дан юқори.` | `Во всех ${total} районах обеспеченность врачами выше 70%.` | region band 5 |
| `tarkib.regionOrderSpec` | `(name: string, shtat: string, people: string, pct: string) => string` | `Энг танқис лавозим — ${name}: ${shtat} ставкага ${people} нафар (${pct}).` | `Самая дефицитная должность — ${name}: на ${shtat} ставок ${people} чел. (${pct}).` | region band 5 |
| `tarkib.exportDistrictsLabel` | `string` | Туманлар кесимини Excel файлга юклаш | Скачать разрез по районам в Excel | region band 5 button † |
| `tarkib.allRegions` | `string` | Барча ҳудудлар | Все регионы | region band 5 link |
| `tarkib.allRegionsHint` | `string` | 14 ҳудуд, врач таъминоти бўйича рейтинг | 14 регионов, рейтинг по обеспеченности врачами | region band 5 link hint |

#### 2.18.7 `tarkib.spec.*` — `/tarkib/mutaxassislik` (49 keys)

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `tarkib.spec.pop` | `(n: string, regions: string) => string` | `${n} лавозим · ${regions} ҳудуд` | `${n} должностей · ${regions} регионов` | band 0 stamp |
| `tarkib.spec.pickTitle` | `string` | Лавозим танланг | Выберите должность | band P title |
| `tarkib.spec.search` | `string` | Лавозим номи бўйича қидириш… (мас. кардиолог) | Поиск по названию должности… (напр. кардиолог) | band P search |
| `tarkib.spec.all` | `string` | Барчаси | Все | band P chip 1 |
| `tarkib.spec.grp.vrach` | `string` | Врачлар | Врачи | band P chip |
| `tarkib.spec.grp.orta` | `string` | Ўрта тиббиёт | Средний медперсонал | band P chip |
| `tarkib.spec.grp.kichik` | `string` | Кичик тиббиёт | Младший медперсонал | band P chip |
| `tarkib.spec.grp.boshqa` | `string` | Бошқа | Прочие | band P chip |
| `tarkib.spec.grp.notibbiy` | `string` | Олий маълумотли нотиббий | Немедицинские с высшим образованием | band P chip |
| `tarkib.spec.grp.farm` | `string` | Провизор ва фармацевт | Провизоры и фармацевты | band P chip |
| `tarkib.spec.count` | `(n: string) => string` | `${n} лавозим` | `${n} должностей` | band P caption |
| `tarkib.spec.sortedByGap` | `string` | етишмаётган ставка бўйича сараланган | отсортировано по нехватке ставок | band P caption |
| `tarkib.spec.empty` | `string` | Мос лавозим топилмади | Подходящих должностей не найдено | band P `EmptyState` |
| `tarkib.spec.clearFilter` | `string` | Барча лавозимларни кўрсатиш | Показать все должности | band P empty action |
| `tarkib.spec.finding` | `(name: string, pct: string, shtat: string, people: string, gap: string) => string` | `${name}: штатнинг ${pct} қисми қопланган — ${shtat} ставкага ${people} нафар ходим, ${gap} ставка етишмайди.` | `${name}: штат укомплектован на ${pct} — на ${shtat} ставок ${people} работников, не хватает ${gap} ставок.` | spec band 1 |
| `tarkib.spec.findingFull` | `(name: string, pct: string, shtat: string, people: string) => string` | `${name}: штатнинг ${pct} қисми қопланган — ${shtat} ставкага ${people} нафар ходим; етишмовчилик йўқ.` | `${name}: штат укомплектован на ${pct} — на ${shtat} ставок ${people} работников; нехватки нет.` | spec band 1 |
| `tarkib.spec.findingNone` | `(name: string, shtat: string) => string` | `${name}: ${shtat} ставка тасдиқланган, ходим йўқ.` | `${name}: утверждено ${shtat} ставок, работников нет.` | spec band 1 |
| `tarkib.spec.ruleCounts` | `(people: string, gap: string) => string` | `ходимлар ${people} нафар · қопланмаган ${gap} ставка` | `работников ${people} · не покрыто ${gap} ставок` | spec `xl` rule |
| `tarkib.spec.benchGroupShort` | `(group: string, pct: string) => string` | `${group} бўйича ${pct}` | `по группе «${group}» ${pct}` | spec band 1 rule |
| `tarkib.spec.benchGroup` | `(group: string, pct: string) => string` | `${group} бўйича таъминланиш ${pct}` | `обеспеченность по группе «${group}» ${pct}` | spec band 1 chip |
| `tarkib.spec.factBoshBasis` | `(pct: string) => string` | `штатнинг ${pct}` | `${pct} штата` | spec band 2 fact 1 |
| `tarkib.spec.factBoshBench` | `(pct: string, gap: string) => string` | `етишмаётган ${gap} ставканинг ${pct}и` | `${pct} от недостающих ${gap} ставок` | spec band 2 fact 1 |
| `tarkib.spec.factKoefBasis` | `(band: string, people: string) => string` | `банд ставка ÷ ходим — ${band} ÷ ${people}` | `занятые ставки ÷ работники — ${band} ÷ ${people}` | spec band 2 fact 2 |
| `tarkib.spec.benchKoef` | `(group: string, ratio: string) => string` | `${group} бўйича ${ratio}` | `по группе «${group}» ${ratio}` | spec band 2 fact 2 |
| `tarkib.spec.factRisk` | `string` | 5 йилда пенсияга | На пенсию за 5 лет | spec band 2 fact 3 |
| `tarkib.spec.factRiskBasis` | `(pens: string, yaqin: string, total: string) => string` | `${pens} пенсия ёшида + ${yaqin} яқин (баҳо), ${total} ходимдан` | `${pens} в пенсионном возрасте + ${yaqin} приближаются (оценка), из ${total} работников` | spec band 2 fact 3 |
| `tarkib.spec.benchRisk` | `(group: string, pct: string) => string` | `${group} бўйича ${pct}` | `по группе «${group}» ${pct}` | spec band 2 fact 3 |
| `tarkib.spec.whereTitle` | `(name: string) => string` | `Қаерда — ${name}, ҳудудлар, энг пастдан` | `Где — ${name}, регионы, от наименьшей` | spec band 3 `<h2>` † |
| `tarkib.spec.whereHint` | `string` | ходимлар ÷ штат бирликлари; шкала /tarkib билан бир хил | работники ÷ штатные единицы; шкала та же, что на /tarkib | spec band 3 hint |
| `tarkib.spec.mapAria` | `(name: string) => string` | `${name} бўйича ҳудудлар таъминоти харитаси` | `Карта обеспеченности по регионам: ${name}` | `RegionMap.ariaLabel` |
| `tarkib.spec.tableTitle` | `string` | Ҳудудлар кесими | Разрез по регионам | spec 4.1 title |
| `tarkib.spec.captionRegions` | `(name: string) => string` | `${name} бўйича 14 ҳудуд: штат, ходимлар, таъминланиш ва етишмовчилик` | `14 регионов по должности «${name}»: штат, работники, обеспеченность и нехватка` | spec 4.1 `<caption>` |
| `tarkib.spec.brokenNote` | `string` | «—» — бу лавозимнинг айрим ҳудудлардаги манба қатори текширувдан ўтмади; пенсия ва декрет сони кўрсатилмади. Штат ва ходим сони ишончли. | «—» — в некоторых регионах исходная строка этой должности не прошла проверку; пенсия и декрет не показаны. Штат и число работников достоверны. | under spec 4.1 |
| `tarkib.spec.brokenShort` | `string` | манба қатори текширувдан ўтмади | исходная строка не прошла проверку | spec band 2 fact 3 |
| `tarkib.spec.distTitle` | `string` | Туманлар кесими | Разрез по районам | spec 4.2 title |
| `tarkib.spec.distServer` | `string` | Туман кесимини кўриш учун юқоридаги рўйхатдан ёки харитадан ҳудудни танланг. | Чтобы увидеть разрез по районам, выберите регион в списке выше или на карте. | spec 4.2, no-JS |
| `tarkib.spec.distRegionLink` | `string` | Ҳудуд саҳифасига ўтиш | Перейти на страницу региона | spec 4.2 empty action |
| `tarkib.spec.distLoading` | `string` | Туманлар юкланмоқда… | Загрузка районов… | spec 4.2, in flight |
| `tarkib.spec.distEmpty` | `string` | Бу ҳудудда ушбу лавозим бўйича штат киритилмаган | В этом регионе штат по данной должности не заведён | spec 4.2 `kind="zero"` |
| `tarkib.spec.distError` | `string` | Туманлар маълумотини юклаб бўлмади | Не удалось загрузить данные по районам | spec 4.2 `kind="failed"` |
| `tarkib.spec.captionDistricts` | `(region: string, name: string) => string` | `${region} туманлари, ${name} бўйича` | `Районы: ${region}, должность «${name}»` | spec 4.2 `<caption>` |
| `tarkib.spec.order` | `(name: string, gap: string, list: string) => string` | `${name} бўйича ${gap} ставка етишмайди; энг паст учта ҳудуд — ${list} — тайёрлов ва ишга қабул режасини топширсин.` | `По должности «${name}» не хватает ${gap} ставок; три региона с наименьшей обеспеченностью — ${list} — представят план подготовки и найма.` | spec band 5 |
| `tarkib.spec.orderFull` | `(name: string, list: string) => string` | `${name} бўйича штат тўлиқ қопланган; ҳудудлар орасидаги фарқ: ${list}.` | `По должности «${name}» штат покрыт полностью; разброс по регионам: ${list}.` | spec band 5 |
| `tarkib.spec.exportLabel` | `string` | Ҳудудлар кесимини Excel файлга юклаш | Скачать разрез по регионам в Excel | spec band 5 button † |
| `tarkib.spec.sheet` | `string` | Лавозим кесими | Разрез по должности | xlsx sheet |
| `tarkib.spec.navBtn` | `string` | Лавозимлар кесими | Разрез по должностям | 4.2 aside, region band 5 link |
| `tarkib.spec.navHint` | `string` | ҳар бир лавозим бўйича таъминланиш ва етишмаётган ставка | обеспеченность и нехватка ставок по каждой должности | link hint |
| `tarkib.spec.allLavozims` | `string` | Барча лавозимлар | Все должности | spec band 5 link |
| `tarkib.spec.allLavozimsHint` | `string` | танланган лавозим тозаланади | выбранная должность сбрасывается | spec band 5 link hint |

### 2.19 `admin` (58 keys) — `/admin`

| Key | Type | Uzbek Cyrillic | Russian | Route |
|---|---|---|---|---|
| `admin.h1` | `string` | Янги ҳисоботни юклаш | Загрузка нового отчёта | `<h1>` |
| `admin.subtitle` | `string` | HRM ARGOS берган файлни юкланг — дашборд шу заҳоти янгиланади. | Загрузите файл из HRM ARGOS — дашборд обновится сразу. | under `<h1>` † |
| `admin.password` | `string` | Админ пароли | Пароль администратора | credential block |
| `admin.passwordPh` | `string` | Паролни киритинг | Введите пароль | credential block |
| `admin.passwordNote` | `string` | Парол учала маълумот тўпламига бирдай. | Пароль одинаковый для всех трёх наборов данных. | credential block |
| `admin.liveLine` | `(date: string, uploaded: string) => string` | `Ҳозир дашбордда: ${date} · юкланган ${uploaded}` | `Сейчас на дашборде: ${date} · загружено ${uploaded}` | each block header |
| `admin.liveNone` | `string` | Ҳали ҳеч нарса юкланмаган — дашборд захира нусхани кўрсатмоқда. | Пока ничего не загружено — дашборд показывает резервную копию. | each block header † |
| `admin.connSection` | `string` | Уланиш ҳисоботи (.xlsx) | Отчёт о подключении (.xlsx) | block 1 `<h2>` |
| `admin.hisobotFile` | `string` | HRM ARGOS ҳисоботи (.xlsx) | Отчёт HRM ARGOS (.xlsx) | file card |
| `admin.hisobotHint` | `string` | «Маълумотлар» ва «Ҳисобот» варақлари бор файл | Файл с листами «Маълумотлар» и «Ҳисобот» | file card |
| `admin.registryFile` | `string` | Реестр файли (.xlsx) — ихтиёрий | Файл реестра (.xlsx) — необязательно | file card |
| `admin.registryHint` | `string` | Раҳбар/телефон/манзил билан бойитиш учун (кам ўзгаради) | Для обогащения руководителем, телефоном и адресом (меняется редко) | file card |
| `admin.compSection` | `string` | Маълумот тўлдирилиши (кунлик CSV) | Заполнение данных (ежедневный CSV) | block 2 `<h2>` |
| `admin.compSubtitle` | `string` | hrm.argos.uz дан олинган кунлик тўлдирилиш CSV файлини юкланг. | Загрузите ежедневный CSV о заполнении, полученный с hrm.argos.uz. | block 2 hint |
| `admin.compFile` | `string` | Тўлдирилиш CSV файли | CSV-файл заполнения | file card |
| `admin.compHint` | `string` | Файл номидаги сана ҳисобот санаси бўлади: HRM_tuldirilish_2026-07-24.csv | Дата в имени файла становится датой отчёта: HRM_tuldirilish_2026-07-24.csv | file card |
| `admin.compAvg` | `string` | Ўртача | Среднее | preview stat |
| `admin.compOrgs` | `string` | Ташкилотлар | Организации | preview stat |
| `admin.compZero` | `string` | Ҳеч нарса киритмаган | Ничего не внесли | preview stat |
| `admin.compBelow50` | `string` | 50% дан паст | Ниже 50% | preview stat |
| `admin.compPublish` | `string` | Тўлдирилиш дашбордини янгилаш | Обновить дашборд заполнения | publish button |
| `admin.compHistory` | `string` | Юкланган кунлар | Загруженные дни | history caption |
| `admin.penSection` | `string` | Кадрлар ва пенсия ёши (CSV) | Кадры и пенсионный возраст (CSV) | block 3 `<h2>` |
| `admin.penSubtitle` | `string` | АРГОС расмий статистикасидан олинган кадрлар CSV файлини юкланг. | Загрузите CSV по кадрам из официальной статистики АРГОС. | block 3 hint |
| `admin.penFile` | `string` | Пенсия ёши CSV файли | CSV-файл по пенсионному возрасту | file card |
| `admin.penHint` | `string` | Файл номидаги сана ҳисобот санаси бўлади: HRM_kadrlar_2026-08-06.csv | Дата в имени файла становится датой отчёта: HRM_kadrlar_2026-08-06.csv | file card |
| `admin.penTotal` | `string` | Жами ходимлар | Всего работников | preview stat |
| `admin.penWorking` | `string` | Пенсия ёшида | В пенсионном возрасте | preview stat |
| `admin.penReaching` | `string` | Шу йили етади | Достигнет в этом году | preview stat |
| `admin.penRegions` | `string` | Ҳудудлар | Регионы | preview stat |
| `admin.penPublish` | `string` | Пенсия дашбордини янгилаш | Обновить дашборд по пенсиям | publish button |
| `admin.pickFile` | `string` | Файлни танланг | Выберите файл | file card |
| `admin.parsing` | `string` | Файл ўқилмоқда… | Файл читается… | file card |
| `admin.preview` | `string` | Юклашдан олдин текшириш | Проверка перед загрузкой | preview panel title |
| `admin.validated` | `string` | Текширилди | Проверено | verdict, `ok` |
| `admin.mismatch` | `string` | Файлдаги йиғинди ҳисобланган йиғиндига мос эмас — юклаш мумкин, лекин фарқни текширинг. | Итог в файле не совпадает с рассчитанным — загрузить можно, но проверьте расхождение. | verdict, `warn` |
| `admin.expectedGot` | `(expected: string, got: string) => string` | `Файлда ${expected}, ҳисобланди ${got}.` | `В файле ${expected}, рассчитано ${got}.` | under the verdict |
| `admin.warningsTitle` | `string` | Файлдан топилган изоҳлар | Замечания по файлу | warnings list |
| `admin.publish` | `string` | Дашбордни янгилаш | Обновить дашборд | publish button |
| `admin.publishing` | `string` | Юкланмоқда… | Загрузка… | publish button |
| `admin.success` | `string` | Муваффақиятли янгиланди | Успешно обновлено | done state |
| `admin.successHint` | `string` | Дашборд энг сўнгги маълумотни кўрсатмоқда. | Дашборд показывает самые свежие данные. | done state |
| `admin.goDashboard` | `string` | Дашбордга ўтиш | Перейти на дашборд | done state |
| `admin.again` | `string` | Яна юклаш | Загрузить ещё | done state |
| `admin.history` | `string` | Юкланган ҳисоботлар | Загруженные отчёты | history caption |
| `admin.penHistory` | `string` | Юкланган ҳисоботлар | Загруженные отчёты | history caption |
| `admin.records` | `(n: string) => string` | `Ташкилотлар: ${n}` | `Организации: ${n}` | registry file card |
| `admin.picked` | `(date: string, n: string) => string` | `${date} · ташкилотлар: ${n}` | `${date} · организации: ${n}` | file card, picked |
| `admin.pickedRegions` | `(date: string, n: string) => string` | `${date} · ҳудудлар: ${n}` | `${date} · регионы: ${n}` | kadrlar file card |
| `admin.colDate` | `string` | Ҳисобот санаси | Дата отчёта | history table |
| `admin.colUploaded` | `string` | Юкланган вақти | Время загрузки | history table |
| `admin.colFigure` | `string` | Кўрсаткич | Показатель | history table |
| `admin.errParse` | `string` | Файлни ўқиб бўлмади. HRM ARGOS форматидаги .xlsx файл эканига ишонч ҳосил қилинг. | Не удалось прочитать файл. Убедитесь, что это .xlsx в формате HRM ARGOS. | parse-error slot † |
| `admin.compErrParse` | `string` | CSV файлни ўқиб бўлмади. hrm.argos.uz дан олинган .csv файл эканига ишонч ҳосил қилинг. | Не удалось прочитать CSV. Убедитесь, что файл получен с hrm.argos.uz. | parse-error slot |
| `admin.penErrParse` | `string` | CSV файлни ўқиб бўлмади. АРГОС расмий статистикасидан олинган .csv файл эканига ишонч ҳосил қилинг. | Не удалось прочитать CSV. Убедитесь, что файл получен из официальной статистики АРГОС. | parse-error slot |
| `admin.errAuth` | `string` | Парол қабул қилинмади. Қайта киритинг. | Пароль не принят. Введите ещё раз. | publish error (401) |
| `admin.errNoStore` | `string` | Сақлаш хизмати уланмаган. Тизим маъмурига мурожаат қилинг. | Хранилище не подключено. Обратитесь к администратору системы. | publish error (501) |
| `admin.errGeneric` | `string` | Юклаб бўлмади. Бир оздан сўнг қайта уриниб кўринг. | Не удалось загрузить. Повторите попытку чуть позже. | publish error (other) |

---

## 3. CONFLICTS RESOLVED

Every † in §2 is one of these. Where the resolution changes a **key**, the substitution column is
what the route engineer types instead of what their own spec says.

### 3.1 One page, two names — `nav.*` is the single source

Four route specs declared a `navTitle` that disagreed with `10-route-shell.md §5.3`. The nav label
is one string; a page whose sidebar entry and whose own back-link say different things has two names.

| Concept | Candidates | Winner | Why | Substitution |
|---|---|---|---|---|
| `/toldirilish` | shell `nav.completion` «Тўлдирилиш» · toldirilish `navTitle` «Маълумотлар тўлиқлиги» | **«Маълумотлар тўлиқлиги»** | The glossary's whole point: «тўлдирилган» already means *post filled* on `/vakansiya`, and the redesigned vacancy page keeps it (`vakansiya.col.occupied` «Банд» removes the collision only at that end). Both `route-overview` and `route-toldirilish` write body copy in «тўлиқлик»; a nav label in the other stem would be the fifth spelling the audit counted. Shell's counter-argument — the ministry letter of 04.08.2026 says «тўлдирилиш» — is honoured where it matters: `completion.noteTrend` quotes the letter and its date. | `completion.navTitle` → `nav.completion` |
| `/pensiya` | shell `nav.pension` «Кадрлар алмашинуви» · pensiya `navTitle` «Пенсия ёши ва кадрлар алмашинуви» | **«Кадрлар алмашинуви»** | `10-route-pensiya §11` item 4 objects only to «Пенсия ёши» naming the input variable. Shell's label already names the decision, and it fits the 7-item nav at 640 px where the four-word form wraps. | `pension.navTitle` → `nav.pension` |
| `/vakansiya` | shell «Бўш ўринлар» · vakansiya `navTitle` «Бўш иш ўринлари» | **«Бўш ўринлар»** | Glossary: the vacant post is «бўш ўрин». «Иш ўрни» is this route's *establishment unit*, a different concept that survives in `col.posts` and `ofPosts`. | `vakansiya.navTitle` → `nav.vakansiya` |
| `/tarkib` | shell «Штат ва кадрлар» · tarkib `navTitle` «Кадрлар таркиби» | **«Штат ва кадрлар»** | audit-i18n §3.1: the old nav hid «штат» while the page title promised it. | `tarkib.navTitle` → `nav.tarkib` |

**Consequential rule, applied throughout:** a link whose label names a destination page uses that
page's nav label; the framing goes in the hint. Hence `overview.link.pension` «Кадрлар алмашинуви»
(was «Пенсия ёши ва алмашинув эҳтиёжи»), `vakansiya.linkPension` «Кадрлар алмашинуви» (was «Пенсия
ёши бўйича кесим»), `vakansiya.linkTarkib` and `pension.linkTarkib` «Штат ва кадрлар» (was «Штат ва
кадрлар таркиби» / «Врачлар бўйича штат-таҳлил»), `tarkib.backToNational` «Штат ва кадрлар» (was
«Кадрлар таркиби»), `pension.linkVakansiya` «Бўш ўринлар ва кадрлар ҳаракати». A label that merely
adds a noun to the same term is left alone: «Уланмаганлар рўйхати», «Уланиш динамикаси».

### 3.2 One string, seven keys — the band furniture

| Concept | Candidates | Winner | Substitution |
|---|---|---|---|
| Band-5 heading | `overview.orderTitle`, `unconnected.orderTitle`, `trend.orderTitle`, `region.orderTitle` «Топшириқ» · `completion.orderTitle`, `pension.orderTitle`, `vakansiya.orderTitle`, `tarkib.orderTitle` «ТОПШИРИҚ» | **`ui.order.title` = «Топшириқ» / «Поручение».** `00-design-system §…D6` names the band «Топшириқ» in title case; the constitution decides the casing, and any all-caps rendering is `text-transform`, not a second string. | all eight → `ui.order.title` |
| Limits heading | `completion.limitsTitle`, `pension.limitsTitle`, `vakansiya.limitsTitle`, `tarkib.limitsTitle` «Бу маълумот нимани кўрсатмайди» · `unconnected.limitsTitle`, `trend.limitsTitle`, `region.limitsTitle` «О чём эти данные не говорят» (RU) | **`ui.note.limits` = «Бу маълумот нимани кўрсатмайди» / «Чего эти данные не показывают».** The contract already gives `Note` this heading [21-components §3.5]; the design system prints exactly this Uzbek sentence. RU had three renderings and two of them («Что…», «О чём…») changed the claim. | all seven → `ui.note.limits` |
| Source-note heading | not declared by any route; the design system uses «Манба ва усул» | **`ui.note.source` = «Манба ва усул» / «Источник и метод».** | — |
| Total row | `overview.totalRow` «ЖАМИ» · `units.totalRow` «ЖАМИ» · `pension.totalRow`, `tarkib.totalRow` «РЕСПУБЛИКА» · `ui.units.totalRow` (referenced by toldirilish) · `ui.table.republic` (requested by vakansiya) | **`ui.units.totalRow` = «ЖАМИ» / «ИТОГО» and `ui.units.republic` = «РЕСПУБЛИКА».** Two labels, two meanings, one home. The glossary's rule decides which a table gets: ЖАМИ for a subtotal the table itself sums, РЕСПУБЛИКА for a stored national row. `route-vakansiya §5.2` already defers ("if foundation-i18n places it elsewhere, this route follows"). | `overview.totalRow`, `units.totalRow` → `ui.units.totalRow`; `pension.totalRow`, `tarkib.totalRow`, `ui.table.republic` → `ui.units.republic` |
| Band-3 heading | overview/unconnected/trend used a free question · toldirilish/pensiya/vakansiya/tarkib used «ҚАЕРДА — <metric>, <direction>» | **The «Қаерда — <metric>, <direction>» pattern on all seven routes, title case** (see the casing decision above). A landmark repeated on every route must be learnable once. Values rewritten: `overview.whereTitle`, `unconnected.whereTitle`, `trend.whereTitle`, `completion.whereTitle`, `pension.whereTitle`, `vakansiya.whereTitle`, `tarkib.whereTitle`, `tarkib.districtsTitle`, `tarkib.spec.whereTitle`; RU «Где — …». `pension.regionRankTitle` likewise drops its caps. | no key change |
| Export button | `ui.export.label` «Excel'га юклаш» (tarkib §5.8) vs «Excel файлга юклаш» / «Скачать в Excel» (secondary §5.0) | **«Excel файлга юклаш» / «Скачать в Excel».** audit-i18n §3.2: apostrophe-suffixing a Latin word inside Cyrillic is typographically wrong and it appeared on every screen; audit §4.5: RU had «Выгрузить» in one namespace and «Скачать» in four. The four route-scoped export labels are reworded to match: `completion.exportRegions`, `tarkib.exportVrachLabel`, `tarkib.exportDistrictsLabel`, `tarkib.spec.exportLabel`. | no key change |

### 3.3 One screen, two specs — `app/not-found.tsx`

`10-route-shell.md §5.6` and `10-route-secondary.md §5.5` both wrote a `notFound` table.
**Shell wins**: `app/not-found.tsx` is in shell's file-ownership list [21-components §5.4], and its
version carries the recovery route (`home` + `homeHint` as a `DrilldownRow`) plus the parameterised
`hint(n)` that names how region URLs are built. Secondary's `notFound.h1`, its plain-string `hint`
and `notFound.regionsTitle` are dropped. Note secondary's `hint` also contained «нотўғри», which
build gate 32 greps for.

### 3.4 Terminology, decided once

| Concept | Decision | Where it bites |
|---|---|---|
| Deregistered organisation | **«Рўйхатдан чиқарилган» / «Снято с учёта»**, never «ўчирилган» | `status.ochirilgan`, `overview.col.deregistered`, `overview.fact.deregistered`, `unconnected.factRemoved`, `trend.counts` |
| `status.ochirilganShort` | **Deleted.** `route-overview §5.2` wanted it shortened to «Рўйхатдан чиқ.»; `route-secondary §5.7` deleted it. Deletion wins: the only remaining consumers are a table header and a `<select>` option, both of which take the full form, and a truncation of this particular phrase is exactly the ambiguity being removed. | `/trend`, shell |
| Percentage point | **«фоиз пункти» / «процентного пункта»** via `ui.units.pp`; never «фоиз банди» («банд» = *occupied post*), never «проц. пункта»/«проц. пунктов» | every delta on every route |
| The ARGOS source screen | **«АРГОС расмий статистикаси» / «Официальная статистика АРГОС»**, never «статистика конструктори» | `pension.source`, `vakansiya.sourceShort`, `vakansiya.srcMethod`, `admin.penSubtitle`, `admin.penErrParse` |
| Brand | **HRM ARGOS in Latin** in prose and identity; Cyrillic «АРГОС» only in the phrase «АРГОС расмий статистикаси» and in `completion.colId` «АРГОС рақами», where it names a field of that system. Bare «ARGOS» is removed from `admin.subtitle` and `admin.errParse`, and from `trend.sourceNote1`. | shell, `/admin`, `/trend` |
| Person vs post | **ходим** for a person in prose and table headers (never «жисмоний шахс»); **штат бирлиги** for the fractional post with unit **ставка** on `/tarkib`; **иш ўрни** for the integer post on `/vakansiya`; **банд** for an occupied post; **бўш ўрин / расман бўш** for a vacant one; **бўшлик даражаси** for the rate | `/tarkib`, `/vakansiya`, `/pensiya` |
| Тоифа | **ходимлар тоифаси** (`tarkib.col.cat`, `tarkib.cat.*`) vs **малака тоифаси** (`tarkib.bandsToifa`, `tarkib.toifa[]`) — the two taxonomies never share a bare «Тоифа» on one screen | `/tarkib/[region]` |
| Лавозим vs мутахассислик | **лавозим** for a row of the staffing table (`spec.*` throughout, `tarkib.col.lavozim`); «мутахассислик» is not used as a UI word anywhere in the new dictionary | `/tarkib/mutaxassislik` |
| Abbreviations | expanded: `tarkib.cat.rest` «Нотиббий ва фарм.» → «Нотиббий ва фармацевтика ходимлари»; `spec.grpShort.*` deleted in favour of `spec.grp.*` in full; `completion.colId` «ID» → «АРГОС рақами»; `admin.compBelow50` «50%<» → «50% дан паст»; `admin.compZero` «0%» → «Ҳеч нарса киритмаган» | `/tarkib`, `/toldirilish`, `/admin` |

### 3.5 Hard-coded figures inside strings

Gate 26 forbids a hand-written claim about a value. Three spec values carried one; all three become
functions:

| Key | Spec text | Manifest | Why |
|---|---|---|---|
| `vakansiya.linkPensionHint` | «шу ҳисоботдаги 93 709 нафар» | `(n: string) => string` | The kadrlar CSV is re-uploaded from `/admin`; the figure changes without a deploy. |
| `completion.noteFloor` | «энг паст кўрсаткич — 27,9 %» | `(min: string) => string` | The completion CSV is uploaded daily. |
| `tarkib.note.tashkentFlow`, `tarkib.note.dekretInside` | «4 038 нафар», «48 364 нафар» | `(n: string) => string` | The tarkib dataset changes only by deploy, so these were defensible — but a template costs nothing and removes the class of failure entirely. |

`completion.trendTarget`, `completion.noteTrend` and `tarkib.sourceShort` keep their literal dates
(15.09.2026, 04.08.2026, 03.08.2026): those are documented facts about a ministry letter and a file
download, not measurements.

### 3.6 Other single-key resolutions

* **`ui.table.worst`** is neutral — «эътибор талаб қилади» / «требует внимания», not «энг паст».
  `route-toldirilish §5.7` requires it: on that route the flag marks the three largest zero-entry
  blocks and the fourth-ranked row carries it, so «энг паст» would be a false statement.
* **`ui.seed`** = «Захира нусха» / «Резервная копия», plus a **new** `ui.seedHint` =
  «тизимга юкланмаган» / «не загружено в систему» rendered on the `AsOf` line in `ink-2`.
  This takes `route-pensiya §11` item 3's *argument* — `seed-kadrlar.json` holds real ARGOS figures,
  so «НАМУНА МАЪЛУМОТИ» («sample data») says they are specimens, which is the wrong lie in the wrong
  direction — but not its 33-character all-caps string. **Two corrections to that proposal,
  both from `00-design-system.md`:** the badge shares a 96 px Band-0 line with the as-of stamp and
  the source clause, where 33 characters take their own line and wrap again at 390 px; and
  `00 §5` bans the uppercase Cyrillic `micro` label outright, which is the pattern D9 deleted
  `.eyebrow` for. A badge is **not** exempt from that ban, and neither was «НАМУНА МАЪЛУМОТИ».
  So: the badge is short and sentence-case and keeps `--color-alarm` + its 1 px border (it is still
  the one red mark in Band 0); the claim it abbreviates is spelled out beside it in `ink-2`. Together
  they read «01.01.2026 ҳолатига · … · тизимга юкланмаган [Захира нусха]».
  `admin.liveNone` is reworded to match («захира нусхани кўрсатмоқда»).
* **`ui.map.hint`** is one string. It was duplicated verbatim in three UZ namespaces and had three
  different RU renderings [audit §4.11]. The new text also stops promising a caption-only
  click-through: the polygons really navigate.
* **`map.ariaPension`** is renamed from «алмашинув эҳтиёжи харитаси» to «пенсия ёшига яқинлик
  харитаси» so the aria-label and `pension.exposedShareLabel` name the same metric.
* **`vakansiya.srcUnit`** referred to «Кадрлар таркиби» саҳифаси; with §3.1 that page is «Штат ва
  кадрлар», so the sentence is updated.
* **`pension.finding` / `findingRegion`** take `nearly: boolean`, not a pre-built «деярли » string:
  Russian needs «Почти каждый» / «Каждый», i.e. the flag changes the capitalisation of the *next*
  word. A fragment argument would render «Почти Каждый».
* **`region.cmpNearly`, `trend.findingFlat`, `completion.cmpSame`** all print the same ±0,5
  threshold. They stay three keys because each sits in a different sentence shape, but the RU
  abbreviation is unified to «п. п.» with a non-breaking space.

### 3.7 Call sites this manifest corrects in the route specs

The manifest changed six signatures after the route specs were written and nobody re-read the call
sites. **Every one of these is a `tsc` error or an RSC serialization crash, not a nit.** They are
fixed in place in the route specs; this table is the record.

| Spec | Was | Now | Class |
|---|---|---|---|
| `10-route-pensiya.md` §3.4 | `hint={S.pension.whereHint}` | `hint={S.pension.whereHint(fmtInt(geo.length))}` | function passed to a `"use client"` `string` prop — §6.1 rule 4 |
| `10-route-tarkib.md` 4.5 | `items={[S.tarkib.note.tashkentFlow, S.tarkib.note.dekretInside]}` | `items={[S.tarkib.note.tashkentFlow(fmtInt(R["Тошкент шаҳри"].qabul)), S.tarkib.note.dekretInside(fmtInt(n.dekret))]}` | `((n: string) => string)[]` assigned to `string[]`. Note the arguments: `tashkentFlow` takes **that region's** 4 038, not the national 29 880; `dekretInside` takes the national 48 364 on `/tarkib` and `r.dekret` on the region page. |
| `10-route-tarkib.md` region 4.5 | `items={[S.tarkib.note.dekretInside]}` | `items={[S.tarkib.note.dekretInside(fmtInt(r.dekret))]}` | same |
| `10-route-toldirilish.md` panel A | `items={[S.completion.noteFloor]}` | `items={[S.completion.noteFloor(fmtPct(minStarted, 1))]}` | same |
| `10-route-pensiya.md` band 1 | `S.pension.finding(m.oneIn, …)` | `S.pension.finding(fmtInt(m.oneIn), …)` | `number` to a `string` parameter (`pension-metrics.ts:15` types `oneIn: number`) |
| `10-route-pensiya.md` region band 3 | `S.pension.rankOf(rank, geo.length)` | `S.pension.rankOf(fmtInt(rank), fmtInt(geo.length))` | same, twice |
| `10-route-shell.md` §4.2 | manifest said `notFound.hint(n: number)`; the spec wrote `(n: string)` and called `fmtInt` | manifest now says `(n: string)`; the spec is correct as written | signature disagreement in both directions |

**`21-components.md §4` is a worked example, not a dictionary.** Where its adapter snippets name a
key this manifest renamed or deleted, **this manifest wins**. Those snippets have been re-keyed, but
the precedence rule stands for anything discovered later.

---

## 4. DELETIONS

Every key below is gone from both files. "Confirmed by" names the spec section that proved no
surviving screen reads it. Where a replacement exists it is named — an engineer who finds a call site
during the sweep substitutes rather than resurrects.

### 4.1 Whole namespaces

| Namespace | Keys | Confirmed by | Replacement |
|---|---|---|---|
| `live` | `active`, `syncing`, `updatedShort` | shell §5.7 (repo grep in §7): consumers were `components/LiveStatus.tsx` (deleted) and the `/login` live strip (deleted) | none — the status was never measured |
| `goal` | `target`, `target100`, `gapLabel`, `ribbon`, `remaining`, `toGoal`, `reached` | secondary §5.7 + overview §5.4, co-ordinated between the two owners; the gold chip is defect 11 | the target lives in the finding sentence (`overview.finding`, `trend.findingUp/Down/Flat`) and in `OrderBand.deadline` (`overview.orderDeadline`, `unconnected.deadlineLabel`, `trend.deadlineLabel`, `completion.deadlineLabel`) |
| `kpi` | `total`, `totalHint`, `ulangan`, `ulanmagan`, `ochirilgan`, `rate` | secondary §5.7 + overview §5.4: the `StatTile` grid is deleted on `/`, `/hududlar/[region]`, `/trend`; `/admin` now uses its own `admin.*` preview labels | `kpi.totalHint` survives in meaning as `overview.limits.legalEntity(total)` |
| `units` | `org`, `orgs`, `of`, `totalRow` | tarkib §5.8 and toldirilish §5.7 both point at `ui.*`; `units.of` («дан») had one call site and is a postposition, not a string | `ui.units.orgs`, `ui.units.totalRow` |

### 4.2 Top-level and shell

`system`, `systemShort` — shell §5.1, replaced by `chrome.brand` + `appTitle`.
`nav.regions` (zero call sites), `nav.admin` (→ `chrome.admin`), `nav.groupRollout`,
`nav.groupAnalytics` (→ `chrome.groupRollout` / `chrome.groupWorkforce`, `aria-label` only) — shell §5.3.
`login.eyebrow`, `login.success`, `login.ministry`, `login.logout` — shell §5.5 (the 650 ms success
state is deleted; ministry and logout move to the top level and to `chrome`).
`status.ochirilganShort` — §3.4 above.
`map.connection`, `map.connected`, `map.unconnected`, `map.completion`, `map.orgs`, `map.loading`,
`map.people`, `map.ariaCompletion`, `map.ariaTarkib` — replaced by `status.*`, `ui.map.*`,
`ui.units.people`, `completion.mapAria`, `tarkib.mapAria`.

### 4.3 Per route

| Namespace | Deleted | Confirmed by |
|---|---|---|
| `overview` | `asOf`, `updated`, `heroEyebrow`, `nationalBar`, `mapTitle`, `mapHint`, `rankingTitle`, `rankingHint`, `attention`, `attentionHint`, `republic`, `ofTotal`, `orgsUnit`, `seeUnconnected`, `seeTrend`, `unconnectedHint`, `trendHint`, `orgsConnected`, `regionTableTitle`, `regionTableHint`, `regionTableSheet` | overview §5.4 — the namespace is rewritten whole; `republic` was a *data key* held in the dictionary and belongs to `regionLabel()` |
| `region` | `rankOf`, `breakdown` | secondary §5.7 — `rankOf` printed a rank with no direction (replaced by `factRank` + `rankBasis`); the ring and stacked bar it titled are deleted |
| `unconnected` | `title`, `subtitle`, `count`, `empty`, `export`, `allStatuses`, `noContact` | secondary §5.7 — `count(n: number)` rendered `1012` unspaced and forced «1 организаций»; `empty` conflated a filter miss with an empty register |
| `trend` | `title`, `subtitle`, `rateLine`, `countLine`, `byRegion`, `snapshots`, `totalOption`, `change`, `deltaPts`, `sinceFirst` | secondary §5.7 — `deltaPts` carried «фоиз банди»; `snapshots` carried a build word; `change` hid the date |
| `completion` | `navTitle` (→ `nav.completion`), `title`, `subtitle`, `asOf`, `avg`, `avgHint`, `orgs`, `orgsHint`, `zero`, `zeroHint`, `below50Hint`, `mapTitle`, `mapHint`, `rankingTitle`, `rankingHint`, `orgsUnit`, `distributionTitle`, `distributionHint`, `trendSubtitle`, `trendLine`, `orgList`, `search`, `allRegions`, `export`, `count`, `empty`, `col.n`, `col.inReport`, `col.zero`, `sheet`, `totalOption`, `ring`, `overviewCard`, `overviewMore`, `central`, `centralHint`, `centralMore`, `centralBefore`, `centralNow`, **`centralDelta`** | toldirilish §5.8. `centralDelta` goes with the `CENTRAL_BASELINE = 0.48` constant: the figure is in no dataset (blocking defect 2). The central-apparatus **link** survives as row 17 of the ranked list |
| `pension` | `navTitle` (→ `nav.pension`), `title`, `subtitle`, `asOf`, `heroEyebrow`, `heroTail`, `heroTailPlain`, `total`, `totalHint`, `workingHint`, `reachingHint`, `womenHint`, `mapTitle`, `mapHint`, `mapKey`, `rankingTitle`, `rankingHint`, `donutRest`, `genderTitle`, `genderNote`, `men`, `forecastFootnote`, `count`, `export`, `col.n`, `peopleUnit`, `regionsUnit`, `sourceNote`, `overviewCard` | pensiya §5.8. `genderNote` survives verbatim inside `ageNote`; `forecastFootnote` inside `forecastMethod`; `sourceNote` inside `sourceMethod`. `overviewCard` is additionally deleted here because `route-overview §5.1` is exhaustive for `app/page.tsx` and does not render it; `workingHint`/`reachingHint` are absent from pensiya §5 and are superseded by `colHint.working` / `colHint.reaching` |
| `vakansiya` | `navTitle` (→ `nav.vakansiya`), `title`, `subtitle`, `heroEyebrow`, `heroTail`, `stavka`, `stavkaHint`, `filled`, `filledHint`, `vacantHint`, `rate`, `rateHint`, `ringCaption`, `mapTitle`, `mapHint`, `mapKey`, `rankingTitle`, `rankingHint`, `count`, `empty`, `col.n`, `export`, `noRegionsHint`, `sourceNote` | vakansiya §5.4. `vacantHint`, `rate` and `rateHint` were never rendered at all (audit §4.15); the ring is deleted; `mapKey` is `RampKey`'s job |
| `tarkib` | `navTitle` (→ `nav.tarkib`), `title`, `subtitle`, `asOf`, `sourceNote`, `shtat`, `shtatHint`, `jismoniy`, `jismoniyHint`, `pensTile`, `pensTileHint`, `riskTile`, `riskTileHint`, `heroEyebrow`, `heroTail`, `heroBosh`, `heroHidden`, `mapTitle`, `mapHint`, `mapKey`, `rankingTitle`, `rankingHint`, `vrachUnit`, `rankOf`, `compHint`, `catCol.*` (9), `gapsTitle`, `gapsHint`, `gapUnit`, `gapCol.*` (6), `distTitle`, `distHint`, `distCol.*` (10), `tableTitle`, `export`, `sheet` (scalar), `col.n`, `col.vak`, `col.vrach`, `col.r5`, `col.sof`, `facts.*` (7), `gender.*` (3), `terms`, `qualityNote`, `cat.notibbiy`, `cat.provfarm`, `totalRow` (→ `ui.units.republic`), `spec.title`, `spec.subtitle`, `spec.grpShort.*` (6), `spec.kpi.*` (16), `spec.listUnit`, `spec.clickHint`, `spec.pensShort`, `spec.regionsTitle`, `spec.barNote` | tarkib §5.9. `terms` and `qualityNote` are redistributed into `hint.*`, `note.*` and `limits.*` beside the numbers they qualify; `pensShort` («пенсияда») stated a fact the data does not support; `gapUnit`, `facts.ayol`, `gapCol.koef` and `pensTileHint` were shipped, translated and never rendered (audit §4.22) |
| `admin` | `title` (→ `h1`), `previewNone` | secondary §5.6 — the preview panel does not render before a file is parsed |

**Nothing in this list is referenced by a surviving key or a surviving component.** The two
cross-owner deletions — `goal.*` and `kpi.*` — are claimed by `route-secondary §12` *and*
`route-overview §5.4`, which is the co-ordination that spec asked for; after this manifest they have
no owner left.

---

## 5. RU PARITY NOTES

### 5.1 Where Russian runs materially longer

The UI must tolerate these without truncation, a fixed-width chip or an ellipsis. Ratios are
characters, RU ÷ UZ.

| Key | UZ | RU | Ratio | The slot must |
|---|---|---|---|---|
| `tarkib.spec.grp.notibbiy` | Олий маълумотли нотиббий (24) | Немедицинские с высшим образованием (35) | 1,5× | wrap inside the filter chip, or the chip row scrolls; never truncate |
| `tarkib.cat.rest` | Нотиббий ва фармацевтика ходимлари (33) | Немедицинские и фармацевтические работники (42) | 1,3× | sit outside the composition bar as a legend row, not inside a segment |
| `tarkib.col.hidden` / `factHidden` | Яширин бўш ставка (18) | Скрытые вакантные ставки (25) | 1,4× | two-line table header; the column keeps its width from the numbers |
| `tarkib.col.perPerson` | 1 ходимга ўртача ставка (23) | Ставок на одного работника (26) | 1,1× | two-line header |
| `pension.reaching` | Шу йили пенсия ёшига етади (26) | Достигнет пенсионного возраста в этом году (42) | 1,6× | full-width fact label, wrapping |
| `pension.col.exposed` | Хавф остида (11) | В зоне замещения (16) | 1,5× | header wraps; the definition is in `colHint.exposed`, not the header |
| `pension.exposedShareLabel` | Пенсия ёшида ва шу йили етадиганлар улуши (40) | Доля в пенсионном возрасте и достигающих в этом году (51) | 1,3× | `RampKey` prints it above the ramp, full width |
| `overview.limits.notWorking` | (108) | (152) | 1,4× | body paragraph — no constraint |
| `unconnected.stirHint` | (60) | (75) | 1,3× | `title` attribute — no constraint |
| `chrome.skip` | Асосий мазмунга ўтиш (20) | Перейти к основному содержанию (36) | 1,8× | absolutely positioned, focus-only, no width constraint (shell §5.8) |
| `ui.seed` | ТИЗИМГА ЮКЛАНМАГАН — ЗАХИРА НУСХА (33) | НЕ ЗАГРУЖЕНО — РЕЗЕРВНАЯ КОПИЯ (30) | 0,9× | RU is *shorter* here; the badge is sized by UZ |
| `completion.factRankBasis` | (60) | (66) | 1,1× | fact basis line, wrapping |

Budget for anything not listed: **1,5× the Uzbek**, and **1,9×** for a string containing
«нотиббий», «таъминланиш» or «тоифа» (audit §4). No translated label may go in a slot narrower than
its RU rendering at 100 % zoom.

### 5.2 Grammatical traps the chosen phrasing avoids

1. **Numeral agreement.** Russian declines the counted noun by the last digit (1 организация /
   2 организации / 5 организаций) and this dictionary has no plural machinery. Every counter is
   therefore written in the **colon form**, where the noun stands before the number and does not
   agree: `unconnected.population` «Организации: 1 012», `trend.reports` «Отчёты: 3»,
   `admin.records` «Организации: 1 721», `ui.table.rows` «строк: 1 721». This is what killed the old
   «1 организаций» / «1 отчётов» / «${n} записей». Where a count must sit inside a sentence, the
   template puts it in a prepositional frame that takes the genitive plural regardless of the digit:
   «из ${n} организаций», «${n} должностей», «${n} работников».
2. **Capitalisation after a conditional fragment.** `pension.finding` branches *inside* the template
   (`nearly ? "Почти к" : "К"`) instead of receiving a «Почти » fragment, because Russian lowercases
   «каждый» once «Почти» precedes it. The Uzbek has no such problem, which is why the old
   `heroTail(oneIn, nearly)` never exposed it.
3. **Gendered past tense.** Avoided entirely: no RU string in this dictionary puts a verb in the
   past tense with a subject whose gender comes from data. «Загружено», «Проверено», «Обновлено»,
   «Снято с учёта», «Уволено», «Принято» are all neuter short forms that agree with nothing;
   `admin.success` «Успешно обновлено» replaces any «обновлён/обновлена».
4. **Month names and dates.** No RU string spells a month. Every date arrives from `fmtDate` as
   `dd.MM.yyyy` and is interpolated, so nothing has to decline «сентября» / «сентябрь».
   `completion.deadlineLabel` uses «осталось дней: ${days}» — again the colon form — because
   «${days} дней» would be wrong for 1, 2, 21, 22 days.
5. **Declension of place names.** Uzbek attaches case suffixes to region labels in exactly three
   places — `region.order` («${label}да»), `tarkib.h1Region` / `regionOrder` («${region}да»,
   «${region}нинг»), `pension.regionH1` / `findingRegion` («${where}да») — and every canonical name
   ends in «и» or «си», so the suffix is invariant. **Russian never declines a data string**: all
   the corresponding RU templates use the colon or prepositional-with-«В» form, e.g.
   `pension.orderRegion` «В ${where} …», `region.order` «${label}: …».
6. **«п. п.» spacing.** The abbreviation of процентный пункт is written «п. п.» with a
   non-breaking space (U+00A0) between the letters, and appears only in the short chips
   (`trend.rowDelta`, `region.cmpNearly`, `completion.cmpSame`, `trend.findingFlat`,
   `trend.nearlyBasis`). Full sentences use «процентного пункта» / «процентных пункта» spelled out
   (`overview.finding`, `pension.unchanged`, `vakansiya.benchUnchanged`, `tarkib.benchNearly`).
   `ui.units.pp` is the spelled-out genitive singular «процентного пункта», because its only use is
   as a **unit under a header**, where the number above it is arbitrary.
7. **Identical-by-design leaves.** The i18n test's "no RU leaf byte-identical to UZ" rule must
   allow-list: `argosDomain`, `chrome.brand`, `chrome.langAria`, `chrome.langUz`, `chrome.langRu`,
   `chrome.langUzAria`, `chrome.langRuAria`, `nav.trend`, `notFound.code`, `ui.units.republic`,
   `pension.band.*` numerals only if they were identical (they are not), `completion.band.b0/b25/
   b50/b75/b100`, `unconnected.col.n`, `unconnected.col.tel`, `trend.factStepBasis`,
   `region.statusOption`, `tarkib.col.shtat`, `tarkib.benchRepublicShort`, `footer.map`,
   `vakansiya.factLoadedTarget`.

---

## 6. IMPLEMENTATION NOTES

### 6.1 File order

Both files declare namespaces in **exactly the order of §1's tree**, which is: the four bare
identity strings, then `ui`, `chrome`, `nav`, `footer`, `login`, `notFound`, `status`, `map`,
`kadrlar`, then the routes in reading order — `overview`, `region`, `unconnected`, `trend`,
`completion`, `pension`, `vakansiya`, `tarkib`, `admin`. Within a namespace, keys appear in the
order of the §2 table, which is the order the reader meets them on screen: band 0 → band 5, then
columns, then notes, then limits, then links and export. A new key goes where its band puts it, not
at the end.

### 6.2 Formatting

* `lib/i18n/uz.ts` keeps its header comment, including the sentence explaining why there is **no
  `as const`** — literal types would force `ru.ts` to repeat the Uzbek text instead of matching the
  shape. `uz.ts` exports a plain object literal: `export const UZ = { … };` with **no** `as const`
  and **no** `satisfies`.
* `lib/i18n/ru.ts` keeps `import type { Strings } from "./index";` and
  `export const RU = { … } satisfies Strings;`.
* Two-space indent, trailing commas, double quotes; a string longer than the print width breaks
  after the colon, exactly as today.
* Sub-namespaces are nested object literals (`col: { … }`, `hint: { … }`, `spec: { grp: { … } }`),
  never dotted key names.
* A comment above a key explains **why the wording is what it is**, never what it says. Keep the
  existing model comments — the one on `pension.rankOf` (rank 1 means worst here), the one on
  `vakansiya` about coverage vs vacancy, the `cookies().set` comment in `actions.ts`. Add one above
  `ui.table.worst` (why it is neutral), `ui.units.totalRow` / `ui.units.republic` (which table gets
  which), and `pension.finding` (why `nearly` is a boolean).
* Non-breaking space is **U+00A0** and it appears in a dictionary value only inside «п. п.». Every
  other space in a number is produced by `lib/format.ts`.

### 6.3 Declaring function-valued entries

Inline, with typed parameters and a single template return — no helper, no ICU, no pluralisation
library. `type Strings = typeof UZ` picks them up as `(…) => string`, and `satisfies Strings` then
forces `ru.ts` to declare the same arity and the same parameter types:

```ts
// uz.ts
ofOrgs:  (n: string) => `${n} ташкилотдан`,
rankOf:  (n: string, total: string) =>
  `Пенсия ёшига яқинлик бўйича: ${n} / ${total} · 1-ўрин — энг юқори`,
finding: (oneIn: string, nearly: boolean, exposed: string, total: string) =>
  `Ҳар ${oneIn} ходимдан ${nearly ? "деярли " : ""}биттаси — ${total} дан ${exposed} нафари — йил охиригача пенсия ёшида бўлади.`,
```

```ts
// ru.ts — same names, same arity, same types
ofOrgs:  (n: string) => `из ${n} организаций`,
rankOf:  (n: string, total: string) =>
  `По близости к пенсионному возрасту: ${n} / ${total} · 1-е место — самое высокое`,
finding: (oneIn: string, nearly: boolean, exposed: string, total: string) =>
  `${nearly ? "Почти к" : "К"}аждый ${oneIn}-й сотрудник — ${exposed} из ${total} — к концу года будет в пенсионном возрасте.`,
```

Rules that keep the type honest:

1. **Every parameter is `string`**, because it arrives pre-formatted from `lib/format.ts`. The only
   exception in the whole dictionary is `pension.finding` / `pension.findingRegion`
   (`nearly: boolean`, a branch flag carrying no locale formatting). **No parameter anywhere takes a
   `number`**, or the route will print `1721` beside a page of `1 721`. `tests/i18n.test.ts` asserts
   this structurally: every function leaf is called with string probes only, so a `number` parameter
   fails to compile.
2. **Every parameter must appear in every language's template.** The compiler cannot see a dropped
   `${total}`; `tests/i18n.test.ts` must, by calling each function with probe values and asserting
   the result is non-empty and contains each argument.
3. **Array-valued keys** (`tarkib.yosh`, `tarkib.staj`, `tarkib.toifa`) are plain
   `string[]` literals with the same length in both files; the test asserts the lengths match.
4. Function values are **never passed across the RSC boundary** — call them on the server and pass
   the resulting string [21-components §6.1].

### 6.4 The one rule that keeps `ru.ts` shape-identical

**`ru.ts` is written by copying `uz.ts` whole and replacing only the text between the quotes.**
Never by adding keys where they seem to belong. `satisfies Strings` catches a missing, misspelled or
extra key, a string where UZ has a function, and a wrong arity — but only if the file is a
transcription of the other. Every drift the audit found (a namespace ordered differently, a RU-only
abbreviation policy, a lost `${arg}`) started as a key typed from memory instead of copied.

The compiler still cannot see four things, so `tests/i18n.test.ts` asserts them:

1. identical key sets at every depth, and identical `typeof` at every leaf;
2. every function returns a non-empty string containing each of its arguments when called with probe
   values (this is what catches a dropped `${total}`);
3. no leaf in `RU` is byte-identical to `UZ` except the allow-list in §5.2 item 7;
4. no string in either file exceeds 25 words, and none contains «хатолик», «нотўғри», "please",
   "sorry", an error code, or an evaluative intensifier (build gate 32).

