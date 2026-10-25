"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import {
  fetchMyInvoices,
  formatMoney,
  type ClientInvoice,
  type InvoiceTotal,
} from "@/lib/invoices-api";
import { downloadFile } from "@/lib/files-api";

const badges: Record<ClientInvoice["status"], { label: string; cls: string }> = {
  payee: { label: "Payée", cls: "bg-emerald-400/10 text-emerald-300" },
  a_payer: { label: "À payer", cls: "bg-amber-400/10 text-amber-300" },
  en_retard: { label: "En retard", cls: "bg-red-400/10 text-red-300" },
};

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function InvoiceRow({ inv }: { inv: ClientInvoice }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const badge = badges[inv.status];

  async function handleDownload() {
    if (inv.fileId === null) return;
    setLoading(true);
    setError(null);
    try {
      await downloadFile(inv.fileId, `${inv.number}.pdf`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Téléchargement impossible.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <li className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface p-5">
      <div className="min-w-0">
        <p className="font-medium">
          {inv.number} · {formatMoney(inv.amount, inv.currency)}
        </p>
        <p className="mt-1 text-sm text-muted">{inv.description}</p>
        <p className="mt-1 text-xs text-muted">
          Émise le {formatDate(inv.issuedOn)}
          {inv.dueOn ? ` · échéance ${formatDate(inv.dueOn)}` : ""}
          {inv.paidOn ? ` · payée le ${formatDate(inv.paidOn)}` : ""}
          {inv.projectTitle ? ` · ${inv.projectTitle}` : ""}
        </p>
        <span
          className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${badge.cls}`}
        >
          {badge.label}
        </span>
      </div>
      <div className="flex flex-col items-end gap-1">
        {inv.fileId !== null && (
          <button
            type="button"
            onClick={handleDownload}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium hover:border-accent disabled:opacity-60"
          >
            <Download className="h-4 w-4" />
            {loading ? "Téléchargement..." : "Télécharger le PDF"}
          </button>
        )}
        {error && <span className="text-xs text-red-400">{error}</span>}
      </div>
    </li>
  );
}

function TotalsCard({ total }: { total: InvoiceTotal }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <p className="text-xs uppercase tracking-wider text-muted">
        Total en {total.currency}
      </p>
      <dl className="mt-3 grid grid-cols-3 gap-3 text-sm">
        <div>
          <dt className="text-xs text-muted">À payer</dt>
          <dd className="mt-1 font-semibold text-amber-300">
            {formatMoney(total.toPay, total.currency)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted">dont en retard</dt>
          <dd className="mt-1 font-semibold text-red-300">
            {formatMoney(total.overdue, total.currency)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted">Payé</dt>
          <dd className="mt-1 font-semibold text-emerald-300">
            {formatMoney(total.paid, total.currency)}
          </dd>
        </div>
      </dl>
    </div>
  );
}

export default function Invoices() {
  const [data, setData] = useState<{
    invoices: ClientInvoice[];
    totals: InvoiceTotal[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    fetchMyInvoices()
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => {
        if (active)
          setError(
            err instanceof Error ? err.message : "Impossible de charger vos factures.",
          );
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  if (error) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center">
        <p className="text-red-400">{error}</p>
        <button
          type="button"
          onClick={() => { setError(null); setReloadKey((k) => k + 1); }}
          className="mt-5 rounded-full border border-border px-6 py-2 text-sm hover:border-accent"
        >
          Réessayer
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <p className="rounded-2xl border border-border bg-surface p-8 text-center text-muted">
        Chargement de vos factures...
      </p>
    );
  }

  if (data.invoices.length === 0) {
    return (
      <p className="rounded-2xl border border-border bg-surface p-8 text-center text-muted">
        Aucune facture pour l&apos;instant.
      </p>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-8"
    >
      <div className="grid gap-4 md:grid-cols-2">
        {data.totals.map((t) => (
          <TotalsCard key={t.currency} total={t} />
        ))}
      </div>
      <ul className="flex flex-col gap-4">
        {data.invoices.map((inv) => (
          <InvoiceRow key={inv.id} inv={inv} />
        ))}
      </ul>
    </motion.div>
  );
}