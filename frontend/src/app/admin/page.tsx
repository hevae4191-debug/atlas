"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { logout, fetchMe, type User } from "@/lib/auth";
import {
  createProject,
  deleteProject,
  fetchAllProjects,
  fetchClients,
  updateProject,
  type AdminClient,
  type AdminProject,
  type ProjectPayload,
} from "@/lib/admin-api";
import ProjectForm from "@/components/admin/ProjectForm";
import { StatusBadge } from "@/components/client-area/Primitives";

type Mode = { kind: "list" } | { kind: "form"; project: AdminProject | null };

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [clients, setClients] = useState<AdminClient[]>([]);
  const [projects, setProjects] = useState<AdminProject[]>([]);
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
      const [c, p] = await Promise.all([fetchClients(), fetchAllProjects()]);
      setClients(c);
      setProjects(p);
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

  async function handleSave(payload: ProjectPayload) {
    if (mode.kind !== "form") return;
    setSaving(true);
    setError(null);
    try {
      if (mode.project) {
        await updateProject(mode.project.id, payload);
      } else {
        await createProject(payload);
      }
      await load();
      setMode({ kind: "list" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Enregistrement impossible.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(p: AdminProject) {
    if (!window.confirm(`Supprimer définitivement « ${p.title} » ?`)) return;
    try {
      await deleteProject(p.id);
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

  const clientName = (id: number) =>
    clients.find((c) => c.id === id)?.full_name ?? `Compte n°${id}`;

  const navLink =
    "rounded-full border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs font-medium text-white/65 transition hover:border-white/25 hover:text-white";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07070b] px-5 pb-24 pt-24 sm:px-8 sm:pb-24 sm:pt-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] border border-white/10 bg-[#0d0d14] p-6 sm:p-8">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent-2">
              Administration
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              Gestion des projets
            </h1>
            <p className="mt-1 text-sm text-white/45">Connecté : {user.email}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin/factures" className={navLink}>
              Factures
            </Link>
            <Link href="/admin/messages" className={navLink}>
              Messages
            </Link>
            <Link href="/admin/freelances" className={navLink}>Freelances</Link><Link href="/admin/temoignages" className={navLink}>Témoignages</Link><Link href="/admin/produits" className={navLink}>
              Produits
            </Link>
            <Link href="/espace-client" className={navLink}>
              Vue client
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
                {mode.project ? "Modifier le projet" : "Nouveau projet"}
              </h2>
              <ProjectForm
                clients={clients}
                initial={mode.project}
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
                  Tous les projets ({projects.length})
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setMode({ kind: "form", project: null });
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-medium text-white"
                >
                  <Plus className="h-4 w-4" /> Nouveau projet
                </button>
              </div>

              {error && <p className="mb-4 text-sm text-red-300">{error}</p>}

              {projects.length === 0 ? (
                <p className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-8 text-center text-white/45">
                  Aucun projet pour l&apos;instant.
                </p>
              ) : (
                <ul className="flex flex-col gap-4">
                  {projects.map((p) => (
                    <li
                      key={p.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-5"
                    >
                      <div className="min-w-0">
                        <p className="font-medium">{p.title}</p>
                        <p className="mt-1 text-sm text-white/45">
                          Compte : {clientName(p.user_id)} · {p.progress}%
                        </p>
                        <div className="mt-3">
                          <StatusBadge status={p.status} label={p.statusLabel} />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setError(null);
                            setMode({ kind: "form", project: p });
                          }}
                          className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium hover:border-white/25"
                        >
                          <Pencil className="h-4 w-4" /> Modifier
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p)}
                          className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium hover:border-red-400 hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" /> Supprimer
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}