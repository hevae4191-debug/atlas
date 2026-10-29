"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Compass, CreditCard, Layers3, Send, UserRoundCheck } from "lucide-react";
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
    <section id="devenir-freelance" className="relative overflow-hidden bg-[#f3f0e7] px-5 py-20 text-[#171622] sm:px-8 sm:py-28 lg:px-10 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[32rem] w-[32rem] rounded-full bg-[#dff76a]/45 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div className="relative overflow-hidden rounded-[2rem] bg-[#dff76a] p-6 sm:p-9 lg:p-12" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55 }}>
          <div aria-hidden="true" className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[24px] border-[#171622]/[0.07]" />
          <p className="relative mb-5 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.22em] text-[#6050cf] sm:text-xs"><span className="h-px w-8 bg-[#6050cf]" /> La communauté créative</p>
          <h2 className="relative text-4xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-5xl lg:text-6xl">Votre talent mérite<span className="mt-1 block font-serif font-normal italic tracking-[-0.05em]">plus de visibilité.</span></h2>
          <p className="relative mt-6 max-w-xl text-sm leading-7 text-[#46452c] sm:text-base">Designers, graphistes et créateurs du Mali et d’Afrique de l’Ouest : publiez vos prestations, développez votre portfolio et trouvez de nouveaux clients. Commission ATLAS : <strong>{COMMISSION_PERCENT} %</strong>.</p>

          <div className="relative mt-8 grid grid-cols-3 gap-2 sm:gap-3">
            {TIERS.map((tier) => (
              <div key={tier.id} className="min-w-0 rounded-2xl border border-[#171622]/10 bg-white/60 p-3 sm:p-4">
                <p className="truncate text-[10px] font-semibold text-[#5e5a46] sm:text-xs">{tier.label}</p>
                <p className="mt-2 break-words text-sm font-black text-[#171622] sm:text-base">Dès {formatXOF(tier.min)}</p>
              </div>
            ))}
          </div>
          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/inscription?next=/espace-freelance" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#171622] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#2b2840]">Créer mon profil Freelance <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <Link href="/freelances" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#171622]/20 bg-white/35 px-6 py-3 text-sm font-bold text-[#25233a] transition hover:bg-white/75">Explorer les profils</Link>
          </div>
        </motion.div>

        <motion.div className="relative overflow-hidden rounded-[2rem] bg-[#171622] p-6 text-white sm:p-9 lg:p-12" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: 0.05 }}>
          <div aria-hidden="true" className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#7052f4]/30 blur-3xl" />
          <div className="relative flex items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#dff76a]">De votre profil à votre prochain projet</p><h3 className="mt-2 text-2xl font-bold tracking-[-0.04em] sm:text-3xl">Comment ça marche</h3></div>
            <span className="hidden rounded-full border border-white/15 px-3 py-1.5 text-[10px] font-bold text-white/50 sm:block">5 étapes</span>
          </div>
          <div className="relative mt-5">
            <span aria-hidden="true" className="absolute bottom-8 left-[19px] top-8 w-px bg-gradient-to-b from-[#dff76a] via-white/15 to-transparent" />
            <ol className="relative space-y-1">
              {steps.map((step, index) => {
                const Icon = stepIcons[index] ?? Check;
                return (
                  <motion.li key={step} className="group relative flex gap-4 rounded-2xl px-2 py-3 transition-colors hover:bg-white/[0.04] sm:gap-5 sm:px-3" initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-20px" }} transition={{ duration: 0.32, delay: index * 0.045 }}>
                    <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#25233a] text-[#dff76a]"><Icon className="h-4 w-4" /></span>
                    <span className="pt-1"><span className="block text-[9px] font-bold uppercase tracking-[0.17em] text-white/35">Étape 0{index + 1}</span><span className="mt-1 block text-sm leading-6 text-white/75">{step}</span></span>
                  </motion.li>
                );
              })}
            </ol>
          </div>
          <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-white/45">
            <span className="flex items-center gap-2"><Check className="h-4 w-4 text-[#dff76a]" /> Profil vérifié avant publication</span>
            <Link href="/connexion?next=/espace-freelance" className="font-semibold transition-colors hover:text-white">Déjà inscrit ? Se connecter</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
