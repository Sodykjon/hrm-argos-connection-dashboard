import { getS } from "@/lib/i18n/server";
import { AdminLink } from "./AdminLink";

/**
 * Provenance, on every page at every width, and it prints. The geoBoundaries
 * credit is a CC BY 4.0 obligation, not decoration: it is plain text so it
 * survives a paper copy, it is not dimmed a step below the rest, and it does
 * not send a minister off-site.
 *
 * No date, no count, no status word — the footer is not a caveat container.
 */
export async function SiteFooter() {
  const S = await getS();
  return (
    <footer className="on-navy bg-navy print:bg-transparent">
      <div className="mx-auto flex max-w-page flex-col gap-1 px-4 py-4 sm:h-16 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-1 sm:px-6">
        <span className="text-micro text-panel print:text-ink">
          {S.ministry}
        </span>
        <span className="text-micro text-panel/78 print:text-ink-2">
          {S.footer.source}
        </span>
        <span className="text-micro text-panel/78 print:text-ink-2">
          {S.footer.map}
        </span>
        <span className="num text-micro text-panel/78 print:text-ink-2">
          {S.argosDomain}
        </span>
        {/* Header drops the admin chip below 640px; it lands here. */}
        <AdminLink variant="text" className="sm:hidden" />
      </div>
    </footer>
  );
}
