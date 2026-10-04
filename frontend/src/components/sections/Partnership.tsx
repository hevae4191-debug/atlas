"use client";

import { motion } from "framer-motion";

const highlights = [
  "Expertise en intelligence artificielle et données",
  "Solutions techniques complémentaires à celles d'ATLAS",
  "Une collaboration pensée pour vos projets les plus ambitieux",
];

export default function Partnership() {
  return (
    <section id="partenariats" className="relative overflow-hidden px-6 py-28">
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-2/10 blur-[140px]"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="relative z-10 mx-auto max-w-4xl rounded-3xl border border-border bg-surface p-10 md:p-14"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent-2">
          Partenariat
        </p>
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
          ATLAS x HEVAE ML
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          ATLAS s'associe à l'agence HEVAE ML pour aller plus loin que le
          simple site web : des solutions intelligentes, fiables et taillées
          pour votre activité.
        </p>

        <ul className="mt-8 flex flex-col gap-3">
          {highlights.map((item, i) => (
            <motion.li
              key={item}
              className="flex items-start gap-3"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
            >
              <span className="mt-0.5 text-accent-2">✓</span>
              <span>{item}</span>
            </motion.li>
          ))}
        </ul>

        <motion.a
          href="https://hevamaliprocedure.netlify.app"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block rounded-full bg-accent px-7 py-3 font-medium text-white"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          Découvrir HEVAE ML
        </motion.a>
      </motion.div>
    </section>
  );
}