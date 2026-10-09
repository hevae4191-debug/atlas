"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import {
  fetchPublicTestimonials,
  submitTestimonial,
  type PublicTestimonial,
} from "@/lib/testimonials-api";

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent";

export function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-1" aria-label={`${n} sur 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i <= n ? "fill-amber-300 text-amber-300" : "text-border"
          }`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [items, setItems] = useState<PublicTestimonial[] | null>(null);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchPublicTestimonials()
      .then((d) => active && setItems(d))
      .catch(() => active && setItems([]));
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSending(true);
    try {
      await submitTestimonial({
        author_name: name.trim(),
        author_role: role.trim(),
        message: message.trim(),
        rating,
        consent,
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "L'envoi a échoué.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="temoignages" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent-2">
            Témoignages
          </p>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Ils nous ont fait confiance
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Seuls les avis de vrais clients, publiés avec leur accord, figurent
            ici.
          </p>
        </motion.div>

        {items && items.length > 0 && (
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((t, i) => (
              <motion.figure
                key={t.id}
                className="flex flex-col rounded-2xl border border-border bg-surface p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              >
                <Stars n={t.rating} />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed">
                  « {t.message} »
                </blockquote>
                <figcaption className="mt-5">
                  <p className="font-medium">{t.author_name}</p>
                  {t.author_role && (
                    <p className="text-xs text-muted">{t.author_role}</p>
                  )}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        )}

        {items && items.length === 0 && (
          <p className="mx-auto mt-12 max-w-xl rounded-2xl border border-border bg-surface p-8 text-center text-muted">
            Les premiers témoignages de nos clients apparaîtront ici.
          </p>
        )}

        <div className="mx-auto mt-14 max-w-xl text-center">
          {!open && !done && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-full border border-border px-7 py-3 font-medium hover:border-accent"
            >
              Partager mon expérience
            </button>
          )}

          {done && (
            <p className="rounded-2xl border border-border bg-surface p-6">
              Merci ! Votre témoignage sera publié après validation par
              l&apos;équipe ATLAS.
            </p>
          )}

          {open && !done && (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 text-left"
            >
              <input
                required
                maxLength={120}
                placeholder="Votre nom"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={fieldClass}
              />
              <input
                maxLength={150}
                placeholder="Votre activité ou entreprise (facultatif)"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className={fieldClass}
              />
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className={fieldClass}
                aria-label="Note"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} sur 5
                  </option>
                ))}
              </select>
              <textarea
                required
                minLength={10}
                maxLength={1500}
                rows={4}
                placeholder="Votre témoignage"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={fieldClass}
              />
              <label className="flex items-start gap-2 text-xs text-muted">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5"
                />
                J&apos;accepte que mon nom et mon témoignage soient publiés sur
                le site ATLAS.
              </label>
              {error && <p className="text-sm text-red-400">{error}</p>}
              <button
                type="submit"
                disabled={sending}
                className="rounded-full bg-accent px-7 py-3 text-sm font-medium text-white disabled:opacity-60"
              >
                {sending ? "Envoi..." : "Envoyer mon témoignage"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}