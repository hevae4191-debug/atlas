"use client";

import { motion } from "framer-motion";

const entities = [
  {
    name: "HEVAE ML",
    role: "Agence de voyage et d'accompagnement étudiant",
    text: "Basée à Bamako, elle accompagne les projets d'études à l'étranger, de tourisme et de voyage.",
    href: "https://hevamaliprocedure.netlify.app",
    cta: "Découvrir HEVAE ML",
  },
  {
    name: "Heva Billets",
    role: "Plateforme de réservation de transport",
    text: "La plateforme de réservation de billets de MMD FARAFINNA YIRIWA.",
    href: "https://heva-billets.com",
    cta: "Découvrir Heva Billets",
  },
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

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent-2">
            Partenariat
          </p>
          <h2 className="break-words text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            ATLAS x MMD FARAFINNA YIRIWA
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">
            ATLAS est partenaire de MMD FARAFINNA YIRIWA, entreprise malienne
            active dans la digitalisation, l&apos;agro-business, le tracking et
            le commerce général.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {entities.map((e, i) => (
            <motion.div
              key={e.name}
              className="flex flex-col rounded-3xl border border-border bg-surface p-8"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: "easeOut" }}
            >
              <p className="text-xs uppercase tracking-[0.2em] text-accent-2">
                {e.role}
              </p>
              <h3 className="mt-3 text-2xl font-semibold">{e.name}</h3>
              <p className="mt-3 flex-1 text-muted">{e.text}</p>
              <motion.a
                href={e.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block w-fit rounded-full bg-accent px-7 py-3 font-medium text-white"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                {e.cta}
              </motion.a>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          <a
            href="https://mmd-farafinna.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground"
          >
            Site officiel de MMD FARAFINNA YIRIWA
          </a>
        </p>
      </div>
    </section>
  );
}