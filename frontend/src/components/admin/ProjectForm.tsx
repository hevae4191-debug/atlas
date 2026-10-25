"use client";

import { useRef, useState } from "react";
import { Paperclip, Plus, Receipt, Trash2 } from "lucide-react";
import {
  uploadFile,
  type AdminClient,
  type AdminProject,
  type ProjectPayload,
} from "@/lib/admin-api";
import type {
  DeliverableKind,
  ProjectStatus,
  StepStatus,
} from "@/data/projects";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[#090910] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-accent/60 focus:ring-2 focus:ring-accent/15 disabled:opacity-50";

const labelClass = "mb-2 block text-xs font-medium text-white/50";

type StepForm = { title: string; status: StepStatus; progress: number };
type DeliverableForm = {
  id?: number;
  name: string;
  kind: DeliverableKind;
  size: string;
  isInvoice: boolean;
  href: string;
  hasFile: boolean;
};
type DateForm = { label: string; value: string };

function clamp(n: number): number {
  if (Number.isNaN(n)) return 0;
  return Math.min(100, Math.max(0, Math.round(n)));
}

export default function ProjectForm({
  clients,
  initial,
  saving,
  error,
  onSave,
  onCancel,
}: {
  clients: AdminClient[];
  initial: AdminProject | null;
  saving: boolean;
  error: string | null;
  onSave: (payload: ProjectPayload) => void;
  onCancel: () => void;
}) {
  const [userId, setUserId] = useState<number | "">(initial?.user_id ?? "");
  const [title, setTitle] = useState(initial?.title ?? "");
  const [client, setClient] = useState(initial?.client ?? "");
  const [service, setService] = useState(initial?.service ?? "");
  const [status, setStatus] = useState<ProjectStatus>(
    initial?.status ?? "en_cours",
  );
  const [statusLabel, setStatusLabel] = useState(
    initial?.statusLabel ?? "En cours",
  );
  const [progress, setProgress] = useState(initial?.progress ?? 0);
  const [dates, setDates] = useState<DateForm[]>(
    initial?.dates.map((d) => ({ ...d })) ?? [],
  );
  const [steps, setSteps] = useState<StepForm[]>(
    initial?.steps.map((s) => ({ ...s })) ?? [],
  );
  const [deliverables, setDeliverables] = useState<DeliverableForm[]>(
    initial?.deliverables.map((d) => ({
      id: d.id,
      name: d.name,
      kind: d.kind,
      size: d.size ?? "",
      isInvoice: d.isInvoice ?? false,
      href: d.href ?? "",
      hasFile: d.hasFile ?? false,
    })) ?? [],
  );

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const uploadAsInvoice = useRef(false);

  function updateAt<T>(
    list: T[],
    setList: (l: T[]) => void,
    index: number,
    patch: Partial<T>,
  ) {
    setList(list.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }

  function removeAt<T>(list: T[], setList: (l: T[]) => void, index: number) {
    setList(list.filter((_, i) => i !== index));
  }

  function pickFile(asInvoice: boolean) {
    uploadAsInvoice.current = asInvoice;
    setUploadError(null);
    fileInput.current?.click();
  }

  async function handleFilePicked(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !initial) return;
    setUploading(true);
    setUploadError(null);
    try {
      const up = await uploadFile(initial.id, file, uploadAsInvoice.current);
      setDeliverables((prev) => [
        ...prev,
        {
          id: up.id,
          name: up.name,
          kind: up.kind as DeliverableKind,
          size: up.size ?? "",
          isInvoice: up.isInvoice,
          href: "",
          hasFile: true,
        },
      ]);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "Le dépôt a échoué.",
      );
    } finally {
      setUploading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (userId === "") return;
    onSave({
      user_id: userId,
      title: title.trim(),
      client: client.trim(),
      service: service.trim(),
      status,
      statusLabel: statusLabel.trim(),
      progress,
      dates: dates.filter((d) => d.label.trim() && d.value.trim()),
      steps: steps
        .filter((s) => s.title.trim())
        .map((s) => ({ ...s, title: s.title.trim() })),
      deliverables: deliverables
        .filter((d) => d.name.trim())
        .map((d) => ({
          id: d.id,
          name: d.name.trim(),
          kind: d.kind,
          size: d.size.trim() || undefined,
          isInvoice: d.isInvoice,
          href: d.href.trim() || undefined,
        })),
    });
  }

  const sectionTitle =
    "mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40";
  const addButton =
    "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs font-medium text-white/65 transition hover:border-white/25 hover:text-white disabled:opacity-60";
  const removeButton =
    "shrink-0 rounded-lg p-2 text-white/40 transition-colors hover:bg-red-400/10 hover:text-red-300";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-10">
      <section>
        <h3 className={sectionTitle}>Informations générales</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className={labelClass}>Compte client propriétaire</label>
            <select
              required
              value={userId}
              onChange={(e) =>
                setUserId(e.target.value === "" ? "" : Number(e.target.value))
              }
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
          <div className="md:col-span-2">
            <label className={labelClass}>Titre du projet</label>
            <input
              required
              maxLength={200}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={fieldClass}
            />
          </div>
          <div>
            <label className={labelClass}>Nom du client (affiché)</label>
            <input
              required
              maxLength={150}
              value={client}
              onChange={(e) => setClient(e.target.value)}
              className={fieldClass}
            />
          </div>
          <div>
            <label className={labelClass}>Type de prestation</label>
            <input
              required
              maxLength={150}
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={fieldClass}
            />
          </div>
          <div>
            <label className={labelClass}>Statut</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as ProjectStatus)}
              className={fieldClass}
            >
              <option value="en_cours">En cours</option>
              <option value="termine">Terminé</option>
              <option value="en_attente">En attente</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Libellé du statut (affiché)</label>
            <input
              required
              maxLength={80}
              value={statusLabel}
              onChange={(e) => setStatusLabel(e.target.value)}
              className={fieldClass}
            />
          </div>
          <div>
            <label className={labelClass}>Avancement global (%)</label>
            <input
              type="number"
              min={0}
              max={100}
              value={progress}
              onChange={(e) => setProgress(clamp(Number(e.target.value)))}
              className={fieldClass}
            />
          </div>
        </div>
      </section>

      <section>
        <h3 className={sectionTitle}>Dates</h3>
        <div className="flex flex-col gap-3">
          {dates.map((d, i) => (
            <div key={i} className="flex items-center gap-3">
              <input
                placeholder="Libellé (ex : Début)"
                maxLength={60}
                value={d.label}
                onChange={(e) =>
                  updateAt(dates, setDates, i, { label: e.target.value })
                }
                className={fieldClass}
              />
              <input
                placeholder="Valeur (ex : 10 Février)"
                maxLength={60}
                value={d.value}
                onChange={(e) =>
                  updateAt(dates, setDates, i, { value: e.target.value })
                }
                className={fieldClass}
              />
              <button
                type="button"
                aria-label="Supprimer la date"
                onClick={() => removeAt(dates, setDates, i)}
                className={removeButton}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          className={`${addButton} mt-3`}
          onClick={() => setDates([...dates, { label: "", value: "" }])}
        >
          <Plus className="h-4 w-4" /> Ajouter une date
        </button>
      </section>

      <section>
        <h3 className={sectionTitle}>Étapes (dans l&apos;ordre)</h3>
        <div className="flex flex-col gap-3">
          {steps.map((s, i) => (
            <div key={i} className="flex flex-wrap items-center gap-3">
              <input
                placeholder="Titre de l'étape"
                maxLength={250}
                value={s.title}
                onChange={(e) =>
                  updateAt(steps, setSteps, i, { title: e.target.value })
                }
                className={`${fieldClass} min-w-[14rem] flex-1`}
              />
              <select
                value={s.status}
                onChange={(e) =>
                  updateAt(steps, setSteps, i, {
                    status: e.target.value as StepStatus,
                  })
                }
                className={`${fieldClass} w-auto`}
              >
                <option value="termine">Terminé</option>
                <option value="en_cours">En cours</option>
                <option value="a_venir">À venir</option>
              </select>
              <input
                type="number"
                min={0}
                max={100}
                aria-label="Avancement de l'étape (%)"
                value={s.progress}
                onChange={(e) =>
                  updateAt(steps, setSteps, i, {
                    progress: clamp(Number(e.target.value)),
                  })
                }
                className={`${fieldClass} w-24`}
              />
              <button
                type="button"
                aria-label="Supprimer l'étape"
                onClick={() => removeAt(steps, setSteps, i)}
                className={removeButton}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          className={`${addButton} mt-3`}
          onClick={() =>
            setSteps([...steps, { title: "", status: "a_venir", progress: 0 }])
          }
        >
          <Plus className="h-4 w-4" /> Ajouter une étape
        </button>
      </section>

      <section>
        <h3 className={sectionTitle}>Livrables et factures</h3>
        <div className="flex flex-col gap-4">
          {deliverables.map((d, i) => (
            <div
              key={d.id ?? `new-${i}`}
              className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-3"
            >
              {d.hasFile && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                  <Paperclip className="h-3 w-3" /> Fichier déposé
                </span>
              )}
              <input
                placeholder="Nom du fichier ou du lien"
                maxLength={250}
                value={d.name}
                onChange={(e) =>
                  updateAt(deliverables, setDeliverables, i, {
                    name: e.target.value,
                  })
                }
                className={`${fieldClass} min-w-[14rem] flex-1`}
              />
              <select
                disabled={d.hasFile}
                value={d.kind}
                onChange={(e) =>
                  updateAt(deliverables, setDeliverables, i, {
                    kind: e.target.value as DeliverableKind,
                  })
                }
                className={`${fieldClass} w-auto`}
              >
                <option value="pdf">PDF</option>
                <option value="xlsx">Excel</option>
                <option value="zip">ZIP</option>
                <option value="link">Lien</option>
              </select>
              <input
                disabled={d.hasFile}
                placeholder="Taille (ex : 4.2 Mo)"
                maxLength={20}
                value={d.size}
                onChange={(e) =>
                  updateAt(deliverables, setDeliverables, i, {
                    size: e.target.value,
                  })
                }
                className={`${fieldClass} w-40`}
              />
              {!d.hasFile && (
                <input
                  placeholder="Lien https:// (facultatif)"
                  maxLength={500}
                  value={d.href}
                  onChange={(e) =>
                    updateAt(deliverables, setDeliverables, i, {
                      href: e.target.value,
                    })
                  }
                  className={`${fieldClass} min-w-[14rem] flex-1`}
                />
              )}
              <label className="flex items-center gap-2 text-xs text-white/40">
                <input
                  type="checkbox"
                  checked={d.isInvoice}
                  onChange={(e) =>
                    updateAt(deliverables, setDeliverables, i, {
                      isInvoice: e.target.checked,
                    })
                  }
                />
                Facture
              </label>
              <button
                type="button"
                aria-label="Retirer le livrable"
                onClick={() => removeAt(deliverables, setDeliverables, i)}
                className={removeButton}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <input
          ref={fileInput}
          type="file"
          accept=".pdf,.xlsx,.zip"
          className="hidden"
          onChange={handleFilePicked}
        />

        <div className="mt-3 flex flex-wrap gap-3">
          <button
            type="button"
            className={addButton}
            onClick={() =>
              setDeliverables([
                ...deliverables,
                {
                  name: "",
                  kind: "link",
                  size: "",
                  isInvoice: false,
                  href: "",
                  hasFile: false,
                },
              ])
            }
          >
            <Plus className="h-4 w-4" /> Ajouter un lien
          </button>
          {initial && (
            <>
              <button
                type="button"
                className={addButton}
                disabled={uploading}
                onClick={() => pickFile(false)}
              >
                <Paperclip className="h-4 w-4" />
                {uploading ? "Envoi en cours..." : "Déposer un fichier"}
              </button>
              <button
                type="button"
                className={addButton}
                disabled={uploading}
                onClick={() => pickFile(true)}
              >
                <Receipt className="h-4 w-4" /> Déposer une facture
              </button>
            </>
          )}
        </div>
        {!initial && (
          <p className="mt-3 text-xs text-white/40">
            Pour déposer des fichiers, créez d&apos;abord le projet, puis
            modifiez-le.
          </p>
        )}
        {uploadError && (
          <p className="mt-3 text-sm text-red-300">{uploadError}</p>
        )}
        <p className="mt-3 text-xs text-white/40">
          PDF, Excel (.xlsx) ou ZIP, 50 Mo maximum. Retirer un livrable avec
          fichier puis enregistrer supprime définitivement le fichier.
        </p>
      </section>

      {error && <p className="text-sm text-red-300">{error}</p>}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={saving || uploading}
          className="rounded-full bg-accent px-7 py-3 text-sm font-medium text-white disabled:opacity-60"
        >
          {saving
            ? "Enregistrement..."
            : initial
              ? "Enregistrer les modifications"
              : "Créer le projet"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border border-white/10 px-6 py-3 text-sm font-medium text-white/65 transition hover:border-white/25 hover:text-white"
        >
          Annuler
        </button>
      </div>
    </form>
  );
}