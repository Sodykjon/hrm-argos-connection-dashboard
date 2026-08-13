import type { Totals } from "@/lib/types";
import { fmtInt, fmtPct } from "@/lib/format";
import { getS } from "@/lib/i18n/server";

/** One thin horizontal stacked bar showing the ulangan/ulanmagan/ochirilgan
 *  split — 2px paper-colored gaps between segments, every segment named below
 *  with dot + label + value (color never carries meaning alone). */
export async function NationalBar({ totals }: { totals: Totals }) {
  const S = await getS();
  const segs = [
    { key: "ul", label: S.status.ulangan, value: totals.ulangan, cls: "bg-ul" },
    { key: "un", label: S.status.ulanmagan, value: totals.ulanmagan, cls: "bg-un" },
    { key: "och", label: S.status.ochirilganShort, value: totals.ochirilgan, cls: "bg-och" },
  ];
  const total = totals.total || 1;

  return (
    <div>
      <div className="flex h-[10px] w-full gap-[2px] overflow-hidden rounded-[3px]">
        {segs
          .filter((s) => s.value > 0)
          .map((s) => (
            <div
              key={s.key}
              className={s.cls}
              style={{ width: `${(s.value / total) * 100}%` }}
              title={`${s.label}: ${fmtInt(s.value)}`}
            />
          ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
        {segs.map((s) => (
          <div key={s.key} className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${s.cls}`} />
            <span className="text-[0.8rem] text-ink-soft">{s.label}</span>
            <span className="tnum text-[0.8rem] font-semibold text-ink">
              {fmtInt(s.value)}
            </span>
            <span className="tnum text-[0.72rem] text-ink-faint">
              {fmtPct(s.value / total, 0)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
