"use client";

import type { Status } from "@/lib/types";
import { statusMeta } from "@/lib/format";
import { useLang } from "@/lib/i18n/client";

/** Flat status chip: soft status background, colored dot, label in ink —
 *  the color never carries the meaning alone. */
export function StatusPill({ status }: { status: Status }) {
  const m = statusMeta(useLang())[status];
  const soft: Record<Status, string> = {
    ulangan: "bg-ul-soft",
    ulanmagan: "bg-un-soft",
    ochirilgan: "bg-och-soft",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[0.72rem] font-medium text-ink ${soft[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${m.dot}`} />
      {m.label}
    </span>
  );
}
