"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Megaphone, MonitorSmartphone, Palette, Printer, Video } from "lucide-react";

const categories = [
  { label: "Identité visuelle", detail: "Logos, affiches, flyers", icon: Palette, tone: "bg-[#e4ddff]", ink: "text-[#5b43d1]" },
  { label: "Réseaux sociaux", detail: "Contenus & campagnes", icon: Megaphone, tone: "bg-[#ffe0d5]", ink: "text-[#b9462c]" },
  { label: "Web & mobile", detail: "Sites, interfaces, outils", icon: MonitorSmartphone, tone: "bg-[#dce9ff]", ink: "text-[#315bb3]" },
  { label: "Développement", detail: "Solutions numériques", icon: Code2, tone: "bg-[#def6b3]", ink: "text-[#466d20]" },
  { label: "Vidéo & contenu", detail: "Montage, formats courts", icon: Video, tone: "bg-[#ffe8a5]", ink: "text-[#805b09]" },
  { label: "Imprimerie", detail: "Du fichier au support", icon: Printer, tone: "bg-[#f1ddec]", ink: "text-[#98487f]" },
];

export default function CapabilityMarquee() {
  return (
    <section aria-labelledby="atlas-categories-title" className="relative overflow-hidden bg-[#f3f0e7] px-5 pb-16 pt-5 sm:px-8 sm:pb-20 lg:px-10">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-2 border-t border-[#171622]/10 pt-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6f55f5]">Trouvez votre spécialité</p>
            <h2 id="atlas-categories-title" className="mt-2 text-xl font-semibold tracking-[-0.04em] text-[#171622] sm:text-2xl">Quel talent vous manque aujourd’hui ?</h2>
          </div>
          <Link href="/freelances" className="group inline-flex w-fit items-center gap-2 py-2 text-sm font-semibold text-[#5041b9] transition hover:text-[#171622]">
            Voir tous les talents <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div key={category.label} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-20px" }} transition={{ duration: 0.35, delay: index * 0.045 }}>
                <Link href="/freelances" className="group flex h-full min-h-[145px] flex-col rounded-[1.25rem] border border-[#171622]/[0.07] bg-white/75 p-4 shadow-[0_10px_25px_-22px_rgba(23,22,34,.5)] transition duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_35px_-25px_rgba(23,22,34,.28)] sm:min-h-[165px] sm:p-5">
                  <span className={"flex h-10 w-10 items-center justify-center rounded-xl " + category.tone + " " + category.ink}><Icon className="h-5 w-5" /></span>
                  <span className="mt-4 text-sm font-bold leading-5 text-[#242131]">{category.label}</span>
                  <span className="mt-1 text-[11px] leading-4 text-[#777281]">{category.detail}</span>
                  <ArrowUpRight className="mt-auto hidden h-4 w-4 self-end text-[#777281] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
