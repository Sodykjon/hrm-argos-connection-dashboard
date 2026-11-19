import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  compute,
  decide,
  indexTree,
  treeFingerprint,
  validTree,
  type BaseFile,
  type TreeRow,
} from "../lib/argos-live.ts";

const base = JSON.parse(
  readFileSync(new URL("../data/argos-live-base.json", import.meta.url), "utf-8"),
) as BaseFile;

// 25.09.2026 ARGOS tree (tin:billing) — a real tree, for the invariants below.
const rows: TreeRow[] = readFileSync(
  new URL("./fixtures/argos-tree-2026-09-25.txt", import.meta.url),
  "utf-8",
)
  .trim()
  .split(",")
  .map((x) => {
    const [t, b] = x.split(":");
    return [t, b === "1" ? 1 : 0];
  });
const tree = { at: "2026-09-25T11:50:00Z", rows };

// The 05.10.2026 «BARCHA_HUDUDLAR_FINAL» workbook: its status column, and the
// tree those statuses imply (in the tree with billing on unless the row says
// «daraxtda yoʻq» / «billing nofaol» / manual) — written by make-argos-base.py.
const excel = JSON.parse(
  readFileSync(new URL("./fixtures/argos-excel-expected.json", import.meta.url), "utf-8"),
) as { status: string[]; tree: TreeRow[] };
const excelTree = { at: "2026-10-05T06:00:00Z", rows: excel.tree };

test("reproduces the 05.10 workbook row by row", () => {
  const r = compute(base.orgs, excelTree, base.ignoreStir);
  assert.equal(r.orgs.length, excel.status.length);
  const diff = r.orgs
    .map((o, i) => [o, excel.status[i]] as const)
    .filter(([o, e]) => o.status !== e)
    .map(([o, e]) => `${o.region} | ${o.district} | ${o.name} | ${o.stir} | ${o.status} ≠ ${e}`);
  assert.deepEqual(diff, []);
});

test("national totals: workbook v6 + 16.10 additions − 22.10 removals and addition − 23.10 removal − 28.10 changes − 29.10 Asaka double (3 873 / 3 498 / 282 / 93)", () => {
  // FINAL 3 874 / 3 718 / 55 / 101 − 6 rows removed on 29.09 (5 ulanmagan, 1 ochirilgan) − 3
  // mountain-village hospitals without internet = 3 718 / 50 / 97; v2 (05.10 ARGOS tree): 110 rows
  // got their own STIR → 3 726 / 39 / 100; v3 (user's review): 7 more STIRs (Xiva 1–2 OP read
  // connected) and 45 tree orgs added (31 billing on, 14 off) → 3 910 / 3 758 / 39 / 113; the
  // doubled Ketenler OShP row deleted (user) → 3 909 / 3 757 / 39 / 113; 12 blank rows (no name,
  // no STIR) under Yashnobod deleted (user) → 3 897 / 3 757 / 39 / 101; v4 (09.10 tree): 72 rows got
  // their own STIR, statuses unchanged; v5 (user, 09.10): the 254 units of 49 district associations
  // still filed under the association's STIR must connect under their own → «ulanmagan», STIR
  // cleared (251 were ulangan, 3 ochirilgan) → 3 897 / 3 506 / 293 / 98; v6 (09.10): STIRs shifted by
  // a row put back by the ARGOS tree (Oqqo'rg'on, Shahrisabz, Bandixon, Bo'ka, Yangiyo'l, So'x) — two
  // cleared KTMPs and two rows whose STIR was missing come out connected, three rows whose STIR was
  // another unit's (no own STIR in ARGOS) go «ulanmagan», a doubled Oqqo'rg'on OShP row is deleted
  // → 3 896 / 3 506 / 292 / 98. 16.10: six units ARGOS has and the workbook lacks added on HRISD's
  // word (overrides «add»), absent from the workbook's tree → 3 902 / 3 506 / 298 / 98. 22.10 (user):
  // Namangan city's closed repair service (ulanmagan) and a Russian-named double of its 5th family
  // polyclinic (ochirilgan) removed, and Urgut district hospital No. 1 (ochirilgan; HRISD)
  // → 3 899 / 3 506 / 297 / 96; Denov district health department added (HRISD), absent from the
  // workbook's tree → 3 900 / 3 506 / 298 / 96. 23.10 (user): Namangan region's closed «Бешкапа»
  // children's rheumatology hospital (ochirilgan) removed → 3 899 / 3 506 / 298 / 95. 28.10 (user):
  // seven Andijon units take their own STIR from their Russian-named doubles (ulangan), which are
  // removed — the STIRs are not in the workbook's tree, so the seven count ulanmagan here; six Jizzax
  // rows removed (one ulangan, three ulanmagan, two ochirilgan) → 3 886 / 3 498 / 295 / 93; 28.10 (b):
  // twelve Farg'ona rows removed (Quvasoy 2, Beshariq 10 — all ulanmagan), Chiroqchi 60-sonli OP's STIR
  // corrected (not in the workbook's tree) → 3 874 / 3 498 / 283 / 93; 29.10: Asaka district health
  // department's old row (ulanmagan) removed, the ARGOS one renamed → 3 873 / 3 498 / 282 / 93; 16.11:
  // Qashqadaryo regional psychiatric hospital (ochirilgan) removed — now a branch of the dispensary;
  // 17.11: Shahrisabz city polyclinic (ulanmagan, no STIR) removed — inside the city's association;
  // Xonqa Katta jirmiz OShP (ulanmagan, no STIR) and Ohangaron city medical association (ochirilgan)
  // removed on request; 18.11: Farg'ona special medical supply base (ochirilgan) and Yangiyo'l district
  // dental polyclinic (ulanmagan, liquidated) removed; Tashkent Medical Academy and the Tashkent region
  // TB dispensary (both ulanmagan) removed on request.
  const { totals } = compute(base.orgs, excelTree, base.ignoreStir);
  assert.deepEqual(
    [totals.total, totals.ulangan, totals.ulanmagan, totals.ochirilgan],
    [3845, 3496, 262, 87],
  );
});

