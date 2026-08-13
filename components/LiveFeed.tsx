import { fmtPct } from "@/lib/format";
import { regionLabel } from "@/lib/regions";
import { getLang } from "@/lib/i18n/server";

/** Static single-line status strip of per-region figures (sorted high→low),
 *  horizontally scrollable when narrow. Replaces the marquee ticker — no
 *  fake motion, no fabricated activity; every figure comes from the props.
 *  Takes any rows with a name + a 0..1 percent (RegionStat and the completion
 *  region rows both satisfy this). */
export async function LiveFeed({
  regions,
}: {
  regions: { name: string; percent: number }[];
}) {
  const lang = await getLang();
  const items = [...regions].sort((a, b) => b.percent - a.percent);

  return (
    <div className="card scroll-quiet flex items-center gap-5 overflow-x-auto whitespace-nowrap px-4 py-2">
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden>
        <span className="live-dot absolute inline-flex h-2 w-2 rounded-full bg-ul" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-ul" />
      </span>
      {items.map((r) => (
        <span
          key={r.name}
          className="flex shrink-0 items-center gap-1.5 text-[0.78rem]"
        >
          <span className="text-ink-soft">{regionLabel(r.name, lang)}</span>
          <span className="tnum font-semibold text-ink">
            {fmtPct(r.percent, 1)}
          </span>
        </span>
      ))}
    </div>
  );
}
