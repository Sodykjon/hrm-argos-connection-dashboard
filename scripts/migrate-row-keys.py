"""After a registry rebuild (make-argos-base.py), carry what the site keeps per row over to the
rows' new keys: notes (argoslive_izohlar.json, lib/izoh.ts) and the order inside groups
(argoslive_tartib.json, lib/tartib.ts). A row's key is region|district|name, so a rename or a move
to another group changes it.

  python -X utf8 scripts/migrate-row-keys.py --old <base before the rebuild> [--apply]

<base before the rebuild>: e.g. `git show HEAD:data/argos-live-base.json > old.json`. Rows are matched
old → new by STIR (by name when STIR-less), only where that match is unique. Without --apply it only
prints what would move. Run it while the dashboard is stopped; each file is backed up first.
"""
import argparse
import datetime
import json
import os
import shutil

ap = argparse.ArgumentParser()
ap.add_argument("--old", required=True)
ap.add_argument("--new", default="data/argos-live-base.json")
ap.add_argument("--data", default=os.environ.get("DATA_DIR", "C:/Users/Admin/Projects/hrm-argos-dashboard-data"))
ap.add_argument("--apply", action="store_true")
a = ap.parse_args()

old = json.load(open(a.old, encoding="utf-8"))["orgs"]
new = json.load(open(a.new, encoding="utf-8"))["orgs"]
key = lambda o: f"{o['region']}|{o['district'] or ''}|{o['name']}"
group = lambda k: k.rsplit("|", 1)[0]
ident = lambda o: o["stir"] or "#" + (o.get("excelName") or o["name"])

by = {}
for o in new:
    by.setdefault(ident(o), []).append(o)
moved = {}
for o in old:
    c = by.get(ident(o), [])
    if len(c) == 1 and key(c[0]) != key(o):
        moved[key(o)] = key(c[0])
print("kaliti oʻzgargan satrlar:", len(moved))

stamp = datetime.date.today().isoformat()


def save(path, data):
    shutil.copy(path, path.replace(".json", f".backup-{stamp}.json"))
    # the store writes compact JSON (lib/store.ts writeKey)
    open(path, "w", encoding="utf-8").write(json.dumps(data, ensure_ascii=False, separators=(",", ":")))


p = os.path.join(a.data, "argoslive_izohlar.json")
if os.path.exists(p):
    iz = json.load(open(p, encoding="utf-8"))
    items = iz["items"]
    hits = [(k, nk) for k, nk in moved.items() if k in items]
    clash = [nk for _, nk in hits if nk in items]
    if clash:
        raise SystemExit(f"izoh: yangi kalitda allaqachon izoh bor: {clash[:3]}")
    print("izohlar:", len(hits))
    for k, nk in hits[:5]:
        print("  ", k[:90], "\n   →", nk[:90])
    if a.apply and hits:
        for k, nk in hits:
            items[nk] = items.pop(k)
        save(p, iz)

p = os.path.join(a.data, "argoslive_tartib.json")
if os.path.exists(p):
    t = json.load(open(p, encoding="utf-8"))
    changed = 0
    groups = {}
    for g, keys in t["groups"].items():
        # a renamed row keeps its place; a row moved to another group leaves this list
        # (it joins the end of its new group, as a new row does)
        nk = [moved.get(k, k) for k in keys]
        kept = [k for k in nk if group(k) == g]
        changed += kept != keys
        if kept:
            groups[g] = kept
    print("tartib roʻyxatlari oʻzgaradi:", changed)
    if a.apply and changed:
        save(p, {"groups": groups})

if not a.apply:
    print("(sinov: --apply bilan yoziladi)")
