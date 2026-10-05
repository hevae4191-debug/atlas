"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, ChevronDown, LifeBuoy, LogOut } from "lucide-react";
import type { Project } from "@/data/projects";
import type { User } from "@/lib/auth";
import { fetchProjects } from "@/lib/projects-api";
import { ProgressBar, StatusBadge } from "./Primitives";
import Timeline from "./Timeline";
import Deliverables from "./Deliverables";
import SupportModal from "./SupportModal";
import Invoices from "./Invoices";

type Filter = "actifs" | "termines" | "factures" | "documents";

function ProjectCard({
  project,
  open,
  onToggle,
}: {
  project: Project;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.article
      layout
      className="rounded-2xl border border-border bg-surface"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="w-full p-6 text-left"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-[0.2em] text-accent-2">
              {project.service}
            </p>
            <h3 className="mt-2 text-lg font-semibold leading-snug">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-muted">{project.client}</p>
          </div>
          <ChevronDown
            className={`mt-1 h-5 w-5 shrink-0 text-muted transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <StatusBadge status={project.status} label={project.statusLabel} />
          {project.dates.map((d) => (
            <span
              key={d.label}
              className="inline-flex items-center gap-2 text-xs text-muted"
            >
              <CalendarDays className="h-4 w-4" />
              {d.label} : {d.value}
            </span>
          ))}
        </div>

        <div className="mt-5">
          <div className="mb-2 flex justify-between text-xs text-muted">
            <span>Avancement global</span>
            <span className="font-medium text-foreground">
              {project.progress}%
            </span>
          </div>
          <ProgressBar
            value={project.progress}
            done={project.status === "termine"}
          />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            <div className="border-t border-border px-6 pb-6 pt-6">
              <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-muted">
                Étapes du projet
              </h4>
              <Timeline steps={project.steps} />

              <h4 className="mb-4 mt-10 text-sm font-semibold uppercase tracking-wider text-muted">
                Livrables
              </h4>
              <Deliverables items={project.deliverables} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export default function Dashboard({
  user,
  onLogout,
}: {
  user: User;
  onLogout: () => void;
}) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [filter, setFilter] = useState<Filter>("actifs");
  const [openId, setOpenId] = useState<string | null>(null);
  const [supportOpen, setSupportOpen] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    fetchProjects()
      .then((data) => {
        if (!active) return;
        setProjects(data);
        setOpenId(data.find((p) => p.status !== "termine")?.id ?? null);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        const msg =
          err instanceof Error ? err.message : "Impossible de charger vos projets.";
        if (msg.includes("Session expirée")) {
          onLogout();
          return;
        }
        setError(msg);
        setLoading(false);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadKey]);

  const activeProjects = projects.filter((p) => p.status !== "termine");
  const doneProjects = projects.filter((p) => p.status === "termine");
  const allDeliverables = projects.flatMap((p) => p.deliverables);
  const invoiceFiles = allDeliverables.filter((d) => d.isInvoice);
  const documents = allDeliverables.filter((d) => !d.isInvoice);

  const filters: { id: Filter; label: string; count?: number }[] = [
    { id: "actifs", label: "Projets Actifs", count: activeProjects.length },
    { id: "termines", label: "Projets Terminés", count: doneProjects.length },
    { id: "factures", label: "Factures" },
    {
      id: "documents",
      label: "Factures & Documents",
      count: allDeliverables.length,
    },
  ];

  const list = filter === "actifs" ? activeProjects : doneProjects;
  const isProjectFilter = filter === "actifs" || filter === "termines";

  return (
    <div className="relative min-h-screen overflow-hidden px-6 py-10">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/4 h-[30rem] w-[30rem] rounded-full bg-accent/15 blur-[140px]"
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent-2">
              Espace Client
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              Bonjour, {user.full_name}
            </h1>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-sm text-foreground transition-colors hover:border-accent"
          >
            <LogOut className="h-4 w-4" />
            Se déconnecter
          </button>
        </header>

        <nav className="mt-10 flex flex-wrap gap-2" aria-label="Filtres">
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  active ? "text-white" : "text-muted hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">
                  {f.label}
                  {f.count !== undefined ? ` (${f.count})` : ""}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="mt-8 flex flex-col gap-6 pb-28">
          {filter === "factures" ? (
            <Invoices />
          ) : loading ? (
            <p className="rounded-2xl border border-border bg-surface p-8 text-center text-muted">
              Chargement de vos projets...
            </p>
          ) : error ? (
            <div className="rounded-2xl border border-border bg-surface p-8 text-center">
              <p className="text-red-400">{error}</p>
              <button
                type="button"
                onClick={() => setReloadKey((k) => k + 1)}
                className="mt-5 rounded-full border border-border px-6 py-2 text-sm hover:border-accent"
              >
                Réessayer
              </button>
            </div>
          ) : filter === "documents" ? (
            <motion.div
              key="documents"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-10"
            >
              <section>
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
                  Factures
                </h2>
                <Deliverables items={invoiceFiles} />
              </section>
              <section>
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
                  Documents
                </h2>
                <Deliverables items={documents} />
              </section>
            </motion.div>
          ) : isProjectFilter && list.length === 0 ? (
            <p className="rounded-2xl border border-border bg-surface p-8 text-center text-muted">
              Aucun projet dans cette catégorie.
            </p>
          ) : (
            <AnimatePresence mode="popLayout">
              {list.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  open={openId === project.id}
                  onToggle={() =>
                    setOpenId(openId === project.id ? null : project.id)
                  }
                />
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>

      <motion.button
        type="button"
        onClick={() => setSupportOpen(true)}
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white shadow-[0_0_40px_-10px] shadow-accent"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
      >
        <LifeBuoy className="h-5 w-5" />
        Ouvrir un ticket de support
      </motion.button>

      <SupportModal
        open={supportOpen}
        onClose={() => setSupportOpen(false)}
        projects={projects}
      />
    </div>
  );
}