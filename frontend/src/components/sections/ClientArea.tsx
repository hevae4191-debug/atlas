"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FileText, FolderKanban, LifeBuoy, Receipt } from "lucide-react";

const features = [
  {
    icon: FolderKanban,
    title: "Suivi de projet",
    text: "Suivez chaque étape de votre projet et son avancement.",
  },
  {
    icon: FileText,
    title: "Livrables",
    text: "Téléchargez vos fichiers dès qu'ils sont prêts.",
  },
  {
    icon: Receipt,
    title: "Factures",
    text: "Consultez vos factures, leur échéance et leur statut.",
  },
  {
    icon: LifeBuoy,
    title: "Support",
    text: "Ouvrez un ticket et écrivez directement à l'équipe ATLAS.",
  },
];

export default function ClientArea() {
  return (
    <section id="espace-client-info" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent-2">
            Pour les clients
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Votre Espace Client
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Créez votre compte gratuit pour suivre vos projets, télécharger vos
            livrables, consulter vos factures et contacter l&apos;équipe.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                className="rounded-2xl border border-border bg-surface p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <Icon className="h-6 w-6 text-accent-2" />
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted">{f.text}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/inscription"
            className="rounded-full bg-accent px-8 py-3 font-medium text-white"
          >
            Créer mon compte client
          </Link>
          <Link
            href="/connexion"
            className="rounded-full border border-border px-8 py-3 font-medium hover:border-accent"
          >
            Se connecter
          </Link>
        </div>
      </div>
    </section>
  );
}