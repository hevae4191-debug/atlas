"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, FileCheck2, FolderKanban, Receipt, ShieldCheck, WalletCards } from "lucide-react";

const features = [
  { icon: FolderKanban, number: "01", title: "Suivi de projet automatisé", text: "Consultez les étapes, statuts et livrables de vos projets dans un même espace." },
  { icon: WalletCards, number: "02", title: "Paiements centralisés", text: "Retrouvez les factures et suivez les statuts de paiement associés aux commandes." },
  { icon: CheckCircle2, number: "03", title: "Validation en 1 clic", text: "Confirmez une livraison depuis le parcours de commande lorsque le livrable est prêt." },
];

export default function ClientArea() {
  return (
    <section id="espace-client-info" className="relative overflow-hidden bg-[#e8e4fa] px-5 py-20 text-[#1c1930] sm:px-8 sm:py-28 lg:px-10 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 top-0 h-[38rem] w-[38rem] rounded-full bg-[#b7a8ff]/45 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-white/75 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-70px" }} transition={{ duration: 0.55 }}>
          <p className="mb-4 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.22em] text-[#6850df] sm:text-xs"><span className="h-px w-8 bg-[#6850df]" /> L’Espace Client ATLAS</p>
          <h2 className="max-w-2xl text-4xl font-semibold leading-[0.98] tracking-[-0.065em] sm:text-5xl lg:text-7xl">
            Le projet avance.
            <span className="mt-1 block font-serif font-normal italic tracking-[-0.055em] text-[#6f55f5]">Vous gardez la main.</span>
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-[#4d4860] sm:text-base sm:leading-8">Un espace dédié pour retrouver les informations essentielles de vos commandes, consulter les livrables et garder une vision claire des prochaines étapes.</p>

          <div className="mt-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div key={feature.title} className="grid grid-cols-[2.75rem_1fr] gap-4 border-t border-[#292348]/15 py-5 sm:grid-cols-[3rem_1fr]" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-20px" }} transition={{ duration: 0.35, delay: index * 0.05 }}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#6f55f5] shadow-sm sm:h-11 sm:w-11"><Icon className="h-5 w-5" /></span>
                  <div><p className="text-sm font-bold text-[#211e34]">{feature.title}</p><p className="mt-1.5 max-w-md text-xs leading-5 text-[#625c73] sm:text-sm">{feature.text}</p></div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/inscription" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#6f55f5] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-14px_rgba(111,85,245,.8)] transition hover:-translate-y-0.5 hover:bg-[#5b40df]">Créer mon espace <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <Link href="/connexion" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#292348]/20 bg-white/40 px-6 py-3 text-sm font-bold text-[#292348] transition hover:bg-white/80">Déjà client ? Connexion</Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.98, y: 15 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.65 }} className="relative mx-auto w-full max-w-[48rem]">
          <div aria-hidden="true" className="absolute -inset-4 rounded-[2.5rem] bg-[#6f55f5]/20 blur-2xl sm:-inset-7" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/70 bg-[#f8f6f0] p-3 shadow-[0_32px_80px_-36px_rgba(51,36,115,.35)] sm:rounded-[2rem] sm:p-5">
            <div className="flex items-center justify-between gap-3 border-b border-[#211e34]/10 px-2 pb-4 pt-2 sm:px-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#211e34] text-xs font-black text-white">A.</span>
                <div><p className="text-xs font-bold text-[#211e34]">Espace Client</p><p className="mt-0.5 text-[10px] text-[#777281]">Aperçu illustratif de l’interface</p></div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#21815f]/15 bg-[#e5f5e9] px-2.5 py-1.5 text-[9px] font-bold text-[#21815f]"><ShieldCheck className="h-3 w-3" /> Espace personnel</span>
            </div>
            <div className="grid gap-4 px-2 pb-2 pt-5 sm:grid-cols-[0.7fr_1.3fr] sm:px-3 sm:pb-3">
              <aside className="hidden rounded-2xl bg-[#211e34] p-4 text-white sm:block">
                <p className="text-[9px] font-black uppercase tracking-[0.18em] text-white/40">Menu</p>
                <div className="mt-5 space-y-3 text-xs">
                  <p className="rounded-lg bg-white/10 px-3 py-2.5 font-semibold">Vue d’ensemble</p>
                  <p className="px-3 py-1 text-white/55">Mes projets</p>
                  <p className="px-3 py-1 text-white/55">Mes livrables</p>
                  <p className="px-3 py-1 text-white/55">Commandes & paiements</p>
                </div>
                <div className="mt-10 rounded-xl border border-white/10 p-3"><p className="text-[9px] uppercase tracking-[0.15em] text-white/40">Besoin d’aide ?</p><p className="mt-2 text-xs font-semibold">Contacter ATLAS</p></div>
              </aside>
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div><p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#777281]">Tableau de bord</p><h3 className="mt-1 text-xl font-bold tracking-[-0.05em] text-[#211e34] sm:text-2xl">Bonjour 👋</h3><p className="mt-1 text-[10px] text-[#777281] sm:text-xs">Retrouvez l’essentiel de votre activité.</p></div>
                  <span className="rounded-lg bg-[#e9e4ff] p-2 text-[#6f55f5]"><FolderKanban className="h-4 w-4" /></span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#211e34]/10 bg-white p-3 sm:p-4"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e9e4ff] text-[#6f55f5]"><FolderKanban className="h-4 w-4" /></span><p className="mt-4 text-[9px] font-bold uppercase tracking-[0.12em] text-[#777281]">Projet actif</p><p className="mt-1 text-sm font-bold text-[#211e34]">Communication</p><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#211e34]/10"><div className="h-full w-2/3 rounded-full bg-[#6f55f5]" /></div><p className="mt-2 text-[9px] text-[#777281]">Progression illustrative</p></div>
                  <div className="rounded-xl border border-[#211e34]/10 bg-white p-3 sm:p-4"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e5f5e9] text-[#21815f]"><Receipt className="h-4 w-4" /></span><p className="mt-4 text-[9px] font-bold uppercase tracking-[0.12em] text-[#777281]">Commandes</p><p className="mt-1 text-sm font-bold text-[#211e34]">Suivi disponible</p><p className="mt-2 text-[9px] leading-4 text-[#777281]">Statut à consulter dans votre espace.</p></div>
                </div>
                <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#211e34]/10 bg-white p-3 sm:p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#fff0db] text-[#b66b18]"><FileCheck2 className="h-4 w-4" /></span>
                  <div className="min-w-0 flex-1"><p className="text-xs font-bold text-[#211e34]">Livrable prêt à examiner</p><p className="mt-1 text-[9px] leading-4 text-[#777281]">Exemple de statut illustratif</p></div>
                  <span className="shrink-0 rounded-full bg-[#211e34] px-3 py-2 text-[9px] font-bold text-white">Examiner</span>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-center text-[9px] font-semibold uppercase tracking-[0.16em] text-[#625c73]">Maquette illustrative — les données affichées ne sont pas des données réelles</p>
        </motion.div>
      </div>
    </section>
  );
}
