import Link from "next/link";
import Image from "next/image";
import { getS } from "@/lib/i18n/server";
import { Nav } from "./Nav";
import { AdminLink } from "./AdminLink";
import { LangSwitch } from "./LangSwitch";
import { LiveStatus } from "./LiveStatus";
import { LogoutButton } from "./LogoutButton";

/**
 * App chrome, two renderings from one server component:
 * - ≥lg: fixed left sidebar (232px, chrome navy) — identity on top, grouped
 *   vertical nav in the middle, utilities (clock / language / admin / logout)
 *   pinned to the bottom.
 * - <lg: compact sticky top bar (identity + utilities) with the horizontal
 *   scroll nav on its own row underneath.
 * Rendered on the server and passed into AppChrome, which adds the matching
 * content padding.
 */
export async function SiteHeader() {
  const S = await getS();
  const canLogout = Boolean(process.env.SITE_PASSWORD);

  const identity = (
    <Link href="/" className="flex min-w-0 items-center gap-2.5">
      <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full bg-white p-[2px]">
        <Image
          src="/moh-logo.jpg"
          alt={S.ministry}
          width={36}
          height={36}
          className="h-full w-full rounded-full object-contain"
          priority
        />
      </span>
      {/* White-alpha inks: the identity block always sits on navy chrome. */}
      <span className="min-w-0 leading-tight">
        <span className="block truncate text-[0.55rem] font-medium uppercase tracking-[0.1em] text-white/50">
          {S.ministry}
        </span>
        <span className="block truncate text-[0.82rem] font-bold tracking-tight text-white">
          {S.system}
        </span>
        <span className="block truncate font-mono text-[0.58rem] tracking-wide text-white/50">
          {S.argosDomain}
        </span>
      </span>
    </Link>
  );

  return (
    <>
      {/* Desktop: fixed left sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[232px] flex-col border-r border-line-soft bg-chrome lg:flex">
        <div className="border-b border-white/10 px-4 py-3.5">{identity}</div>
        <div className="scroll-quiet flex-1 overflow-y-auto px-2 py-4">
          <Nav variant="sidebar" />
        </div>
        <div className="space-y-2.5 border-t border-white/10 px-3 py-3">
          <LiveStatus />
          <div className="flex flex-wrap items-center gap-2">
            <LangSwitch />
            <AdminLink />
            {canLogout ? <LogoutButton /> : null}
          </div>
        </div>
      </aside>

      {/* Mobile: compact sticky top bar + horizontal scroll nav */}
      <header className="sticky top-0 z-40 border-b border-line-soft bg-chrome lg:hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-2">
          {identity}
          <div className="flex shrink-0 items-center gap-2">
            <LangSwitch />
            <AdminLink />
            {canLogout ? <LogoutButton /> : null}
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-1.5">
          <Nav />
        </div>
      </header>
    </>
  );
}
