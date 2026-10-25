import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Layers3,
  Users,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getPack, packs } from "@/data/packs";

export function generateStaticParams() {
  return packs.map((pack) => ({ slug: pack.slug }));
}

export default async function PackPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pack = getPack(slug);
  if (!pack) notFound();

  const sectionLabel =
    "text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35";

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

          {pack.provisional && (
            <p className="mt-6 rounded-xl border border-amber-300/20 bg-amber-300/[0.06] px-4 py-3 text-sm text-amber-100/80">
              Informations provisoires : prix, délais et contenu à confirmer avant commande.
            </p>
          )}

          <div className="mt-7 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <header className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d0d14] p-6 sm:p-10 lg:p-12">
              <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(124,92,255,.18),transparent_50%)]" />
              <div className="relative">
                <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-2 sm:text-xs">
                  <span className="h-px w-8 bg-accent-2/70" />
                  Offre ATLAS
                </p>
                <h1 className="max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">{pack.name}</h1>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">{pack.summary}</p>

                <div className="mt-8 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3.5 py-2 text-xs text-white/55">
                    <Clock className="h-3.5 w-3.5 text-accent-2" />
                    {pack.delay}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3.5 py-2 text-xs text-white/55">
                    <Users className="h-3.5 w-3.5 text-accent-2" />
                    Adapté à votre activité
                  </span>
                </div>
              </div>
            </header>

            <aside className="relative flex flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[#11111a] p-6 sm:p-8 lg:p-9">
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent-2/[0.08] blur-3xl" />
              <div className="relative flex items-center justify-between gap-3">
                <span className={sectionLabel}>Votre investissement</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] text-accent-2"><Layers3 className="h-5 w-5" /></span>
              </div>
              <p className="relative mt-7 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{pack.price}</p>
              <p className="relative mt-3 text-sm leading-6 text-white/45">Un accompagnement organisé, avec une vision claire des étapes et des livrables.</p>
              <div className="relative mt-7 border-t border-white/[0.09] pt-6">
                <p className={sectionLabel}>Pour qui ?</p>
                <p className="mt-3 text-sm leading-7 text-white/65">{pack.audience}</p>
              </div>
              <div className="relative mt-auto flex flex-col gap-3 pt-8">
                <Link href={`/?pack=${pack.slug}#contact`} className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a10] transition hover:-translate-y-0.5 hover:bg-white/90">
                  Demander ce pack <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/#services" className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 px-6 py-3 text-sm font-medium text-white/65 transition hover:border-white/25 hover:text-white">
                  Comparer les offres
                </Link>
              </div>
            </aside>
          </div>

          <section className="mt-16 sm:mt-20">
            <div className="grid gap-4 border-b border-white/[0.08] pb-6 sm:grid-cols-[1fr_0.8fr] sm:items-end">
              <div>
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-2">Le contenu de l&apos;offre</p>
                <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">Ce qui est inclus.</h2>
              </div>
              <p className="text-sm leading-6 text-white/45">Chaque élément est pensé pour avancer avec méthode, de la définition du besoin à la livraison.</p>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {pack.features.map((feature, index) => (
                <li key={feature} className="group flex min-h-28 gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.04]">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-accent-2/15 bg-accent-2/[0.07] text-accent-2">
                    <Check className="h-4 w-4" />
                  </span>
                  <span>
                    <span className={sectionLabel}>Élément {String(index + 1).padStart(2, "0")}</span>
                    <span className="mt-2 block text-sm leading-6 text-white/70">{feature}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {pack.options.length > 0 && (
            <section className="mt-14 rounded-[1.5rem] border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-white">En option ou non inclus</h2>
              <p className="mt-2 text-sm text-white/40">Ces éléments peuvent nécessiter un devis ou un budget distinct.</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {pack.options.map((option) => (
                  <li key={option} className="flex items-start gap-3 text-sm leading-6 text-white/55">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/25" />
                    {option}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-16 sm:mt-20">
            <div className="max-w-2xl">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-2">Méthode</p>
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">Un déroulement transparent.</h2>
              <p className="mt-4 text-sm leading-7 text-white/45">Les grandes étapes pour garder le projet lisible et aligné avec vos objectifs.</p>
            </div>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {pack.steps.map((step, index) => (
                <li key={step.title} className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d0d14] p-5 sm:p-6">
                  <span className="text-3xl font-semibold tracking-[-0.05em] text-white/20">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-5 text-sm font-semibold text-white/90">{step.title}</h3>
                  <p className="mt-2 text-xs leading-6 text-white/45">{step.text}</p>
                  {index < pack.steps.length - 1 && <span aria-hidden="true" className="absolute right-5 top-6 hidden text-white/15 lg:block"><ArrowRight className="h-4 w-4" /></span>}
                </li>
              ))}
            </ol>
          </section>

          {pack.faq.length > 0 && (
            <section className="mt-16 border-t border-white/[0.08] pt-10 sm:mt-20 sm:pt-12">
              <div className="max-w-2xl">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-2">Questions fréquentes</p>
                <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">Avant de vous lancer.</h2>
              </div>
              <div className="mt-7 grid gap-3 md:grid-cols-2">
                {pack.faq.map((item) => (
                  <details key={item.question} className="group rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 open:border-white/15 open:bg-white/[0.035] sm:p-6">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-sm font-semibold leading-6 text-white/80 marker:content-none [&::-webkit-details-marker]:hidden">
                      {item.question}
                      <span aria-hidden="true" className="mt-0.5 text-lg leading-none text-accent-2 transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-4 border-t border-white/[0.08] pt-4 text-sm leading-7 text-white/50">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <div className="mt-14 flex flex-col justify-between gap-5 rounded-[1.5rem] border border-white/10 bg-[linear-gradient(110deg,rgba(124,92,255,.12),rgba(13,13,20,.8)_55%,rgba(34,211,238,.06))] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">On en parle ?</p>
              <h2 className="mt-2 text-xl font-semibold text-white sm:text-2xl">Votre projet peut commencer maintenant.</h2>
            </div>
            <Link href={`/?pack=${pack.slug}#contact`} className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a10] transition hover:-translate-y-0.5 hover:bg-white/90">
              Parler à ATLAS <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}