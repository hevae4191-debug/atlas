import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Clock } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CREATIVE_PROVISIONAL, creatives, getCreative } from "@/data/creative";

export function generateStaticParams() {
  return creatives.map((c) => ({ slug: c.slug }));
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
      <main className="relative min-h-screen overflow-hidden px-6 pb-24 pt-36">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/3 h-[30rem] w-[30rem] rounded-full bg-accent/15 blur-[140px]"
        />
        <div className="relative z-10 mx-auto max-w-3xl">
          <Link
            href="/#services"
            className="text-sm text-muted hover:text-foreground"
          >
            ← Tous les services
          </Link>

          {CREATIVE_PROVISIONAL && (
            <p className="mt-6 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-300">
              [À CONFIRMER] Contenu provisoire : prix, délais et détails à
              confirmer.
            </p>
          )}

          <p className="mt-8 text-sm uppercase tracking-[0.3em] text-accent-2">
            Service créatif
          </p>
          <h1 className="mt-3 text-5xl font-bold tracking-tight">
            {item.name}
          </h1>
          <p className="mt-4 text-lg text-muted">{item.summary}</p>

          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-accent-2" /> Délai : {item.delay}
            </span>
            <span className="font-medium">Tarif : {item.price}</span>
          </div>

          <h2 className="mb-5 mt-12 text-sm font-semibold uppercase tracking-wider text-muted">
            Ce que comprend ce service
          </h2>
          <ul className="flex flex-col gap-3">
            {item.features.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-14 flex flex-wrap gap-4">
            <Link
              href="/#contact"
              className="rounded-full bg-accent px-8 py-3 font-medium text-white"
            >
              Demander un devis
            </Link>
            <Link
              href="/#services"
              className="rounded-full border border-border px-8 py-3 font-medium hover:border-accent"
            >
              Voir tous les services
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}