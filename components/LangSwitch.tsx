"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { setLang } from "@/lib/i18n/actions";
import { useLang } from "@/lib/i18n/client";
import type { Lang } from "@/lib/i18n";

const OPTIONS: { code: Lang; label: string; aria: string }[] = [
  { code: "uz", label: "ЎЗ", aria: "Ўзбекча" },
  { code: "ru", label: "РУ", aria: "Русский" },
];

export function LangSwitch() {
  const lang = useLang();
  const router = useRouter();
  const [pending, start] = useTransition();

  return (
    <div
      className="inline-flex items-center rounded-lg border border-line-soft bg-surface p-0.5"
      role="group"
      aria-label="Til / Язык"
    >
      {OPTIONS.map((o) => {
        const active = o.code === lang;
        return (
          <button
            key={o.code}
            type="button"
            aria-pressed={active}
            aria-label={o.aria}
            disabled={pending || active}
            onClick={() =>
              start(async () => {
                await setLang(o.code);
                router.refresh();
              })
            }
            className={[
              "rounded-md px-2.5 py-1 text-[0.72rem] font-semibold transition-colors",
              active
                ? "bg-surface-2 text-ink"
                : "text-ink-faint hover:text-ink",
            ].join(" ")}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
