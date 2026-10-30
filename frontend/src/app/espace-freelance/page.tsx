"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogOut, LayoutDashboard, Wrench, Images, BriefcaseBusiness, UserRound, ShoppingBag, Inbox } from "lucide-react";
import WorkspaceRail from "@/components/workspace/WorkspaceRail";
import OrderConversation from "@/components/freelance/OrderConversation";
import { logout, fetchMe, type User } from "@/lib/auth";
import {
  CATEGORIES,
  COMMISSION_PERCENT,
  ORDER_STATUS,
  PAYMENT_STATUS,
  TIERS,
  createGig,
  createPortfolioItem,
  deletePortfolioItem,
  fetchMyPortfolio,
  updatePortfolioItem,
  deleteGig,
  deliverOrder,
  downloadOrderFile,
  fetchMyGigs,
  fetchMyOrders,
  fetchMyProfile,
  fetchReceivedOrders,
  formatXOF,
  type PortfolioItem,
  respondOrder,
  reviewOrder,
  saveMyProfile,
  updateGig,
  validateOrder,
  type Category,
  type Gig,
  type Order,
  type Profile,
  type Tier,
} from "@/lib/freelance-api";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[#090910] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-accent/60 focus:ring-2 focus:ring-accent/15 disabled:opacity-50";
const labelClass = "mb-2 block text-xs font-medium text-white/50";
const navLink =
  "rounded-full border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs font-medium text-white/65 transition hover:border-white/25 hover:text-white";
const smallBtn =
  "rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-white/60 transition hover:border-white/25 hover:text-white disabled:opacity-50";

function msgOf(err: unknown, fallback: string) {
  return err instanceof Error ? err.message : fallback;
}

function Box({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-[1.35rem] border border-white/[0.09] bg-[#0d0d14] p-6 text-center text-sm text-white/45 sm:p-8">
      {children}
    </p>
  );
}

// ---------- Mon profil ----------

function ProfileForm({
  initial,
  onSaved,
}: {
  initial: Profile | null;
  onSaved: (p: Profile) => void;
}) {
  const [name, setName] = useState(initial?.display_name ?? "");
  const [bio, setBio] = useState(initial?.bio ?? "");
  const [skills, setSkills] = useState(initial?.skills ?? "");
  const [city, setCity] = useState(initial?.city ?? "");
  const [phone, setPhone] = useState(initial?.phone ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      onSaved(
        await saveMyProfile({
          display_name: name,
          bio,
          skills,
          city,
          phone,
        }),
      );
    } catch (err) {
      setError(msgOf(err, "Enregistrement impossible."));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
      {initial && (
        <p className="md:col-span-2 text-sm">
          Statut :{" "}
          <span className="font-medium">
            {initial.status === "approved"
              ? "Validé par ATLAS"
              : initial.status === "pending"
                ? "En attente de validation par ATLAS"
                : "Refusé : contactez ATLAS"}
          </span>
        </p>
      )}
      <div>
        <label className={labelClass}>Nom affiché</label>
        <input required minLength={2} maxLength={120} value={name} onChange={(e) => setName(e.target.value)} className={fieldClass} />
      </div>
      <div>
        <label className={labelClass}>Ville</label>
        <input maxLength={80} value={city} onChange={(e) => setCity(e.target.value)} className={fieldClass} />
      </div>
      <div>
        <label className={labelClass}>Téléphone / WhatsApp (visible d&apos;ATLAS seulement)</label>
        <input required minLength={6} maxLength={30} value={phone} onChange={(e) => setPhone(e.target.value)} className={fieldClass} />
      </div>
      <div>
        <label className={labelClass}>Compétences (ex : logo, affiche, Snapchat)</label>
        <input maxLength={250} value={skills} onChange={(e) => setSkills(e.target.value)} className={fieldClass} />
      </div>
      <div className="md:col-span-2">
        <label className={labelClass}>Présentation</label>
        <textarea rows={4} maxLength={1500} value={bio} onChange={(e) => setBio(e.target.value)} className={fieldClass} />
      </div>
      {error && <p className="md:col-span-2 text-sm text-red-300">{error}</p>}
      <div className="md:col-span-2">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-accent px-7 py-3 text-sm font-medium text-white disabled:opacity-60"
        >
          {saving
            ? "Enregistrement..."
            : initial
              ? "Enregistrer"
              : "Envoyer ma candidature"}
        </button>
      </div>
    </form>
  );
}

// ---------- Mes prestations ----------

type Draft = {
  title: string;
  description: string;
  category: Category;
  tier: Tier;
  price: string;
  delivery_days: string;
  is_active: boolean;
};
const emptyDraft: Draft = {
  title: "",
  description: "",
  category: "logo",
  tier: "essentiel",
  price: "3000",
  delivery_days: "3",
  is_active: true,
};

function GigsManager() {
  const [gigs, setGigs] = useState<Gig[] | null>(null);
  const [editing, setEditing] = useState<number | "new" | null>(null);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      setGigs(await fetchMyGigs());
    } catch (err) {
      setError(msgOf(err, "Chargement impossible."));
    }
  }, []);
  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  const minPrice = TIERS.find((t) => t.id === draft.tier)?.min ?? 0;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const payload = {
      title: draft.title.trim(),
      description: draft.description.trim(),
      category: draft.category,
      tier: draft.tier,
      price: Math.round(Number(draft.price)),
      delivery_days: Math.round(Number(draft.delivery_days)),
      is_active: draft.is_active,
    };
    try {
      if (editing === "new") await createGig(payload);
      else if (typeof editing === "number") await updateGig(editing, payload);
      setEditing(null);
      await load();
    } catch (err) {
      setError(msgOf(err, "Enregistrement impossible."));
    } finally {
      setSaving(false);
    }
  }

  async function remove(g: Gig) {
    if (!window.confirm(`Supprimer « ${g.title} » ?`)) return;
    try {
      await deleteGig(g.id);
      await load();
    } catch (err) {
      setError(msgOf(err, "Suppression impossible."));
    }
  }

  if (editing !== null) {
    return (
      <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className={labelClass}>Titre</label>
          <input required minLength={3} maxLength={150} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} className={fieldClass} />
        </div>
        <div className="md:col-span-2">
          <label className={labelClass}>Description (ce qui est inclus)</label>
          <textarea rows={4} maxLength={3000} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} className={fieldClass} />
        </div>
        <div>
          <label className={labelClass}>Catégorie</label>
          <select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value as Category })} className={fieldClass}>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Niveau</label>
          <select
            value={draft.tier}
            onChange={(e) => {
              const tier = e.target.value as Tier;
              const min = TIERS.find((t) => t.id === tier)?.min ?? 0;
              setDraft({
                ...draft,
                tier,
                price: Number(draft.price) < min ? String(min) : draft.price,
              });
            }}
            className={fieldClass}
          >
            {TIERS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label} (dès {formatXOF(t.min)})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Prix en FCFA (minimum {formatXOF(minPrice)})</label>
          <input required type="number" min={minPrice} step={1} value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} className={fieldClass} />
          <p className="mt-1 text-xs text-white/45">
            Vous recevrez {formatXOF(Math.max(0, Number(draft.price) - Math.floor((Number(draft.price) * COMMISSION_PERCENT) / 100)))} (commission ATLAS : {COMMISSION_PERCENT} %).
          </p>
        </div>
        <div>
          <label className={labelClass}>Délai de livraison (jours)</label>
          <input required type="number" min={1} max={60} value={draft.delivery_days} onChange={(e) => setDraft({ ...draft, delivery_days: e.target.value })} className={fieldClass} />
        </div>
        <label className="flex items-center gap-2 text-sm md:col-span-2">
          <input type="checkbox" checked={draft.is_active} onChange={(e) => setDraft({ ...draft, is_active: e.target.checked })} />
          Visible sur la vitrine
        </label>
        {error && <p className="md:col-span-2 text-sm text-red-300">{error}</p>}
        <div className="flex gap-3 md:col-span-2">
          <button type="submit" disabled={saving} className="rounded-full bg-accent px-7 py-3 text-sm font-medium text-white disabled:opacity-60">
            {saving ? "Enregistrement..." : "Enregistrer"}
          </button>
          <button type="button" onClick={() => { setEditing(null); setError(null); }} className="rounded-full border border-white/10 px-7 py-3 text-sm hover:border-white/25">
            Annuler
          </button>
        </div>
      </form>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-white/45">
          Mes prestations ({gigs?.length ?? 0})
        </h3>
        <button type="button" onClick={() => { setDraft(emptyDraft); setEditing("new"); setError(null); }} className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-white">
          Nouvelle prestation
        </button>
      </div>
      {error && <p className="mb-4 text-sm text-red-300">{error}</p>}
      {gigs === null ? (
        <Box>Chargement...</Box>
      ) : gigs.length === 0 ? (
        <Box>Aucune prestation. Créez la première.</Box>
      ) : (
        <ul className="flex flex-col gap-4">
          {gigs.map((g) => (
            <li key={g.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-5">
              <div>
                <p className="font-medium">{g.title}</p>
                <p className="mt-1 text-sm text-white/45">
                  {TIERS.find((t) => t.id === g.tier)?.label} · {formatXOF(g.price)} · {g.delivery_days} j · {g.is_active ? "Visible" : "Masquée"}
                </p>
              </div>
              <div className="flex gap-2">
                <button type="button" className={smallBtn} onClick={() => {
                  setDraft({
                    title: g.title,
                    description: g.description,
                    category: g.category,
                    tier: g.tier,
                    price: String(g.price),
                    delivery_days: String(g.delivery_days),
                    is_active: g.is_active,
                  });
                  setEditing(g.id);
                  setError(null);
                }}>Modifier</button>
                <button type="button" className={smallBtn} onClick={() => remove(g)}>Supprimer</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ---------- Commandes (carte commune) ----------

function Meta({ o }: { o: Order }) {
  return (
    <>
      <p className="text-xs text-white/45">
        {ORDER_STATUS[o.status] ?? o.status} · {PAYMENT_STATUS[o.payment_status] ?? o.payment_status}
      </p>
      <p className="mt-3 whitespace-pre-wrap text-sm">{o.brief}</p>
    </>
  );
}

function ReceivedOrders({ userId }: { userId: number }) {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<number | null>(null);
  const [files, setFiles] = useState<Record<number, File | null>>({});
  const [notes, setNotes] = useState<Record<number, string>>({});

  const load = useCallback(async () => {
    try {
      setOrders(await fetchReceivedOrders());
    } catch (err) {
      setError(msgOf(err, "Chargement impossible."));
    }
  }, []);
  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  async function act(id: number, fn: () => Promise<unknown>) {
    setBusy(id);
    setError(null);
    try {
      await fn();
      await load();
    } catch (err) {
      setError(msgOf(err, "Action impossible."));
    } finally {
      setBusy(null);
    }
  }

  if (orders === null) return <Box>Chargement...</Box>;
  if (orders.length === 0) return <Box>Aucune commande reçue pour l&apos;instant.</Box>;

  return (
    <div>
      {error && <p className="mb-4 text-sm text-red-300">{error}</p>}
      <ul className="flex flex-col gap-4">
        {orders.map((o) => (
          <li key={o.id} className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-5">
            <p className="font-medium">{o.gig_title} · {formatXOF(o.price)}</p>
            <p className="text-sm text-white/45">
              Client : {o.client_name} · vous recevrez {formatXOF(o.payout)}
            </p>
            <Meta o={o} />
            <OrderConversation orderId={o.id} userId={userId} readOnly={["terminee","annulee","refusee"].includes(o.status)} />
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {o.status === "demandee" && (
                <>
                  <button type="button" disabled={busy === o.id} className={smallBtn} onClick={() => act(o.id, () => respondOrder(o.id, true))}>Accepter</button>
                  <button type="button" disabled={busy === o.id} className={smallBtn} onClick={() => act(o.id, () => respondOrder(o.id, false))}>Refuser</button>
                </>
              )}
              {o.status === "acceptee" && o.payment_status !== "recu" && (
                <p className="text-sm text-amber-300">
                  En attente du paiement du client. Ne commencez qu&apos;après la confirmation d&apos;ATLAS.
                </p>
              )}
              {o.status === "acceptee" && o.payment_status === "recu" && (
                <div className="flex w-full flex-col gap-3">
                  <input type="file" accept=".pdf,.zip,.png,.jpg,.jpeg,.webp" onChange={(e) => setFiles({ ...files, [o.id]: e.target.files?.[0] ?? null })} className="text-sm text-white/45" />
                  <input placeholder="Message pour le client (facultatif)" maxLength={1000} value={notes[o.id] ?? ""} onChange={(e) => setNotes({ ...notes, [o.id]: e.target.value })} className={fieldClass} />
                  <button
                    type="button"
                    disabled={busy === o.id || !files[o.id]}
                    className={`${smallBtn} w-fit`}
                    onClick={() => {
                      const f = files[o.id];
                      if (f) act(o.id, () => deliverOrder(o.id, f, notes[o.id] ?? ""));
                    }}
                  >
                    {busy === o.id ? "Envoi..." : "Livrer le fichier"}
                  </button>
                  <p className="text-xs text-white/45">PDF, ZIP, PNG, JPEG ou WebP, 25 Mo maximum.</p>
                </div>
              )}
              {o.has_file && (
                <p className="text-sm text-white/45">Livré : {o.delivery_name}</p>
              )}
              {o.rating !== null && (
                <p className="text-sm">Avis du client : {o.rating}/5 {o.review ? `« ${o.review} »` : ""}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MyOrders({ userId }: { userId: number }) {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<number | null>(null);
  const [rating, setRating] = useState<Record<number, number>>({});
  const [review, setReview] = useState<Record<number, string>>({});

  const load = useCallback(async () => {
    try {
      setOrders(await fetchMyOrders());
    } catch (err) {
      setError(msgOf(err, "Chargement impossible."));
    }
  }, []);
  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  async function act(id: number, fn: () => Promise<unknown>) {
    setBusy(id);
    setError(null);
    try {
      await fn();
      await load();
    } catch (err) {
      setError(msgOf(err, "Action impossible."));
    } finally {
      setBusy(null);
    }
  }

  if (orders === null) return <Box>Chargement...</Box>;
  if (orders.length === 0)
    return (
      <Box>
        Vous n&apos;avez pas encore commandé. <Link href="/freelances" className="text-accent-2 underline">Voir les freelances</Link>
      </Box>
    );

  return (
    <div>
      {error && <p className="mb-4 text-sm text-red-300">{error}</p>}
      <ul className="flex flex-col gap-4">
        {orders.map((o) => (
          <li key={o.id} className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-5">
            <p className="font-medium">{o.gig_title} · {formatXOF(o.price)}</p>
            <p className="text-sm text-white/45">Freelance : {o.freelancer_name}</p>
            <Meta o={o} />
            {o.status === "acceptee" && o.payment_status === "a_payer" && (
              <p className="mt-3 text-sm text-amber-300">
                Le freelance a accepté. ATLAS vous contactera pour le paiement.
              </p>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {o.has_file && (
                <button type="button" className={smallBtn} onClick={() => act(o.id, () => downloadOrderFile(o.id, o.delivery_name ?? "livraison"))}>
                  Télécharger la livraison
                </button>
              )}
              {o.status === "livree" && (
                <button type="button" disabled={busy === o.id} className={smallBtn} onClick={() => act(o.id, () => validateOrder(o.id))}>
                  Valider la livraison
                </button>
              )}
            </div>
            {o.delivery_note && <p className="mt-3 text-sm text-white/45">Message du freelance : {o.delivery_note}</p>}
            {o.status === "terminee" && o.rating === null && (
              <div className="mt-4 flex flex-col gap-3">
                <select value={rating[o.id] ?? 5} onChange={(e) => setRating({ ...rating, [o.id]: Number(e.target.value) })} className={fieldClass}>
                  {[5, 4, 3, 2, 1].map((n) => (<option key={n} value={n}>{n} sur 5</option>))}
                </select>
                <input placeholder="Votre avis (facultatif)" maxLength={1000} value={review[o.id] ?? ""} onChange={(e) => setReview({ ...review, [o.id]: e.target.value })} className={fieldClass} />
                <button type="button" disabled={busy === o.id} className={`${smallBtn} w-fit`} onClick={() => act(o.id, () => reviewOrder(o.id, rating[o.id] ?? 5, review[o.id] ?? ""))}>
                  Publier mon avis
                </button>
              </div>
            )}
            {o.rating !== null && <p className="mt-3 text-sm">Votre avis : {o.rating}/5</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}


function FreelanceOverview({ profile, approved, onNavigate }: { profile: Profile | null; approved: boolean; onNavigate: (tab: Tab) => void }) {
  const [gigs, setGigs] = useState<Gig[]>([]);
  const [received, setReceived] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    Promise.all([
      fetchReceivedOrders().catch(() => [] as Order[]),
      approved ? fetchMyGigs().catch(() => [] as Gig[]) : Promise.resolve([] as Gig[]),
    ]).then(([orders, offers]) => { if (active) { setReceived(orders); setGigs(offers); } })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [approved]);
  const pending = received.filter(o => o.status === "demandee").length;
  const ongoing = received.filter(o => ["acceptee", "livree"].includes(o.status)).length;
  const completed = received.filter(o => o.status === "terminee").length;
  const card = "relative overflow-hidden rounded-[1.5rem] border border-white/[.09] bg-gradient-to-br from-white/[.045] via-[#0d0d14] to-[#0d0d14] p-5 shadow-[0_24px_80px_-55px_rgba(0,0,0,.95)] sm:p-6";
  const profileFields = [profile?.display_name, profile?.bio, profile?.skills, profile?.city, profile?.phone].filter((value) => Boolean(value && String(value).trim())).length;
  const profileCompletion = Math.round((profileFields / 5) * 100);
  return <div className="space-y-6">
    <section className="relative isolate overflow-hidden rounded-[1.7rem] border border-white/10 bg-gradient-to-br from-[#21183b] via-[#0d0d14] to-[#101c25] p-6 shadow-[0_24px_80px_-50px_rgba(0,0,0,.95)] sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-16 -z-10 h-56 w-56 rounded-full bg-accent/20 blur-[85px]"/><p className="text-xs font-semibold uppercase tracking-[.22em] text-accent-2">Votre activité freelance</p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{profile ? `Bonjour ${profile.display_name.split(" ")[0]}.` : "Construisez votre profil professionnel."}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-white/50">{approved ? "Gérez votre catalogue, répondez aux commandes et suivez vos livraisons depuis un seul endroit." : "Complétez votre profil. Après validation par ATLAS, vous pourrez publier vos offres et les rendre visibles dans la vitrine."}</p>
      <div className="mt-5 flex flex-wrap gap-3"><button onClick={() => onNavigate("profil")} className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#09090f]">{profile ? "Modifier mon profil" : "Créer mon profil"}</button>{approved && <button onClick={() => onNavigate("prestations")} className={navLink}>Gérer mes prestations</button>}<button onClick={() => onNavigate("recues")} className={navLink}>Voir les commandes reçues</button></div>
    </section>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{[{label:"Prestations actives",value:gigs.filter(g=>g.is_active).length},{label:"Demandes à traiter",value:pending},{label:"Commandes en cours",value:ongoing},{label:"Commandes terminées",value:completed}].map(k=><article key={k.label} className={card}><div className="flex items-start justify-between gap-3"><p className="text-sm text-white/45">{k.label}</p><span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_16px_rgba(139,92,246,.75)]"/></div><p className="mt-5 text-3xl font-semibold tracking-tight text-white">{loading?"—":k.value}</p><p className="mt-1 text-xs text-white/35">Données de votre compte</p></article>)}</div>
    <div className="grid gap-5 lg:grid-cols-[1.08fr_.92fr]">
      <section className={card}><h3 className="text-lg font-semibold">À faire en priorité</h3><p className="mt-1 text-sm text-white/40">Vos prochaines actions utiles.</p><div className="mt-5 space-y-3">
        {!profile && <button onClick={() => onNavigate("profil")} className="w-full rounded-xl border border-accent/30 bg-accent/[.07] p-4 text-left"><strong className="block text-sm">Compléter votre profil</strong><span className="mt-1 block text-xs text-white/45">Présentation, compétences, ville et contact.</span></button>}
        {profile && !approved && <div className="rounded-xl border border-amber-300/20 bg-amber-300/[.05] p-4"><strong className="block text-sm">Validation ATLAS</strong><span className="mt-1 block text-xs text-white/45">{profile.status === "pending" ? "Votre candidature attend la validation de l’équipe." : "Contactez ATLAS pour faire le point sur votre candidature."}</span></div>}
        {approved && <button onClick={() => onNavigate("prestations")} className="w-full rounded-xl border border-white/[.08] p-4 text-left"><strong className="block text-sm">Gérer votre catalogue</strong><span className="mt-1 block text-xs text-white/45">Créer une offre, ajuster un tarif ou suspendre une prestation.</span></button>}
        <button onClick={() => onNavigate("recues")} className="w-full rounded-xl border border-white/[.08] p-4 text-left"><strong className="block text-sm">Traiter les commandes</strong><span className="mt-1 block text-xs text-white/45">{pending ? `${pending} demande(s) attendent une réponse.` : "Consulter les commandes et leur état."}</span></button>
      </div></section>
      <section className={card}><h3 className="text-lg font-semibold">Votre catalogue</h3><p className="mt-1 text-sm text-white/40">Offres visibles sur la vitrine ATLAS.</p>{!approved?<p className="mt-5 rounded-xl border border-white/[.08] p-4 text-sm text-white/45">Le catalogue sera disponible après validation du profil.</p>:gigs.length?<div className="mt-4 space-y-3">{gigs.slice(0,3).map(g=><div key={g.id} className="flex items-start justify-between gap-3 rounded-xl border border-white/[.08] p-4"><div><p className="text-sm font-medium">{g.title}</p><p className="mt-1 text-xs text-white/40">{formatXOF(g.price)} · {g.delivery_days} jour(s)</p></div><span className="text-[10px] text-white/40">{g.is_active?"Active":"Masquée"}</span></div>)}<button onClick={() => onNavigate("prestations")} className="text-sm text-accent-2 underline">Gérer mes prestations</button></div>:<p className="mt-5 rounded-xl border border-dashed border-white/15 p-4 text-sm text-white/45">Aucune prestation pour le moment. Créez votre première offre.</p>}</section>
    </div>
    <section className={card+" mt-5 bg-gradient-to-br from-accent/15 via-[#11101a] to-[#0d0d14]"}>
      <div className="flex items-start justify-between gap-3"><div><h3 className="text-lg font-semibold text-white">État de votre profil</h3><p className="mt-1 text-sm text-white/45">Complétez les informations utiles aux clients.</p></div><span className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-lg font-semibold text-white">{profileCompletion}%</span></div>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-accent to-[#a78bfa] transition-all" style={{width: profileCompletion+"%"}}/></div>
      <p className="mt-3 text-xs text-white/45">{profileFields} sur 5 éléments de profil renseignés.</p>
      <button onClick={() => onNavigate("profil")} className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.04] px-4 py-2.5 text-sm font-medium text-white/80 transition hover:border-accent/40 hover:text-white">Améliorer mon profil <span aria-hidden="true">↗</span></button>
    </section>
    <p className="text-xs text-white/30">Les statistiques reflètent les données enregistrées dans ATLAS. Les commandes terminées ne signifient pas nécessairement que le paiement a déjà été versé.</p>
  </div>;
}

function PortfolioManager() {
  const [items,setItems]=useState<PortfolioItem[]|null>(null);
  const [editing,setEditing]=useState<number|"new"|null>(null);
  const [title,setTitle]=useState("");
  const [description,setDescription]=useState("");
  const [category,setCategory]=useState("Identité visuelle");
  const [url,setUrl]=useState("");
  const [featured,setFeatured]=useState(false);
  const [error,setError]=useState<string|null>(null);
  const [busy,setBusy]=useState(false);
  const load=useCallback(async()=>{try{setItems(await fetchMyPortfolio())}catch(e){setError(msgOf(e,"Chargement des réalisations impossible."))}},[]);
  useEffect(()=>{void load()},[load]);
  function startNew(){setEditing("new");setTitle("");setDescription("");setCategory("Identité visuelle");setUrl("");setFeatured(false);setError(null)}
  function startEdit(item:PortfolioItem){
    setEditing(item.id);
    setTitle(item.title);
    setDescription(item.description);
    setCategory(item.category);
    setUrl(item.project_url??"");
    setFeatured(item.is_featured);
    setError(null);
  }
  async function save(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    setBusy(true);
    setError(null);
    const payload={title:title.trim(),description:description.trim(),category:category.trim()||"autre",project_url:url.trim()||null,is_featured:featured};
    try{
      if(editing==="new") await createPortfolioItem(payload);
      else if(typeof editing==="number") await updatePortfolioItem(editing,payload);
      setEditing(null);
      await load();
    }catch(e){setError(msgOf(e,"Enregistrement impossible."))}
    finally{setBusy(false)}
  }
  async function remove(item:PortfolioItem){
    if(!window.confirm(`Supprimer « ${item.title} » de votre portfolio ?`))return;
    setError(null);
    try{await deletePortfolioItem(item.id);await load()}
    catch(e){setError(msgOf(e,"Suppression impossible."))}
  }
  const field="w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none focus:border-accent/60";
  return <div className="space-y-5">
    <section className="rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-accent/15 via-[#0d0d14] to-accent-2/[.06] p-6 sm:p-8">
      <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-accent-2">Portfolio professionnel</p>
      <h2 className="mt-3 text-2xl font-semibold">Montrez ce que vous savez faire.</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-white/50">Ajoutez des réalisations, expliquez votre rôle et partagez un lien vers le projet si vous en avez un. Ne publiez que des travaux que vous avez le droit de montrer.</p>
      <button onClick={startNew} className="mt-5 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#09090f]">Ajouter une réalisation</button>
    </section>
    {editing!==null&&<form onSubmit={save} className="grid gap-4 rounded-[1.4rem] border border-white/10 bg-[#0d0d14] p-5 sm:grid-cols-2 sm:p-6">
      <div className="flex items-center justify-between gap-3 sm:col-span-2">
        <h3 className="text-lg font-semibold">{editing==="new"?"Nouvelle réalisation":"Modifier la réalisation"}</h3>
        <span className="text-xs text-white/35">Portfolio ATLAS</span>
      </div>
      <label className="text-xs text-white/50">Titre<input required minLength={3} maxLength={120} value={title} onChange={e=>setTitle(e.target.value)} className={field+" mt-2"}/></label>
      <label className="text-xs text-white/50">Catégorie<input maxLength={30} value={category} onChange={e=>setCategory(e.target.value)} className={field+" mt-2"}/></label>
      <label className="text-xs text-white/50 sm:col-span-2">Description<textarea rows={3} maxLength={2000} value={description} onChange={e=>setDescription(e.target.value)} className={field+" mt-2"} placeholder="Le contexte, votre rôle et le résultat livré."/></label>
      <label className="text-xs text-white/50 sm:col-span-2">Lien vers le projet (facultatif)<input type="url" maxLength={500} value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://…" className={field+" mt-2"}/></label>
      <label className="flex items-center gap-2 text-sm text-white/60 sm:col-span-2"><input type="checkbox" checked={featured} onChange={e=>setFeatured(e.target.checked)} className="accent-violet-400"/> Mettre en avant</label>
      {error&&<p role="alert" className="text-sm text-red-300 sm:col-span-2">{error}</p>}
      <div className="flex flex-wrap gap-2 sm:col-span-2">
        <button disabled={busy} className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white disabled:opacity-50">{busy?"Enregistrement…":editing==="new"?"Ajouter au portfolio":"Enregistrer les modifications"}</button>
        <button type="button" disabled={busy} onClick={()=>{setEditing(null);setError(null)}} className={smallBtn}>Annuler</button>
      </div>
    </form>}
    {error&&editing===null&&<p role="alert" className="text-sm text-red-300">{error}</p>}
    {items===null?<Box>Chargement du portfolio…</Box>:items.length===0?<Box>Votre portfolio est vide. Ajoutez vos premières réalisations pour aider les clients à choisir en confiance.</Box>:<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{items.map(item=><article key={item.id} className="overflow-hidden rounded-[1.4rem] border border-white/[.09] bg-[#0d0d14]">
      <div className="flex min-h-28 items-center justify-between bg-[radial-gradient(ellipse_at_80%_0%,rgba(124,92,255,.28),transparent_60%),linear-gradient(135deg,#171425,#0b1720)] p-5"><span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/60">{item.category}</span>{item.is_featured&&<span className="text-xs text-accent-2">★ À la une</span>}</div>
      <div className="p-5"><h3 className="font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-white/45">{item.description||"Réalisation professionnelle."}</p>{item.project_url&&<a href={item.project_url} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-accent-2 underline">Voir le projet ↗</a>}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[.08] pt-4"><button onClick={()=>startEdit(item)} className={smallBtn}>Modifier</button><button onClick={()=>remove(item)} className={smallBtn}>Supprimer</button></div>
      </div>
    </article>)}</div>}
  </div>;
}
function FreelanceStudio() {
  const [project,setProject]=useState("Création d’identité visuelle");
  const [client,setClient]=useState("");
  const [goal,setGoal]=useState("");
  const [deliverables,setDeliverables]=useState("Fichiers finaux prêts pour le web et l’impression");
  const [deadline,setDeadline]=useState("5");
  const [budget,setBudget]=useState("15000");
  const [copied,setCopied]=useState(false);
  const [checked,setChecked]=useState<string[]>([]);
  const tasks=["Clarifier l’objectif et le public cible","Confirmer le brief et les livrables","Valider le délai et le prix avant de commencer","Envoyer un aperçu au client","Vérifier les fichiers finaux avant livraison"];
  const brief=`BRIEF PROJET — ATLAS\n\nProjet : ${project}\nClient / marque : ${client||"À préciser"}\nObjectif : ${goal||"À préciser avec le client"}\nLivrables attendus : ${deliverables}\nDélai souhaité : ${deadline} jours\nBudget indicatif : ${budget?formatXOF(Number(budget)): "À discuter"}\n\nRéférences visuelles :\nPublic cible :\nTextes / contenus à intégrer :\nContraintes particulières :\nCritères de validation :`;
  async function copyBrief(){try{await navigator.clipboard.writeText(brief);setCopied(true);window.setTimeout(()=>setCopied(false),1800)}catch{setCopied(false)}}
  const input="w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-accent/60";
  const card="rounded-[1.4rem] border border-white/[.09] bg-[#0d0d14] p-5 sm:p-6";
  return <div className="space-y-6">
    <section className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-gradient-to-br from-[#21183b] via-[#0d0d14] to-[#101c25] p-6 sm:p-8"><p className="text-[10px] font-semibold uppercase tracking-[.22em] text-accent-2">ATLAS Studio</p><h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Votre boîte à outils créative.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-white/50">Préparez vos briefs, estimez vos revenus après commission et gardez un processus de livraison professionnel. Des outils pratiques, pas des statistiques inventées.</p><div className="mt-5 flex flex-wrap gap-2">{["Brief structuré","Calcul de revenu","Checklist de livraison"].map(x=><span key={x} className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-xs text-white/60">{x}</span>)}</div></section>
    <div className="grid gap-5 xl:grid-cols-[1.1fr_.9fr]">
      <section className={card}><div className="flex items-start gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent-2">01</span><div><h3 className="text-lg font-semibold">Générateur de brief</h3><p className="mt-1 text-sm text-white/40">Structurez les informations avant de lancer une création.</p></div></div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2"><label className="text-xs text-white/50">Type de projet<input value={project} onChange={e=>setProject(e.target.value)} className={input+" mt-2"} maxLength={120}/></label><label className="text-xs text-white/50">Client / marque<input value={client} onChange={e=>setClient(e.target.value)} className={input+" mt-2"} placeholder="Nom du client" maxLength={120}/></label><label className="text-xs text-white/50 sm:col-span-2">Objectif du projet<textarea value={goal} onChange={e=>setGoal(e.target.value)} className={input+" mt-2"} rows={2} placeholder="Quel résultat le client souhaite-t-il obtenir ?"/></label><label className="text-xs text-white/50 sm:col-span-2">Livrables<textarea value={deliverables} onChange={e=>setDeliverables(e.target.value)} className={input+" mt-2"} rows={2}/></label><label className="text-xs text-white/50">Délai (jours)<input type="number" min="1" max="60" value={deadline} onChange={e=>setDeadline(e.target.value)} className={input+" mt-2"}/></label><label className="text-xs text-white/50">Budget estimé (FCFA)<input type="number" min="0" value={budget} onChange={e=>setBudget(e.target.value)} className={input+" mt-2"}/></label></div>
        <div className="mt-5 rounded-xl border border-white/[.08] bg-black/20 p-4"><p className="text-xs font-semibold uppercase tracking-wider text-white/40">Aperçu du brief</p><pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-6 text-white/65">{brief}</pre></div><button onClick={copyBrief} className="mt-4 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#09090f]">{copied?"Brief copié ✓":"Copier le brief"}</button>
      </section>
      <div className="space-y-5">
        <section className={card}><div className="flex items-start gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-2/[.08] text-accent-2">02</span><div><h3 className="text-lg font-semibold">Calculateur de revenu</h3><p className="mt-1 text-sm text-white/40">Estimez ce qu’il vous reste après la commission ATLAS actuelle.</p></div></div><label className="mt-5 block text-xs text-white/50">Prix proposé au client (FCFA)<input type="number" min="0" value={budget} onChange={e=>setBudget(e.target.value)} className={input+" mt-2"}/></label><div className="mt-4 grid grid-cols-2 gap-3"><div className="rounded-xl border border-white/[.08] p-4"><p className="text-xs text-white/40">Commission ({COMMISSION_PERCENT} %)</p><p className="mt-2 text-xl font-semibold text-amber-200">{formatXOF(Math.floor(Math.max(0,Number(budget)||0)*COMMISSION_PERCENT/100))}</p></div><div className="rounded-xl border border-accent-2/20 bg-accent-2/[.05] p-4"><p className="text-xs text-white/40">Revenu estimé</p><p className="mt-2 text-xl font-semibold text-accent-2">{formatXOF(Math.max(0,(Number(budget)||0)-Math.floor(Math.max(0,Number(budget)||0)*COMMISSION_PERCENT/100)))}</p></div></div><p className="mt-3 text-[11px] leading-5 text-white/35">Estimation indicative, hors éventuels frais externes. Le paiement suit le processus de commande ATLAS.</p></section>
        <section className={card}><div className="flex items-start gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-300/10 text-violet-200">03</span><div><h3 className="text-lg font-semibold">Checklist de livraison</h3><p className="mt-1 text-sm text-white/40">Cochez vos étapes avant de remettre un travail.</p></div></div><div className="mt-5 space-y-3">{tasks.map(task=><label key={task} className="flex items-start gap-3 rounded-xl border border-white/[.07] p-3 text-sm text-white/65"><input type="checkbox" checked={checked.includes(task)} onChange={e=>setChecked(prev=>e.target.checked?[...prev,task]:prev.filter(x=>x!==task))} className="mt-0.5 accent-violet-400"/><span className={checked.includes(task)?"text-white/35 line-through":""}>{task}</span></label>)}</div><p className="mt-4 text-xs text-white/40">{checked.length} / {tasks.length} étapes terminées</p><button onClick={()=>setChecked([])} className="mt-2 text-xs text-accent-2 underline">Réinitialiser la checklist</button></section>
      </div>
    </div>
  </div>;
}

// ---------- Page ----------

type Tab = "overview" | "atelier" | "portfolio" | "commandes" | "profil" | "prestations" | "recues";

export default function EspaceFreelancePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null | undefined>(undefined);
  const [tab, setTab] = useState<Tab>("overview");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError(null);
    const timeout = window.setTimeout(() => {
      if (!active) return;
      setLoadError("Le serveur met trop de temps à répondre. Vérifiez votre connexion puis réessayez.");
      setLoading(false);
    }, 15000);

    (async () => {
      try {
        const me = await fetchMe();
        if (!active) return;
        if (!me) {
          router.replace("/connexion");
          return;
        }
        setUser(me);
        const p = await fetchMyProfile();
        if (active) setProfile(p);
      } catch {
        if (active) {
          setLoadError("Impossible de charger votre espace. Le serveur API est peut-être indisponible.");
        }
      } finally {
        if (active) {
          window.clearTimeout(timeout);
          setLoading(false);
        }
      }
    })();

    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, [router, retryKey]);

  async function handleLogout() {
    await logout();
    router.replace("/connexion");
  }

  if (!user || profile === undefined) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center text-white/45">
        {loading ? "Vérification de votre session..." : loadError ?? "Redirection vers la connexion..."}
        {!loading && loadError && (
          <button
            type="button"
            onClick={() => setRetryKey((key) => key + 1)}
            className="rounded-full border border-white/15 px-5 py-2 text-sm text-white hover:border-accent"
          >
            Réessayer
          </button>
        )}
      </main>
    );
  }

  const approved = profile?.status === "approved";
  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: "Vue d’ensemble" },
    { id: "atelier", label: "ATLAS Studio" },
    { id: "portfolio", label: "Mes réalisations" },
    { id: "commandes", label: "Mes commandes" },
    { id: "profil", label: profile ? "Mon profil freelance" : "Devenir freelance" },
    { id: "prestations", label: "Mes prestations" },
    { id: "recues", label: "Commandes reçues" },
  ];

  return (
    <main className="atlas-dashboard-backdrop relative min-h-screen overflow-hidden px-5 pb-24 pt-24 sm:px-8 sm:pt-28 lg:pl-28 lg:pr-10">
<WorkspaceRail mode="freelance" items={tabs.map((item)=>({ ...item, icon: ({overview:LayoutDashboard,atelier:Wrench,portfolio:Images,commandes:BriefcaseBusiness,profil:UserRound,prestations:ShoppingBag,recues:Inbox} as const)[item.id] }))} mobileItems={tabs.filter(item=>["overview","prestations","recues","portfolio","profil"].includes(item.id)).map(item=>({...item,icon:({overview:LayoutDashboard,prestations:ShoppingBag,recues:Inbox,portfolio:Images,profil:UserRound} as const)[item.id as "overview"|"prestations"|"recues"|"portfolio"|"profil"]}))} active={tab} initials={(profile?.display_name || user?.full_name || user?.email || "").split(" ").filter(Boolean).slice(0,2).map(x=>x[0]).join("").toUpperCase()} onSelect={(id)=>setTab(id as Tab)} />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="atlas-ambient-blob absolute -top-36 right-[8%] h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[135px]" />
        <div className="atlas-ambient-blob-delay absolute left-[-9rem] top-[38%] h-[24rem] w-[24rem] rounded-full bg-accent-2/10 blur-[125px]" />
        <div className="atlas-ambient-grid absolute inset-0 opacity-25" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl">
        <header className="sticky top-3 z-30 flex items-center gap-3 rounded-2xl border border-white/[.09] bg-[#090a12]/95 p-3 shadow-[0_18px_60px_-35px_rgba(0,0,0,.95)] backdrop-blur-2xl sm:gap-4 sm:p-3.5">
          <Link href="/" aria-label="ATLAS accueil" className="flex shrink-0 items-center gap-2.5 rounded-xl px-2 py-1.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-700 text-base font-black text-white shadow-lg shadow-violet-500/20">A</span>
            <span className="hidden sm:block"><span className="block text-sm font-bold tracking-[.14em] text-white">ATLAS</span><span className="block text-[9px] uppercase tracking-[.18em] text-white/35">Espace freelance</span></span>
          </Link>
          <nav aria-label="Navigation freelance" className="hidden min-w-0 flex-1 items-center gap-1 overflow-x-auto lg:flex">
            {tabs.map((t) => {
              const Icon = ({overview:LayoutDashboard,atelier:Wrench,portfolio:Images,commandes:BriefcaseBusiness,profil:UserRound,prestations:ShoppingBag,recues:Inbox} as const)[t.id];
              return <button key={t.id} type="button" aria-current={tab===t.id?"page":undefined} onClick={() => setTab(t.id)} className={`flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition ${tab===t.id ? "border-violet-300/20 bg-violet-500/15 text-violet-100 shadow-[0_0_24px_rgba(124,58,237,.12)]" : "border-transparent text-white/45 hover:bg-white/[.05] hover:text-white/85"}`}><Icon className="h-4 w-4"/>{t.label}</button>;
            })}
          </nav>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <Link href="/freelances" aria-label="Voir la vitrine" title="Voir la vitrine" className="hidden h-9 items-center gap-2 rounded-xl border border-white/[.07] px-3 text-xs text-white/55 transition hover:border-violet-300/25 hover:text-white sm:flex"><Images className="h-4 w-4"/> Vitrine</Link>
            <span title={profile?.display_name || user.email} className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-300/25 bg-gradient-to-br from-violet-400 to-indigo-700 text-[11px] font-bold text-white">{(profile?.display_name || user.email).split(" ").filter(Boolean).slice(0,2).map(x=>x[0]).join("").toUpperCase()}</span>
            <button type="button" aria-label="Se déconnecter" title="Se déconnecter" onClick={handleLogout} className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[.07] text-white/40 transition hover:border-red-300/20 hover:text-red-200"><LogOut className="h-4 w-4"/></button>
          </div>
        </header>
        <section className="relative isolate mt-5 overflow-hidden rounded-[1.5rem] border border-white/[.09] bg-gradient-to-br from-[#20183b] via-[#0d0d14] to-[#0e1b24] p-5 shadow-[0_24px_80px_-55px_rgba(0,0,0,.9)] sm:p-7">
          <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-violet-500/20 blur-[100px]"/>
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/15 bg-cyan-300/[.05] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.2em] text-cyan-200">Espace freelance · ATLAS</p><h1 className="mt-3 text-2xl font-semibold tracking-[-.04em] text-white sm:text-3xl">Bonjour {(profile?.display_name || user.full_name || user.email).split(" ")[0]}<span className="text-violet-300">.</span></h1><p className="mt-2 max-w-2xl text-sm leading-6 text-white/50">Votre atelier professionnel pour présenter vos services, gérer vos commandes et développer votre activité.</p></div>
            <div className="flex flex-wrap gap-2"><button type="button" onClick={()=>setTab("prestations")} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-violet-500/15 transition hover:-translate-y-0.5"><ShoppingBag className="h-4 w-4"/> Gérer mes prestations</button><button type="button" onClick={()=>setTab("atelier")} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[.035] px-4 py-2.5 text-xs font-medium text-white/70 transition hover:border-violet-300/25 hover:text-white"><Wrench className="h-4 w-4"/> Ouvrir ATLAS Studio</button></div>
          </div>
          <div className="relative mt-5 flex flex-wrap items-center gap-2 border-t border-white/[.08] pt-4 text-[11px] text-white/40"><span className={`rounded-full border px-3 py-1.5 ${approved ? "border-emerald-300/15 bg-emerald-300/[.05] text-emerald-200" : "border-amber-300/15 bg-amber-300/[.05] text-amber-100"}`}>{approved ? "Profil actif" : profile ? "Profil en attente de validation" : "Profil à compléter"}</span><span>{user.email}</span><span className="hidden h-1 w-1 rounded-full bg-white/20 sm:block"/><span>Les chiffres affichés proviennent de votre compte.</span></div>
        </section>
        <div className="mt-8">
          {tab === "overview" && <FreelanceOverview profile={profile} approved={approved} onNavigate={setTab} />}
          {tab === "atelier" && <FreelanceStudio />}
          {tab === "portfolio" && <PortfolioManager />}
          {tab === "commandes" && <MyOrders userId={user.id} />}
          {tab === "profil" && (
            <ProfileForm key={profile?.id ?? "new"} initial={profile ?? null} onSaved={setProfile} />
          )}
          {tab === "prestations" &&
            (approved ? (
              <GigsManager />
            ) : (
              <Box>
                {profile
                  ? "Votre profil doit être validé par ATLAS avant de publier des prestations."
                  : "Créez d'abord votre profil freelance (onglet « Devenir freelance »)."}
              </Box>
            ))}
          {tab === "recues" &&
            (profile ? <ReceivedOrders userId={user.id} /> : <Box>Vous n&apos;avez pas de profil freelance.</Box>)}
        </div>
      </div>
    </main>
  );
}