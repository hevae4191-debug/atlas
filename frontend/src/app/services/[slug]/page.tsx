import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Clock, Users } from "lucide-react";
import { getPack, packs } from "@/data/packs";

// Passez à false quand les textes de packs.ts sont définitifs.
const PROVISIONAL = true;

export function generateStaticParams() {
  return packs.map((p) => ({ slug: p.slug }));
}

export default async function PackPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pack = getPack(slug);
  if (!pack) notFound();

  const sectionTitle =
    "mb-5 text-sm font-semibold uppercase tracking-wider text-muted";

  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-10">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/3 h-[30rem] w-[30rem] rounded-full bg-accent/15 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <Link href="/#services" className="text-sm text-muted hover:text-foreground">
          ← Tous les packs
        </Link>

        {PROVISIONAL && (
          <p className="mt-6 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-300">
            [À CONFIRMER] Contenu provisoire : les textes, délais et tarifs de
            cette page sont des exemples.
          </p>
        )}

        <header className="mt-8">
          <p className="text-sm uppercase tracking-[0.3em] text-accent-2">
            Pack
          </p>
          <h1 className="mt-3 text-5xl font-bold tracking-tight">
            {pack.name}
          </h1>
          <p className="mt-4 text-lg text-muted">{pack.summary}</p>

          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-accent-2" /> Délai : {pack.delay}
            </span>
            <span className="font-medium">Tarif : {pack.price}</span>
          </div>
        </header>

        <section className="mt-12 rounded-2xl border border-border bg-surface p-6">
          <h2 className={sectionTitle}>À qui s&apos;adresse ce pack</h2>
          <p className="flex items-start gap-3">
            <Users className="mt-0.5 h-5 w-5 shrink-0 text-accent-2" />
            {pack.audience}
          </p>
        </section>

        <section className="mt-10">
          <h2 className={sectionTitle}>Ce qui est inclus</h2>
          <ul className="flex flex-col gap-3">
            {pack.features.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                {f}
              </li>
            ))}
          </ul>
          {pack.options.length > 0 && (
            <>
              <h3 className="mb-3 mt-8 text-xs font-semibold uppercase tracking-wider text-muted">
                En option
              </h3>
              <ul className="flex flex-wrap gap-2">
                {pack.options.map((o) => (
                  <li
                    key={o}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                  >
                    {o}
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        <section className="mt-10">
          <h2 className={sectionTitle}>Comment ça se passe</h2>
          <ol className="flex flex-col gap-4">
            {pack.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium">{s.title}</p>
                  <p className="text-sm text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10">
          <h2 className={sectionTitle}>Questions fréquentes</h2>
          <div className="flex flex-col gap-4">
            {pack.faq.map((q) => (
              <div
                key={q.question}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <p className="font-medium">{q.question}</p>
                <p className="mt-2 text-sm text-muted">{q.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-14 flex flex-wrap gap-4">
          <Link
            href={`/?pack=${pack.slug}#contact`}
            className="rounded-full bg-accent px-8 py-3 font-medium text-white"
          >
            Demander ce pack
          </Link>
          <Link
            href="/#services"
            className="rounded-full border border-border px-8 py-3 font-medium hover:border-accent"
          >
            Comparer les packs
          </Link>
        </div>
      </div>
    </main>
  );
}