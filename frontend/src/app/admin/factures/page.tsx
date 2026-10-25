"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { logout, fetchMe, type User } from "@/lib/auth";
import {
  fetchAllProjects,
  fetchClients,
  type AdminClient,
  type AdminProject,
} from "@/lib/admin-api";
import {
  createInvoice,
  deleteInvoice,
  fetchAdminInvoices,
  formatMoney,
  updateInvoice,
  type AdminInvoice,
  type Currency,
  type InvoicePayload,
} from "@/lib/invoices-api";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[#090910] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-accent/60 focus:ring-2 focus:ring-accent/15 disabled:opacity-50";
const labelClass = "mb-2 block text-xs font-medium text-white/50";
const navLink =
  "rounded-full border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs font-medium text-white/65 transition hover:border-white/25 hover:text-white";

function InvoiceForm({
  clients,
  projects,
  initial,
  saving,
  error,
  onSave,
  onCancel,
}: {
  clients: AdminClient[];
  projects: AdminProject[];
  initial: AdminInvoice | null;
  saving: boolean;
  error: string | null;
  onSave: (payload: InvoicePayload) => void;
  onCancel: () => void;
}) {
  const [userId, setUserId] = useState<number | "">(initial?.user_id ?? "");
  const [projectSlug, setProjectSlug] = useState(initial?.project_slug ?? "");
  const [deliverableId, setDeliverableId] = useState<number | "">(
    initial?.deliverable_id ?? "",
  );
  const [number, setNumber] = useState(initial?.number ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [amount, setAmount] = useState(initial ? String(initial.amount) : "");
  const [currency, setCurrency] = useState<Currency>(
    initial?.currency ?? "XOF",
  );
  const [status, setStatus] = useState<"a_payer" | "payee">(
    initial?.status ?? "a_payer",
  );
  const [issuedOn, setIssuedOn] = useState(
    initial?.issued_on ?? new Date().toISOString().slice(0, 10),
  );
  const [dueOn, setDueOn] = useState(initial?.due_on ?? "");
  const [paidOn, setPaidOn] = useState(initial?.paid_on ?? "");

  const clientProjects = projects.filter((p) => p.user_id === userId);
  const selectedProject = clientProjects.find((p) => p.id === projectSlug);
  const pdfOptions = (selectedProject?.deliverables ?? []).filter(
    (d) => d.hasFile && d.id !== undefined,
  );

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (userId === "") return;
    onSave({
      number: number.trim(),
      user_id: userId,
      project_slug: projectSlug || null,
      deliverable_id: projectSlug && deliverableId !== "" ? deliverableId : null,
      description: description.trim(),
      amount: Math.round(Number(amount)),
      currency,
      status,
      issued_on: issuedOn,
      due_on: dueOn || null,
      paid_on: status === "payee" && paidOn ? paidOn : null,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
      <div className="md:col-span-2">
        <label className={labelClass}>Client</label>
        <select
          required
          value={userId}
          onChange={(e) => {
            setUserId(e.target.value === "" ? "" : Number(e.target.value));
            setProjectSlug("");
            setDeliverableId("");
          }}
          className={fieldClass}
        >
          <option value="">Choisir un client...</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.full_name} ({c.email})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Projet lié (facultatif)</label>
        <select
          disabled={userId === ""}
          value={projectSlug}
          onChange={(e) => {
            setProjectSlug(e.target.value);
            setDeliverableId("");
          }}
          className={fieldClass}
        >
          <option value="">Aucun projet</option>
          {clientProjects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>PDF de la facture (facultatif)</label>
        <select
          disabled={!projectSlug}
          value={deliverableId}
          onChange={(e) =>
            setDeliverableId(
              e.target.value === "" ? "" : Number(e.target.value),
            )
          }
          className={fieldClass}
        >
          <option value="">Aucun fichier</option>
          {pdfOptions.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Numéro de facture</label>
        <input
          required
          maxLength={40}
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          className={fieldClass}
        />
      </div>

      <div>
        <label className={labelClass}>Description</label>
        <input
          required
          maxLength={250}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={fieldClass}
        />
      </div>

      <div>
        <label className={labelClass}>Montant (entier)</label>
        <input
          required
          type="number"
          min={1}
          step={1}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className={fieldClass}
        />
      </div>

      <div>
        <label className={labelClass}>Devise</label>
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value as Currency)}
          className={fieldClass}
        >
          <option value="XOF">FCFA (XOF)</option>
          <option value="EUR">Euro (EUR)</option>
          <option value="USD">Dollar (USD)</option>
        </select>
      </div>

      <div>
        <label className={labelClass}>Date d&apos;émission</label>
        <input
          required
          type="date"
          value={issuedOn}
          onChange={(e) => setIssuedOn(e.target.value)}
          className={fieldClass}
        />
      </div>

      <div>
        <label className={labelClass}>Échéance (facultatif)</label>
        <input
          type="date"
          value={dueOn}
          onChange={(e) => setDueOn(e.target.value)}
          className={fieldClass}
        />
      </div>

      <div>
        <label className={labelClass}>Statut</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as "a_payer" | "payee")}
          className={fieldClass}
        >
          <option value="a_payer">À payer</option>
          <option value="payee">Payée</option>
        </select>
      </div>

      <div>
        <label className={labelClass}>
          Date de paiement (vide = aujourd&apos;hui)
        </label>
        <input
          type="date"
          disabled={status !== "payee"}
          value={paidOn}
          onChange={(e) => setPaidOn(e.target.value)}
          className={fieldClass}
        />
      </div>

      {error && <p className="text-sm text-red-300 md:col-span-2">{error}</p>}

      <div className="flex flex-wrap gap-3 md:col-span-2">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-accent px-7 py-3 text-sm font-medium text-white disabled:opacity-60"
        >
          {saving
            ? "Enregistrement..."
            : initial
              ? "Enregistrer les modifications"
              : "Créer la facture"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-white/10 px-7 py-3 text-sm font-medium hover:border-white/25"
        >
          Annuler
        </button>
      </div>
    </form>
  );
}

type Mode = { kind: "list" } | { kind: "form"; invoice: AdminInvoice | null };

export default function AdminInvoicesPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [clients, setClients] = useState<AdminClient[]>([]);
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [invoices, setInvoices] = useState<AdminInvoice[]>([]);
  const [mode, setMode] = useState<Mode>({ kind: "list" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogout = useCallback(async () => {
    await logout();
    router.replace("/connexion");
  }, [router]);

  const load = useCallback(async () => {
    try {
      const [c, p, i] = await Promise.all([
        fetchClients(),
        fetchAllProjects(),
        fetchAdminInvoices(),
      ]);
      setClients(c);
      setProjects(p);
      setInvoices(i);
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

  async function handleSave(payload: InvoicePayload) {
    if (mode.kind !== "form") return;
    setSaving(true);
    setError(null);
    try {
      if (mode.invoice) {
        await updateInvoice(mode.invoice.id, payload);
      } else {
        await createInvoice(payload);
      }
      await load();
      setMode({ kind: "list" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Enregistrement impossible.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(inv: AdminInvoice) {
    if (!window.confirm(`Supprimer la facture ${inv.number} ?`)) return;
    try {
      await deleteInvoice(inv.id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Suppression impossible.");
    }
  }

  if (!user || loading) {
    return (
      <main className="flex min-h-screen items-center justify-center text-white/45">
        Chargement...
      </main>
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  const clientName = (id: number) =>
    clients.find((c) => c.id === id)?.full_name ?? `Compte n°${id}`;

  function statusBadge(inv: AdminInvoice) {
    if (inv.status === "payee")
      return { label: "Payée", cls: "bg-emerald-400/10 text-emerald-300" };
    if (inv.due_on && inv.due_on < today)
      return { label: "En retard", cls: "bg-red-400/10 text-red-300" };
    return { label: "À payer", cls: "bg-amber-400/10 text-amber-300" };
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07070b] px-5 pb-24 pt-24 sm:px-8 sm:pb-24 sm:pt-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] border border-white/10 bg-[#0d0d14] p-6 sm:p-8">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent-2">
              Administration
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              Gestion des factures
            </h1>
            <p className="mt-1 text-sm text-white/45">Connecté : {user.email}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin" className={navLink}>
              Projets
            </Link>
            <Link href="/admin/messages" className={navLink}>
              Messages
            </Link>
            <Link href="/admin/produits" className={navLink}>
              Produits
            </Link>
            <button type="button" onClick={handleLogout} className={navLink}>
              Se déconnecter
            </button>
          </div>
        </header>

        <div className="mt-10">
          {mode.kind === "form" ? (
            <div className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-6 md:p-8">
              <h2 className="mb-8 text-xl font-semibold">
                {mode.invoice ? "Modifier la facture" : "Nouvelle facture"}
              </h2>
              <InvoiceForm
                clients={clients}
                projects={projects}
                initial={mode.invoice}
                saving={saving}
                error={error}
                onSave={handleSave}
                onCancel={() => {
                  setError(null);
                  setMode({ kind: "list" });
                }}
              />
            </div>
          ) : (
            <>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-white/45">
                  Toutes les factures ({invoices.length})
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setMode({ kind: "form", invoice: null });
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-medium text-white"
                >
                  <Plus className="h-4 w-4" /> Nouvelle facture
                </button>
              </div>

              {error && <p className="mb-4 text-sm text-red-300">{error}</p>}

              {invoices.length === 0 ? (
                <p className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-8 text-center text-white/45">
                  Aucune facture pour l&apos;instant.
                </p>
              ) : (
                <ul className="flex flex-col gap-4">
                  {invoices.map((inv) => {
                    const badge = statusBadge(inv);
                    return (
                      <li
                        key={inv.id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-5"
                      >
                        <div className="min-w-0">
                          <p className="font-medium">
                            {inv.number} · {formatMoney(inv.amount, inv.currency)}
                          </p>
                          <p className="mt-1 text-sm text-white/45">
                            {clientName(inv.user_id)} · {inv.description}
                          </p>
                          <p className="mt-1 text-xs text-white/45">
                            Émise le {inv.issued_on}
                            {inv.due_on ? ` · échéance ${inv.due_on}` : ""}
                            {inv.project_title ? ` · ${inv.project_title}` : ""}
                          </p>
                          <span
                            className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${badge.cls}`}
                          >
                            {badge.label}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setError(null);
                              setMode({ kind: "form", invoice: inv });
                            }}
                            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium hover:border-white/25"
                          >
                            <Pencil className="h-4 w-4" /> Modifier
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(inv)}
                            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium hover:border-red-400 hover:text-red-300"
                          >
                            <Trash2 className="h-4 w-4" /> Supprimer
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}