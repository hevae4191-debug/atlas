"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("Requête refusée");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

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
          {status === "sent" ? (
            <motion.p
              className="py-10 text-center text-lg"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              Merci ! Votre message a bien été envoyé.
            </motion.p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <input
                type="text"
                required
                maxLength={120}
                placeholder="Votre nom"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={fieldClass}
              />
              <input
                type="email"
                required
                placeholder="Votre email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={fieldClass}
              />
              <textarea
                rows={5}
                required
                maxLength={5000}
                placeholder="Votre message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={fieldClass}
              />
              {status === "error" && (
                <p className="text-sm text-red-400">
                  L'envoi a échoué. Vérifiez vos informations et réessayez.
                </p>
              )}
              <motion.button
                type="submit"
                disabled={status === "sending"}
                className="rounded-full bg-accent px-7 py-3 font-medium text-white disabled:opacity-60"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {status === "sending" ? "Envoi en cours..." : "Envoyer"}
              </motion.button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}