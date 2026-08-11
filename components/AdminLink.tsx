"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useS } from "@/lib/i18n/client";

/**
 * The /admin entry, in the header's utility row and out of the nav — it is an
 * operator tool, not analytics. Below 640px it moves to the footer, where the
 * width exists, and renders as a plain text link (`variant="text"`).
 *
 * Text, not an icon: an upload glyph and a logout glyph are both guessable and
 * neither is legible to this audience at laptop distance.
 */
export function AdminLink({
  variant = "chip",
  className,
}: {
  variant?: "chip" | "text";
  className?: string;
}) {
  const S = useS();
  const path = usePathname();
  const active = path === "/admin" || path.startsWith("/admin/");

  if (variant === "text") {
    return (
      <Link
        href="/admin"
        aria-current={active ? "page" : undefined}
        title={S.chrome.adminHint}
        className={[
          "inline-flex min-h-6 items-center text-micro text-panel/78 transition-colors duration-[120ms] ease-out hover:text-panel print:text-ink-2",
          className ?? "",
        ].join(" ")}
      >
        {S.chrome.admin} ›
      </Link>
    );
  }

  return (
    <Link
      href="/admin"
      aria-current={active ? "page" : undefined}
      title={S.chrome.adminHint}
      className={[
        "inline-flex h-8 items-center whitespace-nowrap rounded-chip border px-3 text-label transition-colors duration-[120ms] ease-out",
        active
          ? "border-panel bg-panel text-navy"
          : "border-panel/30 text-panel/78 hover:bg-panel/10 hover:text-panel",
        className ?? "",
      ].join(" ")}
    >
      {/* Short label 640–767px, full label from 768px. Only one is in the
          accessibility tree at a time — the other is display:none. */}
      <span className="md:hidden">{S.chrome.adminShort}</span>
      <span className="hidden md:inline">{S.chrome.admin}</span>
    </Link>
  );
}
