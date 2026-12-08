"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { logout, fetchMe, type User } from "@/lib/auth";
import {
  ORDER_STATUS,
  PAYMENT_STATUS,
  cancelOrder,
  fetchAdminOrders,
  fetchAdminProfiles,
  formatXOF,
  setOrderPayment,
  setProfileStatus,
  type AdminOrder,
  type AdminProfile,
  type ProfileStatus,
} from "@/lib/freelance-api";

const navLink =
  "rounded-full border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs font-medium text-white/65 transition hover:border-white/25 hover:text-white";
const smallBtn =
  "rounded-full border border-white/10 px-4 py-1.5 text-xs font-medium hover:border-white/25 disabled:opacity-50";

const profileLabel: Record<ProfileStatus, string> = {
  pending: "En attente",
  approved: "Validé",
  rejected: "Refusé",
};

export default function AdminFreelancesPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [tab, setTab] = useState<"profils" | "commandes">("profils");
  const [profiles, setProfiles] = useState<AdminProfile[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleLogout = useCallback(async () => {
    await logout();
    router.replace("/connexion");
  }, [router]);

  const load = useCallback(async () => {
    try {
      const [p, o] = await Promise.all([fetchAdminProfiles(), fetchAdminOrders()]);
      setProfiles(p);
      setOrders(o);
      setError(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Chargement impossible.";
      if (msg.includes("Session expirée")) {
        handleLogout();
        return;
      }
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [handleLogout]);

  useEffect(() => {
    let active = true;
    fetchMe().then((me) => {
      if (!active) return;
      if (!me) router.replace("/connexion");
      else if (me.role !== "admin") router.replace("/espace-client");
      else {
        setUser(me);
        load();
      }
    });
    return () => {
      active = false;
    };
  }, [router, load]);

  async function act(fn: () => Promise<unknown>) {
    try {
      await fn();
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Action impossible.");
    }
  }

  if (!user || loading) {
    return (
      <main className="flex min-h-screen items-center justify-center text-white/45">
        Chargement...
      </main>
    );
  }

  const pending = profiles.filter((p) => p.status === "pending").length;
  const toCollect = orders.filter(
    (o) => o.status === "acceptee" && o.payment_status === "a_payer",
  ).length;
  const toPay = orders.filter(
    (o) => o.status === "terminee" && o.payment_status === "recu",
  ).length;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07070b] px-5 pb-24 pt-24 sm:px-8 sm:pb-24 sm:pt-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] border border-white/10 bg-[#0d0d14] p-6 sm:p-8">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent-2">Administration</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">Freelances</h1>
            <p className="mt-1 text-sm text-white/45">
              {pending} profil(s) à valider · {toCollect} paiement(s) à encaisser · {toPay} versement(s) à faire
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin" className={navLink}>Projets</Link>
            <Link href="/admin/messages" className={navLink}>Messages</Link>
            <Link href="/admin/produits" className={navLink}>Produits</Link>
            <button type="button" onClick={handleLogout} className={navLink}>Se déconnecter</button>
          </div>
        </header>

        <nav className="mt-10 flex gap-2">
          {(["profils", "commandes"] as const).map((t) => (
            <button key={t} type="button" onClick={() => setTab(t)} className={`rounded-full px-5 py-2 text-sm font-medium ${tab === t ? "bg-accent text-white" : "border border-white/10 text-white/45 hover:text-white"}`}>
              {t === "profils" ? `Profils (${profiles.length})` : `Commandes (${orders.length})`}
            </button>
          ))}
        </nav>

        {error && <p className="mt-6 text-sm text-red-300">{error}</p>}

        <div className="mt-8">
          {tab === "profils" ? (
            profiles.length === 0 ? (
              <p className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-8 text-center text-white/45">Aucun profil.</p>
            ) : (
              <ul className="flex flex-col gap-4">
                {profiles.map((p) => (
                  <li key={p.id} className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-medium">{p.display_name} · {p.city || "ville non précisée"}</p>
                        <p className="text-sm text-white/45">{p.user_name} · {p.user_email} · {p.phone}</p>
                      </div>
                      <span className="text-sm">{profileLabel[p.status]}</span>
                    </div>
                    {p.skills && <p className="mt-3 text-sm">Compétences : {p.skills}</p>}
                    {p.bio && <p className="mt-2 whitespace-pre-wrap text-sm text-white/45">{p.bio}</p>}
                    <div className="mt-4 flex gap-2">
                      <button type="button" disabled={p.status === "approved"} className={smallBtn} onClick={() => act(() => setProfileStatus(p.id, "approved"))}>Valider</button>
                      <button type="button" disabled={p.status === "rejected"} className={smallBtn} onClick={() => act(() => setProfileStatus(p.id, "rejected"))}>Refuser</button>
                    </div>
                  </li>
                ))}
              </ul>
            )
          ) : orders.length === 0 ? (
            <p className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-8 text-center text-white/45">Aucune commande.</p>
          ) : (
            <ul className="flex flex-col gap-4">
              {orders.map((o) => (
                <li key={o.id} className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-5">
                  <p className="font-medium">#{o.id} · {o.gig_title} · {formatXOF(o.price)}</p>
                  <p className="mt-1 text-sm text-white/45">
                    Commission ATLAS {formatXOF(o.commission)} · à verser au freelance {formatXOF(o.payout)}
                  </p>
                  <p className="mt-1 text-sm text-white/45">
                    Client : {o.client_name} ({o.client_email}) · Freelance : {o.freelancer_name} ({o.freelancer_phone})
                  </p>
                  <p className="mt-2 text-xs text-white/45">
                    {ORDER_STATUS[o.status] ?? o.status} · {PAYMENT_STATUS[o.payment_status] ?? o.payment_status}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {o.status === "acceptee" && o.payment_status === "a_payer" && (
                      <button type="button" className={smallBtn} onClick={() => act(() => setOrderPayment(o.id, "recu"))}>Paiement reçu du client</button>
                    )}
                    {o.status === "terminee" && o.payment_status === "recu" && (
                      <button type="button" className={smallBtn} onClick={() => act(() => setOrderPayment(o.id, "verse"))}>Versé au freelance</button>
                    )}
                    {o.status === "annulee" && o.payment_status === "recu" && (
                      <button type="button" className={smallBtn} onClick={() => act(() => setOrderPayment(o.id, "rembourse"))}>Marquer remboursé</button>
                    )}
                    {!["terminee", "annulee", "refusee"].includes(o.status) && (
                      <button type="button" className={smallBtn} onClick={() => { if (window.confirm("Annuler cette commande ?")) act(() => cancelOrder(o.id)); }}>Annuler la commande</button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}