"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useS } from "@/lib/i18n/client";

/**
 * Wraps the app shell. On `/login` it renders the page alone (full-screen, no
 * header/footer); everywhere else it renders the normal header + main + footer.
 * `header`/`footer` are passed in as already-rendered SERVER elements so
 * SiteHeader/SiteFooter stay server components.
 *
 * This is the only client code in the app root and it holds exactly one piece
 * of state: whether the page is scrolled, which drives the sticky header's
 * shadow (motion rule 3). With JavaScript off the header still renders
 * complete — merely without the shadow — so the no-JS screenshot is unaffected.
 */
export function AppChrome({
  header,
  footer,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  const S = useS();
  const pathname = usePathname();
  const bare = pathname === "/login";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (bare) return;
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [bare]);

  // First in the DOM on every page, `/login` included, so Tab reaches it before
  // anything else. Zero-sized until focused. The focus state undoes `sr-only`
  // property by property rather than with `not-sr-only`, whose `position:
  // static` would fight `absolute` inside the same variant — `sr-only` is
  // already absolutely positioned, so left/top are all that is needed.
  const skip = (
    <a
      href="#main"
      className="sr-only focus:left-4 focus:top-4 focus:z-50 focus:m-0 focus:h-auto focus:w-auto focus:overflow-visible focus:rounded-chip focus:bg-panel focus:px-4 focus:py-2 focus:text-label focus:text-ink focus:[clip:auto] focus:[clip-path:none]"
    >
      {S.chrome.skip}
    </a>
  );

  if (bare) {
    return (
      <>
        {skip}
        <main
          id="main"
          tabIndex={-1}
          className="flex min-h-dvh w-full flex-1 flex-col"
        >
          {children}
        </main>
      </>
    );
  }

  return (
    <>
      {skip}
      <div
        className={[
          // Sticky and shadowed only at ≥1024px: below that the wrapped nav
          // would spend a fifth of a phone viewport permanently.
          "z-40 transition-shadow duration-150 ease-out lg:sticky lg:top-0",
          scrolled ? "lg:shadow-pop" : "",
        ].join(" ")}
        data-scrolled={scrolled ? "true" : undefined}
      >
        {header}
      </div>
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-page flex-1 px-4 pt-8 pb-16 sm:px-6"
      >
        {children}
      </main>
      {footer}
    </>
  );
}
