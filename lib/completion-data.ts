// /toldirilish read layer: the latest completion snapshot re-filed under the registry's top-level
// groups, and its organisations placed in the registry tree when the CSV carries STIRs.

import { cache } from "react";
import { getCompletionHistory, getLatestCompletion } from "./data";
import { getLive, liveTree } from "./argos-live-data";
import { completionTree, regroup, regroupDay, type CRegion, type PlacedOrg } from "./completion-tree";
import type { CompletionManifestEntry, CompletionSnapshot } from "./types";
import { countedFigures, markNoStaff, overallOf, staffMap, withStirs } from "./completion-staff";
import { getStaff } from "./store";
import uzNames from "@/data/argos-nomlar-uz.json";

// ARGOS's Uzbek (Latin) names by STIR (scripts/make-argos-uz-names.py): the CSV carries the Russian label.
const UZ: Record<string, string> = uzNames.names;

export interface CompletionView {
  /** The figures over the orgs that count (with staff), re-filed under the registry's top-level groups. */
  snapshot: CompletionSnapshot & { orgs: PlacedOrg[] };
  /** The 17-bucket snapshot as stored, STIRs filled in (the central-apparatus card reads its bucket). */
  raw: CompletionSnapshot;
  /** Every org of the file, those without staff marked (they stay on the page, outside the figures). */
  tree: CRegion[];
  /** Organisations placed in the registry by STIR (0 without a live tree). */
  placed: number;
  /** Orgs left out of the figures for having no staff (lib/completion-staff.ts); 0 without a staff pull. */
  noStaff: number;
  /** STIRs of those orgs — the bot marks them rather than dropping them. */
  noStaffStirs: ReadonlySet<string>;
  /** When the staff pull the rule used was taken (null = no pull, nothing left out). */
  staffAt: string | null;
  /** The file's day under the rule, per the CSV's buckets — the trend's latest point. */
  day: ReturnType<typeof countedFigures>;
  isSeed: boolean;
}

export const getCompletionView = cache(async (): Promise<CompletionView> => {
  const [{ snapshot: stored, isSeed }, live, staff] = await Promise.all([getLatestCompletion(), getLive(), getStaff()]);
  const emp = isSeed ? null : staffMap(staff?.rows);
  // STIRs from the tree's labels for CSVs that carry none; ARGOS's Uzbek name for display
  const orgs = withStirs(stored.orgs, live?.tree.rows ?? []).map((o) => (o.stir && UZ[o.stir] ? { ...o, name: UZ[o.stir] } : o));
  const marked = markNoStaff(orgs, emp);
  const counted = marked.filter((o) => !o.noStaff);
  const raw: CompletionSnapshot = { ...stored, orgs };
  const regionOf = new Map<string, string>();
  for (const o of live?.result.orgs ?? []) if (o.stir && !regionOf.has(o.stir)) regionOf.set(o.stir, o.region);
  const at = (s: string) => regionOf.get(s);
  const snapshot = regroup({ ...stored, orgs: counted, overall: emp ? overallOf(counted) : stored.overall }, at);
  const all = regroup({ ...stored, orgs: marked }, at);
  const tree = completionTree(all.orgs, live ? liveTree(live.result) : undefined);
  const placed = live ? all.orgs.filter((o) => o.stir && regionOf.has(o.stir)).length : 0;
  const noStaffStirs = new Set(marked.filter((o) => o.noStaff && o.stir).map((o) => o.stir!));
  return {
    snapshot,
    raw,
    tree,
    placed,
    noStaff: marked.length - counted.length,
    noStaffStirs,
    staffAt: emp ? (staff?.at ?? null) : null,
    day: countedFigures(marked),
    isSeed,
  };
});

/**
 * The trend's days as stored, folded onto the registry's groups. The latest day is recomputed with
 * today's staff pull, so its point always equals the tiles above it.
 */
export async function getCompletionDays(): Promise<CompletionManifestEntry[]> {
  const [days, view] = await Promise.all([getCompletionHistory(), getCompletionView()]);
  return days
    .map((d) => {
      if (view.isSeed || d.date !== view.snapshot.date || !view.staffAt) return d;
      const f = view.day;
      return { ...d, overall: f.overall, regions: f.regions, rule: "xodim" as const, noStaff: f.noStaff };
    })
    .map(regroupDay);
}
