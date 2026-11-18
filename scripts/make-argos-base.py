"""
/argos-jonli sahifasi (va bosh sahifa) uchun bazaviy reestr ro'yxatini quradi.

Kirish:
  --excel  HRM_ARGOS_05.10.2026_BARCHA_HUDUDLAR_FINAL.xlsx  (varaqlar: «Respublika markazlari» + 14 hudud
           + «Roʻyxatdan chiqarilganlar»; boshqa varaqlar o'qilmaydi)
  --overrides scripts/argos-overrides.json
    faol / ulanmagan / faolStir — qo'lda qaror (daraxtdan ustun)
    remove  — reestrdan chiqarilgan: [varaq, nom, STIR, sabab?, sana?]; bazaga tushmaydi, STIR «ignoreStir»ga
    exclude — statistikaga kiritilmaydi (masalan, internet yo'q): «excluded»ga + «ignoreStir»ga
    stirFix — xato STIR: [varaq, nom, eski, yangi]; Excel'da eskisi tursa almashtiriladi
    rename  — yangi nom: [varaq, nom, STIR, yangi nom] (nom + STIR — Excel'dagi); eski nomi izohda qoladi
    guruh   — boshqa guruhga o'tkazish: [varaq, nom, STIR, yangi guruh] (masalan tuman → «Viloyat darajasidagi
              muassasalar»); satr o'sha guruhning oxiriga tushadi
    boysunuvi — «Boʻysunuvi»ni almashtirish: [varaq, nom, STIR, yangi qiymat]
    retiredStir — stirFix almashtirgan eski (SVP) STIR’lar: daraxtda qoladi, lekin «reestrda yo‘q» emas
    xatStir — TTB xatidagi INN: [varaq, nom, eski, yangi, xat]; satr «awaitBilling» oladi — faqat billing
              faol bo'lsa ulangan
    add — Excel'da yo'q, ARGOS'da bor bo'linma: {varaq, tuman, nom, stir, sub, hudud?, izoh}; o'z tumani
          guruhining oxiriga qo'shiladi (tuman nomi bazadagi kabi, alias'dan keyingi)
  --aliases scripts/argos-district-aliases.json — bir tumanning turlicha yozilishi → bitta guruh
Chiqish:
  data/argos-live-base.json — Excel tartibida (varaq → guruh → satr); guruh = tuman/shahar yoki
                              respublika tizimi
  (ixtiyoriy) --expected tests/fixtures/argos-excel-expected.json — Excel holatlari va shu holatlarni
              beradigan daraxt (test uchun)

Satr kaliti: nom + STIR (varaqsiz — 25.09 da 418 ta boʻlinma respublika varag'iga ko'chgan).
Reestr (17.09) holati: «17.09 dan oʻzgarish» ustunidagi «edi: …», bo'sh bo'lsa joriy holat.
"""
import argparse, json, os, re
from collections import defaultdict
import openpyxl

REPUBLIC_SHEET = "Respublika markazlari"
REGION = {
    REPUBLIC_SHEET: "Республика муассасалари",
    "Qoraqalpogʻiston": "Қорақалпоғистон Республикаси",
    "Andijon": "Андижон вилояти", "Buxoro": "Бухоро вилояти", "Jizzax": "Жиззах вилояти",
    "Qashqadaryo": "Қашқадарё вилояти", "Navoiy": "Навоий вилояти", "Namangan": "Наманган вилояти",
    "Samarqand": "Самарқанд вилояти", "Surxondaryo": "Сурхондарё вилояти", "Sirdaryo": "Сирдарё вилояти",
    "Toshkent viloyati": "Тошкент вилояти", "Fargʻona": "Фарғона вилояти", "Xorazm": "Хоразм вилояти",
    "Toshkent shahri": "Тошкент шаҳри",
}
ST = {"Ulangan (faol)": "ulangan", "Ulanmagan": "ulanmagan", "Tizimdan oʻchirilgan": "ochirilgan"}
EDI = {"ulanmagan": "ulanmagan", "ulangan": "ulangan", "oʻchirilgan": "ochirilgan"}
# Columns (1-based): №, guruh/hudud, nom, STIR, holat, shartnoma, to'lov, —, bo'ysunuvi, o'zgarish, izoh
C_NO, C_GRP, C_NAME, C_STIR, C_ST, C_CON, C_PAY, C_SUB, C_CHG, C_NOTE = 1, 2, 3, 4, 5, 6, 7, 9, 10, 11

