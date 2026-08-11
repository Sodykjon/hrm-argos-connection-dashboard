"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useS } from "@/lib/i18n/client";

/** Rendered by SiteHeader only when SITE_PASSWORD is set. */
export function LogoutButton() {
  const S = useS();
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function logout() {
    setBusy(true);
    try {
      await fetch("/api/logout", { method: "POST" });
    } catch {
      /* ignore — redirect anyway */
    }
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={logout}
      disabled={busy}
      aria-label={S.chrome.logout}
      className="inline-flex h-8 items-center whitespace-nowrap rounded-chip border border-panel/30 px-3 text-label text-panel/78 transition-colors duration-[120ms] ease-out hover:bg-panel/10 hover:text-panel disabled:opacity-60"
    >
      {S.chrome.logout}
    </button>
  );
}
