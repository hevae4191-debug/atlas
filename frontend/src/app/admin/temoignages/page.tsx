"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";
import { logout, fetchMe, type User } from "@/lib/auth";
import { Stars } from "@/components/sections/Testimonials";
import {
  createAdminTestimonial,
  deleteTestimonial,
  fetchAdminTestimonials,
  setTestimonialApproval,
  type AdminTestimonial,
} from "@/lib/testimonials-api";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[#090910] px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-white/45 focus:border-accent";
const navLink =
  "rounded-full border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs font-medium text-white/65 transition hover:border-white/25 hover:text-white";

export default function AdminTestimonialsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [items, setItems] = useState<AdminTestimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const handleLogout = useCallback(async () => {
    await logout();
    router.replace("/connexion");
  }, [router]);

  const load = useCallback(async () => {
    try {
      setItems(await fetchAdminTestimonials());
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

  async function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await createAdminTestimonial({
        author_name: name.trim(),
        author_role: role.trim(),
        message: message.trim(),
        rating,
        consent,
      });
      setName("");
      setRole("");
      setMessage("");
      setRating(5);
      setConsent(false);
      setAdding(false);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ajout impossible.");
    } finally {
      setSaving(false);
    }
  }

  async function toggle(t: AdminTestimonial) {
    try {
      await setTestimonialApproval(t.id, !t.is_approved);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Mise à jour impossible.");
    }
  }

  async function remove(t: AdminTestimonial) {
    if (!window.confirm(`Supprimer le témoignage de « ${t.author_name} » ?`))
      return;
    try {
      await deleteTestimonial(t.id);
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

  const pending = items.filter((t) => !t.is_approved).length;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07070b] px-5 pb-24 pt-24 sm:px-8 sm:pb-24 sm:pt-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] border border-white/10 bg-[#0d0d14] p-6 sm:p-8">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent-2">
              Administration
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              Témoignages
            </h1>
            <p className="mt-1 text-sm text-white/45">
              {pending} en attente de validation
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin" className={navLink}>
              Projets
            </Link>
            <Link href="/admin/factures" className={navLink}>
              Factures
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
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white/45">
              Tous les témoignages ({items.length})
            </h2>
            <button
              type="button"
              onClick={() => setAdding((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-medium text-white"
            >
              <Plus className="h-4 w-4" /> Ajouter
            </button>
          </div>

          {error && <p className="mb-4 text-sm text-red-300">{error}</p>}

          {adding && (
            <form
              onSubmit={handleAdd}
              className="mb-8 grid gap-4 rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-6"
            >
              <input
                required
                maxLength={120}
                placeholder="Nom de l'auteur"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={fieldClass}
              />
              <input
                maxLength={150}
                placeholder="Activité ou entreprise (facultatif)"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className={fieldClass}
              />
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className={fieldClass}
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} sur 5
                  </option>
                ))}
              </select>
              <textarea
                required
                minLength={10}
                maxLength={1500}
                rows={4}
                placeholder="Texte du témoignage (fidèle à ce que la personne a dit)"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={fieldClass}
              />
              <label className="flex items-start gap-2 text-sm text-white/45">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5"
                />
                Je certifie que cette personne m&apos;a donné son accord pour
                publier ce témoignage.
              </label>
              <button
                type="submit"
                disabled={saving}
                className="w-fit rounded-full bg-accent px-7 py-3 text-sm font-medium text-white disabled:opacity-60"
              >
                {saving ? "Enregistrement..." : "Publier ce témoignage"}
              </button>
            </form>
          )}

          {items.length === 0 ? (
            <p className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-8 text-center text-white/45">
              Aucun témoignage pour l&apos;instant.
            </p>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((t) => (
                <li
                  key={t.id}
                  className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{t.author_name}</p>
                      {t.author_role && (
                        <p className="text-sm text-white/45">{t.author_role}</p>
                      )}
                      <div className="mt-2">
                        <Stars n={t.rating} />
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        t.is_approved
                          ? "bg-emerald-400/10 text-emerald-300"
                          : "bg-amber-400/10 text-amber-300"
                      }`}
                    >
                      {t.is_approved ? "Publié" : "En attente"}
                    </span>
                  </div>
                  <p className="mt-4 whitespace-pre-wrap text-sm">{t.message}</p>
                  <div className="mt-5 flex gap-2">
                    <button
                      type="button"
                      onClick={() => toggle(t)}
                      className="rounded-full border border-white/10 px-4 py-1.5 text-xs font-medium hover:border-white/25"
                    >
                      {t.is_approved ? "Masquer" : "Publier"}
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(t)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-1.5 text-xs font-medium hover:border-red-400 hover:text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Supprimer
                    </button>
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