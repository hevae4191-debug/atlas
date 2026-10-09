"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Clock, Star } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  CATEGORIES,
  TIERS,
  createOrder,
  fetchGigs,
  formatXOF,
  type Category,
  type Gig,
} from "@/lib/freelance-api";

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent";

export default function FreelancesPage() {
  const router = useRouter();
  const [gigs, setGigs] = useState<Gig[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Category | "all">("all");
  const [ordering, setOrdering] = useState<Gig | null>(null);
  const [brief, setBrief] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchGigs(filter === "all" ? undefined : filter)
      .then((d) => active && (setGigs(d), setError(null)))
      .catch(
        () => active && setError("Impossible de charger les prestations."),
      );
    return () => {
      active = false;
    };
  }, [filter]);

  async function handleOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!ordering) return;
    setSending(true);
    setOrderError(null);
    try {
      await createOrder(ordering.id, brief.trim());
      setSent(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Commande impossible.";
      if (msg.includes("Session expirée")) {
        router.push("/connexion");
        return;
      }
      setOrderError(msg);
    } finally {
      setSending(false);
    }
  }

  function closeOrder() {
    setOrdering(null);
    setBrief("");
    setSent(false);
    setOrderError(null);
  }

  const filters: { id: Category | "all"; label: string }[] = [
    { id: "all", label: "Tous" },
    ...CATEGORIES,
  ];

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen overflow-hidden px-6 pb-24 pt-36">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/4 h-[30rem] w-[30rem] rounded-full bg-accent/15 blur-[140px]"
        />
        <div className="relative z-10 mx-auto max-w-6xl">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-accent-2">
              Freelances
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              Des créatifs du Mali et d&apos;Afrique de l&apos;Ouest
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              Logos, affiches, flyers, filtres Snapchat et plus, dès 3 000 FCFA.
              Vous êtes designer ?{" "}
              <Link
                href="/espace-freelance"
                className="text-accent-2 underline"
              >
                Proposez vos services
              </Link>
              .
            </p>
          </motion.div>

          <nav
            className="mt-10 flex flex-wrap justify-center gap-2"
            aria-label="Catégories"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  filter === f.id
                    ? "bg-accent text-white"
                    : "border border-border text-muted hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
          </nav>

          <div className="mt-12">
            {error ? (
              <p className="rounded-2xl border border-border bg-surface p-8 text-center text-red-400">
                {error}
              </p>
            ) : gigs === null ? (
              <p className="text-center text-muted">Chargement...</p>
            ) : gigs.length === 0 ? (
              <p className="rounded-2xl border border-border bg-surface p-8 text-center text-muted">
                Aucune prestation pour le moment. Les premiers freelances
                arrivent bientôt.
              </p>
            ) : (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {gigs.map((g, i) => (
                  <motion.li
                    key={g.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: Math.min(i, 8) * 0.05 }}
                    className="flex flex-col rounded-2xl border border-border bg-surface p-6"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="uppercase tracking-[0.2em] text-accent-2">
                        {CATEGORIES.find((c) => c.id === g.category)?.label}
                      </span>
                      <span className="rounded-full bg-accent/15 px-3 py-1 text-accent">
                        {TIERS.find((t) => t.id === g.tier)?.label}
                      </span>
                    </div>
                    <h2 className="mt-3 text-lg font-semibold">{g.title}</h2>
                    {g.description && (
                      <p className="mt-2 line-clamp-3 text-sm text-muted">
                        {g.description}
                      </p>
                    )}
                    <p className="mt-4 text-sm">
                      {g.freelancer_name}
                      {g.freelancer_city ? ` · ${g.freelancer_city}` : ""}
                    </p>
                    <p className="mt-1 flex items-center gap-3 text-xs text-muted">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                        {g.rating_avg !== null
                          ? `${g.rating_avg} (${g.reviews_count})`
                          : "Nouveau"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {g.delivery_days} j
                      </span>
                      <span>{g.completed} réalisée(s)</span>
                    </p>
                    <p className="mt-4 text-xl font-bold">
                      {formatXOF(g.price)}
                    </p>
                    <button
                      type="button"
                      onClick={() => setOrdering(g)}
                      className="mt-4 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white"
                    >
                      Commander
                    </button>
                  </motion.li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {ordering && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
            onClick={closeOrder}
          >
            <div
              role="dialog"
              aria-modal="true"
              className="w-full max-w-lg rounded-3xl border border-border bg-surface p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {sent ? (
                <div className="text-center">
                  <h2 className="text-2xl font-bold">Commande envoyée</h2>
                  <p className="mt-3 text-muted">
                    Le freelance va répondre. Après son acceptation, ATLAS vous
                    contacte pour le paiement (Orange Money ou Moov Money). Le
                    freelance est payé après votre validation de la livraison.
                  </p>
                  <Link
                    href="/espace-freelance"
                    className="mt-6 inline-block rounded-full bg-accent px-7 py-3 text-sm font-medium text-white"
                  >
                    Suivre mes commandes
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleOrder} className="flex flex-col gap-4">
                  <h2 className="text-2xl font-bold">{ordering.title}</h2>
                  <p className="text-muted">
                    {ordering.freelancer_name} · {formatXOF(ordering.price)} ·{" "}
                    {ordering.delivery_days} jour(s)
                  </p>
                  <textarea
                    required
                    minLength={10}
                    maxLength={3000}
                    rows={5}
                    placeholder="Décrivez votre besoin (nom de l'entreprise, couleurs, style, texte à afficher...)"
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    className={fieldClass}
                  />
                  <p className="text-xs text-muted">
                    Vous payez via ATLAS uniquement après l&apos;acceptation du
                    freelance. Il ne démarre qu&apos;une fois le paiement reçu.
                  </p>
                  {orderError && (
                    <p className="text-sm text-red-400">{orderError}</p>
                  )}
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={sending}
                      className="rounded-full bg-accent px-7 py-3 text-sm font-medium text-white disabled:opacity-60"
                    >
                      {sending ? "Envoi..." : "Envoyer la commande"}
                    </button>
                    <button
                      type="button"
                      onClick={closeOrder}
                      className="rounded-full border border-border px-7 py-3 text-sm hover:border-accent"
                    >
                      Annuler
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}