"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { Project } from "@/data/projects";
import { createTicket } from "@/lib/tickets";

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent";

export default function SupportModal({
  open,
  onClose,
  projects,
}: {
  open: boolean;
  onClose: () => void;
  projects: Project[];
}) {
  const [subject, setSubject] = useState("");
  const [projectId, setProjectId] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  function handleClose() {
    onClose();
    setTimeout(() => {
      setSent(false);
      setSubject("");
      setProjectId("");
      setMessage("");
      setError(null);
    }, 300);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSending(true);
    try {
      await createTicket({
        subject,
        projectId: projectId || null,
        message,
      });
      setSent(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "L'envoi a échoué. Réessayez.",
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Ouvrir un ticket de support"
            className="relative w-full max-w-lg rounded-3xl border border-border bg-surface p-8"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Fermer"
              className="absolute right-5 top-5 text-muted transition-colors hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>

            {sent ? (
              <div className="py-8 text-center">
                <h2 className="text-2xl font-bold">Demande enregistrée</h2>
                <p className="mt-3 text-muted">
                  Le chef de projet ATLAS vous répondra rapidement.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-8 rounded-full bg-accent px-7 py-3 text-sm font-medium text-white"
                >
                  Fermer
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold tracking-tight">
                  Ouvrir un ticket de support
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Une question ? Écrivez au chef de projet ATLAS.
                </p>
                <form
                  onSubmit={handleSubmit}
                  className="mt-6 flex flex-col gap-4"
                >
                  <input
                    type="text"
                    required
                    maxLength={150}
                    placeholder="Sujet"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={fieldClass}
                  />
                  <select
                    value={projectId}
                    onChange={(e) => setProjectId(e.target.value)}
                    className={fieldClass}
                  >
                    <option value="">Projet concerné (facultatif)</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                  <textarea
                    rows={5}
                    required
                    maxLength={5000}
                    placeholder="Décrivez votre demande"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={fieldClass}
                  />
                  {error && <p className="text-sm text-red-400">{error}</p>}
                  <button
                    type="submit"
                    disabled={sending}
                    className="rounded-full bg-accent px-7 py-3 text-sm font-medium text-white disabled:opacity-60"
                  >
                    {sending ? "Envoi en cours..." : "Envoyer la demande"}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}