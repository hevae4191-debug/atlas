"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : delay, ease: "easeOut" as const },
  });

  return (
    <section className="relative isolate overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pt-36 lg:min-h-[calc(100svh-1rem)] lg:px-10 lg:pb-24 lg:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="absolute -left-36 top-32 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -right-28 top-20 h-96 w-96 rounded-full bg-accent-2/10 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 xl:gap-20">
        <div className="relative z-10 max-w-2xl">
          <motion.div {...reveal(0)}>
            <span className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.24em] text-white/70 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-2 shadow-[0_0_12px_rgba(103,232,249,0.8)]" />
              Studio digital · Bamako
            </span>
          </motion.div>

          <motion.h1
            {...reveal(0.08)}
            className="mt-8 max-w-3xl text-[clamp(3.25rem,8vw,6.6rem)] font-semibold leading-[0.94] tracking-[-0.065em] text-white"
          >
            Vos idées méritent
            <span className="mt-1 block bg-gradient-to-r from-white via-white to-white/55 bg-clip-text text-transparent">
              une présence
            </span>
            <span className="mt-1 block bg-gradient-to-r from-cyan-200 via-sky-300 to-violet-300 bg-clip-text pb-2 text-transparent">
              qui marque.
            </span>
          </motion.h1>

          <motion.p
            {...reveal(0.16)}
            className="mt-7 max-w-xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8"
          >
            Stratégie digitale, création graphique, impression et solutions web :
            ATLAS rassemble les bons outils pour faire avancer votre activité.
          </motion.p>

          <motion.div {...reveal(0.24)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#services"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_35px_-15px_rgba(124,92,255,0.9)] transition duration-200 hover:-translate-y-0.5 hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Découvrir nos services
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-white/15 bg-white/[0.025] px-6 py-3 text-sm font-semibold text-white/85 transition duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60"
            >
              Parlons de votre projet
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.div {...reveal(0.32)} className="mt-12 border-t border-white/10 pt-5">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/35">
              De l’idée à l’impact
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/60">
              <span className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-accent-2" />
                Stratégie digitale
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-accent-2" />
                Création visuelle
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-accent-2" />
                Solutions web
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.975, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.85, delay: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[34rem] lg:max-w-none"
        >
          <div aria-hidden="true" className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-br from-accent/20 via-transparent to-accent-2/15 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025] p-3 shadow-[0_35px_100px_-45px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:p-4">
            <div className="relative min-h-[420px] overflow-hidden rounded-[1.45rem] border border-white/[0.08] bg-[linear-gradient(140deg,#171722_0%,#0b0b12_55%,#12121d_100%)] sm:min-h-[500px]">
              <div aria-hidden="true" className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:34px_34px]" />
              <div aria-hidden="true" className="absolute left-1/2 top-[44%] h-[18rem] w-[18rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.09] sm:h-[21rem] sm:w-[21rem]" />
              <div aria-hidden="true" className="absolute left-1/2 top-[44%] h-[14rem] w-[14rem] -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[2.5rem] border border-accent/25 sm:h-[17rem] sm:w-[17rem]" />
              <div aria-hidden="true" className="absolute left-1/2 top-[44%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl sm:h-72 sm:w-72" />

              <div className="absolute left-5 right-5 top-5 flex items-center justify-between sm:left-7 sm:right-7 sm:top-7">
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/45">ATLAS / Studio</span>
                <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-white/55">
                  Bamako · Mali
                </span>
              </div>

              <div className="absolute left-1/2 top-[43%] flex w-[min(68%,17rem)] -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-[1.7rem] border border-white/10 bg-black/75 p-4 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] sm:p-5">
                <div className="relative aspect-square w-full max-w-[13rem] overflow-hidden rounded-2xl bg-black">
                  <Image
                    src="/logo.jpeg"
                    alt="Logo ATLAS"
                    fill
                    sizes="(max-width: 640px) 190px, 220px"
                    className="object-contain p-2"
                    priority
                  />
                </div>
                <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.32em] text-white/45">
                  Imaginer · Créer · Déployer
                </p>
              </div>

              <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { number: "01", label: "Stratégie" },
                    { number: "02", label: "Création" },
                    { number: "03", label: "Digital" },
                  ].map((item) => (
                    <div key={item.number} className="rounded-xl border border-white/10 bg-black/30 px-3 py-3 backdrop-blur-md sm:px-4">
                      <p className="text-[9px] tracking-[0.18em] text-accent-2/80">{item.number}</p>
                      <p className="mt-1 text-xs font-medium text-white/80 sm:text-sm">{item.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                  <p className="text-[10px] uppercase tracking-[0.17em] text-white/40 sm:text-xs">
                    Un partenaire pour vos idées
                  </p>
                  <span aria-hidden="true" className="h-px w-12 shrink-0 bg-gradient-to-r from-accent to-accent-2" />
                </div>
              </div>
            </div>
          </div>

          <div aria-hidden="true" className="absolute -right-2 top-1/4 hidden h-12 w-12 rounded-full border border-accent-2/30 bg-[#08080d] p-3 shadow-[0_0_35px_-12px_rgba(34,211,238,0.5)] sm:block">
            <div className="h-full w-full rounded-full bg-accent-2/70" />
          </div>
          <div aria-hidden="true" className="absolute -bottom-3 -left-3 hidden h-16 w-16 rounded-2xl border border-white/10 bg-[#101018] sm:block">
            <div className="m-4 h-8 w-8 rounded-lg border border-accent/50 rotate-12" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
