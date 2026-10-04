"use client";

import { motion } from "framer-motion";

const packs = [
  {
    name: "Présence",
    tagline: "Exister en ligne, simplement.",
    features: [
      "Site vitrine soigné",
      "Design adapté au mobile",
      "Formulaire de contact",
      "Mise en ligne incluse",
    ],
    highlighted: false,
  },
  {
    name: "Visibilité",
    tagline: "Se faire trouver et remarquer.",
    features: [
      "Tout le pack Présence",
      "Référencement (SEO)",
      "Réseaux sociaux",
      "Suivi des statistiques",
    ],
    highlighted: true,
  },
  {
    name: "Digital Pro",
    tagline: "Une solution complète, sur mesure.",
    features: [
      "Tout le pack Visibilité",
      "Application web sur mesure",
      "Espace client dédié",
      "Accompagnement prioritaire",
    ],
    highlighted: false,
  },
];

export default function Services() {
  return (
    <section id="services" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent-2">
            Nos services
          </p>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Trois packs pour avancer à votre rythme
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {packs.map((pack, i) => (
            <motion.div
              key={pack.name}
              className={`flex flex-col rounded-2xl border p-8 ${
                pack.highlighted
                  ? "border-accent bg-surface shadow-[0_0_60px_-15px] shadow-accent/50"
                  : "border-border bg-surface"
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: "easeOut" }}
              whileHover={{ y: -8 }}
            >
              {pack.highlighted && (
                <span className="mb-4 w-fit rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent">
                  Le plus choisi
                </span>
              )}
              <h3 className="text-2xl font-semibold">{pack.name}</h3>
              <p className="mt-2 text-muted">{pack.tagline}</p>

              <ul className="mt-8 flex flex-col gap-3 text-sm">
                {pack.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 text-accent-2">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-10 rounded-full px-6 py-3 text-center font-medium ${
                  pack.highlighted
                    ? "bg-accent text-white"
                    : "border border-border text-foreground"
                }`}
              >
                Choisir ce pack
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}