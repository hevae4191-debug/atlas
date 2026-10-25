import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="relative flex min-h-[80svh] items-center overflow-hidden bg-[#07070b] px-5 pb-20 pt-28 sm:px-8 sm:pt-32 lg:px-10">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-accent/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-[28rem] w-[28rem] rounded-full bg-accent-2/[0.06] blur-3xl" />
        <div className="relative mx-auto w-full max-w-5xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d0d14] p-7 text-center sm:p-12 lg:p-16">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(124,92,255,.15),transparent_58%)]" />
            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.035] text-accent-2">
              <Compass className="h-7 w-7" strokeWidth={1.4} />
            </div>
            <p className="relative mt-8 text-[10px] font-semibold uppercase tracking-[0.28em] text-accent-2">Erreur 404</p>
            <h1 className="relative mt-4 text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
              Cette page a pris
              <span className="block text-white/40">un autre chemin.</span>
            </h1>
            <p className="relative mx-auto mt-5 max-w-xl text-sm leading-7 text-white/50 sm:text-base sm:leading-8">
              Le lien est peut-être ancien ou l’adresse contient une erreur. Revenez à l’accueil ou explorez les services ATLAS.
            </p>
            <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a10] transition hover:-translate-y-0.5 hover:bg-white/90">
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                Retour à l’accueil
              </Link>
              <Link href="/#services" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/12 px-6 py-3 text-sm font-medium text-white/70 transition hover:border-white/25 hover:text-white">
                Explorer les services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
