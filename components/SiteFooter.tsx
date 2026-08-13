import { getS } from "@/lib/i18n/server";

export async function SiteFooter() {
  const S = await getS();
  return (
    <footer className="border-t border-line-soft">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-4 text-[0.72rem] text-ink-faint sm:px-6">
        <span>{S.ministry}</span>
        <span className="flex flex-wrap gap-x-4 gap-y-1">
          <span>{S.footer.source}</span>
          <span>{S.footer.map}</span>
        </span>
      </div>
    </footer>
  );
}
