// The order of organisations inside a registry group, set on the site by dragging (user,
// 19.11.2026; docs/superpowers/specs/2026-11-19-guruh-ichida-tartib-design.md). One list of row
// keys (orgKey) per group key (`region|district`); rows a list does not name keep registry order
// after the listed ones, and keys no longer in the registry are ignored.

export interface TartibStore {
  groups: Record<string, string[]>;
}

export type TartibResult = { ok: true; store: TartibStore } | { ok: false; error: "group" | "keys" };

/** The group a row sits in — the orgKey (lib/argos-live.ts) without the name. */
export function groupKey(o: { region: string; district: string | null }): string {
  return `${o.region}|${o.district ?? ""}`;
}

/** `rows` with the ones `keys` names first, in that order, and the rest after, as they were. */
export function applyOrder<T>(rows: readonly T[], keys: readonly string[] | undefined, keyOf: (t: T) => string): T[] {
  if (!keys?.length) return [...rows];
  const at = new Map(keys.map((k, i) => [k, i]));
  return rows
    .map((t, i) => ({ t, i, p: at.get(keyOf(t)) }))
    .sort((a, b) => (a.p ?? keys.length + a.i) - (b.p ?? keys.length + b.i))
    .map((x) => x.t);
}

/** Stores `keys` as the order of `group`; they must be exactly the group's rows (`groupRows`). */
export function setOrder(
  store: TartibStore,
  group: string,
  keys: readonly string[],
  groupRows: readonly string[],
): TartibResult {
  if (groupRows.length === 0) return { ok: false, error: "group" };
  const want = new Set(groupRows);
  const got = new Set(keys);
  if (got.size !== keys.length || got.size !== want.size || keys.some((k) => !want.has(k)))
    return { ok: false, error: "keys" };
  return { ok: true, store: { groups: { ...store.groups, [group]: [...keys] } } };
}

/** A flat registry list reordered group by group: each group's rows fill that group's own slots. */
export function sortOrgs<T extends { region: string; district: string | null; name: string }>(
  orgs: readonly T[],
  groups: Record<string, string[]> | undefined,
): readonly T[] {
  if (!groups || Object.keys(groups).length === 0) return orgs;
  const byGroup = new Map<string, T[]>();
  for (const o of orgs) {
    const g = groupKey(o);
    const l = byGroup.get(g);
    if (l) l.push(o);
    else byGroup.set(g, [o]);
  }
  const queue = new Map<string, T[]>();
  for (const [g, l] of byGroup) queue.set(g, applyOrder(l, groups[g], (o) => `${g}|${o.name}`));
  return orgs.map((o) => queue.get(groupKey(o))!.shift()!);
}
