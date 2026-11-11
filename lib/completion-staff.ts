// Completion counts only organisations that have staff (user, 11.11.2026): a polyclinic whose
// employees are still on the district association's (TTB) books shows 0% only because it has no one
// to fill in. Such an org stays on the page, marked «no staff», and joins every average, 0% and
// below-50% count from the day ARGOS shows staff at it.
//
// Staff come from the bookmarklet's daily constructor pull (StaffSnapshot: STIR → employees) over
// the 14 regions' institutions; a STIR missing from it has no staff. The republican buckets (central
// apparatus, SES committee, republican centres) are not pulled, so they always count.
//
// Pure module: no `@/` imports, so node --test can load it directly.

import type {
  CompletionManifestEntry,
  CompletionOrg,
  CompletionOverall,
  CompletionRegionStat,
  CompletionSnapshot,
} from "./types.ts";

export const STAFF_RULE_FROM = "2026-11-11";

const REPUBLICAN_BUCKETS = new Set(["Марказий аппарат", "Санитар-эпидемиология қўмитаси", "Республика марказлари"]);

export type StaffOrg = CompletionOrg & { noStaff?: true };

/** STIR → employees (summed over nodes sharing a STIR); null when there is no pull at all. */
export function staffMap(rows: readonly (readonly [string, number])[] | null | undefined): Map<string, number> | null {
  if (!rows) return null;
  const m = new Map<string, number>();
  for (const [tin, n] of rows) m.set(tin, (m.get(tin) ?? 0) + n);
  return m;
}

/**
 * CSVs before 15.10.2026 carry no STIR. Their org names are the very `label` of the ARGOS tree node,
 * so a label that is unique in the tree gives the STIR; anything ambiguous stays without.
 */
export function withStirs<T extends CompletionOrg>(orgs: readonly T[], treeRows: readonly (readonly [string, number, string?, ...unknown[]])[]): T[] {
  const byLabel = new Map<string, string | null>();
  for (const [tin, , label] of treeRows) {
    const l = (label ?? "").trim();
    if (l) byLabel.set(l, byLabel.has(l) ? null : tin);
  }
  return orgs.map((o) => {
    if (o.stir) return o;
    const stir = byLabel.get(o.name.trim());
    return stir ? { ...o, stir } : o;
  });
}

/** Marks the regional orgs the staff pull has no employees for (nothing is marked without a pull). */
export function markNoStaff<T extends CompletionOrg>(orgs: readonly T[], staff: Map<string, number> | null): (T & { noStaff?: true })[] {
  // a stored flag is never trusted: today's pull decides
  const bare = orgs.map((o) => {
    if (!("noStaff" in o)) return o;
    const { noStaff: _, ...rest } = o as T & { noStaff?: true };
    return rest as T;
  });
  if (!staff) return bare;
  return bare.map((o) =>
    o.stir && !REPUBLICAN_BUCKETS.has(o.region) && !((staff.get(o.stir) ?? 0) > 0) ? { ...o, noStaff: true as const } : o,
  );
}

export function statOf(name: string, list: readonly { completion: number }[]): CompletionRegionStat {
  return { name, ...overallOf(list) };
}

export function overallOf(list: readonly { completion: number }[]): CompletionOverall {
  return {
    orgCount: list.length,
    avg: list.length ? list.reduce((s, o) => s + o.completion, 0) / list.length : 0,
    zeroCount: list.filter((o) => o.completion === 0).length,
    below50: list.filter((o) => o.completion < 0.5).length,
  };
}

/**
 * The snapshot's figures over the orgs that count (marked ones left out), per the CSV's own buckets —
 * what a manifest day stores. `noStaff` = how many were left out.
 */
export function countedFigures(orgs: readonly StaffOrg[]): { overall: CompletionOverall; regions: CompletionRegionStat[]; noStaff: number } {
  const counted = orgs.filter((o) => !o.noStaff);
  const by = new Map<string, StaffOrg[]>();
  for (const o of counted) by.set(o.region, [...(by.get(o.region) ?? []), o]);
  return {
    overall: overallOf(counted),
    regions: [...by].map(([n, l]) => statOf(n, l)).sort((a, b) => a.avg - b.avg),
    noStaff: orgs.length - counted.length,
  };
}

/** The snapshot as it is published from today on: STIRs filled in, figures over the orgs with staff. */
export function applyStaffRule(
  snap: CompletionSnapshot,
  treeRows: readonly (readonly [string, number, string?, ...unknown[]])[],
  staff: Map<string, number> | null,
): { snapshot: CompletionSnapshot; noStaff: number; rule: boolean } {
  const withStir = withStirs(snap.orgs, treeRows);
  if (!staff) return { snapshot: { ...snap, orgs: withStir }, noStaff: 0, rule: false };
  const f = countedFigures(markNoStaff(withStir, staff));
  // orgs are stored unmarked (with their STIRs): the read layer marks them against the day's pull
  return { snapshot: { ...snap, orgs: withStir, overall: f.overall, regions: f.regions }, noStaff: f.noStaff, rule: true };
}

/** A manifest day carries the rule when it was published (or recomputed) under it. */
export function isStaffRuleDay(e: Pick<CompletionManifestEntry, "rule">): boolean {
  return e.rule === "xodim";
}
