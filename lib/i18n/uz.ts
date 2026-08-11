// All user-facing UI text (Uzbek Cyrillic). Data labels (region, organisation,
// district, specialty and lavozim names) never live here — they come from the
// source file, or from regionLabel() in lib/regions.ts.
//
// Deliberately no `as const`: lib/i18n/ru.ts is typed against this object, and
// literal types would demand identical text rather than the same shape.
//
// Function-valued entries take pre-formatted strings, never numbers: lib/format.ts
// is the only place a number becomes text. The single exception in the whole
// dictionary is `pension.finding`'s `nearly` flag — see the comment there.
//
// Key order follows docs/redesign/20-i18n-manifest.md §1, which is the order the
// reader meets the strings on screen: band 0 → band 5, then columns, then notes,
// then limits, then links and export.

export const UZ = {
  appTitle: "HRM ARGOS — тиббиёт кадрлари мониторинги",
  appDescription:
    "Соғлиқни сақлаш вазирлиги: тиббиёт ташкилотларининг HRM ARGOS тизимига уланиши ва кадрлар ҳолати",

  ministry: "Ўзбекистон Республикаси Соғлиқни сақлаш вазирлиги",
  argosDomain: "hrm.argos.uz",

  // The only strings the primitives own. A dual primitive gets its words as props;
  // a client primitive reads these itself through useS().ui.*.
  ui: {
    table: {
      rows: (n: string) => `${n} қатор`,
      sortedBy: (col: string, dir: string) => `саралаш: ${col} — ${dir}`,
      asc: "ўсиш бўйича",
      desc: "камайиш бўйича",
      sortBy: (col: string) => `${col} бўйича саралаш`,
      // Neutral on purpose: on /toldirilish the flag marks the three largest
      // zero-entry blocks, which are not the three lowest rows — «энг паст»
      // would be a false statement about the row it sits on.
      worst: "эътибор талаб қилади",
      noData: "маълумот йўқ",
      showAll: (n: string) => `Барча қаторларни кўрсатиш (${n})`,
      showLess: "Рўйхатни йиғиш",
      searchLabel: "Жадвал бўйича қидириш",
      filterEmpty: "Бу шарт бўйича қатор топилмади. Қидирувни тозаланг.",
    },
    map: {
      hint: "Ҳудуд устига босинг — ўша ҳудуд саҳифаси очилади",
      loading: "Харита юкланмоқда…",
      noData: "маълумот йўқ",
      relativeScale: "Шкала нисбий",
    },
    rule: {
      alt: (
        shtat: string,
        band: string,
        bandPct: string,
        bosh: string,
        boshPct: string,
      ) => `Штат ${shtat}; банд ${band} — ${bandPct}; бўш ${bosh} — ${boshPct}.`,
      altUnknown: (shtat: string) =>
        `Штат ${shtat}; банд ва бўш улуши берилмаган.`,
      altCount: (
        total: string,
        unit: string,
        filled: string,
        filledPct: string,
        rest: string,
        restPct: string,
      ) =>
        `Жами ${total} ${unit}; шундан ${filled} — ${filledPct}; қолган ${rest} — ${restPct}.`,
      target: (v: string) => `Таққослаш белгиси: ${v}.`,
      over: "штатдан юқори",
      unknown: "номаълум",
    },
    export: {
      // 99-readiness §3 open question 6, owned by this file: «юклаш» is *upload*
      // in Uzbek — the word /admin uses for putting a file into the system. An
      // export button that says it is uploading is the collision that default
      // resolves, so this key alone diverges from the manifest's §2.2 text.
      label: "Excel файлини олиш",
      sheetDefault: "Маълумотлар",
    },
    units: {
      pp: "фоиз пункти",
      people: "нафар",
      orgs: "ташкилот",
      stavka: "ставка",
      posts: "иш ўрни",
      // Two labels, two meanings: ЖАМИ for a subtotal the table itself sums,
      // РЕСПУБЛИКА for a national row read straight out of the source.
      totalRow: "ЖАМИ",
      republic: "РЕСПУБЛИКА",
    },
    empty: {
      notYet: "Ҳали юкланмаган",
      zero: "Мос маълумот йўқ",
      failed: "Маълумотни юклаб бўлмади",
    },
    note: {
      source: "Манба ва усул",
      limits: "Бу маълумот нимани кўрсатмайди",
    },
    order: {
      title: "Топшириқ",
    },
    seed: "Захира нусха",
    seedHint: "тизимга юкланмаган",
    asOf: (date: string) => `${date} ҳолатига`,
  },

  chrome: {
    brand: "HRM ARGOS",
    ministryShort: "Соғлиқни сақлаш вазирлиги",
    skip: "Асосий мазмунга ўтиш",
    homeAria: "Бош саҳифа — HRM ARGOS",
    navAria: "Асосий бўлимлар",
    groupRollout: "Уланиш ва тўлдирилиш",
    groupWorkforce: "Кадрлар таҳлили",
    langAria: "Тил / Язык",
    langUz: "ЎЗ",
    langRu: "РУ",
    langUzAria: "Ўзбекча",
    langRuAria: "Русский",
    admin: "Маълумот юклаш",
    adminShort: "Юклаш",
    adminHint: "Янги ҳисобот файлини тизимга юклаш",
    logout: "Чиқиш",
  },

  // The single source for every destination name: a link that names a page uses
  // that page's nav label, and puts the framing in its hint.
  nav: {
    overview: "Уланиш",
    unconnected: "Уланмаганлар",
    trend: "Динамика",
    completion: "Маълумотлар тўлиқлиги",
    pension: "Кадрлар алмашинуви",
    vakansiya: "Бўш ўринлар",
    tarkib: "Штат ва кадрлар",
  },

  footer: {
    source: "Манба: HRM ARGOS ҳисоботи",
    // Licence obligation — the text is fixed by CC BY 4.0 and is not translated.
    map: "Харита: geoBoundaries (CC BY 4.0)",
  },

  login: {
    title: "HRM ARGOS — тиббиёт кадрлари мониторинги",
    subtitle: "Давом этиш учун паролни киритинг.",
    passwordLabel: "Парол",
    passwordPh: "Паролни киритинг",
    submit: "Кириш",
    submitting: "Текширилмоқда…",
    errorWrong: "Парол мос келмади. Қайта киритинг.",
    errorGeneric: "Тизимга уланиб бўлмади. Қайта уриниб кўринг.",
    show: "Кўрсатиш",
    hide: "Яшириш",
    protected: "Ушбу тизим фақат ваколатли фойдаланувчилар учун",
  },

  notFound: {
    code: "404",
    title: "Саҳифа топилмади",
    hint: (n: string) =>
      `Сўралган манзилда саҳифа йўқ. Ҳудуд саҳифалари ${n} та ҳудуд номи асосида тузилади.`,
    home: "Бош саҳифага қайтиш",
    homeHint: "Уланиш ҳолати ва ҳудудлар рейтинги",
  },

  status: {
    ulangan: "Уланган",
    ulanmagan: "Уланмаган",
    ochirilgan: "Рўйхатдан чиқарилган",
  },

  // Only the map aria-labels that name a metric. Every other map string is ui.map.*;
  // /toldirilish and /tarkib carry their own because theirs are parameterised.
  map: {
    ariaConnection: "Ўзбекистон ҳудудлари бўйича уланиш харитаси",
    ariaPension: "Ўзбекистон ҳудудлари бўйича пенсия ёшига яқинлик харитаси",
    ariaVacancy: "Ўзбекистон ҳудудлари бўйича бўшлик даражаси харитаси",
  },

  // Shared by /pensiya and /vakansiya: both read the same snapshot, and this
  // names a row that appears in both tables.
  kadrlar: {
    republicNote:
      "Республика муассасалари — вилоятга бириктирилмаган марказий ташкилотлар: илмий-текшириш институтлари, республика шифохоналари, вазирлик аппарати. Ҳудуд бўлмагани учун харитада кўрсатилмайди.",
    republicShort: "Ҳудуд эмас — марказий тобе муассасалар",
  },

  overview: {
    h1: "Қайси ҳудудлар ҳали уланмаган?",
    source: "HRM ARGOS уланиш ҳисоботи",
    finding: (
      total: string,
      unconnected: string,
      pct: string,
      gapPp: string,
      date: string,
    ) =>
      `${total} ташкилотдан ${unconnected} таси ҳали уланмаган: уланиш ${pct} — ${date} даги 100% мақсаддан ${gapPp} фоиз пункти паст.`,
    findingCeiling: (
      total: string,
      connected: string,
      pct: string,
      deregistered: string,
    ) =>
      `Уланмаган ташкилот қолмади: ${total} дан ${connected} таси уланган — ${pct}; қолган ${deregistered} таси рўйхатдан чиқарилган, шунинг учун кўрсаткич шу ерда тўхтайди.`,
    findingMet: (total: string, date: string) =>
      `Барча ${total} ташкилот уланган — ${date} мақсади бажарилди.`,
    ofOrgs: (n: string) => `${n} ташкилотдан`,
    ruleCounts: (connected: string, unconnected: string, deregistered: string) =>
      `уланган ${connected} · уланмаган ${unconnected} · рўйхатдан чиқарилган ${deregistered}`,
    emptyTotals:
      "Уланиш ҳисоботида ташкилотлар сони нол — ҳисобот ҳали юкланмаган.",
    fact: {
      unconnected: "Ҳали уланмаган",
      unconnectedBasis: (pct: string, total: string) =>
        `${total} ташкилотдан ${pct}`,
      unconnectedTarget: (date: string) => `мақсад 0 — ${date} гача`,
      unchanged: "аввалги ҳисоботдан ўзгармаган",
      delta: (v: string) => `аввалги ҳисоботдан ${v}`,
      worst3: "Энг паст учта ҳудуд",
      worst3Mixed: "Рейтингнинг қуйи учта сатри",
      worst3Basis: (pct: string) => `барча уланмаганларнинг ${pct} и`,
      worst3Rest: (n: string) => `қолган рўйхатда ${n}`,
      deregistered: "Рўйхатдан чиқарилган",
      deregisteredBasis: (pct: string, total: string) =>
        `${total} ташкилотдан ${pct}, махражда қолади`,
      ceiling: (pct: string) => `шунинг учун кўрсаткич шифти ${pct}`,
    },
    whereTitle: "Қаерда — уланиш даражаси, энг пастдан",
    whereHint: "Барча 15 сатр кўринади; энг паст учтаси белгиланган",
    republicHint: "Ҳудудий эмас — марказий тобе муассасалар",
    emptyRegions:
      "Ҳудудлар кесими ҳали юкланмаган: уланиш ҳисоботида ҳудуд сатрлари йўқ.",
    tableTitle: "Ҳудудлар кесими",
    tableHint: "Ҳар бир сатр — битта ҳудуд; барча сонлар ташкилот сонида",
    tableCaption: "Ҳудудлар бўйича уланиш ҳолати",
    col: {
      region: "Ҳудуд",
      total: "Жами ташкилот",
      percent: "Уланиш, %",
      percentHint: "Уланган ÷ жами; рўйхатдан чиқарилганлар махражда қолади",
      deregistered: "Рўйхатдан чиқарилган",
    },
    note: {
      method:
        "Уланиш даражаси = уланган ÷ жами, ARGOS формуласи бўйича; рўйхатдан чиқарилган ташкилотлар махражда қолади.",
      totals:
        "ЖАМИ сатри сақланган миллий йиғиндини кўрсатади — жадвал қайта ҳисобламайди.",
    },
    crossTitle: "Бошқа икки ҳисобот",
    crossHint:
      "Бошқа сана, бошқа популяция — бу сонлар уланиш сонларига қўшилмайди",
    cross: {
      zeroLabel: "0% да турган ташкилотлар",
      zeroBasis: (pct: string, orgs: string, date: string) =>
        `${orgs} ташкилотдан ${pct} · ${date} ҳолатига · маълумотлар тўлиқлиги ҳисоботи`,
      zeroTarget: (date: string) => `мақсад 0 — ${date} гача`,
      zeroEmpty: "Маълумотлар тўлиқлиги ҳисоботи ҳали юкланмаган.",
      pensionLabel: "Пенсия ёшида ва унга шу йил етадиганлар",
      pensionBasis: (pct: string, staff: string, date: string) =>
        `${staff} ходимдан ${pct} · ${date} ҳолатига · HRM ARGOS кадрлар ҳисоботи`,
      pensionSplit: (working: string, reaching: string) =>
        `пенсия ёшида ишлаётган ${working} · шу йил етадиган ${reaching}`,
      pensionEmpty: "Кадрлар ҳисоботи ҳали юкланмаган.",
    },
    // Band 4b holds the first two links, band 5 the last three; they share one
    // object because a namespace has one home per sub-name.
    link: {
      completion: "Маълумотлар тўлиқлиги",
      completionHint:
        "ҳар бир ташкилот бўйича тўлиқлик даражаси ва 0% рўйхати",
      pension: "Кадрлар алмашинуви",
      pensionHint: "ёш таркиби, 5 ва 10 йиллик прогноз",
      unconnected: "Уланмаган ташкилотлар рўйхати",
      unconnectedHint: (n: string) => `${n} ташкилот — номи, СТИРи ва ҳудуди`,
      trend: "Динамика",
      trendHint: (n: string) =>
        `${n} ҳисобот санаси — уланиш даражасининг ўзгариши`,
      trendSingle: "Ҳозирча битта ҳисобот — ўзгариш ҳисобланмайди",
    },
    limits: {
      formula: (deregistered: string, ceiling: string) =>
        `100% мақсади ARGOS формуласи билан эришиб бўлмайди: рўйхатдан чиқарилган ${deregistered} ташкилот махражда қолгани учун шифт ${ceiling}.`,
      notWorking:
        "Уланиш — тизимга уланганлик, ундан фойдаланиш эмас: уланган ташкилотнинг ходим маълумотлари бўш бўлиши мумкин.",
      oneReport:
        "Битта ҳисобот санаси бор: бу саҳифа ўсиш ёки тўхташ ҳақида ҳеч нима демайди.",
      legalEntity: (total: string) =>
        `${total} — юридик шахс мақомидаги ташкилотлар; филиал ва бўлинмалар алоҳида саналмайди, шунинг учун бу сон ходимлар сони билан таққосланмайди.`,
    },
    order: (names: string, pct: string, date: string) =>
      `${names} — уланмаганларнинг ${pct} и шу учтада; ${date} гача улаш режаси талаб қилинсин.`,
    orderDone: (date: string) =>
      `${date} ҳолатига уланмаган ташкилот қолмади; рўйхатдан чиқарилганлар бўйича қарор талаб қилинади.`,
    orderDeadline: "Уланиш мақсади",
    exportSheet: "Уланиш",
  },

  region: {
    back: "Барча ҳудудлар",
    h1: (label: string) => `${label}: улаш иши қанча қолди?`,
    finding: (
      label: string,
      total: string,
      ulangan: string,
      rate: string,
      left: string,
    ) =>
      `${label}: ${total} ташкилотдан ${ulangan} таси уланган (${rate}), ${left} таси уланмаган.`,
    findingDone: (label: string, total: string) =>
      `${label}: ${total} ташкилотнинг барчаси уланган.`,
    findingEmpty: (label: string) =>
      `${label}: бу гуруҳда ҳисоботда ташкилот кўрсатилмаган.`,
    cmpNational: (rate: string) => `республика ${rate}`,
    cmpNearly:
      "республика даражасидан деярли фарқ қилмайди (±0,5 фоиз пунктидан кам)",
    factLeftBasis: (total: string, share: string) =>
      `${total} ташкилотдан ${share}`,
    factRank: "Ҳудудлар орасида",
    rankBasis: "уланиш даражаси бўйича 14 ҳудуд ичида; 1-ўрин — энг юқори",
    orgList: "Ташкилотлар рўйхати",
    tableCaption: (label: string) =>
      `${label} ташкилотлари, ҳолат бўйича — уланмагандан бошлаб`,
    tableCaptionScoped: (label: string, holat: string) =>
      `${label} ташкилотлари — ${holat}`,
    statusLabel: "Ҳолат",
    allStatuses: "Барча ҳолатлар",
    statusOption: (label: string, n: string) => `${label} — ${n}`,
    search: "Ном, СТИР ёки раҳбар бўйича қидириш…",
    empty: "Бу ҳудуд бўйича ташкилотлар топилмади.",
    sourceNote1:
      "Ҳудуд ташкилот ҳисоботидаги «Ҳудуд» устунидан олинади; ташкилот номлари таржима қилинмайди.",
    limit1: "Ҳисоботда туман кесими йўқ — энг майда даража ташкилотнинг ўзи.",
    limit2:
      "Уланиш даражаси махражида рўйхатдан чиқарилганлар қолади, шунинг учун улар нолга тушмагунча 100% мумкин эмас.",
    limit3: (date: string) =>
      `Ҳудуд динамикаси алоҳида саҳифада; бу саҳифада фақат ${date} ҳолати.`,
    order: (label: string, left: string, date: string) =>
      `${label}да ${left} ташкилот ${date} гача уланиши шарт.`,
    orderDone: (label: string, total: string) =>
      `${label}: ${total} ташкилотнинг барчаси уланган; назорат сақланади.`,
    linkTrend: "Ҳудуднинг динамикаси",
    linkTrendHint: "шу ҳудуд бўйича вақт чизиғи",
    linkUnconnected: "Ҳудуднинг уланмаганлари",
    linkOverview: "Умумий кўриниш",
  },

  unconnected: {
    h1: "Қайси ташкилотларни улаш қолди?",
    sourceShort: "HRM ARGOS уланиш ҳисоботи",
    population: (n: string) => `Ташкилотлар: ${n}`,
    finding: (left: string, top3: string, names: string) =>
      `${left} ташкилот ҳали уланмаган; шундан ${top3} таси уч ҳудудда — ${names}.`,
    findingSpread: (left: string, groups: string) =>
      `${left} ташкилот ҳали уланмаган; улар ${groups} ҳудудга тарқалган, бирортаси ярмини тутмайди.`,
    findingDone: (date: string) =>
      `Уланмаган ташкилот қолмади — барчаси ${date} ҳолатига уланган.`,
    ofTotal: (n: string) => `${n} ташкилотдан`,
    targetChip: (date: string) => `Мақсад — 0; муддат ${date}`,
    daysLeft: (n: string, date: string) => `${date} гача ${n} кун`,
    daysToday: (date: string) => `Муддат — бугун, ${date}`,
    daysPast: (date: string) => `Муддат ўтди — ${date}`,
    factTop3: "Учта ҳудудда",
    factTop3Basis: (share: string) => `уланмаганларнинг ${share} и`,
    factTop3Cmp: (n: string) => `қолган ҳудудларда ${n}`,
    factContact: "Раҳбар ва телефони маълум",
    factContactBasis: (share: string) => `уланмаганларнинг ${share} и`,
    factContactCmp: (share: string) => `уланганларда ${share}`,
    factRemoved: "Рўйхатдан чиқарилган",
    factRemovedBasis: (n: string) =>
      `${n} ташкилотдан; бу рўйхатга кирмайди`,
    whereTitle: "Қаерда — уланмаган ташкилотлар, кўпдан камга",
    whereHint: "уланмаган ташкилотлар сони бўйича, кўпдан камга",
    rowCount: (total: string, rate: string) => `${total} дан · уланиш ${rate}`,
    axisNote: (max: string) =>
      `Шкала нисбий — устун узунлиги энг катта қиймат (${max}) га нисбатан.`,
    noRegions: "Ҳисоботда ҳудудлар кесими йўқ.",
    tableTitle: "Уланмаган ташкилотлар рўйхати",
    tableCaption:
      "Уланмаган ташкилотлар, ҳудуд бўйича — уланмагани кўп ҳудуддан бошлаб",
    tableCaptionScoped: (label: string) =>
      `Уланмаган ташкилотлар — ${label}`,
    scopeLabel: "Ҳудуд",
    scopeApply: "Кўрсатиш",
    allRegions: "Барча ҳудудлар",
    search: "Ном, СТИР ёки раҳбар бўйича қидириш… (мас. 305)",
    filterEmpty:
      "Бу шарт бўйича ташкилот топилмади. Қидирувни тозаланг ёки бошқа ҳудудни танланг.",
    allDone: "Уланмаган ташкилот қолмади.",
    stirHint:
      "Солиқ тўловчининг идентификация рақами — ташкилотларни таққослаш калити",
    col: {
      n: "№",
      name: "Ташкилот номи",
      region: "Ҳудуд",
      stir: "СТИР",
      rahbar: "Раҳбар",
      tel: "Телефон",
      email: "Электрон почта",
      manzil: "Манзил",
      status: "Ҳолат",
      contract: "Шартнома рақами",
    },
    sheet: "Ташкилотлар",
    sourceNote1:
      "Раҳбар, телефон ва манзил алоҳида реестрдан СТИР бўйича қўшилади.",
    sourceNote2: (withContact: string, left: string, share: string) =>
      `Уланмаган ${left} ташкилотдан ${withContact} тасида раҳбар ва телефон бор — ${share}.`,
    limit1: (n: string) =>
      `Рўйхатда рўйхатдан чиқарилган ${n} ташкилот йўқ — улар улаш режасига кирмайди.`,
    limit2:
      "Бир СТИР бир нечта ташкилотга тегишли бўлиши мумкин: қуйи бўлинма бош ташкилотнинг раҳбари ва телефонини олади.",
    limit3: (date: string) =>
      `Маълумот ${date} ҳисоботидан; ундан кейин уланганлар бу рўйхатда кўринмайди.`,
    order: (names: string, sum: string, date: string, rest: string) =>
      `${names} — жами ${sum} ташкилот ${date} гача уланиши шарт; қолган ҳудудларда ${rest} ташкилот.`,
    orderDone: (date: string) =>
      `${date} ҳолатига улаш иши тугалланган; рўйхат назорат учун сақланади.`,
    deadlineLabel: "100% уланиш муддати",
    linkTrend: "Уланиш динамикаси",
    linkTrendHint: "суръат муддатга етадими",
    linkOverview: "Умумий кўриниш",
  },

  trend: {
    h1: "Уланиш суръати муддатга етадими?",
    sourceShort: "HRM ARGOS уланиш ҳисоботлари",
    reports: (n: string) => `Ҳисоботлар: ${n}`,
    findingSingle: (date: string, rate: string) =>
      `Ҳозирча битта ҳисобот бор — ${date}: уланиш даражаси ${rate}. Ўзгаришни ҳисоблаш учун иккинчи ҳисобот керак.`,
    findingUp: (from: string, to: string, pp: string, gap: string) =>
      `Уланиш даражаси ${from} дан ${to} га — ${pp} фоиз пунктига ошди; 100% гача ${gap} фоиз пункти қолди.`,
    findingDown: (from: string, to: string, pp: string, gap: string) =>
      `Уланиш даражаси ${from} дан ${to} га — ${pp} фоиз пунктига пасайди; 100% гача ${gap} фоиз пункти қолди.`,
    findingFlat: (rate: string, gap: string) =>
      `Уланиш даражаси деярли ўзгармаган (±0,5 фоиз пунктидан кам): ${rate}; 100% гача ${gap} фоиз пункти қолди.`,
    ofTotal: (ulangan: string, total: string) =>
      `${total} ташкилотдан ${ulangan} таси уланган`,
    ofTotalShort: (total: string) => `${total} ташкилотдан`,
    counts: (ul: string, un: string, och: string) =>
      `уланган ${ul} · уланмаган ${un} · рўйхатдан чиқарилган ${och}`,
    targetZero: (date: string) => `мақсад 0 — ${date}`,
    factStep: "Охирги икки ҳисобот орасида",
    factStepBasis: (from: string, to: string) => `${from} → ${to}`,
    nearlyUnchanged: "деярли ўзгармаган",
    nearlyBasis: "ўзгариш ±0,5 фоиз пунктидан кам",
    factDeadline: "Муддатгача",
    whereTitle: "Қаерда — уланиш даражасининг ўзгариши, энг камдан",
    whereHint:
      "ўзгариши энг кам ҳудуддан бошлаб; устун ҳам ўзгаришни кўрсатади",
    rowLevel: (pct: string, ulangan: string, total: string) =>
      `жорий даража ${pct} · ${ulangan} / ${total}`,
    axisNote: (lo: string, hi: string) =>
      `Шкала нисбий: ўзгариш ${lo} — ${hi} оралиғида. Абсолют шкала эмас.`,
    rowNew: (ulangan: string, total: string) =>
      `биринчи ҳисоботда йўқ · ${ulangan} / ${total}`,
    noHistory:
      "Ҳудудлар кесимидаги ўзгариш иккита ҳисоботдан бошлаб кўринади. Ҳозир битта ҳисобот бор.",
    noHistoryAction: "Уланмаганлар рўйхати",
    chartTitle: "Уланиш даражасининг вақт бўйича ўзгариши",
    chartAria: "Уланиш даражасининг ҳисобот саналари бўйича чизиқли графиги",
    targetLine: (date: string) => `Мақсад 100% — ${date}`,
    single:
      "Ҳозирча битта ҳисобот мавжуд. Янги ҳисоботлар юкланган сари динамика тўлдирилиб боради.",
    scopeLabel: "Кўлам",
    scopeAll: "Жами — Республика бўйича",
    scopeApply: "Кўрсатиш",
    tableTitle: "Ҳисоботлар",
    tableCaption: "Юкланган ҳисоботлар, санадан бошлаб",
    col: {
      date: "Ҳисобот санаси",
      uploaded: "Юкланган вақти",
      total: "Жами ташкилотлар",
      ulangan: "Уланган",
      rate: "Уланиш",
      ulanmagan: "Уланмаган",
      delta: "Ўзгариш",
    },
    sheet: "Ҳисоботлар",
    sourceNote1:
      "Ҳар нуқта — HRM ARGOS ҳисоботининг санаси; чизиқ фақат ҳисобот бўлган саналарни бирлаштиради.",
    sourceNote2:
      "Уланиш даражаси = уланган ÷ жами; рўйхатдан чиқарилганлар махражда қолади, шунинг учун 100% фақат улар нолга тушганда мумкин.",
    limit1:
      "Ташкилот кесимидаги тарих сақланмайди — фақат ҳудуд ва республика йиғиндиси.",
    limit2:
      "Икки ҳисобот орасидаги оралиқ тенг эмас; чизиқ ораликдаги қийматни кўрсатмайди.",
    limit3:
      "Суръат бўйича башорат ҳисобланмайди — бунинг учун камида уч ҳисобот керак.",
    order: (left: string, date: string, reports: string) =>
      `${date} гача ${left} ташкилот уланиши шарт; ҳозирча ${reports} ҳисобот юкланган, кейинги ҳисобот муддатдан олдин келиши керак.`,
    deadlineLabel: "100% уланиш муддати",
    linkUnconnected: "Уланмаганлар рўйхати",
    linkOverview: "Умумий кўриниш",
  },

  completion: {
    h1: "Қайси ташкилотлар ҳали маълумот киритмаган?",
    regionH1: (region: string) =>
      `${region}: қанча ташкилот ҳали маълумот киритмаган?`,
    sourceShort: "hrm.argos.uz — ташкилотлар бўйича тўлиқлик ҳисоботи",
    loadedAt: (date: string) => `тизимга ${date} да юкланган`,
    finding: (total: string, zero: string, ratio: string, date: string) =>
      `${total} ташкилотдан ${zero} таси ҳали бирорта маълумот киритмаган — ${ratio}; мақсад: ${date} га 0 та.`,
    findingNone: (total: string, date: string) =>
      `Барча ${total} ташкилот маълумот киритишни бошлаган; ${date} гача 100 % тўлиқлик талаб этилади.`,
    findingPast: (total: string, zero: string) =>
      `${total} ташкилотдан ${zero} таси ҳали бирорта маълумот киритмаган — 15.09.2026 муддати ўтган.`,
    ratioNearly: (n: string) => `деярли ҳар ${n} тадан бири`,
    ratioExact: (n: string) => `ҳар ${n} тадан бири`,
    ratioShare: (p: string) => `ташкилотларнинг ${p} и`,
    regionFinding: (
      region: string,
      total: string,
      zero: string,
      share: string,
      nat: string,
    ) =>
      `${region}: ${total} ташкилотдан ${zero} таси ҳали бирорта маълумот киритмаган — ${share}, республика бўйича ${nat}.`,
    regionFindingNone: (region: string, total: string, nat: string) =>
      `${region}: барча ${total} ташкилот маълумот киритишни бошлаган — республика бўйича ${nat} бошламаган.`,
    ofOrgs: (n: string) => `${n} ташкилотдан`,
    targetZero: (date: string) => `мақсад: 0 та — ${date}`,
    cmpNational: (p: string) => `республика бўйича ${p}`,
    cmpSame:
      "республика даражасидан деярли фарқ қилмайди (±0,5 фоиз пункти)",
    factBlock: "Энг катта тўплам",
    factBlockBasis: (region: string, n: string) =>
      `${region} — ${n} ташкилотдан`,
    factBlockCmp: (p: string, total: string) =>
      `республикадаги ${total} танинг ${p} и`,
    factAvg: "Ўртача тўлиқлик",
    factAvgBasis: (n: string) => `${n} ташкилот фоизининг оддий ўртачаси`,
    factAvgCmp: (date: string) => `мақсад 100 % — ${date}`,
    factBelow50: "50 % дан паст",
    factBelow50Basis: (zero: string) => `шундан ${zero} таси умуман бошламаган`,
    factBelow50None: "бирорта ташкилот 50 % дан паст эмас",
    factOrgOwn: "Ташкилотнинг тўлиқлиги",
    factOrgOwnBasis: "битта ташкилот — бу ўртача эмас",
    factRank: "Ҳудудлар орасидаги ўрни",
    factRankBasis:
      "энг пастдан саналади; 17 гуруҳ — 14 ҳудуд ва 3 марказий гуруҳ",
    whereTitle: "Қаерда — ҳудудлар бўйича маълумотлар тўлиқлиги, энг пастдан",
    whereHint: "ўртача тўлиқлик бўйича, энг пастдан",
    flagNote:
      "Қизил чизиқ — ҳеч нарса киритмаган ташкилоти энг кўп уч ҳудуд, ўртачаси энг паст учтаси эмас.",
    zeroOf: (zero: string, total: string) =>
      `${zero} / ${total} бошламаган`,
    offMapHint:
      "Ҳудудий эмас — марказий тобе гуруҳ, харитада кўрсатилмайди. «Марказий аппарат» — битта ташкилот.",
    mapMetric: "Маълумотлар тўлиқлиги, %",
    mapAria:
      "Ҳудудлар бўйича маълумотлар тўлиқлиги харитаси; аниқ қийматлар ёнидаги рўйхатда",
    noteAvg:
      "Ҳудуд кўрсаткичи — ўша ҳудуддаги ташкилотлар фоизларининг оддий ўртачаси: 12 кишилик амбулатория ҳам, 2 000 ўринли шифохона ҳам бир хил вазн олади.",
    noteRegionAssign:
      "Ташкилотнинг ҳудуди манбада алоҳида майдон эмас — у бош ташкилот номидан аниқланади; мос келмаганлари «Республика марказлари» гуруҳига тушади.",
    noRegions: "Ҳудудлар кесими ҳали юкланмаган.",
    distTitle: "Тўлиқлик даражаси бўйича тақсимот",
    distHint: "ҳар бир даражадаги ташкилотлар сони",
    distAria: "Тўлиқлик даражаси бўйича ташкилотлар тақсимоти",
    band: {
      b0: "0 %",
      b25: "25–50 %",
      b50: "50–75 %",
      b75: "75–99 %",
      b100: "100 %",
    },
    noteFloor: (min: string) =>
      `1–25 % оралиғи кўрсатилмаган: бу ҳисоботда ундай ташкилот йўқ. Бошлаганлар орасида энг паст кўрсаткич — ${min}. Манба нима учун шундай пол ҳосил қилишини биз билмаймиз.`,
    trendTitle: "Тўлиқлик динамикаси",
    trendHint: "ҳисобот кунлари бўйича ўртача тўлиқлик",
    trendSeries: "Ўртача тўлиқлик",
    // The date is a documented fact about the ministry letter of 04.08.2026,
    // not a measurement, so it stays literal (manifest §3.5).
    trendTarget: "мақсад 100 % — 15.09.2026",
    trendAria: "Ўртача тўлиқликнинг ҳисобот кунлари бўйича ўзгариши",
    trendSingle:
      "Ҳозирча битта кунлик маълумот мавжуд. Ҳар куни янги CSV юкланган сари динамика тўлдирилиб боради.",
    trendCaption: "Ҳисобот кунлари бўйича ўртача тўлиқлик",
    colDate: "Ҳисобот санаси",
    colAvg: "Ўртача тўлиқлик",
    colDelta: "Олдинги ҳисоботдан фарқ",
    noteTrend:
      "Мақсад — 15.09.2026 га 100 % тўлиқлик (вазирликнинг 04.08.2026 даги хати).",
    orgTitle: "Ташкилотлар рўйхати",
    orgCaption: "Ташкилотлар кесимида маълумотлар тўлиқлиги",
    orgSearch: "Ташкилот номи бўйича қидириш… (мас. Джизакский)",
    colName: "Ташкилот номи",
    colRegion: "Ҳудуд",
    colId: "АРГОС рақами",
    colIdHint: "hrm.argos.uz даги ташкилот рақами — СТИР эмас",
    colRate: "Тўлиқлик",
    colRateHint:
      "ходим маълумотларининг тўлдирилган улуши, hrm.argos.uz ҳисоблайди",
    noteId:
      "«АРГОС рақами» — hrm.argos.uz нинг ички рақами. У СТИР эмас, шунинг учун уланиш маълумотлари билан бирлаштириб бўлмайди.",
    noOrgs: "Ташкилотлар рўйхати ҳали юкланмаган.",
    limit1:
      "Ташкилот ортида неча ходим борлиги бу маълумотда йўқ, шунинг учун ходимлар бўйича вазнланган тўлиқлик ҳисобланмайди.",
    limit2:
      "Ҳозирча битта кунлик маълумот бор, шунинг учун «15.09 га улгуриш учун кунига қанча» суръати ҳисобланмайди.",
    limit3:
      "Ташкилот уланганми — бу ердан кўринмайди: уланиш ва тўлиқлик маълумотларида умумий калит йўқ (СТИР ва АРГОС рақами).",
    limit4:
      "Ташкилот тури (манбадаги 2 / 4 / 6 кодлари) изоҳланмаган, шунинг учун турлар кесимида таққослаш берилмайди.",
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
      `${zero} та ташкилот ҳали бирорта маълумот киритмаган; уларнинг ${sum} таси ${r1} (${n1}), ${r2} (${n2}) ва ${r3} (${n3}) да.`,
    orderDone: (total: string, date: string) =>
      `Барча ${total} ташкилот маълумот киритишни бошлаган; ${date} гача 100 % тўлиқликка эришиш талаб этилади.`,
    regionOrder: (region: string, total: string, zero: string) =>
      `${region}: ${total} ташкилотдан ${zero} таси ҳали бирорта маълумот киритмаган — рўйхат юқорида ва Excel файлида.`,
    deadlineLabel: (days: string) =>
      `100 % тўлиқлик — ҳисобот санасидан ${days} кун қолди`,
    deadlinePast: "100 % тўлиқлик — муддат ўтган",
    linkZeroHint: (n: string) => `${n} та бошламаган ташкилот`,
    linkOrgList: "Ташкилотлар рўйхати",
    linkOrgListHint: (n: string) => `${n} қатор, энг пастдан`,
    linkAllRegions: "Барча ҳудудлар кесими",
    linkAllRegionsHint: "17 гуруҳ, энг пастдан",
    exportRegions: "Ҳудудлар кесимини Excel файлга юклаш",
    sheetRegions: "Ҳудудлар кесими",
    sheetOrgs: "Ташкилотлар",
    colRegionName: "Ҳудуд",
    colOrgs: "Ташкилотлар сони",
    colZero: "Бошламаган",
    colBelow50: "50 % дан паст",
  },

  pension: {
    h1: "Қанча ходим пенсия ёшига етиб келмоқда?",
    regionH1: (where: string) =>
      `${where}да қанча ходим пенсия ёшига етиб келмоқда?`,
    source: "АРГОС расмий статистикаси",
    // `nearly` is the only non-string argument in the dictionary. It is a flag,
    // not a pre-built «деярли » fragment, because Russian has to lower-case
    // «каждый» once «Почти» precedes it — a fragment would print «Почти Каждый».
    finding: (
      oneIn: string,
      nearly: boolean,
      exposed: string,
      total: string,
    ) =>
      `Ҳар ${oneIn} ходимдан ${nearly ? "деярли " : ""}биттаси — ${total} дан ${exposed} нафари — йил охиригача пенсия ёшида бўлади.`,
    findingPlain: (exposed: string, total: string) =>
      `${total} ходимдан ${exposed} нафари йил охиригача пенсия ёшида бўлади.`,
    findingRegion: (
      where: string,
      oneIn: string,
      nearly: boolean,
      exposed: string,
      total: string,
    ) =>
      `${where}да ҳар ${oneIn} ходимдан ${nearly ? "деярли " : ""}биттаси — ${total} дан ${exposed} нафари — йил охиригача пенсия ёшида бўлади.`,
    findingRegionPlain: (where: string, exposed: string, total: string) =>
      `${where}да ${total} ходимдан ${exposed} нафари йил охиригача пенсия ёшида бўлади.`,
    ofPeople: (total: string) => `${total} ходимдан`,
    sourceMethod:
      "Кўрсаткич АРГОСнинг «Амалдаги ходимлар сони» устунидан олинган; тизимнинг бошқа ҳисоботларида ходимлар қамрови фарқ қилиши мумкин.",
    prevSnapshot: (date: string, pct: string) =>
      `олдинги ҳисобот ${date}: ${pct}`,
    vsNational: (pct: string) => `республика бўйича ${pct}`,
    unchanged: "деярли ўзгармаган (±0,5 фоиз пунктидан кам)",
    working: "Пенсия ёшида, ишламоқда",
    reaching: "Шу йили пенсия ёшига етади",
    women: "Шундан хотин-қизлар",
    ofStaffShare: (total: string, pct: string) =>
      `${total} ходимнинг ${pct} и`,
    ofExposedShare: (exposed: string, pct: string) =>
      `${exposed} нафарнинг ${pct} и`,
    womenBaseRate: (pct: string) => `барча ходимларда ${pct}`,
    prevCount: (date: string, count: string) =>
      `олдинги ҳисобот ${date}: ${count}`,
    whereTitle: "Қаерда — пенсия ёшига яқинлик, энг юқоридан",
    whereHint: (n: string) => `${n} ҳудуд · 1-ўрин = энг юқори хавф`,
    countOf: (exposed: string, total: string) =>
      `${exposed} / ${total} нафар`,
    axisNote: (lo: string, hi: string) =>
      `Шкала нисбий: ${lo} — ${hi} оралиғи. Абсолют шкала эмас.`,
    exposedShareLabel: "Пенсия ёшида ва шу йили етадиганлар улуши",
    exposed: "Пенсия ёшида ёки шу йили етади",
    noRegions: "Ҳудудлар кесими ҳали юкланмаган",
    noRegionsHint:
      "Ҳозирча фақат республика бўйича кўрсаткич мавжуд. АРГОС статистикасидан ҳудудий CSV юклангач, рейтинг ва харита кўринади.",
    uploadAction: "Маълумот юклаш",
    regionRankTitle: "Республика ичидаги ўрни",
    // Not region.rankOf: on the connection and completion region pages rank 1
    // means BEST in the country. Here it means the most exposed, so the metric
    // has to be named or the number reads as its own opposite.
    rankOf: (n: string, total: string) =>
      `Пенсия ёшига яқинлик бўйича: ${n} / ${total} · 1-ўрин — энг юқори`,
    ageTitle: "Ёш таркиби",
    ageHint: "Ходимларнинг ёш гуруҳлари, ёшдан катталикка",
    ageAria: "Ходимларнинг ёш гуруҳлари бўйича тақсимоти",
    ageNote:
      "АРГОС ходимларнинг ёш гуруҳларини жинс кесимида бермайди — шунинг учун ёш бўйича эркак/аёл тақсимоти кўрсатилмайди.",
    band: {
      u30: "30 ёшгача",
      a3040: "30–40 ёш",
      a4050: "40–50 ёш",
      a5060: "50–60 ёш",
      a60p: "60 ёшдан юқори",
    },
    forecastTitle: "Пенсия ёшига етиш прогнози",
    forecastHint: (total: string) =>
      `бугунги ${total} ходимга нисбатан; ишга қабул ва ишдан бўшаш ҳисобга олинмаган`,
    forecastNow: "Бугун пенсия ёшида",
    forecastEoy: "Йил охиригача",
    forecastY5: "+5 йил*",
    forecastY10: "+10 йил*",
    forecastEstimate: "тахминий баҳо",
    forecastAria: "Пенсия ёшидагилар сонининг тўрт даврдаги прогнози",
    forecastMethod:
      "+5 ва +10 йил — тахминий баҳо: 50–60 ёш гуруҳи ичида ёшлар текис тақсимланган деб олинди (пенсия ёши: аёллар 55, эркаклар 60). Ҳозир 40–50 ёшдаги аёллар ҳисобга олинмаган, ходимлар алмашинуви инобатга олинмайди — баҳо консерватив. Дастлабки икки устун — АРГОСнинг ўлчанган рақамлари.",
    tableTitle: "Ҳудудлар кесими",
    tableCaption: "Ҳудудлар бўйича пенсия ёшига яқинлик",
    col: {
      region: "Ҳудуд",
      total: "Жами ходим",
      women: "Хотин-қизлар",
      working: "Пенсия ёшида",
      reaching: "Шу йили етади",
      exposed: "Хавф остида",
      share: "Улуши",
    },
    colHint: {
      working: "Пенсия ёшига етган, аммо ишлаб турган ходимлар",
      reaching: "Жорий йил ичида пенсия ёшига етадиганлар",
      exposed: "Пенсия ёшидагилар ва шу йили етадиганлар йиғиндиси",
      share: "Хавф остидагиларнинг жами ходимларга нисбати",
    },
    search: "Ҳудуд номи бўйича қидириш… (мас. Сирдарё)",
    empty: "Мос ҳудуд топилмади. Қидирувни тозаланг.",
    sheet: "Пенсия ёши",
    limits: {
      notRetiring:
        "Пенсияга чиқиш мажбурий эмас: пенсия ёшидагиларнинг кўпчилиги ишлаб турибди — бу рақам кетадиганлар сони эмас, ўрин алмаштиришга тайёр туриш керак бўлганлар сони.",
      decades:
        "АРГОС ёшни фақат ўн йиллик гуруҳларда беради, шунинг учун +5 ва +10 йиллик рақамлар ўлчов эмас, баҳо; улар бутун фоизгача яхлитланади.",
      noTarget:
        "Бу кўрсаткич учун норматив мақсад йўқ — тизимда пенсия ўрнини қоплаш бўйича тасдиқланган меъёр мавжуд эмас, шунинг учун экранда мақсад чизиғи чизилмаган.",
      noPopulation:
        "Аҳоли сони йўқ, шунинг учун 10 000 аҳолига нисбатан ҳисоб-китоб қилинмайди.",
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
      `Энг юқори учта ҳудуд — ${r1} (${c1} нафар), ${r2} (${c2} нафар), ${r3} (${c3} нафар) — ўрин алмаштириш режасини топширсин. Республика бўйича ${natCount} нафар.`,
    orderNoRegions: (natCount: string) =>
      `Республика бўйича ${natCount} нафар ходим йил охиригача пенсия ёшида бўлади. Ҳудудий тақсимот АРГОСдан юкланмаган — топшириқни манзилли қилиш учун ҳудудий кесим юкланиши керак.`,
    orderRegion: (
      where: string,
      exposed: string,
      working: string,
      reaching: string,
    ) =>
      `${where}да ${exposed} нафар — ${working} нафар аллақачон пенсия ёшида, ${reaching} нафар шу йили етади — ўрин алмаштириш режаси талаб қилинади.`,
    linkVakansiya: "Бўш ўринлар ва кадрлар ҳаракати",
    linkVakansiyaHint: "Шу ҳисоботдаги вакансия, қабул ва бўшаш рақамлари",
    linkTarkib: "Штат ва кадрлар",
    linkTarkibHint:
      "Бошқа манба ва бошқа сана — 01.01.2026 ҳолатидаги ҳудудий «Кадр» дафтарлари",
    backToNational: "Барча ҳудудлар",
  },

  vakansiya: {
    h1: "Қайси ҳудудлар иш ўринларини тўлдира олмаяпти?",
    sourceShort: "АРГОС расмий статистикаси",
    population: (posts: string, staff: string) =>
      `${posts} иш ўрни · ${staff} ходим`,
    finding: (posts: string, vacant: string, rate: string) =>
      `${posts} иш ўрнидан ${vacant} таси бўш — штатнинг ${rate} қисми; қайси ҳудудда экани номаълум.`,
    findingWorst: (
      posts: string,
      vacant: string,
      rate: string,
      region: string,
      regionRate: string,
    ) =>
      `${posts} иш ўрнидан ${vacant} таси бўш — штатнинг ${rate} қисми; энг юқори улуш: ${region} — ${regionRate}.`,
    ofPosts: (n: string) => `${n} иш ўрнидан`,
    occupied: "банд",
    vacant: "бўш",
    benchPrev: (date: string) => `${date} ҳисоботига нисбатан`,
    benchUnchanged: "деярли ўзгармаган (0,5 фоиз пунктидан кам)",
    factPension: "Пенсия ёшидаги ва шу йил унга етадиганлар",
    factPensionBasis: (
      total: string,
      pct: string,
      working: string,
      reaching: string,
    ) => `${total} ходимнинг ${pct} қисми — ${working} + ${reaching}`,
    factDismissed: "Ҳисобот даврида ишдан бўшаганлар",
    factDismissedBasis: (total: string, pct: string) =>
      `${total} ходимнинг ${pct} қисми`,
    factLoaded: "Ҳудудий кесим юкланган ҳудудлар",
    factLoadedBasis: "жами 14 ҳудуд",
    factLoadedTarget: "мақсад 14 / 14",
    factWorst: "Энг юқори бўшлик даражаси",
    factWorstBasis: (region: string, vacant: string) =>
      `${region} — ${vacant} бўш ўрин`,
    factWorstBench: (rate: string) => `республика ${rate}`,
    whereTitle: "Қаерда — бўшлик даражаси, энг юқоридан",
    whereHint: "Чизғич — банд иш ўринлари; фоиз — бўш улуши",
    mapMetric: "Бўшлик даражаси, %",
    rankCount: (vacant: string) => `${vacant} бўш ўрин`,
    noRegions: (vacant: string) =>
      `Ҳудудлар кесими ҳали юкланмаган: ${vacant} бўш иш ўрнининг қайси ҳудудда экани кўрсатилмайди.`,
    noRegionsAction: "Ҳудудий кесимни юклаш",
    tableTitle: "Ҳудудлар бўйича иш ўринлари ва бўшлик",
    tableCaption: "Ҳудудлар бўйича иш ўринлари, банд ва бўш ўринлар",
    col: {
      region: "Ҳудуд",
      posts: "Иш ўринлари",
      occupied: "Банд",
      vacant: "Бўш",
      rate: "Бўшлик даражаси",
      accepted: "Ишга қабул қилинган",
      dismissed: "Ишдан бўшаган",
    },
    colHint: {
      // The denominator is the whole establishment, not the occupied part: a
      // rate over occupied posts would read high and mean the opposite.
      rate: "бўш ўринлар ÷ иш ўринлари",
      accepted: "АРГОСга дастлабки киритиш ҳам шу устунда",
      dismissed: "ҳисобот даври манбада кўрсатилмаган",
    },
    search: "Ҳудуд номи бўйича қидириш… (мас. Сирдарё)",
    sheet: "Бўш иш ўринлари",
    srcMethod: (date: string) =>
      `Манба: АРГОС расмий статистикаси, ${date} ҳолатига. Бўшлик даражаси = бўш ўринлар ÷ иш ўринлари, банд ўринларга эмас.`,
    srcUnit:
      "Иш ўрни — бутун сон. Бу «Штат ва кадрлар» саҳифасидаги каср штат бирлигидан бошқа ўлчов.",
    srcReconcile: (diff: string) =>
      `Ҳудудлар йиғиндиси республика қаторидан ${diff} иш ўрнига фарқ қилади.`,
    limitPopulation:
      "Аҳоли сони йўқ — 10 000 аҳолига норма ҳисобланмайди, «етарлими» саволига жавоб берилмайди.",
    limitAccepted:
      "«Ишга қабул» сони АРГОСга дастлабки киритишни ҳам ўз ичига олади; уни ишга олиш кўрсаткичи сифатида ўқиб бўлмайди.",
    limitPeriod:
      "Ҳисобот даври манбада кўрсатилмаган: қабул ва бўшаган сонлари қайси ойларни қамраганини айтолмаймиз.",
    limitSpecialty:
      "Бўш ўрин мутахассислик кесимида берилмайди — қайси лавозим бўшлиги бу маълумотдан кўринмайди.",
    orderNoRegions: (vacant: string) =>
      `Республика бўйича ${vacant} бўш иш ўрни қайд этилган, ҳудудий тақсимоти юкланмаган. Ҳудудий кесим АРГОСдан юклансин.`,
    orderWorst: (
      r1: string,
      v1: string,
      r2: string,
      v2: string,
      r3: string,
      v3: string,
    ) =>
      `Бўшлик даражаси энг юқори учта ҳудуд — ${r1} (${v1} бўш ўрин), ${r2} (${v2}), ${r3} (${v3}) — тўлдириш режасини топширсин.`,
    orderNoDeadline:
      "Бўш иш ўринлари бўйича ҳужжатлаштирилган муддат йўқ; кўрсаткич 0 га интилиши керак.",
    linkPension: "Кадрлар алмашинуви",
    linkPensionHint: (n: string) => `шу ҳисоботдаги ${n} нафар`,
    linkTarkib: "Штат ва кадрлар",
    linkTarkibHint: "мутахассислик ва туман кесими, 01.01.2026 ҳолатига",
    linkAdmin: "Маълумот юклаш",
    linkAdminHint: "ҳудудий CSV юкланса, харита ва рейтинг очилади",
  },

  // The largest namespace: three routes share it — /tarkib, /tarkib/[region] and
  // /tarkib/mutaxassislik — because they read one dataset and one vocabulary.
  tarkib: {
    h1: "Врач ўринларининг қанчаси эгалланган?",
    h1Region: (region: string) =>
      `${region}да врач ўринларининг қанчаси эгалланган?`,
    h1Spec: "Қайси лавозимда врач етишмовчилиги энг катта?",
    // The download date is a documented fact about the source files, not a
    // measurement, so it stays literal (manifest §3.5).
    sourceShort:
      "14 ҳудудий «Кадр» штат-таҳлил дафтари, 03.08.2026 да юклаб олинган",
    pop: (n: string) => `${n} нафар ходим`,
    backToNational: "Штат ва кадрлар",
    finding: (pct: string, shtat: string, people: string, allPct: string) =>
      `Врач штатининг ${pct} қисми ходим билан қопланган: ${shtat} ставкага ${people} нафар врач; барча тоифаларда бу кўрсаткич ${allPct}.`,
    findingUnder: (
      pct: string,
      shtat: string,
      people: string,
      allPct: string,
    ) =>
      `Врач штатининг ${pct} қисми ходим билан қопланган: ${shtat} ставкага ${people} нафар врач; барча тоифаларда бу кўрсаткич ${allPct} — у ҳам штатдан паст.`,
    regionFinding: (
      region: string,
      pct: string,
      rank: string,
      total: string,
      natPct: string,
    ) =>
      `${region}: врач штатининг ${pct} қисми қопланган — энг пастдан ${rank}/${total}-ўрин, республикада ${natPct}.`,
    regionFindingNone: (region: string, shtat: string) =>
      `${region}: врач штати ${shtat} ставка, ходим йўқ — таъминланиш ҳисобланмайди.`,
    ofStavka: (n: string) => `${n} ставкадан`,
    ruleCounts: (people: string, gap: string) =>
      `врачлар ${people} нафар · қопланмаган ${gap} ставка`,
    ruleAlt: (
      shtat: string,
      people: string,
      pct: string,
      unc: string,
      uncPct: string,
    ) =>
      `Штат ${shtat} ставка; ${people} нафар ходим билан қопланган — ${pct}; қопланмаган ${unc} ставка — ${uncPct}.`,
    ruleAltBench: (
      shtat: string,
      people: string,
      pct: string,
      unc: string,
      uncPct: string,
      bench: string,
    ) =>
      `Штат ${shtat} ставка; ${people} нафар ходим билан қопланган — ${pct}; қопланмаган ${unc} ставка — ${uncPct}. Таққослаш белгиси: ${bench}.`,
    benchRepublic: (pct: string) => `республика ўртачаси ${pct}`,
    benchRepublicShort: (pct: string) => `республика ${pct}`,
    benchNearly:
      "республикадан деярли фарқ қилмайди (±0,5 фоиз пунктидан кам)",
    benchInRepublic: (pct: string) => `республикада ${pct}`,
    factBosh: "Расман бўш ставка",
    factBoshBasis: (pct: string) => `врач штатининг ${pct}`,
    factBoshBench: (stavka: string, pct: string) =>
      `барча тоифаларда ${stavka} ставка (${pct})`,
    factHidden: "Яширин бўш ставка",
    // Two shapes of the same basis line: /tarkib prints the share in its own
    // Figure, the region page has no such slot and carries the percent inline.
    factHiddenBasis: "на банд, на бўш деб кўрсатилмаган",
    factHiddenBasisPct: (pct: string) =>
      `врач штатининг ${pct} — на банд, на бўш деб кўрсатилмаган`,
    factHiddenBench: (stavka: string) =>
      `расман эълон қилинганидан ${stavka} ставка кўп`,
    factRisk: "Врачлар: 5 йилда пенсияга",
    factRiskBasis: (pens: string, yaqin: string, total: string) =>
      `${pens} пенсия ёшида + ${yaqin} яқин (баҳо), ${total} врачдан`,
    factRiskBench: (pct: string) => `барча ходимларда ${pct}`,

    whereTitle: "Қаерда — врач таъминоти, энг пастдан",
    whereHint: "ходимлар сони ÷ штат бирликлари, 14 ҳудуд",
    listCounts: (people: string, shtat: string) =>
      `${people} нафар · ${shtat} ставка`,
    mapAria: "Ўзбекистон ҳудудлари бўйича врач таъминоти харитаси",
    tableVrachTitle: "Ҳудудлар кесими — врач ўринлари",
    captionVrach: "Ҳудудлар бўйича врач штати, врачлар сони ва таъминот",
    tableGapsTitle: "Врач етишмайдиган лавозимлар",
    captionGaps: "Етишмаётган ставка бўйича сараланган лавозимлар",
    compTitle: "Ходимлар таркиби",
    compAria:
      "Ходимлар таркиби: врачлар, ўрта ва кичик тиббиёт ходимлари, бошқалар",
    cat: {
      vrach: "Врачлар",
      orta: "Ўрта тиббиёт ходимлари",
      kichik: "Кичик тиббиёт ходимлари",
      boshqa: "Бошқа ходимлар",
      rest: "Нотиббий ва фармацевтика ходимлари",
    },
    bandsYosh: "Ёш гуруҳлари",
    bandsStaj: "Иш стажи",
    bandsToifa: "Малака тоифаси",
    yosh: ["30 ёшгача", "30–39 ёш", "40–49 ёш", "50–59 ёш", "60 ёш ва катта"],
    staj: ["0–4 йил", "5–9 йил", "10–19 йил", "20 йилдан юқори"],
    toifa: ["Олий тоифа", "1 ва 2-тоифа", "Тоифасиз"],
    tableAllTitle: "Ҳудудлар кесими — барча ходимлар",
    captionAll: "Ҳудудлар бўйича штат, ходимлар, бўшлик ва йиллик оқим",
    order: (list: string, under: string, total: string) =>
      `Врач таъминоти энг паст учта ҳудуд — ${list} — врач ўринлари бўйича режа топширсин. ${total} тумандан ${under} таси 70% дан паст.`,
    exportVrachLabel: "Врач кесимини Excel файлга юклаш",

    col: {
      region: "Ҳудуд",
      district: "Туман (шаҳар)",
      lavozim: "Лавозим",
      cat: "Тоифа",
      shtat: "Штат",
      vrachShtat: "Врач штати",
      people: "Ходимлар",
      vrachPeople: "Врачлар",
      taminl: "Таъминланиш",
      vrachTaminl: "Врач таъминоти",
      bosh: "Расман бўш",
      boshRate: "Бўшлик даражаси",
      hidden: "Яширин бўш ставка",
      gap: "Етишмаётган ставка",
      pens: "Пенсия ёшида",
      risk5: "5 йилда пенсияга",
      vrachRisk5: "Врачлар: 5 йилда пенсияга",
      perPerson: "1 ходимга ўртача ставка",
      dekret: "Декрет таътилида",
      net: "Соф йиллик оқим",
      under70: "70% дан паст туманлар",
      indicator: "Кўрсаткич",
      count: "Сони",
      share: "Ходимлардан улуши",
    },
    // Column definitions, printed on the header `title`. Each one is the formula,
    // because the same word means different things in the source workbook.
    hint: {
      taminl: "ходимлар ÷ штат бирликлари",
      vrachTaminl: "врачлар ÷ врач штат бирликлари",
      hidden: "штат − ходимлар − расман бўш",
      risk5: "пенсия ёшида + пенсияга яқин (баҳо) ÷ ходимлар",
      under70: "шу ҳудуддаги туманлардан нечтаси 70% дан паст",
      perPerson: "банд ставка ÷ ходимлар сони",
      boshRate: "расман бўш ÷ штат бирликлари",
      net: "қабул қилинган − ишдан бўшаган",
      gap: "штат бирликлари − ходимлар сони",
    },
    note: {
      recalc:
        "Таъминланиш = ходимлар ÷ штат бирликлари. Манба дафтардаги шу номли устун банд ставкага бўлгани учун кўрсаткич қайта ҳисобланган.",
      hidden:
        "Яширин бўш ставка = штат − ходимлар − расман бўш: на банд, на бўш деб кўрсатилмаган ставкалар.",
      koefNat:
        "«1 ходимга ўртача ставка» республика лавозим қаторларида ҳисобланмаган, шу боис бу жадвалда бу устун йўқ.",
      tashkentFlow: (n: string) =>
        `Тошкент шаҳрида қабул ва бўшаган сони бир хил — ${n} нафар; соф оқим 0 деб ўқилмасин.`,
      dekretInside: (n: string) =>
        `Декрет таътилидаги ${n} нафар ходим ҳар бир таъминланиш кўрсаткичи ичида ҳисобга олинган.`,
      districtPct:
        "Туман бўйича таъминланиш манбада тайёр фоиз сифатида берилган; ставкадаги етишмовчилик туман даражасида ҳисобланмайди.",
    },
    // Numbered, not named: all four are rendered as one list in band order and
    // nothing else points at an individual member.
    limits: {
      "1":
        "Аҳоли сони йўқ — 10 000 аҳолига норма ҳисобланмайди; бу маълумот «етарлими» саволига жавоб бермайди.",
      "2":
        "«Пенсияга яқин» — баҳо: 50–59 ёш гуруҳининг ярми, туғилган сана бўйича эмас (эркак 60 / аёл 55).",
      "3": (date: string) =>
        `Маълумот ${date} ҳолатига — сайтдаги энг эски тўплам; уни фақат янги деплой билан янгилаш мумкин.`,
      "4":
        "Декрет таътилидагилар ходимлар сони ичида: иш жойида эмас, лекин таъминланиш кўрсаткичига киради.",
    },
    unit: {
      people: "нафар",
      stavka: "ставка",
    },
    sheet: {
      vrach: "Врач ўринлари",
      umumiy: "Барча ходимлар",
      tumanlar: "Туманлар кесими",
    },
    lessThanTenth: "0,1% дан кам",

    districtsTitle: "Қаерда — туманлар, врач таъминоти бўйича энг пастдан",
    districtsHint:
      "манба дафтардан тайёр фоиз; ставкадаги етишмовчилик берилмаган",
    captionDistricts: (region: string) =>
      `${region} туманлари: штат, ходимлар, таъминланиш ва пенсия юки`,
    catsTitle: "Тоифалар кесими",
    captionCats:
      "Ходимлар тоифалари бўйича штат, бўшлик, таъминланиш ва декрет",
    regionGapsTitle: "Врач етишмайдиган лавозимлар",
    captionRegionGaps:
      "Ушбу ҳудудда етишмаётган ставка бўйича сараланган лавозимлар",
    movementTitle: "Йиллик ҳаракат, жинс ва илмий даража",
    captionMovement: (total: string) =>
      `Кўрсаткичлар ва уларнинг ${total} нафар ходимдан улуши`,
    mv: {
      qabul: "Ишга қабул қилинган",
      boshagan: "Ишдан бўшаган",
      net: "Соф йиллик оқим",
      dekret: "Декрет таътилида",
      ayol: "Аёллар",
      erkak: "Эркаклар",
      fan: "Илмий даражали",
    },
    regionOrder: (
      region: string,
      under: string,
      total: string,
      list: string,
    ) =>
      `${region}нинг ${total} туманидан ${under} таси врач таъминоти бўйича 70% дан паст: ${list}.`,
    regionOrderNone: (total: string) =>
      `Барча ${total} туманда врач таъминоти 70% дан юқори.`,
    regionOrderSpec: (
      name: string,
      shtat: string,
      people: string,
      pct: string,
    ) => `Энг танқис лавозим — ${name}: ${shtat} ставкага ${people} нафар (${pct}).`,
    exportDistrictsLabel: "Туманлар кесимини Excel файлга юклаш",
    allRegions: "Барча ҳудудлар",
    allRegionsHint: "14 ҳудуд, врач таъминоти бўйича рейтинг",

    spec: {
      pop: (n: string, regions: string) => `${n} лавозим · ${regions} ҳудуд`,
      pickTitle: "Лавозим танланг",
      search: "Лавозим номи бўйича қидириш… (мас. кардиолог)",
      all: "Барчаси",
      grp: {
        vrach: "Врачлар",
        orta: "Ўрта тиббиёт",
        kichik: "Кичик тиббиёт",
        boshqa: "Бошқа",
        notibbiy: "Олий маълумотли нотиббий",
        farm: "Провизор ва фармацевт",
      },
      count: (n: string) => `${n} лавозим`,
      sortedByGap: "етишмаётган ставка бўйича сараланган",
      empty: "Мос лавозим топилмади",
      clearFilter: "Барча лавозимларни кўрсатиш",
      finding: (
        name: string,
        pct: string,
        shtat: string,
        people: string,
        gap: string,
      ) =>
        `${name}: штатнинг ${pct} қисми қопланган — ${shtat} ставкага ${people} нафар ходим, ${gap} ставка етишмайди.`,
      findingFull: (
        name: string,
        pct: string,
        shtat: string,
        people: string,
      ) =>
        `${name}: штатнинг ${pct} қисми қопланган — ${shtat} ставкага ${people} нафар ходим; етишмовчилик йўқ.`,
      findingNone: (name: string, shtat: string) =>
        `${name}: ${shtat} ставка тасдиқланган, ходим йўқ.`,
      // «ходимлар», not «врачлар»: this page selects one lavozim, which may sit
      // in any staff group, so the doctor word would be false half the time.
      ruleCounts: (people: string, gap: string) =>
        `ходимлар ${people} нафар · қопланмаган ${gap} ставка`,
      benchGroupShort: (group: string, pct: string) => `${group} бўйича ${pct}`,
      benchGroup: (group: string, pct: string) =>
        `${group} бўйича таъминланиш ${pct}`,
      factBoshBasis: (pct: string) => `штатнинг ${pct}`,
      factBoshBench: (pct: string, gap: string) =>
        `етишмаётган ${gap} ставканинг ${pct}и`,
      factKoefBasis: (band: string, people: string) =>
        `банд ставка ÷ ходим — ${band} ÷ ${people}`,
      benchKoef: (group: string, ratio: string) => `${group} бўйича ${ratio}`,
      factRisk: "5 йилда пенсияга",
      factRiskBasis: (pens: string, yaqin: string, total: string) =>
        `${pens} пенсия ёшида + ${yaqin} яқин (баҳо), ${total} ходимдан`,
      benchRisk: (group: string, pct: string) => `${group} бўйича ${pct}`,
      whereTitle: (name: string) => `Қаерда — ${name}, ҳудудлар, энг пастдан`,
      whereHint: "ходимлар ÷ штат бирликлари; шкала /tarkib билан бир хил",
      mapAria: (name: string) => `${name} бўйича ҳудудлар таъминоти харитаси`,
      tableTitle: "Ҳудудлар кесими",
      captionRegions: (name: string) =>
        `${name} бўйича 14 ҳудуд: штат, ходимлар, таъминланиш ва етишмовчилик`,
      brokenNote:
        "«—» — бу лавозимнинг айрим ҳудудлардаги манба қатори текширувдан ўтмади; пенсия ва декрет сони кўрсатилмади. Штат ва ходим сони ишончли.",
      brokenShort: "манба қатори текширувдан ўтмади",
      distTitle: "Туманлар кесими",
      distServer:
        "Туман кесимини кўриш учун юқоридаги рўйхатдан ёки харитадан ҳудудни танланг.",
      distRegionLink: "Ҳудуд саҳифасига ўтиш",
      distLoading: "Туманлар юкланмоқда…",
      distEmpty: "Бу ҳудудда ушбу лавозим бўйича штат киритилмаган",
      distError: "Туманлар маълумотини юклаб бўлмади",
      captionDistricts: (region: string, name: string) =>
        `${region} туманлари, ${name} бўйича`,
      order: (name: string, gap: string, list: string) =>
        `${name} бўйича ${gap} ставка етишмайди; энг паст учта ҳудуд — ${list} — тайёрлов ва ишга қабул режасини топширсин.`,
      orderFull: (name: string, list: string) =>
        `${name} бўйича штат тўлиқ қопланган; ҳудудлар орасидаги фарқ: ${list}.`,
      exportLabel: "Ҳудудлар кесимини Excel файлга юклаш",
      sheet: "Лавозим кесими",
      navBtn: "Лавозимлар кесими",
      navHint: "ҳар бир лавозим бўйича таъминланиш ва етишмаётган ставка",
      allLavozims: "Барча лавозимлар",
      allLavozimsHint: "танланган лавозим тозаланади",
    },
  },

  admin: {
    h1: "Янги ҳисоботни юклаш",
    subtitle: "HRM ARGOS берган файлни юкланг — дашборд шу заҳоти янгиланади.",
    password: "Админ пароли",
    passwordPh: "Паролни киритинг",
    passwordNote: "Парол учала маълумот тўпламига бирдай.",
    liveLine: (date: string, uploaded: string) =>
      `Ҳозир дашбордда: ${date} · юкланган ${uploaded}`,
    // Names what the dashboard is showing instead, and uses the same two words
    // as the ui.seed badge — «захира нусха» — so the two never look unrelated.
    liveNone: "Ҳали ҳеч нарса юкланмаган — дашборд захира нусхани кўрсатмоқда.",
    connSection: "Уланиш ҳисоботи (.xlsx)",
    hisobotFile: "HRM ARGOS ҳисоботи (.xlsx)",
    hisobotHint: "«Маълумотлар» ва «Ҳисобот» варақлари бор файл",
    registryFile: "Реестр файли (.xlsx) — ихтиёрий",
    registryHint: "Раҳбар/телефон/манзил билан бойитиш учун (кам ўзгаради)",
    compSection: "Маълумот тўлдирилиши (кунлик CSV)",
    compSubtitle:
      "hrm.argos.uz дан олинган кунлик тўлдирилиш CSV файлини юкланг.",
    compFile: "Тўлдирилиш CSV файли",
    compHint:
      "Файл номидаги сана ҳисобот санаси бўлади: HRM_tuldirilish_2026-07-24.csv",
    compAvg: "Ўртача",
    compOrgs: "Ташкилотлар",
    compZero: "Ҳеч нарса киритмаган",
    compBelow50: "50% дан паст",
    compPublish: "Тўлдирилиш дашбордини янгилаш",
    compHistory: "Юкланган кунлар",
    penSection: "Кадрлар ва пенсия ёши (CSV)",
    penSubtitle: "АРГОС расмий статистикасидан олинган кадрлар CSV файлини юкланг.",
    penFile: "Пенсия ёши CSV файли",
    penHint:
      "Файл номидаги сана ҳисобот санаси бўлади: HRM_kadrlar_2026-08-06.csv",
    penTotal: "Жами ходимлар",
    penWorking: "Пенсия ёшида",
    penReaching: "Шу йили етади",
    penRegions: "Ҳудудлар",
    penPublish: "Пенсия дашбордини янгилаш",
    pickFile: "Файлни танланг",
    parsing: "Файл ўқилмоқда…",
    preview: "Юклашдан олдин текшириш",
    validated: "Текширилди",
    mismatch:
      "Файлдаги йиғинди ҳисобланган йиғиндига мос эмас — юклаш мумкин, лекин фарқни текширинг.",
    expectedGot: (expected: string, got: string) =>
      `Файлда ${expected}, ҳисобланди ${got}.`,
    warningsTitle: "Файлдан топилган изоҳлар",
    publish: "Дашбордни янгилаш",
    publishing: "Юкланмоқда…",
    success: "Муваффақиятли янгиланди",
    successHint: "Дашборд энг сўнгги маълумотни кўрсатмоқда.",
    goDashboard: "Дашбордга ўтиш",
    again: "Яна юклаш",
    history: "Юкланган ҳисоботлар",
    penHistory: "Юкланган ҳисоботлар",
    records: (n: string) => `Ташкилотлар: ${n}`,
    picked: (date: string, n: string) => `${date} · ташкилотлар: ${n}`,
    pickedRegions: (date: string, n: string) => `${date} · ҳудудлар: ${n}`,
    colDate: "Ҳисобот санаси",
    colUploaded: "Юкланган вақти",
    colFigure: "Кўрсаткич",
    // Three parse errors, not one: each console accepts a different file from a
    // different source, and the fix is naming that source.
    errParse:
      "Файлни ўқиб бўлмади. HRM ARGOS форматидаги .xlsx файл эканига ишонч ҳосил қилинг.",
    compErrParse:
      "CSV файлни ўқиб бўлмади. hrm.argos.uz дан олинган .csv файл эканига ишонч ҳосил қилинг.",
    penErrParse:
      "CSV файлни ўқиб бўлмади. АРГОС расмий статистикасидан олинган .csv файл эканига ишонч ҳосил қилинг.",
    errAuth: "Парол қабул қилинмади. Қайта киритинг.",
    errNoStore: "Сақлаш хизмати уланмаган. Тизим маъмурига мурожаат қилинг.",
    errGeneric: "Юклаб бўлмади. Бир оздан сўнг қайта уриниб кўринг.",
  },
};