test("workbook structure: sheet order, republican systems, merged district spellings", () => {
  const { regions } = compute(base.orgs, excelTree);
  assert.deepEqual(
    regions.map((r) => r.name),
    [
      "Республика муассасалари", "Қорақалпоғистон Республикаси", "Андижон вилояти", "Бухоро вилояти",
      "Жиззах вилояти", "Қашқадарё вилояти", "Навоий вилояти", "Наманган вилояти", "Самарқанд вилояти",
      "Сурхондарё вилояти", "Сирдарё вилояти", "Тошкент вилояти", "Фарғона вилояти", "Хоразм вилояти",
      "Тошкент шаҳри",
    ],
  );
  const rep = regions[0];
  assert.equal(rep.total, 373); // 496 + 3 republican-centre branches added 05.10 + the plague centre's railway branch 16.10 + the TMA Urganch branch moved from Xorazm 29.10 + the dermatovenerology centre Xorazm branch moved from Xorazm 13.11 + Farg'ona public health institute and its clinic moved from Farg'ona 18.11 − Tashkent Medical Academy and the Tashkent region TB dispensary removed 18.11 − «Oʻzbekiston xirurgiyasi» and the state health insurance fund removed 18.11 − 124 regional branches of 12 republican centres moved to their regions 18.11 − the Paxtakoʻl and Parda Tursun TB rehabilitation centres and the Aral cardiology centre moved to Namangan / Xorazm 19.11
  assert.equal(rep.districts.length, 6); // 18.11: the specialised centres now sit among «Vazirlikka bevosita boʻysunuvchilar», their branches in the regions
  assert.equal(rep.districts[0].name, "Sanitariya-epidemiologiya qoʻmitasi tizimi");
  assert.equal(rep.districts.at(-1)?.name, "Vazirlikka bevosita boʻysunuvchilar");
  const andijon = regions.find((r) => r.name === "Андижон вилояти")!;
  assert.equal(andijon.districts[0].name, "Viloyat darajasidagi muassasalar");
  assert.equal(andijon.districts.find((d) => d.name === "Asaka tumani")?.total, 24); // 23 + «ASAKA tumani» 1 + district health dept added 05.10 − its old row (29.10)
  const all = new Set(regions.flatMap((r) => r.districts.map((d) => d.name)));
  for (const raw of ["ASAKA tumani", "Chipchiq shahri", "Yashnabod tumani", "Toylok tumani", "1-son shahri"])
    assert.ok(!all.has(raw), raw);
  const tash = regions.find((r) => r.name === "Тошкент шаҳри")!;
  assert.equal(tash.districts.find((d) => d.name === "Shahar darajasidagi muassasalar")?.total, 51); // 46 + 5 republican-centre branches (18.11)
  assert.ok(base.orgs.filter((o) => o.region === "Республика муассасалари").every((o) => o.hudud));
});

