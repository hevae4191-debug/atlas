"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Preserve a structured error for Vercel's runtime diagnostics.
    console.error("ATLAS route error", error);
  }, [error]);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07070b] px-5 py-10 sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-accent/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full bg-accent-2/[0.05] blur-3xl" />
      <section className="relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d0d14] p-7 sm:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(124,92,255,.14),transparent_55%)]" />
        <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-300/20 bg-amber-300/[0.07] text-amber-200">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <p className="relative mt-6 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent-2">Petit incident technique</p>
        <h1 className="relative mt-3 text-3xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-4xl">Cette page n’a pas pu se charger.</h1>
        <p className="relative mt-4 text-sm leading-7 text-white/50">
          Réessayez dans un instant. Si le problème persiste, revenez à l’accueil et poursuivez votre navigation.
        </p>
        {error.digest && <p className="relative mt-4 text-[10px] text-white/25">Référence : {error.digest}</p>}
        <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
          <button onClick={() => reset()} type="button" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0a0a10] transition hover:-translate-y-0.5 hover:bg-white/90">
            <RefreshCw className="h-4 w-4" /> Réessayer
          </button>
          <Link href="/" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/12 px-5 py-3 text-sm font-medium text-white/65 transition hover:border-white/25 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Retour à l’accueil
          </Link>
        </div>
      </section>
    </main>
  );
}
