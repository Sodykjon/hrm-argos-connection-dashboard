"use client";

import { usePathname } from "next/navigation";

/**
 * Wraps the app shell. On `/login` it renders the page alone (full-screen, no
 * chrome); everywhere else it renders the chrome (desktop sidebar / mobile
 * top bar — both live inside `header`) + main + footer. `header`/`footer` are
 * passed in as already-rendered SERVER elements so SiteHeader/SiteFooter stay
 * server components. The sidebar is fixed at 232px on ≥lg, so main+footer get
 * the matching left padding (dropped in print, where the sidebar is hidden).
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
  const pathname = usePathname();
  const bare = pathname === "/login";

  if (bare) {
    return <main className="flex w-full flex-1 flex-col">{children}</main>;
  }

  return (
    <>
      {header}
      <div className="flex w-full flex-1 flex-col lg:pl-[232px] print:pl-0">
        <main className="w-full flex-1">{children}</main>
        {footer}
      </div>
    </>
  );
}
