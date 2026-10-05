"use client";

import { motion } from "framer-motion";
import type { ProjectStatus } from "@/data/projects";

const badgeStyles: Record<ProjectStatus, string> = {
  en_cours: "border-accent-2/40 bg-accent-2/10 text-accent-2",
  termine: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  en_attente: "border-amber-400/40 bg-amber-400/10 text-amber-300",
};

export function StatusBadge({
  status,
  label,
}: {
  status: ProjectStatus;
  label: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${badgeStyles[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}

export function ProgressBar({
  value,
  done = false,
}: {
  value: number;
  done?: boolean;
}) {
  const safe = Math.min(100, Math.max(0, value));
  return (
    <div
      className="h-2 w-full overflow-hidden rounded-full bg-border"
      role="progressbar"
      aria-valuenow={safe}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div
        className={`h-full rounded-full ${
          done
            ? "bg-emerald-400"
            : "bg-gradient-to-r from-accent to-accent-2"
        }`}
        initial={{ width: 0 }}
        animate={{ width: `${safe}%` }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />
    </div>
  );
}