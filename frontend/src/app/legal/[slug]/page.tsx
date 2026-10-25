import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, FileText, Scale } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { LEGAL_DOCS, getLegalDoc } from "@/data/legal";

// Passez à true quand ces textes ont été relus par un juriste.
const REVIEWED = true;

export function generateStaticParams() {
  return LEGAL_DOCS.map((doc) => ({ slug: doc.slug }));
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) notFound();

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen overflow-hidden bg-[#07070b] px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:px-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-48 top-20 h-[32rem] w-[32rem] rounded-full bg-accent/8 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <Link href="/" className="group inline-flex items-center gap-2 text-xs font-medium text-white/45 transition hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            Retour à ATLAS
          </Link>

          {!REVIEWED && (
            <p className="mt-6 rounded-xl border border-amber-300/20 bg-amber-300/[0.06] px-4 py-3 text-sm text-amber-100/80">
              Texte provisoire, en attente de relecture. Les mentions à compléter seront renseignées avant la mise en ligne.
            </p>
          )}

          <header className="relative mt-7 overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d0d14] p-6 sm:p-10 lg:p-14">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_20%,rgba(124,92,255,.15),transparent_50%)]" />
            <div className="relative">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] text-accent-2">
                {slug === "conditions" ? <Scale className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
              </span>
              <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-2">Informations officielles</p>
              <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">{doc.title}</h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/50 sm:text-base sm:leading-8">{doc.intro}</p>
            </div>
          </header>

          <div className="mt-6 grid gap-3 lg:grid-cols-[0.38fr_1fr] lg:gap-6">
            <aside className="h-fit rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 lg:sticky lg:top-24">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">Dans ce document</p>
              <nav className="mt-4 flex flex-wrap gap-2 lg:flex-col" aria-label="Sommaire du document">
                {doc.sections.map((section, index) => (
                  <a key={section.title} href={`#legal-${index}`} className="rounded-full border border-white/[0.08] px-3 py-2 text-xs text-white/50 transition hover:border-white/20 hover:text-white lg:rounded-lg lg:border-transparent lg:px-2">
                    {String(index + 1).padStart(2, "0")} · {section.title}
                  </a>
                ))}
              </nav>
            </aside>

            <div className="flex flex-col gap-3">
              {doc.sections.map((section, index) => (
                <section id={`legal-${index}`} key={section.title} className="scroll-mt-28 rounded-2xl border border-white/[0.08] bg-[#0d0d14] p-5 sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.025] text-[10px] font-semibold text-accent-2">{String(index + 1).padStart(2, "0")}</span>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">{section.title}</h2>
                      {section.paragraphs?.map((paragraph) => (
                        <p key={paragraph} className="mt-4 text-sm leading-7 text-white/55">{paragraph}</p>
                      ))}
                      {section.items && (
                        <ul className="mt-4 flex flex-col gap-3">
                          {section.items.map((item) => (
                            <li key={item} className="flex items-start gap-3 text-sm leading-7 text-white/55">
                              <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2/70" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}