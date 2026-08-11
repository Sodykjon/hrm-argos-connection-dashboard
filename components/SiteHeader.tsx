import Link from "next/link";
import Image from "next/image";
import { getS } from "@/lib/i18n/server";
import { Nav } from "./Nav";
import { AdminLink } from "./AdminLink";
import { LangSwitch } from "./LangSwitch";
import { LogoutButton } from "./LogoutButton";

/**
 * Two rows: identity + utilities (56px), navigation (44px) — 100px of chrome
 * at the reference laptop, which is what `scroll-margin-top: 7rem` is
 * calibrated against.
 *
 * It carries no figure, no date and no status claim. The clock and the
 * «Тизим фаол» dot that used to sit here asserted liveness the data cannot
 * support; freshness is a route-level AsOf stamp, next to the numbers it
 * qualifies.
 */
export async function SiteHeader() {
  const S = await getS();
  return (
    <header className="on-navy bg-navy print:border-b print:border-edge print:bg-transparent">
      <div className="mx-auto flex h-14 max-w-page items-center justify-between gap-6 px-4 sm:px-6">
        {/* One target for emblem + every word of the identity. */}
        <Link
          href="/"
          aria-label={S.chrome.homeAria}
          className="flex min-w-0 items-center gap-3"
        >
          {/* The disc is reserved at 32px, so a failed logo load shifts nothing. */}
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-panel p-[2px]">
            <Image
              src="/moh-logo.jpg"
              alt=""
              width={32}
              height={32}
              preload
              className="h-full w-full rounded-full object-contain"
            />
          </span>
          <span className="flex min-w-0 items-baseline gap-2 truncate whitespace-nowrap">
            <span className="text-label text-panel print:text-ink">
              {S.chrome.brand}
            </span>
            <span className="hidden text-micro text-panel/78 print:text-ink-2 sm:inline lg:hidden">
              · {S.chrome.ministryShort}
            </span>
            <span className="hidden text-micro text-panel/78 print:text-ink-2 lg:inline">
              · {S.ministry}
            </span>
            <span className="hidden text-micro text-panel/78 print:text-ink-2 lg:inline">
              ·{" "}
              <span className="num">{S.argosDomain}</span>
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <LangSwitch />
          {/* Below 640px it moves to the footer, where the width exists. */}
          <AdminLink className="hidden sm:inline-flex" />
          {process.env.SITE_PASSWORD ? <LogoutButton /> : null}
        </div>
      </div>

      {/* Print drops the nav (globals.css) and gets this line instead, so a
          printed page still names the ministry, the system and the origin. */}
      <p className="mx-auto hidden max-w-page px-4 pb-3 text-micro text-ink print:block sm:px-6">
        {S.ministry} · {S.chrome.brand} ·{" "}
        <span className="num">{S.argosDomain}</span>
      </p>

      {/* 44px at ≥1024px INCLUDING both hairlines — border-box is what makes
          56 + 44 come to exactly the 100px `scroll-margin-top` assumes. */}
      <div className="border-t border-b border-t-panel/10 border-b-panel/15 print:hidden lg:h-11">
        <div className="mx-auto flex h-full max-w-page items-center px-4 sm:px-6">
          <Nav />
        </div>
      </div>
    </header>
  );
}
