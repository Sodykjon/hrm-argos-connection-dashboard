"use client";

// The Excel export (21-components §1.23). Client because it dynamically imports
// `xlsx` — 400 kB that must not sit in the server bundle of fourteen routes
// that mostly never export anything.
//
// The spec is data, built by the route in its Server Component: on-screen truth
// and exported truth are the same truth, so `spec.columns` must hold every
// column the reader can see. Numbers stay numbers in `spec.rows` so Excel can
// sum them — a formatted «101 654» pasted into a spreadsheet is text.

import { useState } from "react";
import type { ExportSpec } from "@/lib/table";
import { useS } from "@/lib/i18n/client";

export interface ExportButtonProps {
  spec: ExportSpec;
  /** "primary" is the Band-5 button; "quiet" is the one in a table toolbar. */
  variant?: "primary" | "quiet";
  className?: string;
}

/**
 * 44 px primary / 32 px quiet, --radius-chip, ink fill with a panel label for
 * primary and a 1 px edge/45 outline for quiet. The shell adopts this verbatim
 * (99-readiness §3 open question 2, default taken) — no button token is added,
 * because a token is a rule and this is one control.
 */
const VARIANT = {
  // The primary has no hover fill: motion §8's only background change is
  // «→ --color-paper», which an ink-filled control cannot take, and every
  // other colour that would read as "darker ink" is a tenth token.
  primary: "h-11 bg-ink px-4 text-panel",
  quiet: "h-8 border border-edge/45 bg-panel px-3 text-ink hover:bg-paper",
} as const;

export function ExportButton({
  spec,
  variant = "primary",
  className,
}: ExportButtonProps): React.ReactElement {
  const S = useS();
  const [busy, setBusy] = useState(false);

  async function run() {
    setBusy(true);
    try {
      const XLSX = await import("xlsx");
      const ws = XLSX.utils.aoa_to_sheet([spec.columns, ...spec.rows]);
      if (spec.widths) ws["!cols"] = spec.widths.map((wch) => ({ wch }));
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(
        wb,
        ws,
        spec.sheet || S.ui.export.sheetDefault,
      );
      XLSX.writeFile(wb, `${spec.filename}.xlsx`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={run}
      disabled={busy}
      className={`inline-flex items-center justify-center rounded-chip text-label transition-colors duration-[120ms] ease-out ${
        VARIANT[variant]
      } ${className ?? ""}`}
    >
      {spec.label ?? S.ui.export.label}
    </button>
  );
}
