"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Archive,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Receipt,
} from "lucide-react";
import type { Deliverable, DeliverableKind } from "@/data/projects";
import { downloadFile } from "@/lib/files-api";

function KindIcon({ item }: { item: Deliverable }) {
  const cls = "h-5 w-5";
  if (item.isInvoice) return <Receipt className={`${cls} text-amber-300`} />;
  const icons: Record<DeliverableKind, React.ReactNode> = {
    pdf: <FileText className={`${cls} text-accent`} />,
    xlsx: <FileSpreadsheet className={`${cls} text-emerald-300`} />,
    zip: <Archive className={`${cls} text-accent-2`} />,
    link: <ExternalLink className={`${cls} text-accent-2`} />,
  };
  return icons[item.kind];
}

function DownloadButton({ item }: { item: Deliverable }) {
  const [state, setState] = useState<"idle" | "loading" | "soon">("idle");
  const [error, setError] = useState<string | null>(null);
  const isLink = item.kind === "link";

  const baseClass =
    "inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent disabled:opacity-60";

  const icon = isLink ? (
    <ExternalLink className="h-4 w-4" />
  ) : (
    <Download className="h-4 w-4" />
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
      >
        {icon}
        {isLink ? "Ouvrir" : "Télécharger"}
      </a>
    );
  }

  async function handleClick() {
    setError(null);
    if (item.hasFile && item.id !== undefined) {
      setState("loading");
      try {
        await downloadFile(item.id, item.name);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Téléchargement impossible.");
      } finally {
        setState("idle");
      }
      return;
    }
    setState("soon");
    setTimeout(() => setState("idle"), 1500);
  }

  return (
    <div className="flex shrink-0 flex-col items-end gap-1">
      <button
        type="button"
        className={baseClass}
        disabled={state === "loading"}
        onClick={handleClick}
      >
        {icon}
        {state === "loading"
          ? "Téléchargement..."
          : state === "soon"
            ? "Bientôt disponible"
            : isLink
              ? "Ouvrir"
              : "Télécharger"}
      </button>
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
}

export default function Deliverables({ items }: { items: Deliverable[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {items.map((item, i) => (
        <motion.li
          key={item.id ?? item.name}
          className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background/60 p-4"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.07, ease: "easeOut" }}
          whileHover={{ y: -2 }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <KindIcon item={item} />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{item.name}</p>
              <p className="text-xs text-muted">
                {item.isInvoice ? "Facture" : "Document"}
                {item.size ? ` · ${item.size}` : " · Lien externe"}
              </p>
            </div>
          </div>
          <DownloadButton item={item} />
        </motion.li>
      ))}
    </ul>
  );
}