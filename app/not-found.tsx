import Link from "next/link";
import { getS } from "@/lib/i18n/server";

export default async function NotFound() {
  const S = await getS();
  return (
    <div className="mx-auto grid min-h-[50vh] max-w-[600px] place-items-center px-6 py-16">
      <div className="card rise w-full p-8 text-center">
        <p className="tnum text-[2.6rem] font-bold leading-none text-ink-faint">
          404
        </p>
        <p className="mt-3 text-[1.05rem] font-semibold text-ink">
          {S.notFound.title}
        </p>
        <p className="mt-1 text-[0.85rem] text-ink-soft">{S.notFound.hint}</p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-lg border border-line bg-surface-2 px-5 py-2.5 text-[0.85rem] font-semibold text-ink transition-colors hover:border-sov"
        >
          {S.notFound.home}
        </Link>
      </div>
    </div>
  );
}
