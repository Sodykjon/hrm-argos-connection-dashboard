import { BASE } from "@/lib/argos-live-data";
import { resolveOwnStir } from "@/lib/argos-match";
import { getLiveTree, getStirAssign, hasStore, putStirAssign } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// A person's decision on a STIR the dashboard found in the ARGOS tree for a registry row
// (lib/argos-match.ts): «approve» keeps a waiting pairing, «reject» drops a waiting or applied one
// and never offers it again. Only a pairing the current tree gives is accepted. Same
// admin-password gate as the tree upload.
export async function POST(request: Request) {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return Response.json({ error: "nostore" }, { status: 501 });
  let body: { password?: string; key?: string; tin?: string; action?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "bad" }, { status: 400 });
  }
  if (body.password !== pw) return Response.json({ error: "auth" }, { status: 401 });
  const { key, tin, action } = body;
  if (!key || !tin || !/^\d{6,12}$/.test(tin) || (action !== "approve" && action !== "reject"))
    return Response.json({ error: "bad" }, { status: 400 });
  if (!hasStore() && process.env.NODE_ENV === "production")
    return Response.json({ error: "nostore" }, { status: 501 });

  const tree = await getLiveTree();
  if (!tree) return Response.json({ error: "tin" }, { status: 400 });
  const a = await getStirAssign();
  const own = resolveOwnStir(BASE.orgs, BASE.ignoreStir ?? [], tree.rows, a, tree.at);
  const waiting = own.pending.find((m) => m.key === key && m.tin === tin);
  const applied = own.applied.find((m) => m.key === key && m.tin === tin);

  if (action === "approve") {
    if (!waiting) return Response.json({ error: applied ? "taken" : "row" }, { status: 400 });
    // billing still off would make the row count as switched off — wait for billing instead
    if (!waiting.billing) return Response.json({ error: "billing" }, { status: 400 });
    a.items[key] = { tin, mode: "approved", at: new Date().toISOString(), label: waiting.label, from: waiting.from };
  } else {
    if (!waiting && !applied) return Response.json({ error: "row" }, { status: 400 });
    // an automatic one is held only in memory until a tree is stored: drop it from both
    if (own.assign.items[key]?.tin === tin) delete a.items[key];
    a.rejected[key] = [...new Set([...(a.rejected[key] ?? []), tin])];
  }
  await putStirAssign(a);
  return Response.json({ ok: true });
}
