# Reorder organisations within a group (drag) — design

Date: 2026-11-19
Status: awaiting approval

## Why

On «ARGOS jonli» the organisations of a group (district / republican system / «Viloyat
darajasidagi muassasalar») show in registry order, and only a script edit can change it.
After the 18.11 moves the 124 republican-centre branches and the 15 head institutions sit
at the end of their groups. HRISD wants to put the right organisation first — e.g. the head
institution at the top — themselves, on the site.

## Goals

- Reorder rows **inside one group** by dragging; the order is saved on the server and is
  the same for every viewer.
- The order holds everywhere the group is listed: the site table (incl. the «№» column),
  the Excel export, and the bot's per-region list.

## Non-goals

- Moving a row to another group or region (that changes the counts — stays a registry edit).
- Reordering regions or groups (they stay sorted by connection rate; user, 15.10.2026).
- The SES group («Sanitariya-epidemiologiya qoʻmitasi tizimi»): its order and indentation come
  from the official SES structure (boshqarma → boʻlim); it is not draggable.

## Anti-goals

- A row moving by accident while someone is only reading or typing a note.
- A new dependency for drag-and-drop.

## Approaches (user picked 1)

1. **A «Tartibni oʻzgartirish» mode** — a button turns on a ⠿ handle and ↑/↓ buttons on each
   row; drag or click to move; saved on each drop/click. Picked: no accidental moves, works on
   a phone (↑/↓), arbitrary order.
2. «Tepaga chiqarish» button only — simplest, but only decides who is first.
3. Rows always draggable — fastest, but easy to move a row by accident and it fights the note
   fields.

## Design

- **Store:** new key `argoslive:tartib` beside the notes (`lib/store.ts`, same read/write and
  serialised update queue as `updateIzohlar`). Shape:
  `{ groups: { "<region>|<district>": [orgKey, …] } }`.
- **Apply:** in `buildTree` (lib/argos-live-view.ts) — rows listed for the group come first in
  that order, the rest keep registry order after them; unknown keys are ignored. `n` is numbered
  after reordering. The Excel export uses `liveTree`, so it follows. The bot's region list
  (`regionOrgs`) applies the same order.
- **API:** `POST /api/argos-tree/tartib` `{ group, keys }` — the full new order of one group.
  Accepted only when `keys` is exactly that group's current rows (no more, no fewer); anyone past
  the site gate may write, like notes. Writes need the store (`canSave`).
- **UI (components/argos-live/LiveTree.tsx):** a «Tartibni oʻzgartirish» toggle in the toolbar.
  On: each org row of an open, non-SES group shows ⠿ (native HTML5 drag) and ↑/↓ buttons; a
  drop or click updates the table at once and saves; on error the old order comes back with a
  short message. Off while a search or status filter is active (only part of a group shows) —
  the toggle is disabled with a hint. Uzbek + Russian strings in lib/i18n.
- **Registry changes:** a new row lands at the end of its group. When a row is renamed or moved,
  its key changes; the note-migration step for registry edits also rewrites the order lists.

## Left to the builder

- Exact styling of the handle/drop indicator (follow the existing table look).
- Tests: order apply (listed first, rest after, unknown ignored), API validation, `n` numbering.
