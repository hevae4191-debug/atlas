"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Layers3, Palette, Printer, Sparkles, Zap } from "lucide-react";
import { packs } from "@/data/packs";
import { creatives } from "@/data/creative";

const packIcons = [Layers3, Sparkles, Zap];
const creativeIcons = [Palette, Printer, Palette, Sparkles, Printer];

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-[#171622] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-10 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-52 top-20 h-[34rem] w-[34rem] rounded-full bg-[#7052f4]/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-44 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[#dff76a]/10 blur-3xl" />
      <div className="relative mx-auto max-w-[1440px]">
        <motion.div className="grid gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-end" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-70px" }} transition={{ duration: 0.55 }}>
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.23em] text-[#dff76a] sm:text-xs"><span className="h-px w-8 bg-[#dff76a]" /> ATLAS Managed Services</p>
            <h2 className="max-w-2xl text-4xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-5xl lg:text-7xl">
              Vous avancez.
              <span className="mt-1 block font-serif font-normal italic tracking-[-0.055em] text-[#b7a8ff]">Nous orchestrons.</span>
            </h2>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-xl text-sm leading-7 text-white/60 sm:text-base">Vous manquez de temps ? Laissez nos chefs de projet gérer les talents de la plateforme pour vous.</p>
            <span className="hidden shrink-0 pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/35 lg:block">Packs d’accompagnement</span>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-14 lg:gap-5">
          {packs.map((pack, index) => {
            const Icon = packIcons[index] ?? Sparkles;
            return (
              <motion.article key={pack.slug} className={pack.highlighted
                ? "group relative flex min-w-0 flex-col overflow-hidden rounded-[1.8rem] border border-[#b7a8ff]/55 bg-[#6f55f5] p-6 shadow-[0_26px_65px_-35px_rgba(111,85,245,.9)] sm:p-8"
                : "group relative flex min-w-0 flex-col overflow-hidden rounded-[1.8rem] border border-white/[0.12] bg-white/[0.045] p-6 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.07] sm:p-8"}
                initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.45, delay: index * 0.07 }} whileHover={{ y: -4 }}>
                <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full border border-white/15" />
                <div className="relative flex items-start justify-between gap-3">
                  <span className={pack.highlighted ? "flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white" : "flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-[#dff76a]"}><Icon className="h-5 w-5" /></span>
                  {pack.highlighted && <span className="rounded-full bg-[#dff76a] px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.13em] text-[#26213b]">Populaire</span>}
                  {!pack.highlighted && <span className="rounded-full border border-white/15 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.13em] text-white/45">Pack {index + 1}</span>}
                </div>
                <h3 className="relative mt-7 text-2xl font-bold tracking-[-0.04em] sm:text-3xl">{pack.name}</h3>
                <p className={pack.highlighted ? "relative mt-2 min-h-[3rem] text-sm leading-6 text-white/85" : "relative mt-2 min-h-[3rem] text-sm leading-6 text-white/55"}>{pack.tagline}</p>
                <div className={pack.highlighted ? "relative mt-6 border-t border-white/20 pt-5" : "relative mt-6 border-t border-white/10 pt-5"}>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/45">À partir de</p>
                  <p className="mt-1 text-2xl font-bold tracking-[-0.04em]">{pack.price}</p>
                  <p className={pack.highlighted ? "mt-2 text-xs leading-5 text-white/75" : "mt-2 text-xs leading-5 text-white/40"}>{pack.delay}</p>
                </div>
                <ul className="relative mt-6 space-y-3">
                  {pack.features.slice(0, 4).map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-xs leading-5">
                      <Check className={pack.highlighted ? "mt-0.5 h-4 w-4 shrink-0 text-[#e8ff91]" : "mt-0.5 h-4 w-4 shrink-0 text-[#dff76a]"} />
                      <span className={pack.highlighted ? "text-white/90" : "text-white/65"}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="relative mt-auto flex flex-col gap-2 pt-7">
                  <Link href={"/services/" + pack.slug} className={pack.highlighted
                    ? "group/link inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#171622] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#29263b]"
                    : "group/link inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#dff76a] px-5 py-3 text-sm font-bold text-[#25233a] transition hover:bg-[#e9fb9c]"}>
                    Découvrir le pack <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                  <Link href={"/?pack=" + pack.slug + "#contact"} className="inline-flex items-center justify-center py-2 text-xs font-semibold text-white/55 transition hover:text-white">Demander un accompagnement</Link>
                </div>
                {pack.provisional && <p className="relative mt-4 text-[10px] text-white/45">Informations à confirmer avant commande.</p>}
              </motion.article>
            );
          })}
        </div>

        <div className="mt-20 border-t border-white/10 pt-8 sm:mt-24 sm:pt-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#dff76a]">À la carte</p><h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">Besoin d’une création précise ?</h3></div>
            <p className="max-w-lg text-sm leading-6 text-white/50">Choisissez un service créatif, puis échangeons sur le format et le périmètre adaptés à votre besoin.</p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {creatives.map((creative, index) => {
              const Icon = creativeIcons[index] ?? Palette;
              return (
                <motion.div key={creative.slug} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-20px" }} transition={{ duration: 0.35, delay: index * 0.04 }}>
                  <Link href={"/creations/" + creative.slug} className="group flex h-full min-h-[155px] flex-col rounded-[1.2rem] border border-white/10 bg-white/[0.035] p-4 transition duration-200 hover:-translate-y-1 hover:border-[#b7a8ff]/50 hover:bg-white/[0.07]">
                    <Icon className="h-5 w-5 text-[#b7a8ff]" />
                    <h4 className="mt-4 text-sm font-bold text-white">{creative.name}</h4>
                    <p className="mt-2 flex-1 text-xs leading-5 text-white/45">{creative.tagline}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[#dff76a]">Voir le service <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
