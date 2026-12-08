"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail } from "lucide-react";
import { logout, fetchMe, type User } from "@/lib/auth";
import {
  fetchAdminTickets,
  fetchContactMessages,
  setTicketStatus,
  type AdminTicket,
  type ContactMessageItem,
  type TicketStatus,
} from "@/lib/inbox-api";

type Tab = "messages" | "tickets";

const navLink =
  "rounded-full border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs font-medium text-white/65 transition hover:border-white/25 hover:text-white";

const statusLabels: Record<TicketStatus, string> = {
  ouvert: "Ouvert",
  en_cours: "En cours",
  resolu: "Résolu",
};

const statusStyles: Record<TicketStatus, string> = {
  ouvert: "bg-amber-400/10 text-amber-300",
  en_cours: "bg-accent-2/10 text-accent-2",
  resolu: "bg-emerald-400/10 text-emerald-300",
};

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });
}

export default function AdminMessagesPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [tab, setTab] = useState<Tab>("tickets");
  const [messages, setMessages] = useState<ContactMessageItem[]>([]);
  const [tickets, setTickets] = useState<AdminTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleLogout = useCallback(async () => {
    await logout();
    router.replace("/connexion");
  }, [router]);

  const load = useCallback(async () => {
    try {
      const [m, t] = await Promise.all([
        fetchContactMessages(),
        fetchAdminTickets(),
      ]);
      setMessages(m);
      setTickets(t);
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
      if (!me) {
        router.replace("/connexion");
      } else if (me.role !== "admin") {
        router.replace("/espace-client");
      } else {
        setUser(me);
        load();
      }
    });
    return () => {
      active = false;
    };
  }, [router, load]);

  async function changeStatus(id: number, status: TicketStatus) {
    try {
      const updated = await setTicketStatus(id, status);
      setTickets((prev) => prev.map((t) => (t.id === id ? updated : t)));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Mise à jour impossible.");
    }
  }

  if (!user || loading) {
    return (
      <main className="flex min-h-screen items-center justify-center text-white/45">
        Chargement...
      </main>
    );
  }

  const openCount = tickets.filter((t) => t.status !== "resolu").length;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07070b] px-5 pb-24 pt-24 sm:px-8 sm:pb-24 sm:pt-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] border border-white/10 bg-[#0d0d14] p-6 sm:p-8">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent-2">
              Administration
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              Boîte de réception
            </h1>
            <p className="mt-1 text-sm text-white/45">Connecté : {user.email}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin" className={navLink}>
              Projets
            </Link>
            <Link href="/admin/factures" className={navLink}>
              Factures
            </Link>
            <Link href="/admin/produits" className={navLink}>
              Produits
            </Link>
            <button type="button" onClick={handleLogout} className={navLink}>
              Se déconnecter
            </button>
          </div>
        </header>

        <nav className="mt-10 flex gap-2" aria-label="Onglets">
          {(
            [
              { id: "tickets", label: `Tickets (${openCount} à traiter)` },
              { id: "messages", label: `Messages de contact (${messages.length})` },
            ] as { id: Tab; label: string }[]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium ${
                tab === t.id
                  ? "bg-accent text-white"
                  : "border border-white/10 text-white/45 hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {error && <p className="mt-6 text-sm text-red-300">{error}</p>}

        <div className="mt-8">
          {tab === "tickets" ? (
            tickets.length === 0 ? (
              <p className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-8 text-center text-white/45">
                Aucun ticket pour l&apos;instant.
              </p>
            ) : (
              <ul className="flex flex-col gap-4">
                {tickets.map((t) => (
                  <li
                    key={t.id}
                    className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-medium">{t.subject}</p>
                        <p className="mt-1 text-sm text-white/45">
                          {t.user_name} · {t.user_email}
                        </p>
                        <p className="mt-1 text-xs text-white/45">
                          {formatDateTime(t.created_at)}
                          {t.project_id ? ` · projet : ${t.project_id}` : ""}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[t.status]}`}
                      >
                        {statusLabels[t.status]}
                      </span>
                    </div>
                    <p className="mt-4 whitespace-pre-wrap text-sm">
                      {t.message}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {(Object.keys(statusLabels) as TicketStatus[]).map((s) => (
                        <button
                          key={s}
                          type="button"
                          disabled={t.status === s}
                          onClick={() => changeStatus(t.id, s)}
                          className="rounded-full border border-white/10 px-4 py-1.5 text-xs font-medium hover:border-white/25 disabled:opacity-40"
                        >
                          {statusLabels[s]}
                        </button>
                      ))}
                      <a
                        href={`mailto:${t.user_email}?subject=${encodeURIComponent(
                          `Re: ${t.subject}`,
                        )}`}
                        className="ml-auto inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-white"
                      >
                        <Mail className="h-4 w-4" /> Répondre par email
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            )
          ) : messages.length === 0 ? (
            <p className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-8 text-center text-white/45">
              Aucun message pour l&apos;instant.
            </p>
          ) : (
            <ul className="flex flex-col gap-4">
              {messages.map((m) => (
                <li
                  key={m.id}
                  className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-medium">{m.name}</p>
                      <p className="mt-1 text-sm text-white/45">{m.email}</p>
                    </div>
                    <span className="text-xs text-white/45">
                      {formatDateTime(m.created_at)}
                    </span>
                  </div>
                  <p className="mt-4 whitespace-pre-wrap text-sm">{m.message}</p>
                  <div className="mt-5">
                    <a
                      href={`mailto:${m.email}?subject=${encodeURIComponent(
                        "Votre demande à ATLAS",
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-white"
                    >
                      <Mail className="h-4 w-4" /> Répondre par email
                    </a>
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