"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  Compass,
  Layers3,
  Palette,
  Rocket,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Compass,
    title: "Comprendre",
    text: "Nous clarifions votre besoin, votre public et le résultat que vous recherchez.",
    tag: "Le brief",
  },
  {
    number: "02",
    icon: Palette,
    title: "Concevoir",
    text: "Nous définissons une direction créative et une proposition adaptée à votre activité.",
    tag: "La direction",
  },
  {
    number: "03",
    icon: Layers3,
    title: "Construire",
    text: "Nous réalisons les supports, fonctionnalités ou contenus prévus dans le périmètre validé.",
    tag: "La production",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Déployer",
    text: "Nous préparons la livraison et vous remettons les éléments convenus pour la suite.",
    tag: "La livraison",
  },
];

export default function Process() {
  return (
    <section id="methode" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(124,92,255,.06),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-2 sm:text-xs">
              <span className="h-px w-8 bg-accent-2/70" />
              Notre méthode
            </p>
            <h2 className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
              Du premier échange
              <span className="block text-white/40">à une réalisation concrète.</span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/50 sm:text-base sm:leading-8">
            Un processus simple et lisible pour garder une direction claire, valider les étapes importantes et avancer sans perdre de vue l&apos;objectif.
          </p>
        </motion.div>

        <div className="relative mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-4">
          <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-gradient-to-r from-accent/40 via-white/10 to-accent-2/30 lg:block" />
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article
                key={step.number}
                className="group relative overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-[#0d0d14] p-5 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.035] sm:p-6"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.075 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#11111a] text-accent-2 transition-colors duration-300 group-hover:border-accent-2/25 group-hover:bg-accent-2/[0.07]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-2xl font-semibold tracking-[-0.04em] text-white/20 transition-colors group-hover:text-white/45">{step.number}</span>
                </div>
                <span className="relative mt-7 inline-flex rounded-full border border-white/[0.08] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/35">{step.tag}</span>
                <h3 className="relative mt-4 text-xl font-semibold tracking-tight text-white">{step.title}</h3>
                <p className="relative mt-3 text-sm leading-6 text-white/45">{step.text}</p>
                <div className="relative mt-7 flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <span className="text-[9px] uppercase tracking-[0.16em] text-white/25">Étape {step.number}</span>
                  {index < steps.length - 1 && <ArrowRight className="h-4 w-4 text-white/20 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent-2" />}
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="mt-7 flex flex-col justify-between gap-5 rounded-[1.5rem] border border-white/[0.08] bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:p-8"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-2">Prêt à commencer ?</p>
            <p className="mt-2 text-lg font-semibold text-white sm:text-xl">Parlons de ce que vous voulez accomplir.</p>
          </div>
          <Link href="/#contact" className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-white/12 px-5 py-3 text-sm font-semibold text-white/75 transition hover:border-white/25 hover:bg-white/[0.04] hover:text-white">
            Décrire mon projet <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