# Izoh parts that only restate the tree-derived status — the page recomputes those live.
LIVE_NOTE = re.compile(
    r"^(ARGOS daraxtida yoʻq|Daraxtda bor, billing nofaol|Monitoring sayti|⚠ STIR takror|"
    r"STIR yoʻq — reyestr holati|Qoʻlda belgilangan \(daraxtda yoʻq\)|Togʻli hudud)"
)


def s(v):
    return str(v).strip() if v is not None else ""


def stir_of(v):
    if v is None or v == "":
        return ""
    if isinstance(v, float):
        v = int(v)
    return str(v).strip()


ap = argparse.ArgumentParser()
ap.add_argument("--excel", required=True)
ap.add_argument("--overrides", default="scripts/argos-overrides.json")
ap.add_argument("--aliases", default="scripts/argos-district-aliases.json")
ap.add_argument("--out", default="data/argos-live-base.json")
ap.add_argument("--expected")
ap.add_argument("--uz-names", default="data/argos-nomlar-uz.json")
a = ap.parse_args()

ov = json.load(open(a.overrides, encoding="utf-8"))
aliases = json.load(open(a.aliases, encoding="utf-8"))
OV_FA = {(k[1], k[2]) for k in ov["faol"]}
OV_UL = {(k[1], k[2]) for k in ov["ulanmagan"]}
OV_STIR = set(ov["faolStir"])
REMOVE = {(k[1], k[2]) for k in ov.get("remove", [])}
# optional [.., sabab, sana] — for rows removed after the workbook's own «Roʻyxatdan chiqarilganlar»
REMOVE_INFO = {(k[1], k[2]): {"reason": k[3], "date": k[4]} for k in ov.get("remove", []) if len(k) > 4}
EXCLUDE = {(k[1], k[2]): k[3] for k in ov.get("exclude", [])}
STIRFIX = {(k[1], k[2]): k[3] for k in ov.get("stirFix", [])}
RENAME = {(k[1], k[2]): k[3] for k in ov.get("rename", [])}
GURUH = {(k[1], k[2]): k[3] for k in ov.get("guruh", [])}
# optional [.., varaq, hudud] — the group sits on another sheet (e.g. the republic one)
GURUH_TO = {(k[1], k[2]): (k[4], k[5]) for k in ov.get("guruh", []) if len(k) > 5}
SUB = {(k[1], k[2]): k[3] for k in ov.get("boysunuvi", [])}
# STIRs from the district associations' letters to UZINFOCOM: [varaq, nom, eski, yangi, xat]
XATSTIR = {(k[1], k[2]): (k[3], k[4]) for k in ov.get("xatStir", [])}

wb = openpyxl.load_workbook(a.excel)

# «Roʻyxatdan chiqarilganlar»: hudud, tuman, nom, STIR, holat, sabab, izoh, sana
removed_info = {}
if "Roʻyxatdan chiqarilganlar" in wb.sheetnames:
    w = wb["Roʻyxatdan chiqarilganlar"]
    for r in w.iter_rows(min_row=5, values_only=True):
        if isinstance(r[0], int):
            removed_info[(s(r[3]), stir_of(r[4]))] = {
                "hudud": s(r[1]), "district": s(r[2]) or None,
                "reason": s(r[6]) or None, "date": s(r[8]) or None,
            }

