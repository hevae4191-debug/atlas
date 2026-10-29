"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  FolderKanban,
  LifeBuoy,
  Receipt,
  ShieldCheck,
  WalletCards,
} from "lucide-react";

const features = [
  {
    icon: FolderKanban,
    number: "01",
    title: "Suivi de projet automatisé",
    text: "Consultez les étapes, statuts et livrables de vos projets dans un même espace.",
  },
  {
    icon: WalletCards,
    number: "02",
    title: "Paiements centralisés",
    text: "Retrouvez les factures et suivez les statuts de paiement associés aux commandes.",
  },
  {
    icon: CheckCircle2,
    number: "03",
    title: "Validation en 1 clic",
    text: "Confirmez une livraison depuis le parcours de commande lorsque le livrable est prêt.",
  },
];];

export default function ClientArea() {
  return (
    <section id="espace-client-info" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-accent-2/[0.07] blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-2 sm:text-xs">
            <span className="h-px w-8 bg-accent-2/70" />
            La technologie au service de vos projets
          </p>
          <h2 className="max-w-2xl text-4xl font-semibold leading-[1.03] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
            Toute votre activité.
            <span className="block text-white/45">Pilotée depuis un seul espace.</span>
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
            Suivez les projets, retrouvez les livrables et consultez les statuts de commandes depuis un espace client dédié, conçu pour rendre la collaboration plus lisible.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  className="group rounded-2xl border border-white/[0.09] bg-white/[0.025] p-5 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.045]"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                  whileHover={{ y: -3 }}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-2/15 bg-accent-2/[0.07] text-accent-2">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="text-[10px] tracking-[0.18em] text-white/25">{feature.number}</span>
                  </div>
                  <h3 className="mt-5 text-sm font-semibold text-white/90">{feature.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-white/45">{feature.text}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/inscription"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a10] transition hover:-translate-y-0.5 hover:bg-white/90"
            >
              Créer mon compte client
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/connexion"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 px-6 py-3 text-sm font-medium text-white/70 transition hover:border-white/25 hover:text-white"
            >
              Se connecter
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 18 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div aria-hidden="true" className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-accent/15 via-transparent to-accent-2/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#0d0d14] p-3 shadow-[0_35px_100px_-45px_rgba(0,0,0,.95)] sm:p-5">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-3 pb-4 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-xs font-bold text-[#11111a]">A.</div>
                <div>
                  <p className="text-xs font-semibold text-white">Espace Client</p>
                  <p className="mt-0.5 text-[10px] text-white/35">Projets, livrables et commandes</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/15 bg-emerald-300/[0.07] px-2.5 py-1.5 text-[9px] text-emerald-200/80">
                <ShieldCheck className="h-3 w-3" /> Espace personnel
              </span>
            </div>

            <div className="px-3 pb-3 pt-5 sm:px-4">
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/35">Votre tableau de bord</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Tout au même endroit.</h3>
              <p className="mt-2 max-w-sm text-xs leading-5 text-white/45">Une vue synthétique des projets et des éléments à valider.</p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-violet-200"><FolderKanban className="h-4 w-4" /></span>
                  <p className="mt-4 text-[10px] text-white/40">Projets</p>
                  <p className="mt-1 text-sm font-semibold text-white">Suivi par étapes</p>
                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full w-2/3 rounded-full bg-gradient-to-r from-accent to-accent-2" /></div>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-2/10 text-accent-2"><FileText className="h-4 w-4" /></span>
                  <p className="mt-4 text-[10px] text-white/40">Livrables</p>
                  <p className="mt-1 text-sm font-semibold text-white">Prêts à consulter</p>
                  <p className="mt-2 text-[10px] text-white/35">Fichiers regroupés au même endroit</p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-2/10 text-accent-2"><Receipt className="h-4 w-4" /></span>
                  <p className="mt-4 text-[10px] text-white/40">Paiements</p>
                  <p className="mt-1 text-sm font-semibold text-white">Statut visible</p>
                  <p className="mt-2 text-[10px] text-white/35">Suivi des commandes</p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-300/[0.08] text-emerald-200"><CheckCircle2 className="h-4 w-4" /></span>
                  <p className="mt-4 text-[10px] text-white/40">Validation</p>
                  <p className="mt-1 text-sm font-semibold text-white">En un clic</p>
                  <p className="mt-2 text-[10px] text-white/35">Pour les commandes concernées</p>
                </div>
              </div>

              <div className="mt-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">

              <div className="mt-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-white/85">Besoin d&apos;aide ?</p>
                    <p className="mt-1 text-[10px] text-white/40">L&apos;équipe ATLAS reste à votre écoute.</p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-white/65"><LifeBuoy className="h-4 w-4" /></span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}