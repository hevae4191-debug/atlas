"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Loading() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="flex min-h-[70svh] items-center justify-center bg-[#07070b] px-5 py-20">
      <div className="flex w-full max-w-sm flex-col items-center text-center">
        <motion.div
          className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#0d0d14] text-accent-2"
          animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <span aria-hidden="true" className="absolute -inset-3 rounded-[1.5rem] border border-accent/15" />
          <Sparkles className="h-6 w-6" strokeWidth={1.4} />
        </motion.div>
        <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent-2">ATLAS Studio</p>
        <h1 className="mt-2 text-xl font-semibold tracking-tight text-white">Préparation de votre espace</h1>
        <p className="mt-2 text-xs text-white/40">Nous mettons les éléments en place.</p>
        <div aria-label="Chargement en cours" role="status" className="mt-6 h-1 w-48 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
            initial={{ x: "-100%" }}
            animate={reduceMotion ? { x: "0%" } : { x: ["-100%", "100%"] }}
            transition={reduceMotion ? { duration: 0.01 } : { duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: "48%" }}
          />
        </div>
      </div>
    </main>
  );
}
