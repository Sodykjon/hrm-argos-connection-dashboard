import { getS } from "@/lib/i18n/server";
import { GEO_REGIONS } from "@/lib/regions";
import { fmtInt } from "@/lib/format";
import { DrilldownRow } from "@/components/ui/DrilldownRow";

/**
 * A 404 is a sentence, not a figure: left-aligned prose inside the normal
 * chrome, no centred column and no 3rem numeral — `figure-xl` belongs to the
 * one governing number of an analytical route.
 *
 * The 14 is read from lib/regions.ts, so if the country's administrative
 * division changes the sentence changes with it.
 */
export default async function NotFound() {
  const S = await getS();
  return (
    <div className="max-w-[68ch]">
      <p className="num text-micro text-ink-2">{S.notFound.code}</p>
      <h1 className="mt-2 text-title text-ink">{S.notFound.title}</h1>
      <p className="mt-4 text-body text-ink">
        {S.notFound.hint(fmtInt(GEO_REGIONS.length))}
      </p>
      <DrilldownRow
        className="mt-6"
        links={[
          { label: S.notFound.home, href: "/", hint: S.notFound.homeHint },
        ]}
      />
    </div>
  );
}
