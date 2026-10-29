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
      className="group rounded-[1.5rem] border border-white/[0.09] bg-[#0d0d14] shadow-[0_25px_60px_-45px_rgba(0,0,0,.95)]"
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
            <p className="mt-1 text-sm text-white/45">{project.client}</p>
          </div>
          <ChevronDown
            className={`mt-1 h-5 w-5 shrink-0 text-white/45 transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <StatusBadge status={project.status} label={project.statusLabel} />
          {project.dates.map((d) => (
            <span
              key={d.label}
              className="inline-flex items-center gap-2 text-xs text-white/45"
            >
              <CalendarDays className="h-4 w-4" />
              {d.label} : {d.value}
            </span>
          ))}
        </div>

        <div className="mt-5">
          <div className="mb-2 flex justify-between text-xs text-white/45">
            <span>Avancement global</span>
            <span className="font-medium text-white">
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
            <div className="border-t border-white/[0.08] px-5 pb-6 pt-6 sm:px-6">
              <h4 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                Étapes du projet
              </h4>
              <Timeline steps={project.steps} />

              <h4 className="mb-4 mt-10 text-sm font-semibold uppercase tracking-wider text-white/45">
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
    <div className="atlas-dashboard-backdrop relative min-h-screen overflow-hidden px-5 pb-28 pt-24 sm:px-8 sm:pb-24 sm:pt-28 lg:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="atlas-ambient-blob absolute -top-40 left-[12%] h-[30rem] w-[30rem] rounded-full bg-accent/20 blur-[140px]" />
        <div className="atlas-ambient-blob-delay absolute right-[-8rem] top-[34%] h-[26rem] w-[26rem] rounded-full bg-accent-2/10 blur-[130px]" />
        <div className="atlas-ambient-grid absolute inset-0 opacity-30" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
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
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2 text-sm text-white transition-colors hover:border-accent"
          >
            <LogOut className="h-4 w-4" />
            Se déconnecter
          </button>
        </header>

        <nav className="mt-8 flex flex-wrap gap-2 rounded-[1.25rem] border border-white/[0.08] bg-white/[0.02] p-2" aria-label="Filtres">
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  active ? "text-white" : "text-white/45 hover:text-white"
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
            <p className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-8 text-center text-white/45">
              Chargement de vos projets...
            </p>
          ) : error ? (
            <div className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-8 text-center">
              <p className="text-red-400">{error}</p>
              <button
                type="button"
                onClick={() => { setLoading(true); setError(null); setReloadKey((k) => k + 1); }}
                className="mt-5 rounded-full border border-white/10 px-6 py-2 text-sm hover:border-accent"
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
                <h2 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  Factures
                </h2>
                <Deliverables items={invoiceFiles} />
              </section>
              <section>
                <h2 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  Documents
                </h2>
                <Deliverables items={documents} />
              </section>
            </motion.div>
          ) : isProjectFilter && list.length === 0 ? (
            <p className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-8 text-center text-white/45">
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
        className="fixed bottom-4 left-4 right-4 z-50 inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-accent px-5 py-3.5 text-sm font-semibold text-white shadow-[0_15px_45px_-20px_rgba(124,92,255,.95)] sm:bottom-6 sm:left-auto sm:right-6 sm:w-auto"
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