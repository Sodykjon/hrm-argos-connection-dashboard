"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useS } from "@/lib/i18n/client";

interface NavItem {
  href: string;
  label: string;
  /** Extra path prefixes that keep this item active — drilldown families. */
  extra?: string[];
}

/**
 * Seven destinations in the ministry's own order of obligation: connect, fill,
 * then read the workforce. All seven are visible at every width — the nav wraps
 * rather than scrolling sideways, because a destination behind an undiscovered
 * scroll is a destination the leader does not have.
 *
 * The two groups survive as spacing, a divider and two accessible names. The
 * 0.55rem captions that used to render them were internal taxonomy, not a
 * decision, and were illegible at the size they were set.
 */
export function Nav() {
  const S = useS();
  const path = usePathname();

  // `startsWith` alone matched /tarkibXYZ and left every drilldown with no
  // active item; `/` compared with === keeps it from matching everything.
  const isActive = (href: string, extra: string[] = []) =>
    [href, ...extra].some((p) =>
      p === "/" ? path === "/" : path === p || path.startsWith(p + "/"),
    );

  // Built inside the component: at module scope the labels would freeze in
  // whichever language was loaded first.
  const rollout: NavItem[] = [
    { href: "/", label: S.nav.overview, extra: ["/hududlar"] },
    { href: "/ulanmaganlar", label: S.nav.unconnected },
    { href: "/trend", label: S.nav.trend },
    { href: "/toldirilish", label: S.nav.completion },
  ];
  const workforce: NavItem[] = [
    { href: "/pensiya", label: S.nav.pension },
    { href: "/vakansiya", label: S.nav.vakansiya },
    { href: "/tarkib", label: S.nav.tarkib },
    // /admin stays in the header's utility row: it is an operator tool, and
    // filing it under "Кадрлар таҳлили" put an upload form in an analytics menu.
  ];

  const item = (l: NavItem) => {
    const active = isActive(l.href, l.extra);
    return (
      <li key={l.href}>
        <Link
          href={l.href}
          aria-current={active ? "page" : undefined}
          className={[
            "inline-flex h-8 items-center whitespace-nowrap rounded-chip px-3 text-label transition-colors duration-[120ms] ease-out",
            active
              ? "bg-panel text-navy"
              : "text-panel/78 hover:bg-panel/10 hover:text-panel",
          ].join(" ")}
        >
          {l.label}
        </Link>
      </li>
    );
  };

  return (
    <nav
      aria-label={S.chrome.navAria}
      className="flex w-full flex-wrap items-center gap-y-2 py-1.5 lg:py-0"
    >
      <ul
        aria-label={S.chrome.groupRollout}
        className="flex flex-wrap items-center gap-1"
      >
        {rollout.map(item)}
      </ul>
      {/* A hairline between the groups; below lg it becomes a full-width rule
          so the rollout/workforce distinction survives the wrap. */}
      <span
        aria-hidden
        className="my-2 h-px w-full bg-panel/15 lg:mx-4 lg:my-0 lg:h-5 lg:w-px lg:bg-panel/20"
      />
      <ul
        aria-label={S.chrome.groupWorkforce}
        className="flex flex-wrap items-center gap-1"
      >
        {workforce.map(item)}
      </ul>
    </nav>
  );
}
