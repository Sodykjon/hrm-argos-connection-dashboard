"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { setLang } from "@/lib/i18n/actions";
import { useLang, useS } from "@/lib/i18n/client";
import type { Lang } from "@/lib/i18n";

/**
 * Two surfaces, because the switch is also on `/login`, which has no navy
 * chrome: `navy` fills the active button white, `paper` marks it in blue text.
 * The cookie is written only by the `setLang` Server Function — it cannot be
 * set while a Server Component renders — and `router.refresh()` is what
 * re-renders the server tree that was built with the old cookie.
 */
export function LangSwitch({
  surface = "navy",
}: {
  surface?: "navy" | "paper";
}) {
  const S = useS();
  const lang = useLang();
  const router = useRouter();
  const [pending, start] = useTransition();

  const options: { code: Lang; label: string; aria: string }[] = [
    { code: "uz", label: S.chrome.langUz, aria: S.chrome.langUzAria },
    { code: "ru", label: S.chrome.langRu, aria: S.chrome.langRuAria },
  ];

  const onNavy = surface === "navy";

  return (
    <div
      role="group"
      aria-label={S.chrome.langAria}
      aria-busy={pending || undefined}
      className={[
        "inline-flex items-center rounded-chip border",
        onNavy ? "border-panel/30" : "border-edge/45",
      ].join(" ")}
    >
      {options.map((o) => {
        const active = o.code === lang;
        return (
          <button
            key={o.code}
            type="button"
            aria-pressed={active}
            aria-label={o.aria}
            // Only `pending` disables: disabling the active button would take
            // the current language out of the tab order.
            disabled={pending}
            onClick={() => {
              if (active) return;
              start(async () => {
                await setLang(o.code);
                router.refresh();
              });
            }}
            className={[
              "inline-flex h-8 items-center rounded-chip px-3 text-label transition-colors duration-[120ms] ease-out",
              active
                ? onNavy
                  ? "bg-panel text-navy"
                  : "font-semibold text-blue"
                : onNavy
                  ? "text-panel/78 hover:bg-panel/10 hover:text-panel"
                  : "text-ink-2 hover:bg-paper hover:text-ink",
            ].join(" ")}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
