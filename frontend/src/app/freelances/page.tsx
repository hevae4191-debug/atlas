"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Compass,
  Layers3,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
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
  "w-full rounded-xl border border-white/10 bg-[#090910] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-accent/60 focus:ring-2 focus:ring-accent/15";

export default function FreelancesPage() {
  const router = useRouter();
  const [gigs, setGigs] = useState<Gig[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Category | "all">("all");
  const [query, setQuery] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [ordering, setOrdering] = useState<Gig | null>(null);
  const [brief, setBrief] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchGigs(filter === "all" ? undefined : filter)
      .then((data) => active && setGigs(data))
      .catch(() => active && setError("Impossible de charger les prestations."));
    return () => { active = false; };
  }, [filter, reloadKey]);

  useEffect(() => {
    if (!ordering) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !sending) {
        setOrdering(null);
        setBrief("");
        setSent(false);
        setOrderError(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [ordering, sending]);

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
    if (sending) return;
    setOrdering(null);
    setBrief("");
    setSent(false);
    setOrderError(null);
  }

  const filters: { id: Category | "all"; label: string }[] = [
    { id: "all", label: "Toutes les catégories" },
    ...CATEGORIES,
  ];

  const normalizedQuery = query.trim().toLowerCase();
  const visible = (gigs ?? []).filter((gig) => {
    const matchesQuery =
      !normalizedQuery ||
      gig.title.toLowerCase().includes(normalizedQuery) ||
      gig.description.toLowerCase().includes(normalizedQuery) ||
      gig.freelancer_name.toLowerCase().includes(normalizedQuery);
    return matchesQuery;
  });

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen overflow-hidden bg-[#07070b] px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:px-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-48 top-20 h-[36rem] w-[36rem] rounded-full bg-accent/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-48 top-[42rem] h-[30rem] w-[30rem] rounded-full bg-accent-2/[0.055] blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d0d14] p-6 sm:p-10 lg:p-14"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_30%,rgba(124,92,255,.18),transparent_48%)]" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-end">
              <div>
                <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-2 sm:text-xs">
                  <span className="h-px w-8 bg-accent-2/70" />
                  La création indépendante
                </p>
                <h1 className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-5xl lg:text-7xl">
                  Le talent d&apos;ici.
                  <span className="block text-white/40">Vos projets, en mieux.</span>
                </h1>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
                  Trouvez des graphistes et créateurs du Mali et d&apos;Afrique de l&apos;Ouest pour donner vie à vos idées. Découvrez les prestations, comparez et envoyez votre brief.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a href="#catalogue-freelances" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a10] transition hover:-translate-y-0.5 hover:bg-white/90">
                    Explorer les prestations <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  <Link href="/espace-freelance" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/12 px-6 py-3 text-sm font-medium text-white/70 transition hover:border-white/25 hover:text-white">
                    Proposer mes services <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-2xl border border-white/[0.09] bg-black/25 p-4 sm:p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-violet-200"><Layers3 className="h-5 w-5" /></span>
                  <p className="mt-5 text-[10px] uppercase tracking-[0.18em] text-white/35">Catégories</p>
                  <p className="mt-1 text-2xl font-semibold text-white">{CATEGORIES.length}</p>
                </div>
                <div className="rounded-2xl border border-white/[0.09] bg-black/25 p-4 sm:p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-2/20 bg-accent-2/[0.08] text-accent-2"><ShieldCheck className="h-5 w-5" /></span>
                  <p className="mt-5 text-[10px] uppercase tracking-[0.18em] text-white/35">Parcours</p>
                  <p className="mt-1 text-2xl font-semibold text-white">Guidé</p>
                </div>
                <p className="col-span-2 flex items-center gap-2 px-1 text-[10px] leading-5 text-white/35">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-accent-2/70" />
                  Une demande claire aide le créateur à comprendre votre besoin.
                </p>
              </div>
            </div>
          </motion.div>

          <div id="catalogue-freelances" className="mt-10 scroll-mt-28">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">Marketplace</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Prestations disponibles</h2>
              </div>
              <label className="flex min-h-12 w-full items-center gap-3 rounded-full border border-white/10 bg-white/[0.025] px-5 transition focus-within:border-accent/50 sm:max-w-sm">
                <Search className="h-4 w-4 shrink-0 text-white/35" />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher un service…" aria-label="Rechercher un service freelance" className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30" />
                {query && <button type="button" onClick={() => setQuery("")} className="text-xs text-white/40 hover:text-white">Effacer</button>}
              </label>
            </div>

            <nav className="mt-6 flex gap-2 overflow-x-auto pb-2" aria-label="Catégories de prestations">
              {filters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => { setError(null); setGigs(null); setFilter(item.id); }}
                  aria-pressed={filter === item.id}
                  className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-medium transition duration-200 ${
                    filter === item.id
                      ? "border-white bg-white text-[#09090f]"
                      : "border-white/10 bg-white/[0.02] text-white/55 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="mt-5 flex items-center justify-between border-b border-white/[0.08] pb-4 text-xs text-white/35">
              <p>{gigs ? `${visible.length} prestation(s)` : "Catalogue"}</p>
              <p className="hidden sm:block">Créateurs indépendants · Afrique de l&apos;Ouest</p>
            </div>

            <div className="mt-7">
              {error ? (
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-8 text-center">
                  <p role="alert" className="text-sm text-red-200">{error}</p>
                  <button type="button" onClick={() => { setError(null); setGigs(null); setReloadKey((key) => key + 1); }} className="mt-5 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/70 transition hover:text-white">Réessayer</button>
                </div>
              ) : gigs === null ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[0, 1, 2, 3, 4, 5].map((item) => <div key={item} className="h-72 animate-pulse rounded-[1.5rem] border border-white/[0.07] bg-white/[0.025]" />)}
                </div>
              ) : visible.length === 0 ? (
                <div className="flex flex-col items-center rounded-[1.5rem] border border-dashed border-white/12 bg-white/[0.02] px-6 py-12 text-center">
                  <Search className="h-6 w-6 text-white/30" />
                  <h3 className="mt-4 text-lg font-semibold text-white">Aucun résultat pour le moment.</h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-white/45">Essayez un autre terme ou choisissez une autre catégorie.</p>
                  <button type="button" onClick={() => { setQuery(""); setFilter("all"); }} className="mt-5 rounded-full border border-white/12 px-5 py-2.5 text-sm text-white/70 hover:text-white">Réinitialiser</button>
                </div>
              ) : (
                <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <AnimatePresence mode="popLayout">
                    {visible.map((gig, index) => (
                      <motion.li
                        key={gig.id}
                        layout
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.36, delay: Math.min(index, 7) * 0.035, ease: "easeOut" }}
                        whileHover={{ y: -4 }}
                        className="group flex min-w-0 flex-col overflow-hidden rounded-[1.45rem] border border-white/[0.09] bg-[#0d0d14] transition-colors duration-300 hover:border-white/20"
                      >
                        <div className="relative overflow-hidden border-b border-white/[0.07] bg-[linear-gradient(145deg,#171722,#0a0a10)] p-5">
                          <div aria-hidden="true" className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-accent/10 blur-3xl transition-opacity group-hover:bg-accent/20" />
                          <div className="relative flex items-start justify-between gap-3">
                            <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-white/55">
                              {CATEGORIES.find((category) => category.id === gig.category)?.label ?? "Création"}
                            </span>
                            <span className="rounded-full border border-accent/15 bg-accent/10 px-3 py-1.5 text-[9px] font-semibold text-violet-200">{TIERS.find((tier) => tier.id === gig.tier)?.label}</span>
                          </div>
                          <div className="relative mt-8 flex h-24 items-center justify-center">
                            <div aria-hidden="true" className="absolute h-20 w-20 rounded-2xl border border-white/[0.09] rotate-12 transition-transform duration-500 group-hover:rotate-[20deg]" />
                            <div aria-hidden="true" className="absolute h-16 w-16 rounded-2xl border border-accent/25 -rotate-6 transition-transform duration-500 group-hover:-rotate-12" />
                            <span className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#0d0d14] text-accent-2"><Sparkles className="h-5 w-5" /></span>
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                          <h3 className="text-base font-semibold leading-snug text-white/90">{gig.title}</h3>
                          {gig.description && <p className="mt-2 line-clamp-3 text-xs leading-5 text-white/45">{gig.description}</p>}
                          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] text-white/40">
                            <span className="font-medium text-white/65">{gig.freelancer_name}{gig.freelancer_city ? ` · ${gig.freelancer_city}` : ""}</span>
                            <span className="inline-flex items-center gap-1"><Star className="h-3 w-3 fill-amber-300 text-amber-300" />{gig.rating_avg !== null ? `${gig.rating_avg} (${gig.reviews_count})` : "Nouveau"}</span>
                            <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{gig.delivery_days} j</span>
                          </div>
                          <div className="mt-auto flex items-end justify-between gap-4 border-t border-white/[0.08] pt-5 mt-5">
                            <div>
                              <p className="text-[9px] uppercase tracking-[0.16em] text-white/35">Tarif de départ</p>
                              <p className="mt-1 text-xl font-semibold tracking-tight text-white">{formatXOF(gig.price)}</p>
                            </div>
                            <button type="button" onClick={() => setOrdering(gig)} className="group/order inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#0a0a10] transition hover:-translate-y-0.5 hover:bg-white/90">
                              Commander <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/order:translate-x-0.5 group-hover/order:-translate-y-0.5" />
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </motion.ul>
              )}
            </div>
          </div>

          <motion.div className="mt-16 flex flex-col justify-between gap-6 rounded-[1.5rem] border border-white/[0.08] bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:p-8" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5 }}>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-2">Vous êtes créatif ?</p>
              <h2 className="mt-2 text-xl font-semibold text-white sm:text-2xl">Faites découvrir votre savoir-faire.</h2>
              <p className="mt-2 text-sm text-white/45">Créez votre profil et publiez vos prestations après validation par ATLAS.</p>
            </div>
            <Link href="/espace-freelance" className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-white/12 px-5 py-3 text-sm font-semibold text-white/75 transition hover:border-white/25 hover:text-white">
              En savoir plus <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        <AnimatePresence>
          {ordering && (
            <motion.div
              className="fixed inset-0 z-[70] flex items-end justify-center bg-black/75 p-0 backdrop-blur-md sm:items-center sm:p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeOrder}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="order-dialog-title"
                className="relative max-h-[92svh] w-full max-w-xl overflow-y-auto rounded-t-[1.8rem] border border-white/10 bg-[#0d0d14] p-5 shadow-[0_30px_100px_-40px_rgba(0,0,0,.95)] sm:rounded-[1.8rem] sm:p-8"
                initial={{ opacity: 0, y: 18, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.99 }}
                transition={{ duration: 0.22 }}
                onClick={(event) => event.stopPropagation()}
              >
                <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-2">Nouvelle commande</p>
                    <h2 id="order-dialog-title" className="mt-2 text-2xl font-semibold tracking-tight text-white">{sent ? "Demande transmise" : ordering.title}</h2>
                    <p className="mt-2 text-xs leading-5 text-white/40">{ordering.freelancer_name} · {formatXOF(ordering.price)} · {ordering.delivery_days} jour(s)</p>
                  </div>
                  <button type="button" onClick={closeOrder} disabled={sending} aria-label="Fermer la fenêtre" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/55 transition hover:bg-white/[0.05] hover:text-white disabled:opacity-40"><X className="h-4 w-4" /></button>
                </div>

                {sent ? (
                  <div className="py-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-300/[0.08] text-emerald-200"><Check className="h-5 w-5" /></span>
                    <p className="mt-4 text-sm leading-7 text-white/65">Le freelance va répondre. Après son acceptation, ATLAS vous contacte pour le paiement (Orange Money ou Moov Money). Le freelance est payé après votre validation de la livraison.</p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <Link href="/espace-freelance" className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0a0a10]">Suivre mes commandes</Link>
                      <button type="button" onClick={closeOrder} className="rounded-full border border-white/12 px-5 py-3 text-sm text-white/65 hover:text-white">Fermer</button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleOrder} className="flex flex-col gap-4">
                    <label className="flex flex-col gap-2 text-xs font-medium text-white/60">
                      Décrivez votre besoin
                      <textarea required minLength={10} maxLength={3000} rows={5} placeholder="Nom de l&apos;entreprise, couleurs, style, texte à afficher…" value={brief} onChange={(event) => setBrief(event.target.value)} className={`${fieldClass} min-h-32 resize-y leading-6`} />
                    </label>
                    <p className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 text-xs leading-5 text-white/40">Vous payez via ATLAS uniquement après l&apos;acceptation du freelance. Il ne démarre qu&apos;une fois le paiement reçu.</p>
                    {orderError && <p role="alert" className="text-sm text-red-300">{orderError}</p>}
                    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                      <button type="button" onClick={closeOrder} disabled={sending} className="rounded-full border border-white/12 px-5 py-3 text-sm text-white/60 hover:text-white disabled:opacity-40">Annuler</button>
                      <button type="submit" disabled={sending} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a10] transition hover:bg-white/90 disabled:opacity-60">{sending ? "Envoi en cours…" : "Envoyer la commande"} <ArrowRight className="h-4 w-4" /></button>
                    </div>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}