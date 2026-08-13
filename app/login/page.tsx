"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useS } from "@/lib/i18n/client";
import { LangSwitch } from "@/components/LangSwitch";

type Status = "idle" | "loading" | "success" | "error";

export default function LoginPage() {
  const S = useS();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [clock, setClock] = useState("--:--:--");

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const p = (n: number) => n.toString().padStart(2, "0");
      setClock(`${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading" || status === "success" || !password) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        setStatus("success");
        const from =
          new URLSearchParams(window.location.search).get("from") || "/";
        setTimeout(() => {
          router.push(from);
          router.refresh();
        }, 400);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="flex min-h-[100dvh] w-full items-center justify-center px-4 py-10">
      <div className="card rise w-full max-w-[400px] p-7 sm:p-8">
        {/* language — chosen before signing in */}
        <div className="mb-4 flex justify-end">
          <LangSwitch />
        </div>

        {/* status strip: real clock, nothing theatrical */}
        <div className="mb-6 flex items-center justify-between gap-2 font-mono text-[0.66rem] tracking-wide text-ink-faint">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-ul" />
            <span className="text-ink-soft">{S.live.active}</span>
          </span>
          <span className="tnum text-ink-soft" suppressHydrationWarning>
            {clock}
          </span>
          <span>{S.argosDomain}</span>
        </div>

        {/* emblem — white disc because the seal artwork needs a white ground */}
        <div className="flex justify-center">
          <span className="grid h-20 w-20 place-items-center rounded-full border border-line bg-white p-1.5">
            <Image
              src="/moh-logo.jpg"
              alt={S.login.ministry}
              width={80}
              height={80}
              className="h-full w-full rounded-full object-contain"
              priority
            />
          </span>
        </div>

        {/* title + identity */}
        <h1 className="mt-5 text-center text-[1.4rem] font-bold leading-tight text-ink">
          {S.login.title}
        </h1>
        <p className="mt-1.5 text-center font-mono text-[0.66rem] uppercase leading-relaxed tracking-[0.14em] text-ink-faint">
          {S.login.ministry}
        </p>
        <p className="mt-3 text-center text-[0.85rem] text-ink-soft">
          {S.login.subtitle}
        </p>

        {/* form */}
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="pw" className="eyebrow mb-1.5 block">
              {S.login.passwordLabel}
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden>
                  <rect x="4" y="8.5" width="12" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M6.5 8.5V6.5a3.5 3.5 0 1 1 7 0v2" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
              <input
                id="pw"
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                autoFocus
                autoComplete="current-password"
                placeholder={S.login.passwordPh}
                className={`w-full rounded-lg border bg-surface px-10 py-2.5 text-[0.95rem] text-ink outline-none transition-colors ${
                  status === "error"
                    ? "border-un focus:border-un"
                    : "border-line focus:border-sov"
                }`}
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? S.login.hide : S.login.show}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-ink-faint transition-colors hover:text-ink-soft"
              >
                {show ? (
                  <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden>
                    <path d="M3 3l14 14M8 5.2A9 9 0 0 1 10 5c4.5 0 7.5 5 7.5 5a13 13 0 0 1-2.2 2.6M5.2 6.4A13 13 0 0 0 2.5 10s3 5 7.5 5a8.5 8.5 0 0 0 2.6-.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                ) : (
                  <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden>
                    <path d="M2.5 10S5.5 5 10 5s7.5 5 7.5 5-3 5-7.5 5-7.5-5-7.5-5Z" stroke="currentColor" strokeWidth="1.4" />
                    <circle cx="10" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {status === "error" && (
            <p className="flex items-center gap-1.5 text-[0.8rem] font-medium text-un">
              <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden>
                <path d="M10 6.5v4M10 13.5h.01M10 2.5 1.8 16.5h16.4L10 2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {S.login.errorWrong}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "loading" || status === "success" || !password}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-sov px-5 py-2.5 text-[0.9rem] font-semibold text-white transition-colors hover:bg-sov-deep disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "loading" && (
              <svg className="animate-spin" width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden>
                <circle cx="10" cy="10" r="7" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.2" />
                <path d="M17 10a7 7 0 0 0-7-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            )}
            {status === "success" && (
              <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden>
                <path d="m4 10.5 4 4 8-9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
            <span>
              {status === "success"
                ? S.login.success
                : status === "loading"
                  ? S.login.submitting
                  : S.login.submit}
            </span>
          </button>
        </form>

        <p className="mt-6 text-center font-mono text-[0.64rem] leading-relaxed tracking-wide text-ink-faint">
          {S.login.protected}
        </p>
      </div>
    </div>
  );
}
