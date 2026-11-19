# Reorder organisations within a group — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** HRISD drags (or ↑/↓) organisations inside a group on «ARGOS jonli»; the order is stored server-side and used by the site table, Excel export and the bot's region list.

**Architecture:** A pure module `lib/tartib.ts` (store shape, validation, apply) beside `lib/izoh.ts`; a store key `argoslive:tartib` with a serialised update queue like the notes; `buildTree` and `regionOrgs` apply it; `POST /api/argos-tree/tartib` saves one group; `LiveTree` gets an arrange mode.

**Tech Stack:** Next 16 (app router), React 19, TypeScript, node:test, Tailwind 4. No new dependency (native HTML5 drag).

**Spec:** `docs/superpowers/specs/2026-11-19-guruh-ichida-tartib-design.md`

## Global Constraints

- Group key = `${region}|${district ?? ""}` (the orgKey prefix); row key = `orgKey(o)`.
- The SES group (`SES.group`, «Sanitariya-epidemiologiya qoʻmitasi tizimi») is never reordered.
- Rows listed for a group come first in that order; rows not listed keep registry order after them; unknown keys are ignored.
- Arrange mode is unavailable while a search or status filter is active.
- UI strings in both `lib/i18n/uz.ts` (Uzbek Cyrillic) and `lib/i18n/ru.ts`.
- Writes allowed to anyone past the site gate, only when `canSave()`.

## Review Focus

- A save whose `keys` miss or add a row (stale page after a registry rebuild) → 400 `keys`, nothing stored.
- Two people saving different groups at once → both kept (serialised queue).
- Group key of a row with `district: null` → `region|` on both client and server.
- `№` after a reorder stays the same set of numbers within the region, renumbered in the new order.
- Order store missing/empty file → registry order, no error.

---

### Task 1: `lib/tartib.ts` + store key

**Files:** Create `lib/tartib.ts`, `tests/tartib.test.ts`; Modify `lib/store.ts` (key `tartib: "argoslive:tartib"`, `getTartib(): Promise<TartibStore>`, `updateTartib<T>(fn)` mirroring `updateIzohlar`).

**Interfaces — Produces:**
- `interface TartibStore { groups: Record<string, string[]> }`
- `groupKey(o: { region: string; district: string | null }): string`
- `applyOrder<T>(rows: readonly T[], keys: readonly string[] | undefined, keyOf: (t: T) => string): T[]`
- `setOrder(store, group, keys, groupRows: readonly string[]): { ok: true; store: TartibStore } | { ok: false; error: "group" | "keys" }` — `group` must have rows; `keys` must be a permutation of `groupRows`.
- `sortOrgs<T extends {region; district; name}>(orgs: readonly T[], groups: Record<string,string[]> | undefined): T[]` — reorders a flat list group by group, rows staying in their group's slots.

Tests: listed-first/rest-after/unknown-ignored; setOrder rejects missing, extra and duplicate keys and unknown group; input store not mutated; sortOrgs keeps other groups' rows in place.

### Task 2: apply in tree, Excel, bot

**Files:** Modify `lib/argos-live-view.ts` (`buildTree(..., tartib?)`; non-SES groups reordered before numbering; `TreeGroup` gains `key: string` and `sortable: boolean`), `lib/argos-live-data.ts` (`liveTree(result, onlyRegion?, izohlar?, tartib?)`; `LiveData.tartib`), `lib/bot-api.ts` (`regionOrgs(..., iz?, t?)` via `sortOrgs`), callers: `app/page.tsx`, `app/argos-jonli/page.tsx`, `app/argos-jonli/[region]/page.tsx`, `app/api/argos-tree/xlsx/route.ts`, `app/api/bot/hudud/[slug]/tashkilotlar/route.ts`.

Tests (tests/argos-live.test.ts or tartib.test.ts): a stored order puts row X first in its group with `n` renumbered over the same numbers; SES group ignores a stored order; `sortable` false for SES; bot `regionOrgs` follows the order.

### Task 3: API route

**Files:** Create `app/api/argos-tree/tartib/route.ts` — `POST { group: string, keys: string[] }`; groups computed from `BASE.orgs` once; SES group → 400 `group`; `!canSave()` → 501; else `updateTartib(setOrder(...))` → `{ ok: true }`.

### Task 4: UI arrange mode

**Files:** Modify `components/argos-live/LiveTree.tsx`, `lib/i18n/uz.ts`, `lib/i18n/ru.ts`.

- Toolbar toggle «Тартибни ўзгартириш» / «Тайёр» (ru «Изменить порядок» / «Готово»), disabled with hint while `active`.
- Local override map `gkey → orgKey[]` applied over `g.orgs` (renumber `n` over the group's own numbers); a move updates it at once, POSTs, and on failure restores the previous order and shows the error line.
- In `OrgTable` with `sortable`: rows `draggable`, ⠿ handle + ↑/↓ buttons (aria-labels) in the № cell; drop indicator line on the hovered row.

### Task 5: verify + ship

- `npm test`, `npx tsc --noEmit`, `npm run lint`; build + restart the LAN server; check on the live page that a move survives a reload; extend the registry-edit migration step (scratchpad move_izoh) to rewrite `argoslive_tartib.json` keys.
