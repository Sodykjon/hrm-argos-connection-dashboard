"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useS } from "@/lib/i18n/client";

interface NavLink {
  href: string;
  label: string;
  exact?: boolean;
  highlight?: boolean;
}

/**
 * Grouped navigation, rendered two ways:
 * - `variant="sidebar"` (desktop): vertical items; active = 2px sov left bar
 *   + surface background.
 * - `variant="bar"` (mobile, default): horizontal scroll row of flat pills.
 */
export function Nav({ variant = "bar" }: { variant?: "bar" | "sidebar" }) {
  const S = useS();
  const path = usePathname();
  // Built inside the component: at module scope the labels would freeze in
  // whichever language was loaded first.
  const groups: { label: string; links: NavLink[] }[] = [
    {
      label: S.nav.groupRollout,
      links: [
        { href: "/", label: S.nav.overview, exact: true },
        { href: "/ulanmaganlar", label: S.nav.unconnected },
        { href: "/trend", label: S.nav.trend },
        { href: "/toldirilish", label: S.nav.completion, highlight: true },
      ],
    },
    {
      label: S.nav.groupAnalytics,
      links: [
        { href: "/pensiya", label: S.nav.pension },
        { href: "/vakansiya", label: S.nav.vakansiya },
        { href: "/tarkib", label: S.nav.tarkib },
        // /admin lives in the chrome's utility cluster — it is an operator
        // tool, not analytics.
      ],
    },
  ];

  const isActive = (l: NavLink) =>
    l.exact ? path === l.href : path.startsWith(l.href);

  if (variant === "sidebar") {
    return (
      <nav className="flex flex-col gap-5">
        {groups.map((g) => (
          <div key={g.label}>
            <div className="eyebrow mb-1.5 px-3">{g.label}</div>
            <div className="flex flex-col gap-0.5">
              {g.links.map((l) => {
                const active = isActive(l);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "flex items-center gap-2 rounded-r-lg border-l-2 py-2 pl-3 pr-2 text-[0.82rem] font-medium transition-colors",
                      active
                        ? "border-sov bg-surface text-ink"
                        : "border-transparent text-ink-soft hover:bg-surface/60 hover:text-ink",
                    ].join(" ")}
                  >
                    {l.highlight && (
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-goal"
                        aria-hidden
                      />
                    )}
                    <span className="truncate">{l.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    );
  }

  return (
    <nav className="scroll-quiet -mx-1 flex items-center gap-2 overflow-x-auto px-1">
      {groups.map((g, gi) => (
        <div key={g.label} className="flex items-center gap-2">
          {gi > 0 && <span className="h-5 w-px shrink-0 bg-line" aria-hidden />}
          <div className="flex items-center gap-2">
            <span className="shrink-0 whitespace-nowrap text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-ink-faint">
              {g.label}
            </span>
            <div className="flex items-center gap-1">
              {g.links.map((l) => {
                const active = isActive(l);
                const cls = l.highlight
                  ? active
                    ? "border border-goal bg-goal-soft font-semibold text-goal"
                    : "border border-goal/40 text-goal hover:bg-goal-soft"
                  : active
                    ? "border border-line bg-surface text-ink"
                    : "border border-transparent text-ink-soft hover:bg-surface/60 hover:text-ink";
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-[0.8rem] font-medium transition-colors",
                      cls,
                    ].join(" ")}
                  >
                    {l.highlight && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-goal"
                        aria-hidden
                      />
                    )}
                    {l.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      ))}
    </nav>
  );
}
