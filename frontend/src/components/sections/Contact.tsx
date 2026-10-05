"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative px-6 py-28">
      <motion.div
        className="mx-auto max-w-2xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent-2">
            Contact
          </p>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Parlons de votre projet
          </h2>
          <p className="mt-4 text-muted">
            Décrivez-nous votre besoin, nous vous répondons rapidement.
          </p>
        </div>

        <div className="rounded-3xl border border-border bg-surface p-8 md:p-10">
          {sent ? (
            <motion.p
              className="py-10 text-center text-lg"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              Merci ! Votre message a bien été noté.
            </motion.p>
          ) : (
            <div className="flex flex-col gap-5">
              <input type="text" placeholder="Votre nom" className={fieldClass} />
              <input
                type="email"
                placeholder="Votre email"
                className={fieldClass}
              />
              <textarea
                rows={5}
                placeholder="Votre message"
                className={fieldClass}
              />
              <motion.button
                type="button"
                onClick={() => setSent(true)}
                className="rounded-full bg-accent px-7 py-3 font-medium text-white"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Envoyer
              </motion.button>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}