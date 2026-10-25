import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  MessageCircle,
  Palette,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CREATIVE_PROVISIONAL, creatives, getCreative } from "@/data/creative";

export function generateStaticParams() {
  return creatives.map((creative) => ({ slug: creative.slug }));
}

export default async function CreativePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getCreative(slug);
  if (!item) notFound();

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen overflow-hidden bg-[#07070b] px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:px-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-48 top-20 h-[34rem] w-[34rem] rounded-full bg-accent/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <Link href="/#services" className="group inline-flex items-center gap-2 text-xs font-medium text-white/45 transition hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            Tous les services
          </Link>

          {CREATIVE_PROVISIONAL && (
            <p className="mt-6 rounded-xl border border-amber-300/20 bg-amber-300/[0.06] px-4 py-3 text-sm text-amber-100/80">
              Informations provisoires : prix, délais et détails à confirmer avant commande.
            </p>
          )}

          <div className="mt-7 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
            <header className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d0d14] p-6 sm:p-10 lg:p-12">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgba(34,211,238,.13),transparent_48%)]" />
              <div className="relative">
                <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-2 sm:text-xs">
                  <span className="h-px w-8 bg-accent-2/70" />
                  Studio créatif ATLAS
                </p>
                <h1 className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">{item.name}</h1>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">{item.summary}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3.5 py-2 text-xs text-white/55"><Clock className="h-3.5 w-3.5 text-accent-2" />{item.delay}</span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3.5 py-2 text-xs text-white/55"><Palette className="h-3.5 w-3.5 text-accent-2" />Création sur mesure</span>
                </div>
              </div>
            </header>

            <aside className="relative flex flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[#11111a] p-6 sm:p-8 lg:p-9">
              <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
              <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-violet-200"><Sparkles className="h-5 w-5" /></span>
              <p className="relative mt-7 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">Tarification</p>
              <p className="relative mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{item.price}</p>
              <p className="relative mt-3 text-sm leading-6 text-white/45">Le brief permet de cadrer le besoin, le format, les délais et le devis avant le démarrage.</p>
              <div className="relative mt-7 border-t border-white/[0.09] pt-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">Inclus dans le service</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {item.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm leading-6 text-white/65">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-accent-2" />{feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative mt-auto flex flex-col gap-3 pt-8">
                <Link href="/#contact" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a10] transition hover:-translate-y-0.5 hover:bg-white/90">
                  Demander un devis <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/#services" className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 px-6 py-3 text-sm font-medium text-white/65 transition hover:border-white/25 hover:text-white">
                  Voir tous les services
                </Link>
              </div>
            </aside>
          </div>

          <section className="mt-16 sm:mt-20">
            <div className="grid gap-4 border-b border-white/[0.08] pb-6 sm:grid-cols-[1fr_0.8fr] sm:items-end">
              <div>
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-2">Notre approche</p>
                <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">Un rendu pensé pour votre marque.</h2>
              </div>
              <p className="text-sm leading-6 text-white/45">Nous cadrons votre demande avant la réalisation afin de garder une direction claire et cohérente.</p>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {item.features.map((feature, index) => (
                <li key={feature} className="flex min-h-24 gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.04]">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-accent-2/15 bg-accent-2/[0.07] text-accent-2"><Check className="h-4 w-4" /></span>
                  <span>
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-white/30">Point {String(index + 1).padStart(2, "0")}</span>
                    <span className="mt-2 block text-sm leading-6 text-white/70">{feature}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-14 flex flex-col justify-between gap-5 rounded-[1.5rem] border border-white/10 bg-[linear-gradient(110deg,rgba(34,211,238,.08),rgba(13,13,20,.8)_55%,rgba(124,92,255,.09))] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">Parlons de votre idée</p>
              <h2 className="mt-2 text-xl font-semibold text-white sm:text-2xl">Commençons par un brief clair.</h2>
            </div>
            <Link href="/#contact" className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a10] transition hover:-translate-y-0.5 hover:bg-white/90">
              <MessageCircle className="h-4 w-4" /> Contacter ATLAS <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}