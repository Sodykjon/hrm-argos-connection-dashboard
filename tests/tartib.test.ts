import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { compute, orgKey, type BaseFile } from "../lib/argos-live.ts";
import { buildTree, type SesStructure } from "../lib/argos-live-view.ts";
import { regionOrgs } from "../lib/bot-api.ts";
import { applyOrder, groupKey, setOrder, sortOrgs, type TartibStore } from "../lib/tartib.ts";

const id = (s: string) => s;

test("group key is the orgKey prefix, a missing district included", () => {
  assert.equal(groupKey({ region: "Андижон вилояти", district: "Asaka tumani" }), "Андижон вилояти|Asaka tumani");
  assert.equal(groupKey({ region: "Андижон вилояти", district: null }), "Андижон вилояти|");
});

test("listed rows come first in their order, the rest keep theirs, unknown keys are ignored", () => {
  assert.deepEqual(applyOrder(["a", "b", "c", "d"], ["c", "x", "a"], id), ["c", "a", "b", "d"]);
  assert.deepEqual(applyOrder(["a", "b"], undefined, id), ["a", "b"]);
  assert.deepEqual(applyOrder(["a", "b"], [], id), ["a", "b"]);
});

test("a group's order is saved only as an exact permutation of its rows", () => {
  const empty: TartibStore = { groups: {} };
  const rows = ["R|G|a", "R|G|b", "R|G|c"];
  const ok = setOrder(empty, "R|G", ["R|G|c", "R|G|a", "R|G|b"], rows);
  assert.ok(ok.ok);
  assert.deepEqual(ok.store.groups, { "R|G": ["R|G|c", "R|G|a", "R|G|b"] });
  assert.deepEqual(empty.groups, {}); // input not changed in place
  for (const bad of [["R|G|c", "R|G|a"], ["R|G|c", "R|G|a", "R|G|b", "R|G|d"], ["R|G|a", "R|G|a", "R|G|b"]]) {
    const r = setOrder(empty, "R|G", bad, rows);
    assert.deepEqual(r, { ok: false, error: "keys" });
  }
  assert.deepEqual(setOrder(empty, "R|X", [], []), { ok: false, error: "group" });
});

test("a flat list is reordered group by group, each row staying in its group's slots", () => {
  const o = (district: string, name: string) => ({ region: "R", district, name });
  const list = [o("G", "a"), o("H", "x"), o("G", "b"), o("H", "y"), o("G", "c")];
  const got = sortOrgs(list, { "R|G": ["R|G|c", "R|G|a"] }).map((x) => x.district + x.name);
  assert.deepEqual(got, ["Gc", "Hx", "Ga", "Hy", "Gb"]);
  assert.equal(sortOrgs(list, undefined), list);
});

// ---- on the real registry: the site tree, its numbering, the SES group, the bot list

const read = <T,>(p: string) => JSON.parse(readFileSync(new URL(p, import.meta.url), "utf-8")) as T;
const base = read<BaseFile>("../data/argos-live-base.json");
const ses = read<SesStructure>("../data/ses-tuzilma.json");
const result = compute(base.orgs, { at: "2026-11-19T06:00:00Z", rows: [] }, base.ignoreStir);

test("a stored order puts the chosen row first, renumbering over the group's own numbers", () => {
  const plain = buildTree(result, "Андижон вилояти", ses)[0];
  const g = plain.groups.find((x) => x.name === "Viloyat darajasidagi muassasalar")!;
  assert.equal(g.key, "Андижон вилояти|Viloyat darajasidagi muassasalar");
  assert.ok(g.sortable);
  const last = g.orgs.at(-1)!;
  const keys = [last.key, ...g.orgs.slice(0, -1).map((o) => o.key)];
  const moved = buildTree(result, "Андижон вилояти", ses, undefined, { [g.key]: keys })[0];
  const mg = moved.groups.find((x) => x.name === g.name)!;
  assert.deepEqual(mg.orgs.map((o) => o.key), keys);
  assert.deepEqual(mg.orgs.map((o) => o.n), g.orgs.map((o) => o.n)); // same numbers, new order
  // other groups of the region untouched
  const other = (t: typeof plain) => t.groups.filter((x) => x.name !== g.name).map((x) => x.orgs.map((o) => [o.n, o.key]));
  assert.deepEqual(other(moved), other(plain));
});

test("the SES group keeps its structure's order and is not sortable", () => {
  const rep = buildTree(result, "Республика муассасалари", ses)[0];
  const g = rep.groups.find((x) => x.name === ses.group)!;
  assert.equal(g.sortable, false);
  const rev = buildTree(result, "Республика муассасалари", ses, undefined, { [g.key]: g.orgs.map((o) => o.key).reverse() })[0];
  assert.deepEqual(rev.groups.find((x) => x.name === ses.group)!.orgs.map((o) => o.key), g.orgs.map((o) => o.key));
  assert.ok(rep.groups.filter((x) => x.name !== ses.group).every((x) => x.sortable));
});

test("the bot's region list follows the stored order", () => {
  const rows = result.orgs.filter((o) => o.region === "Андижон вилояти" && o.district === "Viloyat darajasidagi muassasalar");
  const keys = rows.map(orgKey).reverse();
  const list = regionOrgs(result, "andijon", undefined, null, null, { "Андижон вилояти|Viloyat darajasidagi muassasalar": keys })!;
  const names = list.filter((o) => o.tuman === "Viloyat darajasidagi muassasalar").map((o) => o.nomi);
  assert.deepEqual(names, rows.map((o) => o.name).reverse());
  assert.equal(list.length, regionOrgs(result, "andijon")!.length);
});
