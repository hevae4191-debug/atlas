"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import type { Step } from "@/data/projects";
import { ProgressBar } from "./Primitives";

function StepIcon({ status }: { status: Step["status"] }) {
  if (status === "termine") {
    return <CheckCircle2 className="h-6 w-6 text-emerald-400" />;
  }
  if (status === "en_cours") {
    return <Loader2 className="h-6 w-6 animate-spin text-accent-2" />;
  }
  return <Circle className="h-6 w-6 text-muted" />;
}

const stepLabel: Record<Step["status"], string> = {
  termine: "Terminé",
  en_cours: "En cours",
  a_venir: "À venir",
};

export default function Timeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative flex flex-col gap-6">
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        return (
          <motion.li
            key={step.title}
            className="relative flex gap-4"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
          >
            {!isLast && (
              <span
                aria-hidden
                className={`absolute left-3 top-8 h-[calc(100%-0.5rem)] w-px ${
                  step.status === "termine" ? "bg-emerald-400/50" : "bg-border"
                }`}
              />
            )}
            <div className="relative z-10 shrink-0 rounded-full bg-surface">
              <StepIcon status={step.status} />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p
                  className={`text-sm font-medium ${
                    step.status === "a_venir" ? "text-muted" : "text-foreground"
                  }`}
                >
                  {step.title}
                </p>
                <span className="text-xs text-muted">
                  {stepLabel[step.status]} · {step.progress}%
                </span>
              </div>
              <div className="mt-2">
                <ProgressBar
                  value={step.progress}
                  done={step.status === "termine"}
                />
              </div>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}