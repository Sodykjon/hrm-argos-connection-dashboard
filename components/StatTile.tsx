import { AnimatedNumber } from "./motion/AnimatedNumber";
import { fmtPct, toPct } from "@/lib/format";
import { getS } from "@/lib/i18n/server";

type Accent = "sov" | "ul" | "un" | "och";

// Accent = a 2px left border in the status color; the value itself wears ink.
const ACCENT_BORDER: Record<Accent, string> = {
  sov: "border-l-sov",
  ul: "border-l-ul",
  un: "border-l-un",
  och: "border-l-och",
};
const ACCENT_FILL: Record<Accent, string> = {
  sov: "bg-sov",
  ul: "bg-ul",
  un: "bg-un",
  och: "bg-och",
};

interface StatTileProps {
  label: string;
  value: number;
  accent: Accent;
  hint?: string;
  shareOfTotal?: number; // 0..1 -> shown as "%dan"
}

export async function StatTile({
  label,
  value,
  accent,
  hint,
  shareOfTotal,
}: StatTileProps) {
  const S = await getS();
  return (
    <div
      className={`card flex h-full flex-col border-l-2 p-4 sm:p-5 ${ACCENT_BORDER[accent]}`}
    >
      <span className="eyebrow">{label}</span>
      <div className="mt-2">
        <AnimatedNumber
          value={value}
          className="tnum text-[1.7rem] font-bold leading-none text-ink"
        />
      </div>
      <div className="mt-auto space-y-1.5 pt-2.5">
        {shareOfTotal !== undefined && (
          <div className="flex items-center gap-2">
            <span className="cellbar w-16 shrink-0">
              <i
                className={ACCENT_FILL[accent]}
                style={{ width: `${toPct(shareOfTotal)}%` }}
              />
            </span>
            <span className="tnum text-[0.72rem] text-ink-soft">
              {fmtPct(shareOfTotal, 1)} {S.overview.ofTotal}
            </span>
          </div>
        )}
        {hint && <p className="text-[0.72rem] text-ink-faint">{hint}</p>}
      </div>
    </div>
  );
}
