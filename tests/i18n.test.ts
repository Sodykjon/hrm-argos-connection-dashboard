// lib/i18n/index.ts types RU against UZ (`type Strings = typeof UZ`), so the two
// dictionaries must be structurally identical: same dotted leaf paths, same leaf
// types, same function arities. `tsc` reports that as one wall of errors; these
// tests report it one dotted key path at a time, which is what a translator can
// act on.
//
// The dictionaries are imported directly (not through lib/i18n/index.ts) with
// explicit .ts extensions, the same way tarkib.test.ts does it: node --test
// strips types but resolves no "@/" alias and adds no extensions.

import { test } from "node:test";
import assert from "node:assert/strict";
import { UZ } from "../lib/i18n/uz.ts";
import { RU } from "../lib/i18n/ru.ts";

type Leaf = { type: string; value: unknown };

/** A leaf is anything that is not a plain object: string, number, function, array. */
function isBranch(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function leafType(v: unknown): string {
  return Array.isArray(v) ? "array" : typeof v;
}

/** Flatten a dictionary into dotted path → leaf. */
function flatten(obj: unknown, prefix = "", out = new Map<string, Leaf>()) {
  for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (isBranch(value)) flatten(value, path, out);
    else out.set(path, { type: leafType(value), value });
  }
  return out;
}

const uz = flatten(UZ);
const ru = flatten(RU);

/** Cap a long list of paths so the failure message stays readable. */
function listing(paths: string[], cap = 20): string {
  const shown = paths.slice(0, cap).map((p) => `\n    ${p}`).join("");
  const rest = paths.length - cap;
  return shown + (rest > 0 ? `\n    …and ${rest} more` : "");
}

/**
 * Plausible arguments for an interpolation function. Every function-valued entry
 * in the dictionary takes pre-formatted strings or a boolean flag, so a value
 * that reads sensibly either way is the safest probe.
 */
function probeArgs(n: number): unknown[] {
  const pool = ["12", "Хоразм", "3,9 минг", "15.08.2026", "82,4%", "7"];
  return Array.from({ length: n }, (_, i) => pool[i % pool.length]);
}

test("key-set parity: both dictionaries expose the same dotted leaf paths", () => {
  const missingInRu = [...uz.keys()].filter((k) => !ru.has(k)).sort();
  const missingInUz = [...ru.keys()].filter((k) => !uz.has(k)).sort();
  const problems: string[] = [];
  if (missingInRu.length)
    problems.push(
      `${missingInRu.length} key(s) present in uz.ts but MISSING from ru.ts:${listing(missingInRu)}`,
    );
  if (missingInUz.length)
    problems.push(
      `${missingInUz.length} key(s) present in ru.ts but MISSING from uz.ts (stale — delete or rename):${listing(missingInUz)}`,
    );
  assert.equal(problems.length, 0, `\n  ${problems.join("\n  ")}\n`);
});

test("leaf-type parity: every shared key holds the same kind of value", () => {
  const mismatches: string[] = [];
  for (const [path, u] of uz) {
    const r = ru.get(path);
    if (!r) continue; // reported by the key-set test
    if (u.type === r.type) continue;
    const swap =
      (u.type === "function" && r.type === "string") ||
      (u.type === "string" && r.type === "function");
    mismatches.push(
      `${path}: uz=${u.type} ru=${r.type}` +
        (swap
          ? " — a function was flattened into a plain string (or vice versa). " +
            "The manifest turned this entry into a function so no figure is hard-coded in the text; " +
            "ru.ts must keep the same signature."
          : ""),
    );
  }
  assert.equal(
    mismatches.length,
    0,
    `\n  ${mismatches.length} leaf type mismatch(es):${listing(mismatches)}\n`,
  );
});

test("arity parity: interpolation functions take the same arguments in both files", () => {
  const mismatches: string[] = [];
  for (const [path, u] of uz) {
    const r = ru.get(path);
    if (!r || u.type !== "function" || r.type !== "function") continue;
    const un = (u.value as Function).length;
    const rn = (r.value as Function).length;
    if (un !== rn)
      mismatches.push(`${path}: uz takes ${un} arg(s), ru takes ${rn}`);
  }
  assert.equal(
    mismatches.length,
    0,
    `\n  ${mismatches.length} arity mismatch(es):${listing(mismatches)}\n`,
  );
});

for (const [lang, dict] of [
  ["uz", uz],
  ["ru", ru],
] as const) {
  test(`interpolation probe: every ${lang}.ts function returns a non-empty string`, () => {
    const failures: string[] = [];
    for (const [path, leaf] of dict) {
      if (leaf.type !== "function") continue;
      const fn = leaf.value as (...a: unknown[]) => unknown;
      let result: unknown;
      try {
        result = fn(...probeArgs(fn.length));
      } catch (err) {
        failures.push(`${path}: threw ${(err as Error).message}`);
        continue;
      }
      if (typeof result !== "string")
        failures.push(`${path}: returned ${typeof result}, expected a string`);
      else if (result.trim() === "")
        failures.push(`${path}: returned an empty string`);
    }
    assert.equal(
      failures.length,
      0,
      `\n  ${failures.length} function(s) in ${lang}.ts did not produce text:${listing(failures)}\n`,
    );
  });

  test(`no empty strings in ${lang}.ts`, () => {
    const empties: string[] = [];
    for (const [path, leaf] of dict) {
      if (leaf.type === "string" && (leaf.value as string).trim() === "")
        empties.push(path);
      if (leaf.type === "array")
        (leaf.value as unknown[]).forEach((el, i) => {
          if (typeof el === "string" && el.trim() === "")
            empties.push(`${path}[${i}]`);
        });
    }
    assert.equal(
      empties.length,
      0,
      `\n  ${empties.length} empty string(s) in ${lang}.ts:${listing(empties)}\n`,
    );
  });
}
