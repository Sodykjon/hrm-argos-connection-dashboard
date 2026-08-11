"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useS } from "@/lib/i18n/client";
import { LangSwitch } from "@/components/LangSwitch";

/**
 * The gate, rendered at full opacity at first paint. The fourteen staggered
 * entrance variants, the shake, the spinning conic border, the radial glow and
 * the 650ms artificial success delay are gone, as is the live strip that
 * asserted a running system with the viewer's own clock.
 *
 * Four states, four renderings, none standing in for another: idle, loading,
 * wrong password, and could-not-reach-the-system.
 */
type Failure = "wrong" | "generic";

export default function LoginPage() {
  const S = useS();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failure, setFailure] = useState<Failure | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading || !password) return;
    setLoading(true);
    setFailure(null);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        // A leader who deep-linked to /toldirilish lands there, not on /.
        const from =
          new URLSearchParams(window.location.search).get("from") || "/";
        router.push(from);
        router.refresh();
        return; // stay disabled through the navigation
      }
      setFailure("wrong");
    } catch {
      setFailure("generic");
    }
    setLoading(false);
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-8">
      <div className="panel w-full max-w-[400px] p-6 sm:p-8">
        {/* Chosen before signing in — a Russian-speaking user must be able to
            read the gate. */}
        <div className="flex justify-end">
          <LangSwitch surface="paper" />
        </div>

        <div className="mt-6 flex justify-center">
          <span className="grid h-14 w-14 place-items-center rounded-full border border-edge/45 bg-panel p-[2px]">
            <Image
              src="/moh-logo.jpg"
              alt=""
              width={56}
              height={56}
              preload
              className="h-full w-full rounded-full object-contain"
            />
          </span>
        </div>

        <h1 className="mt-4 text-center text-title text-ink">{S.login.title}</h1>
        <p className="mt-2 text-center text-micro text-ink-2">{S.ministry}</p>
        <p className="mt-4 text-center text-body text-ink-2">
          {S.login.subtitle}
        </p>

        <form onSubmit={onSubmit} className="mt-6">
          <label htmlFor="pw" className="block text-label text-ink">
            {S.login.passwordLabel}
          </label>
          <div className="relative mt-2">
            <input
              id="pw"
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (failure) setFailure(null);
              }}
              autoFocus
              autoComplete="current-password"
              placeholder={S.login.passwordPh}
              className="h-11 w-full rounded-chip border border-edge/45 bg-panel pl-3 pr-12 text-body text-ink"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? S.login.hide : S.login.show}
              aria-pressed={show}
              className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-chip text-ink-2"
            >
              {show ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M3 3l14 14M8 5.2A9 9 0 0 1 10 5c4.5 0 7.5 5 7.5 5a13 13 0 0 1-2.2 2.6M5.2 6.4A13 13 0 0 0 2.5 10s3 5 7.5 5a8.5 8.5 0 0 0 2.6-.4"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M2.5 10S5.5 5 10 5s7.5 5 7.5 5-3 5-7.5 5-7.5-5-7.5-5Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <circle cx="10" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              )}
            </button>
          </div>

          {/* The word does the work; the alarm rule is an accent beside it. */}
          {failure ? (
            <p
              role="alert"
              className="mt-4 border-l-2 border-alarm pl-3 text-body text-ink"
            >
              {failure === "wrong" ? S.login.errorWrong : S.login.errorGeneric}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading || !password}
            aria-busy={loading || undefined}
            className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-chip bg-ink text-label font-semibold text-panel transition-colors duration-[120ms] ease-out disabled:opacity-60"
          >
            {loading ? S.login.submitting : S.login.submit}
          </button>
        </form>

        <p className="mt-6 text-center text-micro text-ink-2">
          {S.login.protected}
        </p>
      </div>

      <p className="num text-micro text-ink-2">{S.argosDomain}</p>
    </div>
  );
}
