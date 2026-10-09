"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { COMMISSION_PERCENT, TIERS, formatXOF } from "@/lib/freelance-api";

const steps = [
  "Créez votre compte et remplissez votre profil.",
  "ATLAS valide votre profil.",
  "Publiez vos prestations avec vos prix et vos délais.",
  "Le client commande et ATLAS encaisse le paiement.",
  "Vous livrez, le client valide, ATLAS vous verse votre part.",
];

export default function FreelanceCta() {
  return (
    <section id="devenir-freelance" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl rounded-3xl border border-border bg-surface p-8 md:p-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent-2">
            Pour les designers
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Vous êtes créatif ? Proposez vos services
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            Designers, graphistes et créateurs du Mali et d&apos;Afrique de
            l&apos;Ouest : publiez vos prestations (logos, affiches, flyers,
            filtres Snapchat...) et trouvez des clients. Commission d&apos;ATLAS :{" "}
            {COMMISSION_PERCENT} % seulement.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {TIERS.map((t, i) => (
            <motion.div
              key={t.id}
              className="rounded-2xl border border-border bg-background p-5"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <p className="text-sm text-muted">{t.label}</p>
              <p className="mt-1 text-xl font-bold">dès {formatXOF(t.min)}</p>
            </motion.div>
          ))}
        </div>

        <ol className="mt-10 grid gap-3 text-sm text-muted md:grid-cols-2">
          {steps.map((s, i) => (
            <li key={s} className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-white">
                {i + 1}
              </span>
              {s}
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/inscription?next=/espace-freelance"
            className="rounded-full bg-accent px-8 py-3 font-medium text-white"
          >
            Devenir freelance
          </Link>
          <Link
            href="/connexion?next=/espace-freelance"
            className="rounded-full border border-border px-8 py-3 font-medium hover:border-accent"
          >
            J&apos;ai déjà un compte
          </Link>
          <Link
            href="/freelances"
            className="rounded-full border border-border px-8 py-3 font-medium hover:border-accent"
          >
            Trouver un freelance
          </Link>
        </div>
      </div>
    </section>
  );
}