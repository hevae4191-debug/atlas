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
  const [notice, setNotice] = useState(false);
  const isLink = item.kind === "link";

  const baseClass =
    "inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent";

  if (item.href) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
      >
        {isLink ? (
          <ExternalLink className="h-4 w-4" />
        ) : (
          <Download className="h-4 w-4" />
        )}
        {isLink ? "Ouvrir" : "Télécharger"}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={baseClass}
      onClick={() => {
        setNotice(true);
        setTimeout(() => setNotice(false), 1500);
      }}
    >
      {isLink ? (
        <ExternalLink className="h-4 w-4" />
      ) : (
        <Download className="h-4 w-4" />
      )}
      {notice ? "Bientôt disponible" : isLink ? "Ouvrir" : "Télécharger"}
    </button>
  );
}

export default function Deliverables({ items }: { items: Deliverable[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {items.map((item, i) => (
        <motion.li
          key={item.name}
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