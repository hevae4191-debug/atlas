"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Search, Sparkles } from "lucide-react";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const reveal = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : delay, ease: "easeOut" as const },
  });

  return (
    <section aria-labelledby="atlas-hero-title" className="relative isolate overflow-hidden bg-[#f3f0e7] px-5 pb-14 pt-28 text-[#171622] sm:px-8 sm:pb-20 sm:pt-32 lg:min-h-[calc(100svh-1rem)] lg:px-10 lg:pb-16 lg:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-32 h-[34rem] w-[34rem] rounded-full bg-[#b9a8ff]/35 blur-3xl" />
        <div className="absolute left-[24%] top-[42%] h-72 w-72 rounded-full bg-[#e5ef79]/35 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(23,22,34,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(23,22,34,0.12)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-5 xl:gap-12">
        <div className="relative z-10 max-w-2xl lg:py-8">
          <motion.p {...reveal(0)} className="inline-flex items-center gap-2.5 rounded-full border border-[#171622]/10 bg-white/65 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#5b536b] shadow-sm sm:text-xs">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#6f55f5] text-white"><Sparkles className="h-3 w-3" /></span>
            La marketplace créative pensée en Afrique
          </motion.p>

          <motion.h1 {...reveal(0.08)} id="atlas-hero-title" className="mt-7 max-w-3xl text-[clamp(3.25rem,6.4vw,6.6rem)] font-semibold leading-[0.92] tracking-[-0.075em] text-[#171622]">
            De l’idée au
            <span className="block">livrable,</span>
            <span className="mt-1 block font-serif font-normal italic tracking-[-0.065em] text-[#7052f4]">le bon talent.</span>
          </motion.h1>

          <motion.p {...reveal(0.16)} className="mt-6 max-w-xl text-base leading-7 text-[#4d4a59] sm:text-lg sm:leading-8">
            ATLAS connecte les entreprises africaines aux talents digitaux et vous aide à piloter vos projets, commandes et livrables depuis un espace unique.
          </motion.p>

          <motion.div {...reveal(0.23)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/freelances" className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-[#6f55f5] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_15px_32px_-16px_rgba(80,54,210,.7)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#5b40df] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6f55f5]">
              Trouver un talent
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Link>
            <Link href="/#espace-client-info" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-[#171622]/15 bg-white/60 px-6 py-3.5 text-sm font-semibold text-[#242131] transition hover:-translate-y-0.5 hover:border-[#171622]/30 hover:bg-white">
              Découvrir l’Espace Client
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div {...reveal(0.3)} className="mt-8 max-w-xl rounded-[1.25rem] border border-[#171622]/10 bg-white/80 p-2 shadow-[0_18px_50px_-32px_rgba(23,22,34,.3)] sm:flex sm:items-center sm:gap-2">
            <div className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2.5">
              <Search className="h-5 w-5 shrink-0 text-[#6f55f5]" />
              <span className="truncate text-sm text-[#777281]">Quel talent recherchez-vous ?</span>
            </div>
            <Link href="/freelances" className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#171622] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2b2840] sm:w-auto">
              Explorer les talents <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div {...reveal(0.37)} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-medium text-[#6e6a78]">
            <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#6f55f5]" /> Création & communication</span>
            <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#6f55f5]" /> Services digitaux</span>
            <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#6f55f5]" /> Suivi de projet</span>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.12, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[45rem] lg:max-w-none"
        >
          <div aria-hidden="true" className="absolute -inset-3 -z-10 rounded-[3rem] bg-gradient-to-br from-[#a99aff]/50 via-transparent to-[#d9ed63]/50 blur-2xl sm:-inset-7" />
          <div className="relative min-h-[410px] overflow-hidden rounded-[2.15rem] bg-[#1a172c] p-4 shadow-[0_34px_80px_-36px_rgba(30,20,64,.55)] sm:min-h-[550px] sm:rounded-[2.6rem] sm:p-6">
            <div aria-hidden="true" className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.75)_0.7px,transparent_0.7px)] [background-size:18px_18px]" />
            <div aria-hidden="true" className="absolute -right-20 top-20 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96" />
            <div aria-hidden="true" className="absolute -right-4 top-36 h-48 w-48 rounded-full bg-[#7258ff]/30 blur-3xl sm:h-64 sm:w-64" />

            <div className="relative flex items-center justify-between gap-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/55 sm:text-xs">ATLAS / Creative work</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.13em] text-white/65">
                <span className="h-1.5 w-1.5 rounded-full bg-[#dff76a]" /> Exemples visuels
              </span>
            </div>

            <div className="absolute left-[5%] top-[17%] w-[62%] rotate-[-6deg] rounded-[1.4rem] bg-[#e1f46b] p-4 shadow-[0_24px_55px_-24px_rgba(0,0,0,.8)] transition-transform duration-500 hover:rotate-[-3deg] sm:left-[7%] sm:top-[17%] sm:w-[58%] sm:rounded-[1.8rem] sm:p-6">
              <div className="flex items-start justify-between gap-3 text-[#26243a]">
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] sm:text-[10px]">Concept créatif / 01</span>
                <span className="rounded-full border border-[#26243a]/20 px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.12em]">Branding</span>
              </div>
              <div className="relative mt-6 min-h-[112px] overflow-hidden sm:mt-8 sm:min-h-[155px]">
                <div aria-hidden="true" className="absolute right-2 top-0 h-28 w-28 rounded-full border-[14px] border-[#6f55f5] sm:right-3 sm:h-36 sm:w-36 sm:border-[18px]" />
                <div aria-hidden="true" className="absolute right-10 top-8 h-16 w-16 rounded-full bg-[#ff765c] sm:right-14 sm:top-10 sm:h-20 sm:w-20" />
                <p className="relative z-10 pt-8 text-3xl font-black leading-[0.9] tracking-[-0.08em] text-[#171622] sm:pt-10 sm:text-5xl">MAKE<br />IT BOLD.</p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#26243a]/15 pt-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#343147]">
                <span>Identité visuelle</span><span>01 / 03</span>
              </div>
            </div>

            <div className="absolute right-[4%] top-[29%] w-[39%] rotate-[5deg] overflow-hidden rounded-[1.2rem] bg-[#f7f4ed] p-3 shadow-[0_24px_55px_-24px_rgba(0,0,0,.7)] transition-transform duration-500 hover:rotate-[2deg] sm:right-[6%] sm:top-[26%] sm:w-[37%] sm:rounded-[1.6rem] sm:p-4">
              <div className="flex items-center gap-1.5 border-b border-[#171622]/10 pb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff765c]" /><span className="h-1.5 w-1.5 rounded-full bg-[#e1f46b]" /><span className="h-1.5 w-1.5 rounded-full bg-[#6f55f5]" />
                <span className="ml-auto text-[7px] font-bold uppercase tracking-[0.12em] text-[#777281]">Web / UI</span>
              </div>
              <div className="mt-3 rounded-lg bg-[#dfe4ff] p-3 sm:mt-4 sm:p-4">
                <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-[#6550df]">Une présence qui marque</p>
                <p className="mt-2 text-base font-black leading-[0.95] tracking-[-0.07em] text-[#171622] sm:text-2xl">YOUR NEXT<br />BIG THING.</p>
                <div aria-hidden="true" className="mt-3 h-2 w-3/4 rounded-full bg-[#171622]/15" />
                <div aria-hidden="true" className="mt-1.5 h-2 w-1/2 rounded-full bg-[#171622]/10" />
              </div>
              <div className="mt-3 flex items-center justify-between text-[8px] font-semibold uppercase tracking-[0.12em] text-[#777281] sm:mt-4"><span>Interface web</span><ArrowUpRight className="h-3 w-3" /></div>
            </div>

            <div className="absolute bottom-[7%] left-[10%] w-[74%] rotate-[2deg] rounded-[1.25rem] border border-white/10 bg-[#29253e] p-4 shadow-[0_26px_55px_-25px_rgba(0,0,0,.8)] sm:bottom-[8%] sm:left-[13%] sm:w-[70%] sm:rounded-[1.6rem] sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div><p className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#c1b6ff] sm:text-[9px]">Espace Client</p><p className="mt-1 text-sm font-semibold text-white sm:text-base">Projet en cours</p></div>
                <span className="rounded-full bg-[#dff76a] px-2.5 py-1.5 text-[8px] font-bold uppercase tracking-[0.1em] text-[#27243a]">Suivi</span>
              </div>
              <div className="mt-4 grid grid-cols-[1fr_auto] items-center gap-3 border-t border-white/10 pt-3">
                <div><p className="text-[9px] text-white/50">Création des livrables</p><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#8e7aff] to-[#d7f468]" /></div></div>
                <div className="flex -space-x-2"><span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#29253e] bg-[#ff765c] text-[8px] font-bold text-[#171622]">A</span><span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#29253e] bg-[#a99aff] text-[8px] font-bold text-[#171622]">T</span><span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#29253e] bg-[#dff76a] text-[8px] font-bold text-[#171622]">+</span></div>
              </div>
            </div>

            <div className="absolute right-[4%] bottom-[5%] hidden rotate-[-5deg] rounded-xl bg-[#ff765c] px-4 py-3 text-[#211a2c] shadow-[0_16px_35px_-16px_rgba(0,0,0,.7)] sm:block">
              <p className="text-[8px] font-bold uppercase tracking-[0.18em]">De la création</p><p className="mt-1 text-xs font-black uppercase tracking-tight">à la livraison ↗</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