test("removed and excluded rows count nowhere, not even as «in ARGOS, not in the registry»", () => {
  const gone = [
    ...["200676926", "206838917", "202139705", "203387999"], // Qashqadaryo, removed
    ...["207200681", "207200698", "207200674"], // Qashqadaryo, no internet
    ...["202611253", "202611245", "201290315", "203317578", "206949249", "202636696"], // Namangan, Surxondaryo, Andijon
    ...["201763611", "201843930"], // Namangan city: closed repair service, double of the 5th family polyclinic (22.10)
    "203161576", // Urgut district hospital No. 1 (22.10)
    "200056201", // Namangan region «Бешкапа» children's rheumatology hospital, closed (23.10)
    ...["205179851", "206967654", "202978699", "206793183"], // Jizzax region-level rows (28.10)
    "312239880", // Asaka district health department's old row, a double (29.10)
    "206847881", // Bukhara regional children's dental centre, removed on request (29.10)
    "201602408", // Shahrisabz district hospital, part of the district medical association (29.10)
    "312213130", // Quva district central hospital, merged into the district medical association (30.10)
    "312210855", // Chortoq district central hospital, removed on request (30.10)
    "311835347", // Margʻilon city multi-profile central polyclinic, removed on request (02.11)
    "311867061", // Mirishkor district multi-profile central polyclinic, part of the district medical association (09.11)
    "200107739", // Chortoq district medical association, removed on request (10.11)
    "200666700", // Qashqadaryo regional psychiatric hospital, a dispensary branch now (16.11)
    "207335577", // Ohangaron city medical association, removed on request (17.11)
    "200147182", // Farg'ona special medical supply base, removed on request (18.11)
    "302973892", // Yangiyo'l district dental polyclinic, liquidated (18.11)
    "200845984", // Tashkent Medical Academy, removed on request (18.11)
    "202897523", // «Oʻzbekiston xirurgiyasi», a duplicate, removed on request (18.11)
    "307925869", // State health insurance fund, leaves for the Cabinet of Ministers (18.11)
  ];
  // + the old village-post STIRs that Guliston district's and Oqoltin's units left for their own (13.10)
  const retired = ["204308152", "204308169", "204308176", "204308184", "204308191", "204308224", "204308231", "204308248", "204308263", "204591516", "204591524", "204591555"];
  assert.deepEqual(base.ignoreStir, [...gone, ...retired].sort());
  assert.equal(base.removed?.length, 68);
  assert.deepEqual(
    (base.excluded ?? []).map((e) => [e.name, e.reason]),
    [
      ["Gʻelon qishloq uchastka kasalxonasi", "internet"],
      ["Sarchashma qishloq uchastka kasalxonasi", "internet"],
      ["Hisarak qishloq uchastka kasalxonasi", "internet"],
    ],
  );
  assert.ok(!base.orgs.some((o) => o.stir && gone.includes(o.stir)));
  const t = { at: tree.at, rows: [...rows, ...gone.map((g) => [g, 1] as TreeRow)] };
  const extra = new Set(compute(base.orgs, t, base.ignoreStir).extraInTree.map((e) => e.tin));
  assert.deepEqual(gone.filter((g) => extra.has(g)), []);
  // without the ignore list they would surface there
  const raw = new Set(compute(base.orgs, t).extraInTree.map((e) => e.tin));
  assert.deepEqual(gone.filter((g) => raw.has(g)), gone);
});

test("region and district sums reconcile with the national total", () => {
  const { totals, regions } = compute(base.orgs, tree);
  assert.equal(regions.length, 15);
  assert.equal(regions.reduce((s, r) => s + r.total, 0), totals.total);
  for (const r of regions) {
    if (!r.districts.length) continue;
    assert.equal(r.districts.reduce((s, d) => s + d.total, 0), r.total, r.name);
  }
});

test("same-STIR groups: 145 / 667 less the rows given their own STIR (05.10, 09.10) and the association groups cleared (09.10) → 67 / 158, village-post STIRs retired and Xovos Sharqobod OShP off the SES's STIR (13.10) → 64 / 150, Quvasoy Lashkar OShP removed (28.10) → 63 / 148, none mixed, no association left in one", () => {
  const { stirGroups } = compute(base.orgs, excelTree, base.ignoreStir);
  assert.equal(stirGroups.length, 63);
  assert.equal(stirGroups.reduce((s, g) => s + g.names.length, 0), 148);
  // a district association never shares its STIR with a unit any more (Yakkasaroy: two association
  // rows of one org, left as is)
  const assoc = (n: string) => /tibbiyot birlashmasi/i.test(n);
  assert.deepEqual(
    stirGroups.filter((g) => g.names.filter(assoc).length === 1).map((g) => g.stir),
    [],
  );
  assert.deepEqual(stirGroups.filter((g) => g.mixed).map((g) => g.stir), []);
});

