import { fmtInt } from "@/lib/format";

function fmt(v: number, kind: "int" | "pct"): string {
  if (kind === "pct") return `${v.toFixed(1).replace(".", ",")}%`;
  return fmtInt(v);
}

/** Static number display. The count-up (even a "subtle settle from 90%") was
 *  removed on purpose: this dashboard gets screenshotted into ministry
 *  reports, and any frame captured mid-animation shows a wrong figure with no
 *  visual cue that it is still moving. A number is data — it must never lie,
 *  not even for 1.2 seconds. Name/props kept so call-sites don't change
 *  (`duration` is accepted and ignored). */
export function AnimatedNumber({
  value,
  className,
  kind = "int",
}: {
  value: number;
  className?: string;
  kind?: "int" | "pct";
  duration?: number;
}) {
  return <span className={className}>{fmt(value, kind)}</span>;
}
