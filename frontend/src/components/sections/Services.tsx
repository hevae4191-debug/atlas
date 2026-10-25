"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  Layers3,
  Palette,
  Printer,
  Sparkles,
  Zap,
} from "lucide-react";
import { packs } from "@/data/packs";
import { creatives } from "@/data/creative";

const packIcons = [Layers3, Sparkles, Zap];
const creativeIcons = [Palette, Printer, Palette, Sparkles, Printer];

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute -right-52 top-24 h-[34rem] w-[34rem] rounded-full bg-accent/8 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:items-end"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-2 sm:text-xs">
              <span className="h-px w-8 bg-accent-2/70" />
              Ce que nous faisons
            </p>
            <h2 className="max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
              De bonnes idées.
              <span className="mt-1 block text-white/45">Une exécution solide.</span>
            </h2>
          </div>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-xl text-sm leading-7 text-white/55 sm:text-base">
              Des offres pensées pour clarifier votre présence, attirer votre audience et donner à votre activité une image cohérente — sans perdre de vue vos objectifs.
            </p>
            <span className="hidden shrink-0 pb-1 text-xs tracking-[0.16em] text-white/30 lg:block">01 — SERVICES</span>
          </div>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16 lg:gap-5">
          {packs.map((pack, index) => {
            const Icon = packIcons[index] ?? Sparkles;
            return (
              <motion.article
                key={pack.slug}
                className={`group relative flex min-w-0 flex-col overflow-hidden rounded-[1.65rem] border p-6 transition-colors duration-300 sm:p-8 ${
                  pack.highlighted
                    ? "border-accent/45 bg-[linear-gradient(150deg,rgba(124,92,255,.16),rgba(16,16,24,.96)_48%)] shadow-[0_20px_70px_-48px_rgba(124,92,255,.85)]"
                    : "border-white/[0.09] bg-white/[0.025] hover:border-white/20 hover:bg-white/[0.04]"
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: "easeOut" }}
                whileHover={{ y: -6, transition: { duration: 0.22 } }}
              >
                <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-start justify-between gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
                    pack.highlighted ? "border-accent/30 bg-accent/15 text-violet-200" : "border-white/10 bg-white/[0.045] text-accent-2"
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  {pack.highlighted && (
                    <span className="rounded-full border border-accent/25 bg-accent/15 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.17em] text-violet-200">
                      Offre mise en avant
                    </span>
                  )}
                </div>

                <h3 className="relative mt-7 text-2xl font-semibold tracking-tight text-white sm:text-[1.7rem]">{pack.name}</h3>
                <p className="relative mt-2 min-h-[3rem] text-sm leading-6 text-white/50">{pack.tagline}</p>

                <div className="relative mt-7 border-y border-white/[0.09] py-5">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">À partir de</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-white">{pack.price}</p>
                  <p className="mt-2 text-xs leading-5 text-white/40">{pack.delay}</p>
                </div>

                <ul className="relative mt-6 flex flex-1 flex-col gap-3.5">
                  {pack.features.slice(0, 4).map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm leading-5 text-white/65">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="relative mt-8 flex flex-col gap-3">
                  <Link
                    href={`/services/${pack.slug}`}
                    className="group/link inline-flex min-h-11 items-center justify-between rounded-full border border-white/12 px-5 py-3 text-sm font-medium text-white/80 transition hover:border-white/25 hover:bg-white/[0.04] hover:text-white"
                  >
                    Découvrir l&apos;offre
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                  </Link>
                  <Link
                    href={`/?pack=${pack.slug}#contact`}
                    className={`group/cta inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 ${
                      pack.highlighted ? "bg-white text-[#101018] hover:bg-white/90" : "bg-accent/15 text-white hover:bg-accent/25"
                    }`}
                  >
                    Choisir ce pack
                    <ArrowDownRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:translate-y-0.5" />
                  </Link>
                </div>
                {pack.provisional && (
                  <p className="relative mt-4 rounded-lg border border-amber-300/20 bg-amber-300/[0.06] px-3 py-2 text-xs text-amber-100/80">
                    Informations à confirmer avant commande.
                  </p>
                )}
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="mt-24 grid gap-7 border-t border-white/[0.09] pt-10 sm:mt-32 sm:pt-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-2 sm:text-xs">
              <span className="h-px w-8 bg-accent-2/70" />
              Studio créatif
            </p>
            <h3 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
              L&apos;identité qui vous distingue.
            </h3>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/50">
              Du premier trait au support imprimé, chaque création sert votre message et votre image.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {creatives.map((creative, index) => {
              const Icon = creativeIcons[index] ?? Palette;
              return (
                <motion.div
                  key={creative.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  whileHover={{ y: -4 }}
                >
                  <Link
                    href={`/creations/${creative.slug}`}
                    className="group flex h-full min-h-36 flex-col rounded-2xl border border-white/[0.09] bg-white/[0.02] p-5 transition-colors duration-300 hover:border-accent/35 hover:bg-accent/[0.045]"
                  >
                    <Icon className="h-5 w-5 text-accent-2/80 transition-transform duration-300 group-hover:scale-110 group-hover:text-accent-2" />
                    <h4 className="mt-5 text-sm font-semibold text-white/85">{creative.name}</h4>
                    <p className="mt-2 flex-1 text-xs leading-5 text-white/45">{creative.tagline}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/45 transition-colors group-hover:text-white">
                      En savoir plus <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