// The real hrm.argos.uz trees (tin:billing), read for the registry checks of 05.10 and 09.10.2026.
const readTree = (f: string): TreeRow[] => readFileSync(new URL(f, import.meta.url), "utf-8")
  .trim()
  .split(",")
  .map((x) => {
    const [t, b] = x.split(":");
    return [t, b === "1" ? 1 : 0];
  });
const tree1005 = readTree("./fixtures/argos-tree-2026-10-05.txt");
const tree1009 = readTree("./fixtures/argos-tree-2026-10-09.txt");

test("09.10 ARGOS tree: 72 units carry their own STIR, shifted STIRs put back, 115 wait for their own (3 845 / 3 451 / 257 / 137)", () => {
  // 05.10: the 05.10 tree gave exactly the workbook's 3 757 / 39 / 101 (before those fixes 3 718 / 50 / 97).
  // 09.10: 72 polyclinics/OShPs of Karakalpakstan and Guliston city, filed under their association's STIR,
  // are active in ARGOS under their own. The same 09.10 tree on the old registry gave 3 714 / 38 / 145 —
  // Mo'ynoq's association switched billing off, its 8 units stay connected on their own STIRs.
  // Then the units still filed under their association's STIR were cleared to «ulanmagan» (user,
  // 09.10): 3 722 / 38 / 137 → 3 471 / 292 / 134; shifted STIRs put back (v6) → 3 896 / 3 471 / 291 / 134.
  // 13.10: 14 Guliston-district / Oqoltin units moved off their old village-post STIRs to their own, which
  // this older tree lacks (6) or has with billing still off (8) → 3 896 / 3 457 / 291 / 148; Sirdaryo
  // associations' letters give 49 more units a STIR counted only with billing on — three that were
  // connected through the wrong STIR (two village posts, Xovos SES) are not yet → 3 896 / 3 454 / 294 / 148.
  // 16.10: seven more units get their own STIR and six are added (HRISD), none of them in this tree
  // → 3 902 / 3 454 / 300 / 148; 22.10: two Namangan city rows removed (one ulanmagan, one ochirilgan)
  // and Urgut district hospital No. 1 (ochirilgan) → 3 899 / 3 454 / 299 / 146; Denov district health
  // department added, not in this tree → 3 900 / 3 454 / 300 / 146; 23.10: «Бешкапа» children's
  // rheumatology hospital (ochirilgan) removed → 3 899 / 3 454 / 300 / 145; 28.10: seven Andijon
  // units take their doubles' STIR (status unchanged overall), six Jizzax rows removed
  // → 3 886 / 3 453 / 290 / 143; 28.10 (b): twelve Farg'ona rows removed (all ulanmagan)
  // → 3 874 / 3 453 / 278 / 143; 29.10: Asaka health department's old row (ulanmagan) removed
  // → 3 873 / 3 453 / 277 / 143; 16.11: Qashqadaryo regional psychiatric hospital (ochirilgan) removed.
  const r = compute(base.orgs, { at: "2026-10-09T05:28:51Z", rows: tree1009 }, base.ignoreStir);
  assert.deepEqual([r.totals.total, r.totals.ulangan, r.totals.ulanmagan, r.totals.ochirilgan], [3845, 3451, 257, 137]);
  // every registry row is a named organisation; rows without a STIR are the 252 association units
  // and the 3 whose STIR was another unit's, all «ulanmagan» with the reason in the note — less the 39
  // units that turned up in ARGOS under their own STIR (13.10: Boyovut 21, Xorazm 32; not in this tree)
  // and the 46 given one by their association's letter (13.10, Sirdaryo), and 7 more found in ARGOS (16.10);
  // 28.10: 7 Andijon units take their own STIR, 2 Jizzax rows without one removed, 11 Farg'ona rows
  // without one removed; 17.11: Shahrisabz city polyclinic and Xonqa Katta jirmiz OShP removed; 18.11: the Tashkent
  // region TB dispensary removed
  assert.deepEqual(base.orgs.filter((o) => !o.name.trim()).map((o) => o.region), []);
  const cleared = base.orgs.filter((o) => !o.stir);
  assert.equal(cleared.length, 115);
  assert.deepEqual(
    cleared
      .filter((o) => o.reestr !== "ulanmagan" || !/STIR TTB bilan bir xil edi|STIR boshqa muassasaniki edi/.test(o.note ?? ""))
      .map((o) => o.name),
    [],
  );
  const seen = new Map<string, number>();
  for (const o of base.orgs) {
    const k = `${o.region}|${o.district}|${o.name.trim().toLowerCase().replace(/\s+/g, " ")}`;
    seen.set(k, (seen.get(k) ?? 0) + 1);
  }
  assert.deepEqual([...seen].filter(([, c]) => c > 1).map(([k]) => k), []);
  // the 34 the user marked «yo'q» (colleges, depots, project units…) + the Xiva college whose STIR
  // the Xiva OPs had been filed under (Guliston district's 10 new STIRs of 09.10 are all in the registry
  // since 13.10)
  assert.equal(r.extraInTree.length, 35);
  // 3 550 distinct STIRs + 116 units' own (13.10) − 12 retired village-post STIRs + 13 found in ARGOS (16.10) − 3 removed + 1 added (22.10) − 1 removed (23.10) − 4 Jizzax removed (28.10) − 1 Qashqadaryo psychiatric hospital removed (16.11) − 1 Ohangaron city association removed (17.11) − 1 Farg'ona supply base − 1 Yangiyo'l dental polyclinic − 1 Tashkent Medical Academy removed (18.11)
  assert.equal(new Set(base.orgs.map((o) => o.stir).filter(Boolean)).size, 3645);
  // every 05.10 tree org is still in the 09.10 tree
  const t9 = new Set(tree1009.map(([t]) => t));
  assert.deepEqual(tree1005.map(([t]) => t).filter((t) => !t9.has(t)), []);
});

