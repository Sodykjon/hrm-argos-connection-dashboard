"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { RegionStat } from "@/lib/types";
import { UzMap } from "./UzMap";
import { isRepublic, regionSlug, regionLabel } from "@/lib/regions";
import { fmtInt, fmtPct } from "@/lib/format";
import { useS, useLang } from "@/lib/i18n/client";
import { useRouter } from "next/navigation";

export function NationalBoard({ regions }: { regions: RegionStat[] }) {
  const S = useS();
  const lang = useLang();
  const [active, setActive] = useState<string | null>(null);
  const router = useRouter();

  const geographic = useMemo(
    () => regions.filter((r) => !isRepublic(r.name)),
    [regions],
  );
  const ranked = useMemo(
    () => [...regions].sort((a, b) => a.percent - b.percent),
    [regions],
  );

  return (
    <div className="card overflow-hidden">
      <div className="grid gap-0 lg:grid-cols-12">
        {/* map */}
        <div className="border-b border-line-soft p-4 sm:p-5 lg:col-span-7 lg:border-b-0 lg:border-r">
          <div className="mb-1 flex items-baseline justify-between px-1">
            <h2 className="text-[0.95rem] font-semibold">{S.overview.mapTitle}</h2>
            <span className="hidden text-[0.72rem] text-ink-faint sm:block">
              {S.overview.mapHint}
            </span>
          </div>
          <UzMap
            regions={geographic}
            activeRegion={active}
            onHover={setActive}
            onSelect={(name) => router.push(`/hududlar/${regionSlug(name)}`)}
          />
        </div>

        {/* ranking */}
        <div className="p-4 sm:p-5 lg:col-span-5">
          <div className="mb-2 flex items-baseline justify-between px-1">
            <h2 className="text-[0.95rem] font-semibold">
              {S.overview.rankingTitle}
            </h2>
            <span className="eyebrow">{S.overview.rankingHint}</span>
          </div>
          <ol className="scroll-quiet flex max-h-[420px] flex-col overflow-y-auto pr-1">
            {ranked.map((r, i) => {
              const isActive = active === r.name;
              return (
                <li key={r.name} className="border-b border-line-soft last:border-b-0">
                  <Link
                    href={`/hududlar/${regionSlug(r.name)}`}
                    onMouseEnter={() => setActive(r.name)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(r.name)}
                    onBlur={() => setActive(null)}
                    className={`flex items-start gap-3 rounded-lg px-2 py-2 transition-colors ${
                      isActive ? "bg-surface-2" : "hover:bg-surface-2"
                    }`}
                  >
                    <span className="tnum w-5 shrink-0 pt-px text-right text-[0.72rem] text-ink-faint">
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="text-[0.83rem] font-medium">
                          {regionLabel(r.name, lang)}
                        </span>
                        <span className="tnum shrink-0 text-[0.83rem] font-semibold text-ink">
                          {fmtPct(r.percent, 1)}
                        </span>
                      </span>
                      <span className="mt-1.5 flex items-center gap-2">
                        <span className="cellbar flex-1">
                          <i
                            className="bg-sov"
                            style={{ width: `${r.percent * 100}%` }}
                          />
                        </span>
                        <span className="tnum shrink-0 text-[0.66rem] text-ink-faint">
                          {fmtInt(r.ulangan)}/{fmtInt(r.total)}
                        </span>
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