out, expected_status, tree_billing = [], [], {}
excluded, removed, ignore, seen = [], [], set(), set()
for sn in REGION:
    w = wb[sn]
    amap = aliases.get(sn, {})
    group = None
    for r in range(10, w.max_row + 1):
        no, grp = w.cell(r, C_NO).value, s(w.cell(r, C_GRP).value)
        if no is None and grp and grp != "JAMI":
            group = grp
            continue
        if not isinstance(no, int):
            continue
        name = s(w.cell(r, C_NAME).value)
        stir = stir_of(w.cell(r, C_STIR).value)
        k = (name, stir)
        status = ST[s(w.cell(r, C_ST).value)]
        chg = s(w.cell(r, C_CHG).value)
        note = s(w.cell(r, C_NOTE).value)
        raw_group = group
        if k in GURUH:
            seen.add(k)
            raw_group = GURUH[k]
        district = amap.get(raw_group, raw_group)
        hudud = grp if sn == REPUBLIC_SHEET else None
        row_sheet = sn
        if k in GURUH_TO:
            row_sheet, hudud = GURUH_TO[k]
            district = aliases.get(row_sheet, {}).get(raw_group, raw_group)
        place = {"region": REGION[sn], "district": district, "name": name, "stir": stir or None}

        if k in REMOVE or k in removed_info:
            seen.add(k)
            if stir:
                ignore.add(stir)
            info = removed_info.get(k, REMOVE_INFO.get(k, {"reason": None, "date": "29.09.2026"}))
            removed.append({**place, "reason": info["reason"], "date": info["date"]})
            continue
        if k in EXCLUDE:
            seen.add(k)
            if stir:
                ignore.add(stir)
            excluded.append({**place, "reason": EXCLUDE[k]})
            continue
        fixed_from, xat = None, None
        if k in STIRFIX:
            seen.add(k)
            fixed_from, stir = stir, STIRFIX[k]
        elif k in XATSTIR:
            seen.add(k)
            fixed_from, (stir, xat) = stir, XATSTIR[k]
        m = re.search(r"edi: (\S+)\)", chg)
        reestr = EDI[m.group(1)] if m else status
        o = "ulanmagan" if k in OV_UL else "ulangan" if (k in OV_FA or (stir and stir in OV_STIR)) else None
        pay = w.cell(r, C_PAY).value
        keep = [p.strip() for p in note.split("·") if p.strip() and not LIVE_NOTE.match(p.strip())]
        if fixed_from is not None:
            # the workbook's «alohida STIR bor …» hint is what the fix resolved
            keep = [p for p in keep if not p.startswith("ARGOS daraxtida alohida STIR bor")]
            if xat:
                keep = [p for p in keep if not p.startswith("STIR TTB bilan bir xil edi")]
                keep.append(f"INN {xat} bo'yicha (eski: {fixed_from or 'yo‘q'}) — billing yoqilganda ulangan hisoblanadi")
            elif fixed_from != stir:
                keep.append(f"STIR ARGOS daraxti bo'yicha tuzatildi (eski: {fixed_from or 'yo‘q'})")
        if k in SUB:
            seen.add(k)
        if k in RENAME:
            seen.add(k)
            if RENAME[k] != name:
                keep.append(f"Eski nomi: {name}")
            name = RENAME[k]
        out.append({
            "region": REGION[row_sheet], "district": district, "hudud": hudud,
            "name": name, "stir": stir or None, "reestr": reestr, "override": o,
            "contract": s(w.cell(r, C_CON).value) or None,
            "pay": float(pay) if isinstance(pay, (int, float)) else None,
            "sub": SUB[k] if k in SUB else s(w.cell(r, C_SUB).value) or None,
            "note": " · ".join(keep) or None,
            "_raw": raw_group, "_sheet": row_sheet, "_renamed": k in RENAME, "_moved": k in GURUH,
            **({"awaitBilling": True} if xat else {}),
        })
        expected_status.append(status)
        # The tree that would have produced this workbook: in the tree with billing on unless the
        # row says otherwise (absent / billing off / manual / no STIR).
        if stir:
            if "Daraxtda bor, billing nofaol" in note:
                tree_billing.setdefault(stir, 0)
            elif status == "ulangan" and "daraxtda yoʻq" not in note and o is None:
                tree_billing[stir] = 1

# Units in ARGOS that the workbook lacks, added on HRISD's word: each joins the end of its district's
# group (the stable sort below keeps it there), taking the group key of a row already in it.
for x in ov.get("add", []):
    sn = x["varaq"]
    anchor = next((o for o in out if o["_sheet"] == sn and o["district"] == x["tuman"]), None)
    if anchor is None:
        raise SystemExit(f"add: {sn} › {x['tuman']} guruhi topilmadi")
    if any(o["stir"] == x["stir"] for o in out):
        raise SystemExit(f"add: {x['stir']} bazada allaqachon bor")
    out.append({
        "region": REGION[sn], "district": x["tuman"], "hudud": x.get("hudud"),
        "name": x["nom"], "stir": x["stir"], "reestr": "ulanmagan", "override": None,
        "contract": None, "pay": None, "sub": x["sub"], "note": x["izoh"],
        "_raw": anchor["_raw"], "_sheet": sn,
    })
    expected_status.append("ulanmagan")   # not in the workbook's tree: absent there