test("decide(): each branch of the rule", () => {
  const t = indexTree([["111111111", 1], ["222222222", 0]]);
  const o = (reestr: "ulangan" | "ulanmagan" | "ochirilgan", stir: string | null, override = null as null | "ulangan" | "ulanmagan") =>
    decide({ region: "x", district: null, name: "n", stir, reestr, override }, t).status;
  assert.equal(o("ulanmagan", "111111111"), "ulangan");
  assert.equal(o("ulanmagan", "222222222"), "ulangan"); // new, billing not yet on
  assert.equal(o("ulangan", "222222222"), "ochirilgan"); // switched off
  assert.equal(o("ochirilgan", "111111111"), "ulangan");
  assert.equal(o("ulangan", "999999999"), "ochirilgan"); // gone from the tree
  assert.equal(o("ulanmagan", "999999999"), "ulanmagan");
  assert.equal(o("ochirilgan", null), "ochirilgan");
  assert.equal(o("ulangan", "222222222", "ulangan"), "ulangan"); // override wins
  // a STIR from the association's letter counts only with billing on (user, 13.10.2026)
  const w = (reestr: "ulangan" | "ulanmagan", stir: string) =>
    decide({ region: "x", district: null, name: "n", stir, reestr, override: null, awaitBilling: true }, t);
  assert.deepEqual([w("ulanmagan", "111111111").status, w("ulanmagan", "111111111").reason], ["ulangan", "billing"]);
  assert.deepEqual([w("ulanmagan", "222222222").status, w("ulanmagan", "222222222").reason], ["ulanmagan", "awaitBilling"]);
  assert.deepEqual([w("ulangan", "222222222").status, w("ulangan", "222222222").reason], ["ulanmagan", "awaitBilling"]);
  assert.deepEqual([w("ulangan", "999999999").status, w("ulangan", "999999999").reason], ["ulanmagan", "missing"]);
});

test("fingerprint ignores order, validTree rejects junk", () => {
  assert.equal(treeFingerprint([["1", 1], ["2", 0]]), treeFingerprint([["2", 0], ["1", 1]]));
  assert.notEqual(treeFingerprint([["1", 1]]), treeFingerprint([["1", 0]]));
  assert.ok(validTree(tree));
  assert.ok(!validTree({ at: "x", rows: [["abc", 1]] }));
});

test("bookmarklet source is valid JS and targets the given origin", async () => {
  const { bookmarkletSource, bookmarkletHref } = await import("../lib/argos-bookmarklet.ts");
  const src = bookmarkletSource("https://example.vercel.app");
  assert.doesNotThrow(() => new Function(src));
  assert.ok(src.includes('D="https://example.vercel.app"'));
  assert.ok(!src.includes("__ORIGIN__"));
  assert.ok(bookmarkletHref("https://x.y").startsWith("javascript:"));
});
