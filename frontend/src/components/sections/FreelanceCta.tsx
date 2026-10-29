"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Compass,
  CreditCard,
  Layers3,
  Send,
  UserRoundCheck,
} from "lucide-react";
import { COMMISSION_PERCENT, TIERS, formatXOF } from "@/lib/freelance-api";

const steps = [
  "Créez votre compte et remplissez votre profil.",
  "ATLAS valide votre profil.",
  "Publiez vos prestations avec vos prix et vos délais.",
  "Le client commande et ATLAS encaisse le paiement.",
  "Vous livrez, le client valide, ATLAS vous verse votre part.",
];

const stepIcons = [Compass, UserRoundCheck, Layers3, CreditCard, Send];

export default function FreelanceCta() {
  return (
    <section id="devenir-freelance" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(124,92,255,.13),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d0d14] shadow-[0_35px_100px_-55px_rgba(0,0,0,.95)]">
        <div aria-hidden="true" className="absolute right-0 top-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative grid gap-12 p-6 sm:p-9 md:p-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16 lg:p-16">
          <div>
            <motion.p
              className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-2 sm:text-xs"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="h-px w-8 bg-accent-2/70" />
              La communauté créative
            </motion.p>
            <motion.h2
              className="text-4xl font-semibold leading-[1.03] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
            >
              Transformez vos compétences
              <span className="mt-1 block text-white/45">en projets concrets.</span>
            </motion.h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
              Designers, graphistes et créateurs du Mali et d&apos;Afrique de l&apos;Ouest : présentez vos prestations, recevez des commandes et développez votre activité au sein de la marketplace ATLAS.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-accent/30 bg-accent/10 p-4 sm:p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-violet-200">Commission ATLAS</p>
                <p className="mt-2 text-4xl font-bold tracking-tight text-white">{COMMISSION_PERCENT} %</p>
                <p className="mt-2 text-xs leading-5 text-white/55">Une commission claire sur chaque commande réalisée via la plateforme.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent-2/20 bg-accent-2/[0.07] text-accent-2"><CreditCard className="h-4 w-4" /></span>
                <p className="mt-3 text-sm font-semibold text-white">Paiement suivi par ATLAS</p>
                <p className="mt-2 text-xs leading-5 text-white/55">Le versement au freelance intervient après validation de la livraison, selon le statut de la commande.</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
              {TIERS.map((tier, index) => (
                <motion.div
                  key={tier.id}
                  className="min-w-0 rounded-2xl border border-white/[0.09] bg-white/[0.025] p-3 sm:p-4"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                >
                  <p className="truncate text-[10px] text-white/40 sm:text-xs">{tier.label}</p>
                  <p className="mt-2 break-words text-sm font-semibold text-white sm:text-base">Dès {formatXOF(tier.min)}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/inscription?next=/espace-freelance"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a10] transition hover:-translate-y-0.5 hover:bg-white/90"
              >
                Créer mon profil Freelance
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/freelances"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 px-6 py-3 text-sm font-medium text-white/70 transition hover:border-white/25 hover:text-white"
              >
                Explorer les profils
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35">Comment ça marche</p>
                <h3 className="mt-2 text-xl font-semibold text-white">De votre profil à votre prochain projet.</h3>
              </div>
              <span className="hidden text-xs text-white/25 sm:block">5 étapes</span>
            </div>

            <div className="relative">
              <span aria-hidden="true" className="pointer-events-none absolute bottom-8 left-[19px] top-8 w-px bg-gradient-to-b from-accent/80 via-white/15 to-transparent" />
              <ol className="relative"> 
              {steps.map((step, index) => {
                const Icon = stepIcons[index] ?? Check;
                return (
                  <motion.li
                    key={step}
                    className="group relative flex gap-4 rounded-2xl px-3 py-4 transition-colors duration-300 hover:bg-white/[0.035] sm:gap-5 sm:px-4"
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.4, delay: index * 0.07 }}
                  >
                    <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#11111a] text-accent-2 transition-colors group-hover:border-accent/40 group-hover:bg-accent/10">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="pt-1">
                      <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-white/30">Étape 0{index + 1}</span>
                      <span className="mt-1 block text-sm leading-6 text-white/70">{step}</span>
                    </span>
                  </motion.li>
                );
              })}
              </ol>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5 text-xs text-white/40">
              <span className="flex items-center gap-2"><Check className="h-4 w-4 text-accent-2" /> Profil vérifié avant publication</span>
              <Link href="/connexion?next=/espace-freelance" className="transition-colors hover:text-white">Déjà inscrit ? Se connecter</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}