# Rows the workbook itself already moved to «Roʻyxatdan chiqarilganlar».
HUDUD = {"Qoraqalpogʻiston Respublikasi": "Qoraqalpogʻiston", "Toshkent viloyati": "Toshkent viloyati",
         "Toshkent shahri": "Toshkent shahri"}
for (name, stir), info in removed_info.items():
    if (name, stir) in seen:
        continue
    seen.add((name, stir))
    h = info["hudud"]
    sheet = HUDUD.get(h) or h.replace(" viloyati", "")
    if stir:
        ignore.add(stir)
    if (name, stir) in EXCLUDE:
        excluded.append({"region": REGION.get(sheet, h), "district": info["district"], "name": name,
                         "stir": stir or None, "reason": EXCLUDE[(name, stir)]})
        continue
    removed.append({"region": REGION.get(sheet, h), "district": info["district"], "name": name,
                    "stir": stir or None, "reason": info["reason"], "date": info["date"]})

# Group order = the workbook's, a merged group sitting where its canonical spelling sits
# (or where its first variant sits when no row uses the canonical spelling).
def group_rank(sheet_orgs):
    # a group sits where the workbook has it, not where a row moved into it came from
    own = list(dict.fromkeys(o["_raw"] for o in sheet_orgs if not o.get("_moved")))
    raw = list(dict.fromkeys(own + [o["_raw"] for o in sheet_orgs]))
    rank = {}
    for i, g in enumerate(raw):
        canon = aliases.get(sheet_orgs[0]["_sheet"], {}).get(g, g)
        rank.setdefault(canon, own.index(canon) if canon in own else i)
    return rank

ordered = []
for sn in REGION:
    rows_ = [o for o in out if o["_sheet"] == sn]
    if rows_:
        rk = group_rank(rows_)
        ordered += sorted(rows_, key=lambda o: (rk[o["district"]], o.get("_moved", False)))
idx = {id(o): i for i, o in enumerate(out)}
expected_status = [expected_status[idx[id(o)]] for o in ordered]
out = ordered
for o in out:
    del o["_raw"], o["_sheet"]
    o.pop("_moved", None)

# Names as ARGOS has them in Uzbek (Latin) — scripts/make-argos-uz-names.py. Only where the STIR is the
# row's own (one registry row per STIR) and no explicit «rename» decided otherwise; the workbook's
# name stays in «excelName» (the SES structure and old notes are filed under it).
uz_names = json.load(open(a.uz_names, encoding="utf-8"))["names"] if os.path.exists(a.uz_names) else {}
per_stir = defaultdict(int)
for o in out:
    if o["stir"]:
        per_stir[o["stir"]] += 1
renamed_uz = 0
for o in out:
    renamed = o.pop("_renamed", False)
    new = uz_names.get(o["stir"]) if o["stir"] and per_stir[o["stir"]] == 1 and not renamed else None
    if new and new != o["name"]:
        o["excelName"] = o["name"]
        o["name"] = new
        renamed_uz += 1

# Old village-post STIRs a stirFix replaced: still in the ARGOS tree, but no registry org of their own.
ignore |= set(ov.get("retiredStir", []))
# A removed row's STIR shared with a kept row stays countable.
known = {o["stir"] for o in out if o["stir"]}
ignore -= known
missing = (REMOVE | set(EXCLUDE) | set(RENAME) | set(GURUH) | set(SUB)) - seen
for k in sorted(missing):
    print("diqqat: overrides'dagi satr Excel'da yo'q (allaqachon olib tashlangan bo'lishi mumkin):", k)

json.dump({"source": os.path.splitext(os.path.basename(a.excel))[0], "orgs": out, "excluded": excluded,
           "removed": removed, "ignoreStir": sorted(ignore)},
          open(a.out, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("orgs", len(out), "overrides", sum(1 for x in out if x["override"]),
      "excluded", len(excluded), "removed", len(removed), "ignoreStir", len(ignore), "ARGOS nomi", renamed_uz)
if a.expected:
    json.dump({"status": expected_status, "tree": sorted([t, b] for t, b in tree_billing.items())},
              open(a.expected, "w", encoding="utf-8"), separators=(",", ":"))
