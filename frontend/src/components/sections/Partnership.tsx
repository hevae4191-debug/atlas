"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Globe2, Plane, Ticket } from "lucide-react";

const entities = [
  {
    name: "MMD FARAFINNA YIRIWA",
    role: "Structure de référence de l’écosystème",
    text: "Partenaire déclaré d’ATLAS, MMD FARAFINNA YIRIWA relie des activités complémentaires au sein d’un écosystème entrepreneurial malien.",
    href: "https://mmd-farafinna.com/",
    cta: "Découvrir MMD",
    icon: Building2,
    tag: "Écosystème",
    tone: "bg-[#e1f46b]",
    ink: "text-[#222136]",
  },
  {
    name: "HEVAE ML",
    role: "Agence de voyage et d’accompagnement étudiant",
    text: "Basée à Bamako, elle accompagne les projets d’études à l’étranger, de tourisme et de voyage.",
    href: "https://hevamaliprocedure.netlify.app",
    cta: "Découvrir HEVAE ML",
    icon: Plane,
    tag: "Voyage & études",
    tone: "bg-[#e0d9ff]",
    ink: "text-[#5d45d5]",
  },
  {
    name: "Heva Billets",
    role: "Plateforme de réservation de transport",
    text: "La plateforme de réservation de billets de MMD FARAFINNA YIRIWA.",
    href: "https://heva-billets.com",
    cta: "Découvrir Heva Billets",
    icon: Ticket,
    tag: "Billetterie",
    tone: "bg-[#ffded3]",
    ink: "text-[#b64d33]",
  },
];

export default function Partnership() {
  return (
    <section id="partenariats" className="relative overflow-hidden bg-[#f3f0e7] px-5 py-20 text-[#171622] sm:px-8 sm:py-28 lg:px-10 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -left-36 top-16 h-80 w-80 rounded-full bg-[#b7a8ff]/30 blur-3xl" />
      <div className="relative mx-auto max-w-[1440px]">
        <motion.div className="grid gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-end" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5 }}>
          <div><p className="mb-4 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.22em] text-[#6f55f5] sm:text-xs"><span className="h-px w-8 bg-[#6f55f5]" /> Un écosystème complémentaire</p><h2 className="text-4xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-5xl lg:text-7xl">Des expertises différentes.<span className="mt-1 block font-serif font-normal italic tracking-[-0.055em] text-[#6f55f5]">Une même ambition.</span></h2></div>
          <p className="max-w-2xl text-sm leading-7 text-[#5b5668] sm:text-base sm:leading-8">ATLAS, HEVAE ML et Heva Billets évoluent dans un écosystème complémentaire autour de MMD FARAFINNA YIRIWA, sans confondre leurs rôles ni leurs activités.</p>
        </motion.div>

        <div className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-14">
          {entities.map((entity, index) => {
            const Icon = entity.icon;
            return (
              <motion.article key={entity.name} className="group relative flex min-h-[330px] flex-col overflow-hidden rounded-[1.7rem] border border-[#171622]/[0.08] bg-white/80 p-6 shadow-[0_22px_50px_-38px_rgba(23,22,34,.3)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_55px_-35px_rgba(23,22,34,.25)] sm:p-7" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.4, delay: index * 0.07 }}>
                <div className="flex items-start justify-between gap-3">
                  <span className={"flex h-12 w-12 items-center justify-center rounded-2xl " + entity.tone + " " + entity.ink}><Icon className="h-5 w-5" /></span>
                  <span className="rounded-full border border-[#171622]/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#777281]">{entity.tag}</span>
                </div>
                <p className="mt-8 text-[10px] font-bold uppercase leading-5 tracking-[0.14em] text-[#777281]">{entity.role}</p>
                <h3 className="mt-2 text-2xl font-bold leading-tight tracking-[-0.045em] text-[#211e34]">{entity.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-[#625c73]">{entity.text}</p>
                <a href={entity.href} target="_blank" rel="noopener noreferrer" className="group/link mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#211e34] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#6f55f5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6f55f5]">{entity.cta}<ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" /></a>
              </motion.article>
            );
          })}
        </div>
        <motion.a href="https://mmd-farafinna.com/" target="_blank" rel="noopener noreferrer" className="mx-auto mt-7 flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[#625c73] transition hover:text-[#211e34]" whileHover={{ y: -1 }}>
          <Globe2 className="h-3.5 w-3.5" /> Site officiel de MMD FARAFINNA YIRIWA <ArrowUpRight className="h-3.5 w-3.5" />
        </motion.a>
      </div>
    </section>
  );
}
