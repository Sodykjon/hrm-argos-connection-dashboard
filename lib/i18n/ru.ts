// Russian mirror of lib/i18n/uz.ts. `satisfies Strings` makes a missing or
// misspelled key a compile error, so the two dictionaries cannot drift.
// Data labels (region, organisation, district, specialty and lavozim names)
// never live here — only UI text does.
//
// Written by transcribing uz.ts and replacing the text between the quotes: same
// key order, same arity, same parameter types [20-i18n-manifest §6.4].
//
// Two Russian-only rules run through the whole file [manifest §5.2]:
// counters take the colon form («Организации: 12», «строк: 12») or a
// prepositional frame («из 12 организаций»), because Russian declines the
// counted noun by the last digit and this dictionary has no plural machinery;
// and no verb is put in the past tense with a subject whose gender comes from
// data — «Загружено», «Снято с учёта», «Уволено» are neuter short forms.

import type { Strings } from "./index";

export const RU = {
  appTitle: "HRM ARGOS — мониторинг медицинских кадров",
  appDescription:
    "Министерство здравоохранения: подключение медицинских организаций к HRM ARGOS и состояние кадров",

  ministry: "Министерство здравоохранения Республики Узбекистан",
  argosDomain: "hrm.argos.uz",

  ui: {
    table: {
      rows: (n: string) => `строк: ${n}`,
      sortedBy: (col: string, dir: string) => `сортировка: ${col} — ${dir}`,
      asc: "по возрастанию",
      desc: "по убыванию",
      sortBy: (col: string) => `Сортировать по столбцу «${col}»`,
      // Neutral on purpose: on /toldirilish the flag marks the three largest
      // zero-entry blocks, which are not the three lowest rows — «самые низкие»
      // would be a false statement about the row it sits on.
      worst: "требует внимания",
      noData: "нет данных",
      showAll: (n: string) => `Показать все строки (${n})`,
      showLess: "Свернуть список",
      searchLabel: "Поиск по таблице",
      filterEmpty: "По этому условию строк не найдено. Очистите поиск.",
    },
    map: {
      hint: "Нажмите на регион — откроется его страница",
      loading: "Загрузка карты…",
      noData: "нет данных",
      relativeScale: "Шкала относительная",
    },
    rule: {
      alt: (
        shtat: string,
        band: string,
        bandPct: string,
        bosh: string,
        boshPct: string,
      ) =>
        `Штат ${shtat}; занято ${band} — ${bandPct}; вакантно ${bosh} — ${boshPct}.`,
      altUnknown: (shtat: string) =>
        `Штат ${shtat}; распределение на занятые и вакантные не дано.`,
      altCount: (
        total: string,
        unit: string,
        filled: string,
        filledPct: string,
        rest: string,
        restPct: string,
      ) =>
        `Всего ${total} ${unit}; из них ${filled} — ${filledPct}; остальные ${rest} — ${restPct}.`,
      target: (v: string) => `Метка сравнения: ${v}.`,
      over: "выше штата",
      unknown: "неизвестно",
    },
    export: {
      // The Uzbek key diverges from the manifest because «юклаш» is *upload*
      // there; Russian has no such collision, so it keeps the manifest text.
      label: "Скачать в Excel",
      sheetDefault: "Данные",
    },
    units: {
      pp: "процентного пункта",
      people: "чел.",
      orgs: "организаций",
      stavka: "ставок",
      posts: "рабочих мест",
      // Two labels, two meanings: ИТОГО for a subtotal the table itself sums,
      // РЕСПУБЛИКА for a national row read straight out of the source.
      totalRow: "ИТОГО",
      republic: "РЕСПУБЛИКА",
    },
    empty: {
      notYet: "Ещё не загружено",
      zero: "Подходящих данных нет",
      failed: "Не удалось загрузить данные",
    },
    note: {
      source: "Источник и метод",
      limits: "Чего эти данные не показывают",
    },
    order: {
      title: "Поручение",
    },
    seed: "Резервная копия",
    seedHint: "не загружено в систему",
    asOf: (date: string) => `по состоянию на ${date}`,
  },

  chrome: {
    brand: "HRM ARGOS",
    ministryShort: "Министерство здравоохранения",
    skip: "Перейти к основному содержанию",
    homeAria: "Главная — HRM ARGOS",
    navAria: "Основные разделы",
    groupRollout: "Подключение и заполнение",
    groupWorkforce: "Анализ кадров",
    langAria: "Тил / Язык",
    langUz: "ЎЗ",
    langRu: "РУ",
    langUzAria: "Ўзбекча",
    langRuAria: "Русский",
    admin: "Загрузить данные",
    adminShort: "Загрузка",
    adminHint: "Загрузка нового файла отчёта в систему",
    logout: "Выход",
  },

  // The single source for every destination name: a link that names a page uses
  // that page's nav label, and puts the framing in its hint.
  nav: {
    overview: "Подключение",
    unconnected: "Не подключены",
    trend: "Динамика",
    completion: "Полнота данных",
    pension: "Замещение кадров",
    vakansiya: "Вакансии",
    tarkib: "Штат и кадры",
  },

  footer: {
    source: "Источник: отчёт HRM ARGOS",
    // Licence obligation — the text is fixed by CC BY 4.0 and is not translated.
    map: "Карта: geoBoundaries (CC BY 4.0)",
  },

  login: {
    title: "HRM ARGOS — мониторинг медицинских кадров",
    subtitle: "Введите пароль для продолжения.",
    passwordLabel: "Пароль",
    passwordPh: "Введите пароль",
    submit: "Войти",
    submitting: "Проверка…",
    errorWrong: "Пароль не подошёл. Введите ещё раз.",
    errorGeneric: "Не удалось соединиться с системой. Попробуйте ещё раз.",
    show: "Показать",
    hide: "Скрыть",
    protected: "Система предназначена только для уполномоченных пользователей",
  },

  notFound: {
    code: "404",
    title: "Страница не найдена",
    hint: (n: string) =>
      `По этому адресу страницы нет. Адреса регионов строятся из названий ${n} регионов.`,
    home: "Вернуться на главную",
    homeHint: "Состояние подключения и рейтинг регионов",
  },

  status: {
    ulangan: "Подключено",
    ulanmagan: "Не подключено",
    ochirilgan: "Снято с учёта",
  },

  // Only the map aria-labels that name a metric. Every other map string is ui.map.*;
  // /toldirilish and /tarkib carry their own because theirs are parameterised.
  map: {
    ariaConnection: "Карта подключения по регионам Узбекистана",
    ariaPension:
      "Карта близости к пенсионному возрасту по регионам Узбекистана",
    ariaVacancy: "Карта уровня вакантности по регионам Узбекистана",
  },

  // Shared by /pensiya and /vakansiya: both read the same snapshot, and this
  // names a row that appears in both tables.
  kadrlar: {
    republicNote:
      "Республиканские учреждения — центральные организации вне областей: НИИ, республиканские больницы, аппарат министерства. Не регион, поэтому на карте не показаны.",
    republicShort: "Не регион — центральные учреждения",
  },

  overview: {
    h1: "Какие регионы ещё не подключены?",
    source: "Отчёт о подключении HRM ARGOS",
    finding: (
      total: string,
      unconnected: string,
      pct: string,
      gapPp: string,
      date: string,
    ) =>
      `Из ${total} организаций ${unconnected} ещё не подключены: уровень подключения ${pct} — на ${gapPp} процентного пункта ниже цели 100% к ${date}.`,
    findingCeiling: (
      total: string,
      connected: string,
      pct: string,
      deregistered: string,
    ) =>
      `Неподключённых организаций не осталось: из ${total} подключены ${connected} — ${pct}; остальные ${deregistered} сняты с учёта, поэтому показатель здесь останавливается.`,
    findingMet: (total: string, date: string) =>
      `Все ${total} организаций подключены — цель к ${date} выполнена.`,
    ofOrgs: (n: string) => `из ${n} организаций`,
    ruleCounts: (connected: string, unconnected: string, deregistered: string) =>
      `подключено ${connected} · не подключено ${unconnected} · снято с учёта ${deregistered}`,
    emptyTotals:
      "В отчёте о подключении ноль организаций — отчёт ещё не загружен.",
    fact: {
      unconnected: "Ещё не подключены",
      unconnectedBasis: (pct: string, total: string) =>
        `${pct} из ${total} организаций`,
      unconnectedTarget: (date: string) => `цель 0 — до ${date}`,
      unchanged: "без изменений к предыдущему отчёту",
      delta: (v: string) => `к предыдущему отчёту ${v}`,
      worst3: "Три региона с самым низким уровнем",
      worst3Mixed: "Три нижние строки рейтинга",
      worst3Basis: (pct: string) => `${pct} всех неподключённых`,
      worst3Rest: (n: string) => `в остальном списке ${n}`,
      deregistered: "Снято с учёта",
      deregisteredBasis: (pct: string, total: string) =>
        `${pct} из ${total} организаций, остаются в знаменателе`,
      ceiling: (pct: string) => `поэтому потолок показателя ${pct}`,
    },
    whereTitle: "Где — уровень подключения, от самого низкого",
    whereHint: "Видны все 15 строк; три самые низкие отмечены",
    republicHint: "Не региональные — учреждения центрального подчинения",
    emptyRegions:
      "Разрез по регионам ещё не загружен: в отчёте о подключении нет строк регионов.",
    tableTitle: "Разрез по регионам",
    tableHint: "Каждая строка — один регион; все числа — в организациях",
    tableCaption: "Состояние подключения по регионам",
    col: {
      region: "Регион",
      total: "Всего организаций",
      percent: "Подключение, %",
      percentHint: "Подключено ÷ всего; снятые с учёта остаются в знаменателе",
      deregistered: "Снято с учёта",
    },
    note: {
      method:
        "Уровень подключения = подключено ÷ всего, по формуле ARGOS; снятые с учёта организации остаются в знаменателе.",
      totals:
        "Строка ИТОГО показывает сохранённый национальный итог — таблица его не пересчитывает.",
    },
    crossTitle: "Два других отчёта",
    crossHint:
      "Другая дата, другая совокупность — эти числа не складываются с числами подключения",
    cross: {
      zeroLabel: "Организации на 0%",
      zeroBasis: (pct: string, orgs: string, date: string) =>
        `${pct} из ${orgs} организаций · на ${date} · отчёт о полноте данных`,
      zeroTarget: (date: string) => `цель 0 — до ${date}`,
      zeroEmpty: "Отчёт о полноте данных ещё не загружен.",
      pensionLabel: "В пенсионном возрасте и достигающие его в этом году",
      pensionBasis: (pct: string, staff: string, date: string) =>
        `${pct} из ${staff} работников · на ${date} · кадровый отчёт HRM ARGOS`,
      pensionSplit: (working: string, reaching: string) =>
        `в пенсионном возрасте работают ${working} · достигнут в этом году ${reaching}`,
      pensionEmpty: "Кадровый отчёт ещё не загружен.",
    },
    // Band 4b holds the first two links, band 5 the last three; they share one
    // object because a namespace has one home per sub-name.
    link: {
      completion: "Полнота данных",
      completionHint:
        "уровень полноты по каждой организации и список на 0%",
      pension: "Замещение кадров",
      pensionHint: "возрастная структура, прогноз на 5 и 10 лет",
      unconnected: "Список неподключённых организаций",
      unconnectedHint: (n: string) => `${n} организаций — название, ИНН и регион`,
      trend: "Динамика",
      trendHint: (n: string) => `${n} дат отчётов — изменение уровня подключения`,
      trendSingle: "Пока один отчёт — изменение не рассчитывается",
    },
    limits: {
      formula: (deregistered: string, ceiling: string) =>
        `Цель 100% недостижима по формуле ARGOS: ${deregistered} снятых с учёта организаций остаются в знаменателе, поэтому потолок ${ceiling}.`,
      notWorking:
        "Подключение — это факт подключения к системе, а не работа в ней: у подключённой организации данные сотрудников могут быть пустыми.",
      oneReport:
        "Есть только одна дата отчёта: эта страница ничего не говорит о росте или остановке.",
      legalEntity: (total: string) =>
        `${total} — организации со статусом юридического лица; филиалы и подразделения отдельно не считаются, поэтому это число не сопоставимо с числом сотрудников.`,
    },
    order: (names: string, pct: string, date: string) =>
      `${names} — на эти три приходится ${pct} всех неподключённых; потребовать план подключения до ${date}.`,
    orderDone: (date: string) =>
      `На ${date} неподключённых организаций не осталось; требуется решение по снятым с учёта.`,
    orderDeadline: "Цель по подключению",
    exportSheet: "Подключение",
  },

  region: {
    back: "Все регионы",
    h1: (label: string) => `${label}: сколько осталось подключить?`,
    finding: (
      label: string,
      total: string,
      ulangan: string,
      rate: string,
      left: string,
    ) =>
      `${label}: из ${total} организаций подключены ${ulangan} (${rate}), ${left} — нет.`,
    findingDone: (label: string, total: string) =>
      `${label}: все ${total} организаций подключены.`,
    findingEmpty: (label: string) =>
      `${label}: в отчёте по этой группе нет организаций.`,
    cmpNational: (rate: string) => `Республика ${rate}`,
    cmpNearly:
      "почти не отличается от республиканского уровня (менее ±0,5 п. п.)",
    factLeftBasis: (total: string, share: string) =>
      `${share} из ${total} организаций`,
    factRank: "Среди регионов",
    rankBasis: "среди 14 регионов по уровню подключения; 1-е место — наивысшее",
    orgList: "Список организаций",
    tableCaption: (label: string) =>
      `Организации: ${label}, по статусу — начиная с неподключённых`,
    tableCaptionScoped: (label: string, holat: string) =>
      `Организации: ${label} — ${holat}`,
    statusLabel: "Статус",
    allStatuses: "Все статусы",
    statusOption: (label: string, n: string) => `${label} — ${n}`,
    search: "Поиск по названию, ИНН или руководителю…",
    empty: "По этому региону организации не найдены.",
    sourceNote1:
      "Регион берётся из столбца «Регион» отчёта по организациям; названия организаций не переводятся.",
    limit1: "В отчёте нет разреза по районам — наименьший уровень это сама организация.",
    limit2:
      "Снятые с учёта остаются в знаменателе, поэтому 100% недостижимо, пока их число не станет нулевым.",
    limit3: (date: string) =>
      `Динамика региона — на отдельной странице; здесь только состояние на ${date}.`,
    order: (label: string, left: string, date: string) =>
      `${label}: ${left} организаций должны подключиться до ${date}.`,
    orderDone: (label: string, total: string) =>
      `${label}: все ${total} организаций подключены; контроль сохраняется.`,
    linkTrend: "Динамика региона",
    linkTrendHint: "временной ряд по этому региону",
    linkUnconnected: "Неподключённые в регионе",
    linkOverview: "Общий обзор",
  },

  unconnected: {
    h1: "Какие организации осталось подключить?",
    sourceShort: "Отчёт о подключении HRM ARGOS",
    population: (n: string) => `Организации: ${n}`,
    finding: (left: string, top3: string, names: string) =>
      `${left} организаций ещё не подключены; из них ${top3} — в трёх регионах: ${names}.`,
    findingSpread: (left: string, groups: string) =>
      `${left} организаций ещё не подключены; они рассредоточены по ${groups} регионам, ни один не даёт половины.`,
    findingDone: (date: string) =>
      `Неподключённых организаций не осталось — все подключены на ${date}.`,
    ofTotal: (n: string) => `из ${n} организаций`,
    targetChip: (date: string) => `Цель — 0; срок ${date}`,
    daysLeft: (n: string, date: string) => `до ${date} осталось дней: ${n}`,
    daysToday: (date: string) => `Срок — сегодня, ${date}`,
    daysPast: (date: string) => `Срок прошёл — ${date}`,
    factTop3: "В трёх регионах",
    factTop3Basis: (share: string) => `${share} от неподключённых`,
    factTop3Cmp: (n: string) => `в остальных регионах ${n}`,
    factContact: "Известны руководитель и телефон",
    factContactBasis: (share: string) => `${share} от неподключённых`,
    factContactCmp: (share: string) => `у подключённых ${share}`,
    factRemoved: "Снято с учёта",
    factRemovedBasis: (n: string) =>
      `из ${n} организаций; в список не входят`,
    whereTitle: "Где — неподключённые организации, от большего к меньшему",
    whereHint: "по числу неподключённых организаций, от большего к меньшему",
    rowCount: (total: string, rate: string) => `из ${total} · подключение ${rate}`,
    axisNote: (max: string) =>
      `Шкала относительная — длина полосы задана наибольшим значением (${max}).`,
    noRegions: "В отчёте нет разреза по регионам.",
    tableTitle: "Список неподключённых организаций",
    tableCaption:
      "Неподключённые организации, по регионам — начиная с региона с наибольшим числом",
    tableCaptionScoped: (label: string) =>
      `Неподключённые организации — ${label}`,
    scopeLabel: "Регион",
    scopeApply: "Показать",
    allRegions: "Все регионы",
    search: "Поиск по названию, ИНН или руководителю… (напр. 305)",
    filterEmpty:
      "По этому условию организации не найдены. Очистите поиск или выберите другой регион.",
    allDone: "Неподключённых организаций не осталось.",
    stirHint:
      "Идентификационный номер налогоплательщика — ключ сопоставления организаций",
    col: {
      n: "№",
      name: "Название организации",
      region: "Регион",
      stir: "ИНН",
      rahbar: "Руководитель",
      tel: "Телефон",
      email: "Электронная почта",
      manzil: "Адрес",
      status: "Статус",
      contract: "Номер договора",
    },
    sheet: "Организации",
    sourceNote1:
      "Руководитель, телефон и адрес подставляются из отдельного реестра по ИНН.",
    sourceNote2: (withContact: string, left: string, share: string) =>
      `Из ${left} неподключённых организаций руководитель и телефон есть у ${withContact} — ${share}.`,
    limit1: (n: string) =>
      `В списке нет ${n} снятых с учёта организаций — они не входят в план подключения.`,
    limit2:
      "Один ИНН может относиться к нескольким организациям: подразделение наследует руководителя и телефон головной организации.",
    limit3: (date: string) =>
      `Данные из отчёта от ${date}; подключившиеся позже в этом списке не отражены.`,
    order: (names: string, sum: string, date: string, rest: string) =>
      `${names} — всего ${sum} организаций должны подключиться до ${date}; в остальных регионах ${rest}.`,
    orderDone: (date: string) =>
      `На ${date} подключение завершено; список сохраняется для контроля.`,
    deadlineLabel: "Срок 100% подключения",
    linkTrend: "Динамика подключения",
    linkTrendHint: "успевает ли темп к сроку",
    linkOverview: "Общий обзор",
  },

  trend: {
    h1: "Успевает ли темп подключения к сроку?",
    sourceShort: "Отчёты о подключении HRM ARGOS",
    reports: (n: string) => `Отчёты: ${n}`,
    findingSingle: (date: string, rate: string) =>
      `Пока есть один отчёт — ${date}: уровень подключения ${rate}. Для расчёта изменения нужен второй отчёт.`,
    findingUp: (from: string, to: string, pp: string, gap: string) =>
      `Уровень подключения вырос с ${from} до ${to} — на ${pp} процентных пункта; до 100% осталось ${gap}.`,
    findingDown: (from: string, to: string, pp: string, gap: string) =>
      `Уровень подключения снизился с ${from} до ${to} — на ${pp} процентных пункта; до 100% осталось ${gap}.`,
    findingFlat: (rate: string, gap: string) =>
      `Уровень подключения почти не изменился (менее ±0,5 п. п.): ${rate}; до 100% осталось ${gap}.`,
    ofTotal: (ulangan: string, total: string) =>
      `из ${total} организаций подключены ${ulangan}`,
    ofTotalShort: (total: string) => `из ${total} организаций`,
    counts: (ul: string, un: string, och: string) =>
      `подключено ${ul} · не подключено ${un} · снято с учёта ${och}`,
    targetZero: (date: string) => `цель 0 — ${date}`,
    factStep: "Между двумя последними отчётами",
    factStepBasis: (from: string, to: string) => `${from} → ${to}`,
    nearlyUnchanged: "почти без изменений",
    nearlyBasis: "изменение менее ±0,5 п. п.",
    factDeadline: "До срока",
    whereTitle: "Где — изменение уровня подключения, от наименьшего",
    whereHint:
      "начиная с региона с наименьшим изменением; полоса показывает то же изменение",
    rowLevel: (pct: string, ulangan: string, total: string) =>
      `текущий уровень ${pct} · ${ulangan} / ${total}`,
    axisNote: (lo: string, hi: string) =>
      `Шкала относительная: изменение в диапазоне ${lo} — ${hi}. Не абсолютная шкала.`,
    rowNew: (ulangan: string, total: string) =>
      `отсутствует в первом отчёте · ${ulangan} / ${total}`,
    noHistory:
      "Изменение по регионам видно начиная со второго отчёта. Сейчас есть один отчёт.",
    noHistoryAction: "Список неподключённых",
    chartTitle: "Изменение уровня подключения во времени",
    chartAria: "Линейный график уровня подключения по датам отчётов",
    targetLine: (date: string) => `Цель 100% — ${date}`,
    single:
      "Пока есть один отчёт. По мере загрузки новых отчётов динамика будет дополняться.",
    scopeLabel: "Охват",
    scopeAll: "Итого — по Республике",
    scopeApply: "Показать",
    tableTitle: "Отчёты",
    tableCaption: "Загруженные отчёты, начиная с даты",
    col: {
      date: "Дата отчёта",
      uploaded: "Время загрузки",
      total: "Всего организаций",
      ulangan: "Подключено",
      rate: "Подключение",
      ulanmagan: "Не подключено",
      delta: "Изменение",
    },
    sheet: "Отчёты",
    sourceNote1:
      "Каждая точка — дата отчёта HRM ARGOS; линия соединяет только те даты, по которым есть отчёт.",
    sourceNote2:
      "Уровень подключения = подключено ÷ всего; снятые с учёта остаются в знаменателе, поэтому 100% достижимо только при их нулевом числе.",
    limit1:
      "История по отдельным организациям не хранится — только по регионам и Республике.",
    limit2:
      "Интервалы между отчётами неодинаковы; линия не показывает промежуточные значения.",
    limit3:
      "Прогноз по темпу не рассчитывается — для него нужно минимум три отчёта.",
    order: (left: string, date: string, reports: string) =>
      `До ${date} должны подключиться ${left} организаций; загружено отчётов: ${reports}, следующий отчёт нужен до срока.`,
    deadlineLabel: "Срок 100% подключения",
    linkUnconnected: "Список неподключённых",
    linkOverview: "Общий обзор",
  },

  completion: {
    h1: "Какие организации ещё не внесли данные?",
    regionH1: (region: string) =>
      `${region}: сколько организаций ещё не внесли данные?`,
    sourceShort: "hrm.argos.uz — отчёт о полноте данных по организациям",
    loadedAt: (date: string) => `загружено в систему ${date}`,
    finding: (total: string, zero: string, ratio: string, date: string) =>
      `Из ${total} организаций ${zero} не внесли ни одной записи — ${ratio}; цель: 0 к ${date}.`,
    findingNone: (total: string, date: string) =>
      `Все ${total} организаций начали вносить данные; к ${date} требуется полнота 100 %.`,
    findingPast: (total: string, zero: string) =>
      `Из ${total} организаций ${zero} не внесли ни одной записи — срок 15.09.2026 истёк.`,
    ratioNearly: (n: string) => `почти одна из ${n}`,
    ratioExact: (n: string) => `одна из ${n}`,
    ratioShare: (p: string) => `${p} организаций`,
    regionFinding: (
      region: string,
      total: string,
      zero: string,
      share: string,
      nat: string,
    ) =>
      `${region}: из ${total} организаций ${zero} не внесли ни одной записи — ${share}, по республике ${nat}.`,
    regionFindingNone: (region: string, total: string, nat: string) =>
      `${region}: все ${total} организаций начали вносить данные — по республике не начали ${nat}.`,
    ofOrgs: (n: string) => `из ${n} организаций`,
    targetZero: (date: string) => `цель: 0 — ${date}`,
    cmpNational: (p: string) => `по республике ${p}`,
    cmpSame:
      "почти не отличается от республиканского уровня (±0,5 п. п.)",
    factBlock: "Самый крупный блок",
    factBlockBasis: (region: string, n: string) =>
      `${region} — из ${n} организаций`,
    factBlockCmp: (p: string, total: string) =>
      `${p} от ${total} по республике`,
    factAvg: "Средняя полнота",
    factAvgBasis: (n: string) => `простое среднее по ${n} организациям`,
    factAvgCmp: (date: string) => `цель 100 % — ${date}`,
    factBelow50: "Ниже 50 %",
    factBelow50Basis: (zero: string) => `из них ${zero} не начинали вовсе`,
    factBelow50None: "ни одна организация не ниже 50 %",
    factOrgOwn: "Полнота данных организации",
    factOrgOwnBasis: "одна организация — это не среднее",
    factRank: "Место среди регионов",
    factRankBasis:
      "считается снизу; 17 групп — 14 регионов и 3 центральные группы",
    whereTitle: "Где — полнота данных по регионам, снизу вверх",
    whereHint: "по средней полноте, снизу вверх",
    flagNote:
      "Красная линия — три региона с наибольшим числом ничего не внёсших организаций, а не три с самой низкой средней.",
    zeroOf: (zero: string, total: string) =>
      `${zero} / ${total} не начали`,
    offMapHint:
      "Не регион — центральная подведомственная группа, на карте не показана. «Центральный аппарат» — одна организация.",
    mapMetric: "Полнота данных, %",
    mapAria:
      "Карта полноты данных по регионам; точные значения в списке рядом",
    noteAvg:
      "Показатель региона — простое среднее процентов его организаций: небольшая амбулатория и больница на 2 000 коек весят одинаково.",
    noteRegionAssign:
      "Регион организации — не отдельное поле источника; он определяется по названию головной организации, несовпавшие попадают в «Республиканские центры».",
    noRegions: "Разрез по регионам ещё не загружен.",
    distTitle: "Распределение по уровню полноты",
    distHint: "число организаций на каждом уровне",
    distAria: "Распределение организаций по уровню полноты",
    band: {
      b0: "0 %",
      b25: "25–50 %",
      b50: "50–75 %",
      b75: "75–99 %",
      b100: "100 %",
    },
    noteFloor: (min: string) =>
      `Диапазон 1–25 % не показан: в этом отчёте таких организаций нет. Минимум среди начавших — ${min}. Почему источник даёт такой порог, нам неизвестно.`,
    trendTitle: "Динамика полноты",
    trendHint: "средняя полнота по датам отчётов",
    trendSeries: "Средняя полнота",
    // The date is a documented fact about the ministry letter of 04.08.2026,
    // not a measurement, so it stays literal (manifest §3.5).
    trendTarget: "цель 100 % — 15.09.2026",
    trendAria: "Изменение средней полноты по датам отчётов",
    trendSingle:
      "Пока есть данные только за один день. С каждым новым CSV динамика будет пополняться.",
    trendCaption: "Средняя полнота по датам отчётов",
    colDate: "Дата отчёта",
    colAvg: "Средняя полнота",
    colDelta: "Разница с предыдущим отчётом",
    noteTrend:
      "Цель — полнота 100 % к 15.09.2026 (письмо министерства от 04.08.2026).",
    orgTitle: "Список организаций",
    orgCaption: "Полнота данных в разрезе организаций",
    orgSearch: "Поиск по названию организации… (напр. Джизакский)",
    colName: "Название организации",
    colRegion: "Регион",
    colId: "Номер в АРГОС",
    colIdHint: "Номер организации в hrm.argos.uz — не ИНН",
    colRate: "Полнота",
    colRateHint:
      "доля заполненных данных сотрудников, считает hrm.argos.uz",
    noteId:
      "«Номер в АРГОС» — внутренний номер hrm.argos.uz. Это не ИНН, поэтому объединить с данными о подключении нельзя.",
    noOrgs: "Список организаций ещё не загружен.",
    limit1:
      "В этих данных нет числа сотрудников за организацией, поэтому взвешенную по людям полноту посчитать нельзя.",
    limit2:
      "Пока есть данные за один день, поэтому темп «сколько в день, чтобы успеть к 15.09» не рассчитывается.",
    limit3:
      "Подключена ли организация — отсюда не видно: у данных о подключении и о полноте нет общего ключа (ИНН и номер в АРГОС).",
    limit4:
      "Тип организации (коды 2 / 4 / 6 в источнике) не расшифрован, поэтому сравнение по типам не приводится.",
    order: (
      zero: string,
      sum: string,
      r1: string,
      n1: string,
      r2: string,
      n2: string,
      r3: string,
      n3: string,
    ) =>
      `${zero} организаций ещё не внесли ни одной записи; ${sum} из них — ${r1} (${n1}), ${r2} (${n2}) и ${r3} (${n3}).`,
    orderDone: (total: string, date: string) =>
      `Все ${total} организаций начали вносить данные; к ${date} требуется достичь полноты 100 %.`,
    regionOrder: (region: string, total: string, zero: string) =>
      `${region}: из ${total} организаций ${zero} не внесли ни одной записи — список выше и в файле Excel.`,
    deadlineLabel: (days: string) =>
      `Полнота 100 % — от даты отчёта осталось ${days} дн.`,
    deadlinePast: "Полнота 100 % — срок истёк",
    linkZeroHint: (n: string) => `${n} не начавших организаций`,
    linkOrgList: "Список организаций",
    linkOrgListHint: (n: string) => `${n} строк, снизу вверх`,
    linkAllRegions: "Разрез по всем регионам",
    linkAllRegionsHint: "17 групп, снизу вверх",
    exportRegions: "Скачать разрез по регионам в Excel",
    sheetRegions: "Разрез по регионам",
    sheetOrgs: "Организации",
    colRegionName: "Регион",
    colOrgs: "Число организаций",
    colZero: "Не начали",
    colBelow50: "Ниже 50 %",
  },

  pension: {
    h1: "Сколько сотрудников подходит к пенсионному возрасту?",
    regionH1: (where: string) =>
      `${where}: сколько сотрудников подходит к пенсионному возрасту?`,
    source: "Официальная статистика АРГОС",
    // `nearly` is the only non-string argument in the dictionary. It is a flag,
    // not a pre-built «Почти » fragment, because Russian lower-cases «каждый»
    // once «Почти» precedes it — a fragment would print «Почти Каждый».
    finding: (
      oneIn: string,
      nearly: boolean,
      exposed: string,
      total: string,
    ) =>
      `${nearly ? "Почти к" : "К"}аждый ${oneIn}-й сотрудник — ${exposed} из ${total} — к концу года будет в пенсионном возрасте.`,
    findingPlain: (exposed: string, total: string) =>
      `${exposed} сотрудников из ${total} к концу года будут в пенсионном возрасте.`,
    findingRegion: (
      where: string,
      oneIn: string,
      nearly: boolean,
      exposed: string,
      total: string,
    ) =>
      `${where}: ${nearly ? "почти к" : "к"}аждый ${oneIn}-й сотрудник — ${exposed} из ${total} — к концу года будет в пенсионном возрасте.`,
    findingRegionPlain: (where: string, exposed: string, total: string) =>
      `${where}: ${exposed} сотрудников из ${total} к концу года будут в пенсионном возрасте.`,
    ofPeople: (total: string) => `из ${total} сотрудников`,
    sourceMethod:
      "Показатель взят из столбца АРГОС «Фактическая численность сотрудников»; в других отчётах системы охват может отличаться.",
    prevSnapshot: (date: string, pct: string) =>
      `предыдущий отчёт ${date}: ${pct}`,
    vsNational: (pct: string) => `по республике ${pct}`,
    unchanged: "практически без изменений (менее ±0,5 процентного пункта)",
    working: "В пенсионном возрасте, работает",
    reaching: "Достигнет пенсионного возраста в этом году",
    women: "Из них женщины",
    ofStaffShare: (total: string, pct: string) =>
      `${pct} от ${total} сотрудников`,
    ofExposedShare: (exposed: string, pct: string) =>
      `${pct} от ${exposed} человек`,
    womenBaseRate: (pct: string) => `среди всех сотрудников ${pct}`,
    prevCount: (date: string, count: string) =>
      `предыдущий отчёт ${date}: ${count}`,
    whereTitle: "Где — близость к пенсионному возрасту, сверху вниз",
    whereHint: (n: string) => `${n} регионов · 1-е место = самый высокий риск`,
    countOf: (exposed: string, total: string) =>
      `${exposed} / ${total} чел.`,
    axisNote: (lo: string, hi: string) =>
      `Шкала относительная: диапазон ${lo} — ${hi}. Не абсолютная шкала.`,
    exposedShareLabel:
      "Доля в пенсионном возрасте и достигающих в этом году",
    exposed: "В пенсионном возрасте или достигнет в этом году",
    noRegions: "Разрез по регионам ещё не загружен",
    noRegionsHint:
      "Пока доступен только показатель по республике. После загрузки регионального CSV из статистики АРГОС появятся рейтинг и карта.",
    uploadAction: "Загрузить данные",
    regionRankTitle: "Место среди регионов",
    // Not region.rankOf: on the connection and completion region pages rank 1
    // means BEST in the country. Here it means the most exposed, so the metric
    // has to be named or the number reads as its own opposite.
    rankOf: (n: string, total: string) =>
      `По близости к пенсионному возрасту: ${n} / ${total} · 1-е место — самое высокое`,
    ageTitle: "Возрастной состав",
    ageHint: "Возрастные группы сотрудников, от младших к старшим",
    ageAria: "Распределение сотрудников по возрастным группам",
    ageNote:
      "АРГОС не публикует возрастные группы в разрезе пола — поэтому распределение мужчин и женщин по возрасту не показано.",
    band: {
      u30: "До 30 лет",
      a3040: "30–40 лет",
      a4050: "40–50 лет",
      a5060: "50–60 лет",
      a60p: "Старше 60 лет",
    },
    forecastTitle: "Прогноз достижения пенсионного возраста",
    forecastHint: (total: string) =>
      `по отношению к сегодняшним ${total} сотрудникам; приём и увольнение не учитываются`,
    forecastNow: "Сегодня в пенсионном возрасте",
    forecastEoy: "К концу года",
    forecastY5: "+5 лет*",
    forecastY10: "+10 лет*",
    forecastEstimate: "оценка",
    forecastAria:
      "Прогноз численности в пенсионном возрасте на четыре горизонта",
    forecastMethod:
      "+5 и +10 лет — оценка: принято, что внутри группы 50–60 лет возраст распределён равномерно (пенсионный возраст: женщины 55, мужчины 60). Женщины, которым сейчас 40–50 лет, не учтены, движение кадров не учитывается — оценка консервативна. Первые два столбца — измеренные данные АРГОС.",
    tableTitle: "Разрез по регионам",
    tableCaption: "Близость к пенсионному возрасту по регионам",
    col: {
      region: "Регион",
      total: "Всего сотрудников",
      women: "Женщины",
      working: "В пенсионном возрасте",
      reaching: "Достигнет в этом году",
      exposed: "В зоне замещения",
      share: "Доля",
    },
    colHint: {
      working:
        "Сотрудники, достигшие пенсионного возраста и продолжающие работать",
      reaching: "Достигающие пенсионного возраста в текущем году",
      exposed:
        "Сумма находящихся в пенсионном возрасте и достигающих его в этом году",
      share: "Отношение находящихся в зоне замещения к общей численности",
    },
    search: "Поиск по названию региона… (напр. Сырдарья)",
    empty: "Регион не найден. Очистите поиск.",
    sheet: "Пенсионный возраст",
    limits: {
      notRetiring:
        "Выход на пенсию не обязателен: большинство достигших пенсионного возраста продолжают работать — это не число уходящих, а число тех, для кого нужна готовая замена.",
      decades:
        "АРГОС публикует возраст только десятилетними группами, поэтому цифры на +5 и +10 лет — оценка, а не измерение; они округлены до целого процента.",
      noTarget:
        "Для этого показателя нет нормативной цели — утверждённого норматива замещения в системе нет, поэтому целевая линия на экране не рисуется.",
      noPopulation:
        "Численности населения нет, поэтому расчёт на 10 000 населения не выполняется.",
    },
    order: (
      r1: string,
      c1: string,
      r2: string,
      c2: string,
      r3: string,
      c3: string,
      natCount: string,
    ) =>
      `Три региона с наибольшим показателем — ${r1} (${c1} чел.), ${r2} (${c2} чел.), ${r3} (${c3} чел.) — должны представить план замещения. По республике ${natCount} чел.`,
    orderNoRegions: (natCount: string) =>
      `По республике ${natCount} сотрудников к концу года будут в пенсионном возрасте. Разрез по регионам из АРГОС не загружен — чтобы адресовать поручение, нужно загрузить региональный разрез.`,
    orderRegion: (
      where: string,
      exposed: string,
      working: string,
      reaching: string,
    ) =>
      `В ${where} ${exposed} чел. — ${working} уже в пенсионном возрасте, ${reaching} достигнут его в этом году — требуется план замещения.`,
    linkVakansiya: "Вакансии и движение кадров",
    linkVakansiyaHint: "Вакансии, приём и увольнение из этого же отчёта",
    linkTarkib: "Штат и кадры",
    linkTarkibHint:
      "Другой источник и другая дата — региональные кадровые книги на 01.01.2026",
    backToNational: "Все регионы",
  },

  vakansiya: {
    h1: "Какие регионы не могут заполнить рабочие места?",
    sourceShort: "Официальная статистика АРГОС",
    population: (posts: string, staff: string) =>
      `${posts} рабочих мест · ${staff} работников`,
    finding: (posts: string, vacant: string, rate: string) =>
      `Из ${posts} рабочих мест ${vacant} вакантны — ${rate} штата; в каких регионах — неизвестно.`,
    findingWorst: (
      posts: string,
      vacant: string,
      rate: string,
      region: string,
      regionRate: string,
    ) =>
      `Из ${posts} рабочих мест ${vacant} вакантны — ${rate} штата; наибольшая доля: ${region} — ${regionRate}.`,
    ofPosts: (n: string) => `из ${n} рабочих мест`,
    occupied: "занято",
    vacant: "вакантно",
    benchPrev: (date: string) => `к отчёту от ${date}`,
    benchUnchanged: "почти без изменений (менее 0,5 процентного пункта)",
    factPension: "В пенсионном возрасте и достигающие его в этом году",
    factPensionBasis: (
      total: string,
      pct: string,
      working: string,
      reaching: string,
    ) => `${pct} от ${total} работников — ${working} + ${reaching}`,
    factDismissed: "Уволено за отчётный период",
    factDismissedBasis: (total: string, pct: string) =>
      `${pct} от ${total} работников`,
    factLoaded: "Регионы с загруженным разрезом",
    factLoadedBasis: "всего 14 регионов",
    factLoadedTarget: "цель 14 / 14",
    factWorst: "Наибольший уровень вакантности",
    factWorstBasis: (region: string, vacant: string) =>
      `${region} — ${vacant} вакантных мест`,
    factWorstBench: (rate: string) => `по республике ${rate}`,
    whereTitle: "Где — уровень вакантности, от наибольшего",
    whereHint: "Линейка — занятые места; процент — доля вакантных",
    mapMetric: "Уровень вакантности, %",
    rankCount: (vacant: string) => `${vacant} вакантных мест`,
    noRegions: (vacant: string) =>
      `Разрез по регионам ещё не загружен: в каких регионах ${vacant} вакантных мест — не показано.`,
    noRegionsAction: "Загрузить разрез по регионам",
    tableTitle: "Рабочие места и вакантность по регионам",
    tableCaption: "Рабочие места, занятые и вакантные по регионам",
    col: {
      region: "Регион",
      posts: "Рабочие места",
      occupied: "Занято",
      vacant: "Вакантно",
      rate: "Уровень вакантности",
      accepted: "Принято на работу",
      dismissed: "Уволено",
    },
    colHint: {
      // The denominator is the whole establishment, not the occupied part: a
      // rate over occupied posts would read high and mean the opposite.
      rate: "вакантные места ÷ рабочие места",
      accepted: "сюда попадает и первичный ввод в АРГОС",
      dismissed: "отчётный период в источнике не указан",
    },
    search: "Поиск по названию региона… (напр. Сырдарья)",
    sheet: "Вакантные места",
    srcMethod: (date: string) =>
      `Источник: официальная статистика АРГОС, на ${date}. Уровень вакантности = вакантные ÷ рабочие места, а не ÷ занятые.`,
    srcUnit:
      "Рабочее место — целое число. Это иная единица, чем дробная штатная единица на странице «Штат и кадры».",
    srcReconcile: (diff: string) =>
      `Сумма по регионам отличается от строки «Республика» на ${diff} рабочих мест.`,
    limitPopulation:
      "Численности населения нет — норматив на 10 000 населения не считается, ответа «достаточно ли» нет.",
    limitAccepted:
      "Число «принято» включает первичный ввод в АРГОС; читать его как показатель найма нельзя.",
    limitPeriod:
      "Отчётный период в источнике не указан: какие месяцы охватывают «принято» и «уволено» — неизвестно.",
    limitSpecialty:
      "Вакансии не даны в разрезе специальностей — какие именно должности пусты, здесь не видно.",
    orderNoRegions: (vacant: string) =>
      `По республике учтено ${vacant} вакантных мест, разрез по регионам не загружен. Загрузить региональный разрез из АРГОС.`,
    orderWorst: (
      r1: string,
      v1: string,
      r2: string,
      v2: string,
      r3: string,
      v3: string,
    ) =>
      `Три региона с наибольшей вакантностью — ${r1} (${v1} вакансий), ${r2} (${v2}), ${r3} (${v3}) — представят план заполнения.`,
    orderNoDeadline:
      "Документированного срока по вакансиям нет; показатель должен стремиться к 0.",
    linkPension: "Замещение кадров",
    linkPensionHint: (n: string) => `${n} человек в этом же отчёте`,
    linkTarkib: "Штат и кадры",
    linkTarkibHint: "разрез по специальностям и районам, на 01.01.2026",
    linkAdmin: "Загрузка данных",
    linkAdminHint: "после загрузки регионального CSV появятся карта и рейтинг",
  },

  // The largest namespace: three routes share it — /tarkib, /tarkib/[region] and
  // /tarkib/mutaxassislik — because they read one dataset and one vocabulary.
  tarkib: {
    h1: "Насколько заняты врачебные ставки?",
    h1Region: (region: string) =>
      `${region}: насколько заняты врачебные ставки?`,
    h1Spec: "В какой должности дефицит врачей наибольший?",
    // The download date is a documented fact about the source files, not a
    // measurement, so it stays literal (manifest §3.5).
    sourceShort:
      "14 региональных штатно-аналитических файлов «Кадр», выгружены 03.08.2026",
    pop: (n: string) => `${n} работников`,
    backToNational: "Штат и кадры",
    finding: (pct: string, shtat: string, people: string, allPct: string) =>
      `Врачебные ставки укомплектованы на ${pct}: на ${shtat} ставки ${people} врача; по всем категориям тот же показатель — ${allPct}.`,
    findingUnder: (
      pct: string,
      shtat: string,
      people: string,
      allPct: string,
    ) =>
      `Врачебные ставки укомплектованы на ${pct}: на ${shtat} ставки ${people} врача; по всем категориям — ${allPct}, тоже ниже штата.`,
    regionFinding: (
      region: string,
      pct: string,
      rank: string,
      total: string,
      natPct: string,
    ) =>
      `${region}: врачебные ставки укомплектованы на ${pct} — ${rank}/${total} снизу, по республике ${natPct}.`,
    regionFindingNone: (region: string, shtat: string) =>
      `${region}: врачебный штат ${shtat} ставок, работников нет — обеспеченность не считается.`,
    ofStavka: (n: string) => `из ${n} ставок`,
    ruleCounts: (people: string, gap: string) =>
      `врачей ${people} · не покрыто ${gap} ставок`,
    ruleAlt: (
      shtat: string,
      people: string,
      pct: string,
      unc: string,
      uncPct: string,
    ) =>
      `Штат ${shtat} ставок; покрыто ${people} работниками — ${pct}; не покрыто ${unc} ставок — ${uncPct}.`,
    ruleAltBench: (
      shtat: string,
      people: string,
      pct: string,
      unc: string,
      uncPct: string,
      bench: string,
    ) =>
      `Штат ${shtat} ставок; покрыто ${people} работниками — ${pct}; не покрыто ${unc} ставок — ${uncPct}. Метка сравнения: ${bench}.`,
    benchRepublic: (pct: string) => `в среднем по республике ${pct}`,
    benchRepublicShort: (pct: string) => `республика ${pct}`,
    benchNearly:
      "почти не отличается от республики (менее ±0,5 процентного пункта)",
    benchInRepublic: (pct: string) => `по республике ${pct}`,
    factBosh: "Официально вакантные ставки",
    factBoshBasis: (pct: string) => `${pct} врачебного штата`,
    factBoshBench: (stavka: string, pct: string) =>
      `по всем категориям ${stavka} ставок (${pct})`,
    factHidden: "Скрытые вакантные ставки",
    // Two shapes of the same basis line: /tarkib prints the share in its own
    // Figure, the region page has no such slot and carries the percent inline.
    factHiddenBasis: "не показаны ни занятыми, ни вакантными",
    factHiddenBasisPct: (pct: string) =>
      `${pct} врачебного штата — не показаны ни занятыми, ни вакантными`,
    factHiddenBench: (stavka: string) =>
      `на ${stavka} ставок больше, чем объявлено официально`,
    factRisk: "Врачи: на пенсию за 5 лет",
    factRiskBasis: (pens: string, yaqin: string, total: string) =>
      `${pens} в пенсионном возрасте + ${yaqin} приближаются (оценка), из ${total} врачей`,
    factRiskBench: (pct: string) => `по всем работникам ${pct}`,

    whereTitle: "Где — обеспеченность врачами, от наименьшей",
    whereHint: "число работников ÷ штатные единицы, 14 регионов",
    listCounts: (people: string, shtat: string) =>
      `${people} чел. · ${shtat} ставок`,
    mapAria: "Карта обеспеченности врачами по регионам Узбекистана",
    tableVrachTitle: "Разрез по регионам — врачебные ставки",
    captionVrach: "Врачебный штат, число врачей и обеспеченность по регионам",
    tableGapsTitle: "Должности с дефицитом врачей",
    captionGaps: "Должности, отсортированные по нехватке ставок",
    compTitle: "Состав работников",
    compAria:
      "Состав работников: врачи, средний и младший медперсонал, прочие",
    cat: {
      vrach: "Врачи",
      orta: "Средний медперсонал",
      kichik: "Младший медперсонал",
      boshqa: "Прочие работники",
      rest: "Немедицинские и фармацевтические работники",
    },
    bandsYosh: "Возрастные группы",
    bandsStaj: "Стаж работы",
    bandsToifa: "Квалификационная категория",
    yosh: ["До 30 лет", "30–39 лет", "40–49 лет", "50–59 лет", "60 лет и старше"],
    staj: ["0–4 года", "5–9 лет", "10–19 лет", "более 20 лет"],
    toifa: ["Высшая категория", "1 и 2 категория", "Без категории"],
    tableAllTitle: "Разрез по регионам — все работники",
    captionAll: "Штат, работники, вакантность и годовой поток по регионам",
    order: (list: string, under: string, total: string) =>
      `Три региона с наименьшей обеспеченностью врачами — ${list} — представят план по врачебным ставкам. Из ${total} районов ${under} ниже 70%.`,
    exportVrachLabel: "Скачать врачебный разрез в Excel",

    col: {
      region: "Регион",
      district: "Район (город)",
      lavozim: "Должность",
      cat: "Категория",
      shtat: "Штат",
      vrachShtat: "Врачебный штат",
      people: "Работники",
      vrachPeople: "Врачи",
      taminl: "Обеспеченность",
      vrachTaminl: "Обеспеченность врачами",
      bosh: "Официально вакантно",
      boshRate: "Уровень вакантности",
      hidden: "Скрытые вакантные ставки",
      gap: "Не хватает ставок",
      pens: "В пенсионном возрасте",
      risk5: "На пенсию за 5 лет",
      vrachRisk5: "Врачи: на пенсию за 5 лет",
      perPerson: "Ставок на одного работника",
      dekret: "В декретном отпуске",
      net: "Чистый годовой поток",
      under70: "Районов ниже 70%",
      indicator: "Показатель",
      count: "Количество",
      share: "Доля от работников",
    },
    // Column definitions, printed on the header `title`. Each one is the formula,
    // because the same word means different things in the source workbook.
    hint: {
      taminl: "работники ÷ штатные единицы",
      vrachTaminl: "врачи ÷ врачебные штатные единицы",
      hidden: "штат − работники − официально вакантно",
      risk5: "в пенсионном возрасте + приближающиеся (оценка) ÷ работники",
      under70: "сколько районов региона ниже 70%",
      perPerson: "занятые ставки ÷ число работников",
      boshRate: "официально вакантно ÷ штатные единицы",
      net: "принято − уволено",
      gap: "штатные единицы − число работников",
    },
    note: {
      recalc:
        "Обеспеченность = работники ÷ штатные единицы. Одноимённая колонка исходного файла делит на занятые ставки, поэтому показатель пересчитан.",
      hidden:
        "Скрытые вакантные ставки = штат − работники − официально вакантно: не показаны ни занятыми, ни вакантными.",
      koefNat:
        "«Ставок на одного работника» не рассчитано в республиканских строках должностей, поэтому этой колонки здесь нет.",
      tashkentFlow: (n: string) =>
        `В городе Ташкенте принято и уволено поровну — ${n}; читать это как нулевой поток не следует.`,
      dekretInside: (n: string) =>
        `${n} работников в декретном отпуске учтены внутри каждого показателя обеспеченности.`,
      districtPct:
        "Обеспеченность по районам дана в источнике готовым процентом; нехватка в ставках на уровне района не считается.",
    },
    // Numbered, not named: all four are rendered as one list in band order and
    // nothing else points at an individual member.
    limits: {
      "1":
        "Численности населения нет — норматив на 10 000 населения не считается; на вопрос «достаточно ли» эти данные не отвечают.",
      "2":
        "«Приближающиеся к пенсии» — оценка: половина группы 50–59 лет, не по дате рождения (муж. 60 / жен. 55).",
      "3": (date: string) =>
        `Данные по состоянию на ${date} — самый старый набор на сайте; обновляется только новым деплоем.`,
      "4":
        "Находящиеся в декрете входят в число работников: они не на рабочем месте, но учтены в обеспеченности.",
    },
    unit: {
      people: "чел.",
      stavka: "ставок",
    },
    sheet: {
      vrach: "Врачебные ставки",
      umumiy: "Все работники",
      tumanlar: "Разрез по районам",
    },
    lessThanTenth: "менее 0,1%",

    districtsTitle: "Где — районы, от наименьшей обеспеченности врачами",
    districtsHint:
      "готовый процент из источника; нехватка в ставках не дана",
    captionDistricts: (region: string) =>
      `Районы: ${region} — штат, работники, обеспеченность и пенсионная нагрузка`,
    catsTitle: "Разрез по категориям",
    captionCats:
      "Штат, вакантность, обеспеченность и декрет по категориям персонала",
    regionGapsTitle: "Должности с дефицитом врачей",
    captionRegionGaps:
      "Должности региона, отсортированные по нехватке ставок",
    movementTitle: "Годовое движение, пол и учёная степень",
    captionMovement: (total: string) =>
      `Показатели и их доля от ${total} работников`,
    mv: {
      qabul: "Принято на работу",
      boshagan: "Уволено",
      net: "Чистый годовой поток",
      dekret: "В декретном отпуске",
      ayol: "Женщины",
      erkak: "Мужчины",
      fan: "С учёной степенью",
    },
    regionOrder: (
      region: string,
      under: string,
      total: string,
      list: string,
    ) =>
      `${region}: из ${total} районов ${under} ниже 70% по обеспеченности врачами — ${list}.`,
    regionOrderNone: (total: string) =>
      `Во всех ${total} районах обеспеченность врачами выше 70%.`,
    regionOrderSpec: (
      name: string,
      shtat: string,
      people: string,
      pct: string,
    ) => `Самая дефицитная должность — ${name}: на ${shtat} ставок ${people} чел. (${pct}).`,
    exportDistrictsLabel: "Скачать разрез по районам в Excel",
    allRegions: "Все регионы",
    allRegionsHint: "14 регионов, рейтинг по обеспеченности врачами",

    spec: {
      pop: (n: string, regions: string) => `${n} должностей · ${regions} регионов`,
      pickTitle: "Выберите должность",
      search: "Поиск по названию должности… (напр. кардиолог)",
      all: "Все",
      grp: {
        vrach: "Врачи",
        orta: "Средний медперсонал",
        kichik: "Младший медперсонал",
        boshqa: "Прочие",
        notibbiy: "Немедицинские с высшим образованием",
        farm: "Провизоры и фармацевты",
      },
      count: (n: string) => `${n} должностей`,
      sortedByGap: "отсортировано по нехватке ставок",
      empty: "Подходящих должностей не найдено",
      clearFilter: "Показать все должности",
      finding: (
        name: string,
        pct: string,
        shtat: string,
        people: string,
        gap: string,
      ) =>
        `${name}: штат укомплектован на ${pct} — на ${shtat} ставок ${people} работников, не хватает ${gap} ставок.`,
      findingFull: (
        name: string,
        pct: string,
        shtat: string,
        people: string,
      ) =>
        `${name}: штат укомплектован на ${pct} — на ${shtat} ставок ${people} работников; нехватки нет.`,
      findingNone: (name: string, shtat: string) =>
        `${name}: утверждено ${shtat} ставок, работников нет.`,
      // «работников», not «врачей»: this page selects one lavozim, which may sit
      // in any staff group, so the doctor word would be false half the time.
      ruleCounts: (people: string, gap: string) =>
        `работников ${people} · не покрыто ${gap} ставок`,
      benchGroupShort: (group: string, pct: string) => `по группе «${group}» ${pct}`,
      benchGroup: (group: string, pct: string) =>
        `обеспеченность по группе «${group}» ${pct}`,
      factBoshBasis: (pct: string) => `${pct} штата`,
      factBoshBench: (pct: string, gap: string) =>
        `${pct} от недостающих ${gap} ставок`,
      factKoefBasis: (band: string, people: string) =>
        `занятые ставки ÷ работники — ${band} ÷ ${people}`,
      benchKoef: (group: string, ratio: string) => `по группе «${group}» ${ratio}`,
      factRisk: "На пенсию за 5 лет",
      factRiskBasis: (pens: string, yaqin: string, total: string) =>
        `${pens} в пенсионном возрасте + ${yaqin} приближаются (оценка), из ${total} работников`,
      benchRisk: (group: string, pct: string) => `по группе «${group}» ${pct}`,
      whereTitle: (name: string) => `Где — ${name}, регионы, от наименьшей`,
      whereHint: "работники ÷ штатные единицы; шкала та же, что на /tarkib",
      mapAria: (name: string) => `Карта обеспеченности по регионам: ${name}`,
      tableTitle: "Разрез по регионам",
      captionRegions: (name: string) =>
        `14 регионов по должности «${name}»: штат, работники, обеспеченность и нехватка`,
      brokenNote:
        "«—» — в некоторых регионах исходная строка этой должности не прошла проверку; пенсия и декрет не показаны. Штат и число работников достоверны.",
      brokenShort: "исходная строка не прошла проверку",
      distTitle: "Разрез по районам",
      distServer:
        "Чтобы увидеть разрез по районам, выберите регион в списке выше или на карте.",
      distRegionLink: "Перейти на страницу региона",
      distLoading: "Загрузка районов…",
      distEmpty: "В этом регионе штат по данной должности не заведён",
      distError: "Не удалось загрузить данные по районам",
      captionDistricts: (region: string, name: string) =>
        `Районы: ${region}, должность «${name}»`,
      order: (name: string, gap: string, list: string) =>
        `По должности «${name}» не хватает ${gap} ставок; три региона с наименьшей обеспеченностью — ${list} — представят план подготовки и найма.`,
      orderFull: (name: string, list: string) =>
        `По должности «${name}» штат покрыт полностью; разброс по регионам: ${list}.`,
      exportLabel: "Скачать разрез по регионам в Excel",
      sheet: "Разрез по должности",
      navBtn: "Разрез по должностям",
      navHint: "обеспеченность и нехватка ставок по каждой должности",
      allLavozims: "Все должности",
      allLavozimsHint: "выбранная должность сбрасывается",
    },
  },

  admin: {
    h1: "Загрузка нового отчёта",
    subtitle: "Загрузите файл из HRM ARGOS — дашборд обновится сразу.",
    password: "Пароль администратора",
    passwordPh: "Введите пароль",
    passwordNote: "Пароль одинаковый для всех трёх наборов данных.",
    liveLine: (date: string, uploaded: string) =>
      `Сейчас на дашборде: ${date} · загружено ${uploaded}`,
    // Names what the dashboard is showing instead, and uses the same two words
    // as the ui.seed badge — «резервная копия» — so the two never look unrelated.
    liveNone: "Пока ничего не загружено — дашборд показывает резервную копию.",
    connSection: "Отчёт о подключении (.xlsx)",
    hisobotFile: "Отчёт HRM ARGOS (.xlsx)",
    hisobotHint: "Файл с листами «Маълумотлар» и «Ҳисобот»",
    registryFile: "Файл реестра (.xlsx) — необязательно",
    registryHint:
      "Для обогащения руководителем, телефоном и адресом (меняется редко)",
    compSection: "Заполнение данных (ежедневный CSV)",
    compSubtitle:
      "Загрузите ежедневный CSV о заполнении, полученный с hrm.argos.uz.",
    compFile: "CSV-файл заполнения",
    compHint:
      "Дата в имени файла становится датой отчёта: HRM_tuldirilish_2026-07-24.csv",
    compAvg: "Среднее",
    compOrgs: "Организации",
    compZero: "Ничего не внесли",
    compBelow50: "Ниже 50%",
    compPublish: "Обновить дашборд заполнения",
    compHistory: "Загруженные дни",
    penSection: "Кадры и пенсионный возраст (CSV)",
    penSubtitle: "Загрузите CSV по кадрам из официальной статистики АРГОС.",
    penFile: "CSV-файл по пенсионному возрасту",
    penHint:
      "Дата в имени файла становится датой отчёта: HRM_kadrlar_2026-08-06.csv",
    penTotal: "Всего работников",
    penWorking: "В пенсионном возрасте",
    penReaching: "Достигнет в этом году",
    penRegions: "Регионы",
    penPublish: "Обновить дашборд по пенсиям",
    pickFile: "Выберите файл",
    parsing: "Файл читается…",
    preview: "Проверка перед загрузкой",
    validated: "Проверено",
    mismatch:
      "Итог в файле не совпадает с рассчитанным — загрузить можно, но проверьте расхождение.",
    expectedGot: (expected: string, got: string) =>
      `В файле ${expected}, рассчитано ${got}.`,
    warningsTitle: "Замечания по файлу",
    publish: "Обновить дашборд",
    publishing: "Загрузка…",
    success: "Успешно обновлено",
    successHint: "Дашборд показывает самые свежие данные.",
    goDashboard: "Перейти на дашборд",
    again: "Загрузить ещё",
    history: "Загруженные отчёты",
    penHistory: "Загруженные отчёты",
    records: (n: string) => `Организации: ${n}`,
    picked: (date: string, n: string) => `${date} · организации: ${n}`,
    pickedRegions: (date: string, n: string) => `${date} · регионы: ${n}`,
    colDate: "Дата отчёта",
    colUploaded: "Время загрузки",
    colFigure: "Показатель",
    // Three parse errors, not one: each console accepts a different file from a
    // different source, and the fix is naming that source.
    errParse:
      "Не удалось прочитать файл. Убедитесь, что это .xlsx в формате HRM ARGOS.",
    compErrParse:
      "Не удалось прочитать CSV. Убедитесь, что файл получен с hrm.argos.uz.",
    penErrParse:
      "Не удалось прочитать CSV. Убедитесь, что файл получен из официальной статистики АРГОС.",
    errAuth: "Пароль не принят. Введите ещё раз.",
    errNoStore: "Хранилище не подключено. Обратитесь к администратору системы.",
    errGeneric: "Не удалось загрузить. Повторите попытку чуть позже.",
  },
} satisfies Strings;
