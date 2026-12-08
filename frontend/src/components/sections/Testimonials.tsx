"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Quote, Send, Star } from "lucide-react";
import {
  fetchPublicTestimonials,
  submitTestimonial,
  type PublicTestimonial,
} from "@/lib/testimonials-api";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[#090910] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-accent/60 focus:ring-2 focus:ring-accent/15";

export function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-1" aria-label={`${n} sur 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={`h-3.5 w-3.5 ${i <= n ? "fill-amber-300 text-amber-300" : "text-white/15"}`}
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
      .then((data) => active && setItems(data))
      .catch(() => active && setItems([]));
    return () => { active = false; };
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
    <section id="temoignages" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute -left-36 top-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-2 sm:text-xs">
              <span className="h-px w-8 bg-accent-2/70" />
              La parole à nos clients
            </p>
            <h2 className="text-4xl font-semibold leading-[1.03] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
              La confiance se
              <span className="block text-white/45">construit ensemble.</span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/50 sm:text-base sm:leading-8 lg:justify-self-end">
            Les retours publiés ici proviennent de clients qui ont choisi de partager leur expérience avec ATLAS.
          </p>
        </motion.div>

        {items === null && (
          <div className="mt-12 grid gap-4 md:grid-cols-3" aria-label="Chargement des témoignages">
            {[0, 1, 2].map((item) => <div key={item} className="h-48 animate-pulse rounded-[1.5rem] border border-white/[0.07] bg-white/[0.025]" />)}
          </div>
        )}

        {items && items.length > 0 && (
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((testimonial, index) => (
              <motion.figure
                key={testimonial.id}
                className="group flex h-full flex-col rounded-[1.5rem] border border-white/[0.09] bg-white/[0.025] p-6 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.04] sm:p-7"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-violet-200"><Quote className="h-4 w-4" /></span>
                  <Stars n={testimonial.rating} />
                </div>
                <blockquote className="mt-6 flex-1 text-sm leading-7 text-white/70">
                  « {testimonial.message} »
                </blockquote>
                <figcaption className="mt-7 border-t border-white/[0.08] pt-5">
                  <p className="text-sm font-semibold text-white/90">{testimonial.author_name}</p>
                  {testimonial.author_role && <p className="mt-1 text-xs text-white/40">{testimonial.author_role}</p>}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        )}

        {items && items.length === 0 && (
          <motion.div
            className="mt-12 flex flex-col items-center rounded-[1.5rem] border border-dashed border-white/12 bg-white/[0.02] px-6 py-10 text-center sm:py-14"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.035] text-accent-2"><Quote className="h-5 w-5" /></span>
            <h3 className="mt-4 text-lg font-semibold text-white">Votre expérience compte.</h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-white/45">Les premiers témoignages clients apparaîtront ici après leur validation. Nous ne publions pas d&apos;avis inventés.</p>
          </motion.div>
        )}

        <div className="mt-10 flex flex-col items-center text-center">
          {!open && !done && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-white/12 px-5 py-3 text-sm font-medium text-white/75 transition hover:border-white/25 hover:bg-white/[0.04] hover:text-white"
            >
              Partager mon expérience <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          )}

          {done && (
            <p className="max-w-xl rounded-2xl border border-emerald-300/15 bg-emerald-300/[0.05] p-5 text-sm leading-6 text-emerald-100/80">
              Merci ! Votre témoignage a été transmis et sera publié après validation par l&apos;équipe ATLAS.
            </p>
          )}

          {open && !done && (
            <motion.form
              onSubmit={handleSubmit}
              className="mt-2 w-full max-w-2xl rounded-[1.5rem] border border-white/10 bg-[#0d0d14] p-5 text-left sm:p-8"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-white">Partager votre expérience</h3>
                <p className="mt-1 text-xs leading-5 text-white/40">Votre avis sera soumis à validation avant publication.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-xs text-white/55">Votre nom
                  <input required maxLength={120} placeholder="Nom et prénom" value={name} onChange={(e) => setName(e.target.value)} className={fieldClass} />
                </label>
                <label className="flex flex-col gap-2 text-xs text-white/55">Votre activité (facultatif)
                  <input maxLength={150} placeholder="Entreprise, métier…" value={role} onChange={(e) => setRole(e.target.value)} className={fieldClass} />
                </label>
              </div>
              <label className="mt-4 flex flex-col gap-2 text-xs text-white/55">Votre note
                <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className={fieldClass} aria-label="Note">
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n} className="bg-[#090910]">{n} sur 5</option>)}
                </select>
              </label>
              <label className="mt-4 flex flex-col gap-2 text-xs text-white/55">Votre témoignage
                <textarea required minLength={10} maxLength={1500} rows={4} placeholder="Racontez-nous votre expérience avec ATLAS…" value={message} onChange={(e) => setMessage(e.target.value)} className={`${fieldClass} resize-y leading-6`} />
              </label>
              <label className="mt-4 flex items-start gap-2 text-xs leading-5 text-white/45">
                <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 accent-violet-400" />
                J&apos;accepte que mon nom et mon témoignage soient publiés sur le site ATLAS.
              </label>
              {error && <p role="alert" className="mt-4 text-sm text-red-300">{error}</p>}
              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button type="button" onClick={() => setOpen(false)} className="rounded-full border border-white/10 px-5 py-3 text-sm text-white/60 transition hover:border-white/20 hover:text-white">Annuler</button>
                <button type="submit" disabled={sending} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a10] transition hover:bg-white/90 disabled:opacity-60">
                  {sending ? "Envoi…" : "Envoyer mon témoignage"} <Send className="h-4 w-4" />
                </button>
              </div>
            </motion.form>
          )}
        </div>
      </div>
    </section>
  );
}