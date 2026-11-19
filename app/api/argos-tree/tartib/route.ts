import { orgKey } from "@/lib/argos-live";
import { BASE, SES } from "@/lib/argos-live-data";
import { groupKey, setOrder, type TartibResult } from "@/lib/tartib";
import { canSave, updateTartib } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Every group's rows, as the registry has them; the SES group's order is its structure's.
const GROUPS = new Map<string, string[]>();
for (const o of BASE.orgs) {
  if (o.district === SES.group) continue;
  const g = groupKey(o);
  const l = GROUPS.get(g);
  if (l) l.push(orgKey(o));
  else GROUPS.set(g, [orgKey(o)]);
}

// The new order of one group's rows (lib/tartib.ts) — the full list of its row keys. Anyone past
// the site gate (proxy.ts) may set it, like a note (user, 19.11.2026).
export async function POST(request: Request) {
  let body: { group?: unknown; keys?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "bad" }, { status: 400 });
  }
  const { group, keys } = body;
  if (typeof group !== "string" || !Array.isArray(keys) || !keys.every((k) => typeof k === "string"))
    return Response.json({ error: "bad" }, { status: 400 });
  if (!canSave()) return Response.json({ error: "nostore" }, { status: 501 });

  const rows = GROUPS.get(group) ?? [];
  const r = await updateTartib<TartibResult>((s) => {
    const x = setOrder(s, group, keys as string[], rows);
    return { store: x.ok ? x.store : null, out: x };
  });
  if (!r.ok) return Response.json({ error: r.error }, { status: 400 });
  return Response.json({ ok: true });
}
