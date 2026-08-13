# «Терминал» — dizayn tizimi (redesign/terminal)

Dark analytics workstation. Oldingi «operations room» (aurora, glow, marquee,
glass) o'rniga: tinch, tekis, chiziqli — Grafana/Bloomberg darajasidagi jiddiy
tahlil vositasi. Qorong'i fon SAQLANADI — foydalanuvchi shuni afzal ko'radi.

## Nima o'chadi (butun repo bo'ylab)
- `body::before/after` aurora + grid fon, `.border-live`, `.marquee-track`,
  `.syncing`, `.glow-*`, `.text-grad*`, `shadow-band/lift` ko'tarilishlar.
- Backdrop-blur / glassmorphism. Panel = tekis surface + 1px border.
- Pseudo-live teatr: marquee tickeri o'rniga statik "oxirgi holat" chizig'i
  (ma'lumot sanasi bilan). Soat (LiveStatus) qoladi — u haqiqiy.
- `Reveal` IntersectionObserver + opacity:0 SSR — YO'Q. Kontent JSsiz ham
  ko'rinadi (skrinshot/Word-hisobot muammosi). Kirish effekti faqat CSS
  `.rise` (0.45s, sahifa yuklanishida, scrollga bog'lanmagan).
- `AnimatedNumber` serverda 0 ko'rsatishi — YO'Q: haqiqiy qiymat SSRda turadi.

## Chrome
- **Sidebar** (≥lg): chap, 232px, `--color-chrome` navy, guruhlangan nav
  (Ulanish / Kadrlar tahlili), aktiv holat = sov chap chiziq + surface fon.
  Pastida: LangSwitch, admin, logout, sana shtampi.
- Mobil (<lg): ixcham yopishqoq top-bar + gorizontal scroll nav (hozirgidek).
- Kontent: `max-w-[1280px]`, px-6, sarlavha zonasi har sahifada bir xil:
  eyebrow (bo'lim) → h1 → sana/manba satri.

## Tokenlar (globals.css @theme — yagona manba)
- paper `#0B1220` · surface `#111D31` · surface-2 `#16253D`
- chrome `#0A1626` (sidebar/topbar) · line `#23395A` · line-soft `#1A2B45`
- ink `#E8EFFA` · ink-soft `#9FB2CE` · ink-faint `#66799A`
- sov (brand=chart blue) `#3987E5` · sov-bright `#6FB0F5` (linklar uchun)
- ul `#199E70`/soft `#0E2E22` · un `#E66767`/soft `#3A1B1E`
- och `#7488A6`/soft `#1B2942` · warn/goal `#C98500`/soft `#33280F`
- radius: panel 10px, control 8px. Shadow: deyarli yo'q (borderlar ishlaydi).

## Grafika (dataviz qoidalari — MAJBURIY)
- Seriya ranglari FAQAT `lib/echarts.ts` dagi `CHART_SERIES` dan, tartib
  qat'iy: `#3987e5, #d95926, #199e70, #c98500, #d55181` (CVD-validated).
- Xarita/heatmap: `CHART_SEQ` (bir xil ko'k, to'q→och; katta qiymat=yorug').
- Status uchligi ul/un/och HAR DOIM yozuv+raqam bilan (rang yolg'iz emas).
- Barlar ingichka, radius 3px faqat data-end tomonda; segmentlar orasida 2px
  paper-rang bo'shliq; chiziqlar 2px; grid chiziqlari `line-soft`, kesik emas.
- To'g'ridan-to'g'ri yorliqlar (qiymat bar oxirida) — legendga yugurtirmaslik.
- Bitta o'q. Dual-axis TAQIQ. Raqam matni ink tokenlarda, seriya rangida emas.
- Sonlar: `.tnum` (mono, tabular). Foiz vergul bilan («74,0%»), ming ajratgich.

## Jadval (analyst-grade)
- Sarlavha: eyebrow-uslub, sticky, `surface` fon; raqam ustunlari o'ngga.
- Qator: py-2, hover `surface-2`, pastki `line-soft` chiziq; zebra YO'Q.
- Eng muhim ustun qiymati yonida mini-bar (in-cell) — jadval o'zi grafikka
  aylanadi. Yig'indi qatori tepada emas, pastda, `line` bilan ajratilgan.

## Taqiqlar
- i18n kalitlari o'zgarmaydi/qo'shilmaydi (uz.ts/ru.ts shakl qulfi).
- Yangi dependency yo'q. Data/lib mantiqqa tegilmaydi (faqat ko'rinish).
- O'ylab topilgan raqam yo'q — bo'sh holat afzal.
