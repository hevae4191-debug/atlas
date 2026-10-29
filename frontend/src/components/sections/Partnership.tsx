"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Globe2, Plane, Ticket } from "lucide-react";

const entities = [
  {
    name: "MMD FARAFINNA YIRIWA",
    role: "Structure de référence de l'écosystème",
    text: "Partenaire déclaré d'ATLAS, MMD FARAFINNA YIRIWA relie des activités complémentaires au sein d'un écosystème entrepreneurial malien.",
    href: "https://mmd-farafinna.com/",
    cta: "Découvrir MMD",
    icon: Building2,
    tag: "Écosystème",
    tone: "from-sky-300/15 to-transparent",
  },
  {
    name: "HEVAE ML",
    role: "Agence de voyage et d'accompagnement étudiant",
    text: "Basée à Bamako, elle accompagne les projets d'études à l'étranger, de tourisme et de voyage.",
    href: "https://hevamaliprocedure.netlify.app",
    cta: "Découvrir HEVAE ML",
    icon: Plane,
    tag: "Voyage & études",
    tone: "from-cyan-300/15 to-transparent",
  },
  {
    name: "Heva Billets",
    role: "Plateforme de réservation de transport",
    text: "La plateforme de réservation de billets de MMD FARAFINNA YIRIWA.",
    href: "https://heva-billets.com",
    cta: "Découvrir Heva Billets",
    icon: Ticket,
    tag: "Billetterie",
    tone: "from-violet-300/15 to-transparent",
  },
];

export default function Partnership() {
  return (
    <section id="partenariats" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(34,211,238,.06),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="grid gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-end"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-2 sm:text-xs">
              <span className="h-px w-8 bg-accent-2/70" />
              Un écosystème qui avance ensemble
            </p>
            <h2 className="text-4xl font-semibold leading-[1.03] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
              Ils construisent leur croissance
              <span className="block text-white/45">avec ATLAS.</span>
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
            Un écosystème d'acteurs complémentaires qui s'appuient sur le numérique, les services et la mise en relation pour développer leurs activités.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {entities.map((entity, index) => {
            const Icon = entity.icon;
            return (
              <motion.article
                key={entity.name}
                className="group relative flex min-h-[20rem] flex-col overflow-hidden rounded-[1.7rem] border border-white/[0.09] bg-[#0d0d14] p-6 transition-colors duration-300 hover:border-white/20 sm:p-8"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b ${entity.tone} to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100`} />
                <div className="relative flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/30 text-accent-2">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-white/45">{entity.tag}</span>
                </div>
                <p className="relative mt-8 text-[10px] font-medium uppercase leading-5 tracking-[0.16em] text-white/40">{entity.role}</p>
                <h3 className="relative mt-2 text-3xl font-semibold tracking-tight text-white">{entity.name}</h3>
                <p className="relative mt-3 max-w-lg flex-1 text-sm leading-6 text-white/55">{entity.text}</p>
                <a
                  href={entity.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-7 inline-flex min-h-11 w-fit items-center gap-3 rounded-full border border-white/12 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-white/80 transition duration-200 hover:border-white/25 hover:bg-white/[0.07] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {entity.cta}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.article>
            );
          })}
        </div>

        <motion.a
          href="https://mmd-farafinna.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-7 flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs text-white/40 transition hover:text-white/75"
          whileHover={{ y: -1 }}
        >
          <Globe2 className="h-3.5 w-3.5" />
          Site officiel de MMD FARAFINNA YIRIWA
          <ArrowUpRight className="h-3.5 w-3.5" />
        </motion.a>
      </div>
    </section>
  );
}