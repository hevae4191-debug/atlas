import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { LEGAL_DOCS, getLegalDoc } from "@/data/legal";

// Passez à true quand ces textes ont été relus par un juriste.
const REVIEWED = false;

export function generateStaticParams() {
  return LEGAL_DOCS.map((d) => ({ slug: d.slug }));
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
      <main className="min-h-screen px-6 pb-24 pt-36">
        <div className="mx-auto max-w-3xl">
          {!REVIEWED && (
            <p className="mb-8 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-300">
              [À CONFIRMER] Texte provisoire, en attente de relecture. Les
              mentions [À COMPLÉTER] seront renseignées avant la mise en ligne.
            </p>
          )}
          <h1 className="text-4xl font-bold tracking-tight">{doc.title}</h1>
          <p className="mt-4 text-muted">{doc.intro}</p>

          <div className="mt-12 flex flex-col gap-10">
            {doc.sections.map((s) => (
              <section key={s.title}>
                <h2 className="text-xl font-semibold">{s.title}</h2>
                {s.paragraphs?.map((p) => (
                  <p key={p} className="mt-3 text-muted">
                    {p}
                  </p>
                ))}
                {s.items && (
                  <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-muted">
                    {s.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}