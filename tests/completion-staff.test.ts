import test from "node:test";
import assert from "node:assert/strict";
import { applyStaffRule, markNoStaff, staffMap, withStirs } from "../lib/completion-staff.ts";
import { completionTree, node, regroup } from "../lib/completion-tree.ts";
import type { CompletionSnapshot } from "../lib/types.ts";

// Synthetic: names, STIRs and figures are made up for the test.
const snap = (): CompletionSnapshot => ({
  date: "2026-11-11",
  uploadedAt: "2026-11-11T06:00:00Z",
  overall: { orgCount: 5, avg: 0.3, zeroCount: 3, below50: 3 },
  regions: [],
  orgs: [
    { region: "Андижон вилояти", name: "A TTB", id: "1", stir: "100000001", completion: 0.8 },
    { region: "Андижон вилояти", name: "A poliklinika", id: "2", stir: "100000002", completion: 0 },
    { region: "Андижон вилояти", name: "Ярлык Б", id: "3", completion: 0 }, // STIR from the tree label
    { region: "Республика марказлари", name: "R markaz", id: "4", stir: "100000004", completion: 0 },
    { region: "Андижон вилояти", name: "A boshqa", id: "5", stir: "100000005", completion: 0.7 },
  ],
});
const tree = [
  ["100000001", 1, "A TTB"],
  ["100000003", 1, "Ярлык Б"],
] as const;
const staff = staffMap([
  ["100000001", 120],
  ["100000005", 14],
]);

test("an org without staff is marked; republican buckets and a missing pull mark nothing", () => {
  const orgs = markNoStaff(withStirs(snap().orgs, tree), staff);
  assert.deepEqual(
    orgs.filter((o) => o.noStaff).map((o) => o.id),
    ["2", "3"], // the polyclinic and the one whose STIR came from its label; not the republican centre
  );
  assert.equal(markNoStaff(snap().orgs, null).filter((o) => o.noStaff).length, 0);
  // a stored mark is not trusted: staff appeared → counted again
  const later = markNoStaff(orgs, staffMap([["100000001", 1], ["100000002", 3], ["100000003", 1], ["100000005", 1]]));
  assert.equal(later.filter((o) => o.noStaff).length, 0);
});

test("figures count only orgs with staff; the stored orgs stay unmarked", () => {
  const r = applyStaffRule(snap(), tree, staff);
  assert.equal(r.rule, true);
  assert.equal(r.noStaff, 2);
  assert.equal(r.snapshot.overall.orgCount, 3);
  assert.equal(r.snapshot.overall.zeroCount, 1); // the republican centre
  assert.ok(Math.abs(r.snapshot.overall.avg - 0.5) < 1e-9); // (0.8 + 0 + 0.7) / 3
  assert.ok(r.snapshot.orgs.every((o) => !("noStaff" in o)));
  assert.equal(r.snapshot.orgs.find((o) => o.id === "3")?.stir, "100000003");
  // no pull: figures untouched, rule not applied
  const none = applyStaffRule(snap(), tree, null);
  assert.equal(none.rule, false);
  assert.deepEqual(none.snapshot.overall, snap().overall);
});

test("the tree shows the org without staff but leaves it out of avg, 0% and below 50%", () => {
  const marked = markNoStaff(withStirs(snap().orgs, tree), staff);
  const t = completionTree(regroup({ ...snap(), orgs: marked }).orgs);
  const all = t.flatMap((r) => r.groups.flatMap((g) => g.orgs));
  assert.equal(all.length, 5);
  const n = node(all);
  assert.equal(n.count, 5);
  assert.equal(n.noStaff, 2);
  assert.equal(n.zero, 1);
  assert.ok(Math.abs(n.avg - 0.5) < 1e-9);
});
