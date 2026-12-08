"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Phone, Send, Sparkles } from "lucide-react";
import { packs } from "@/data/packs";
import { COMPANY } from "@/data/legal";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[#090910] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-accent/60 focus:ring-2 focus:ring-accent/15";

type Status = "idle" | "sending" | "sent" | "error";

function ContactForm() {
  const searchParams = useSearchParams();
  const packParam = searchParams.get("pack") ?? "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const initialPackSlug = packs.some((p) => p.slug === packParam) ? packParam : "";
  const [packSlug, setPackSlug] = useState(initialPackSlug);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("Impossible d\u2019envoyer le message. Réessayez.");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("Impossible d’envoyer le message. Réessayez.");
    const pack = packs.find((p) => p.slug === packSlug);
    const fullMessage = pack
      ? `[Pack choisi : ${pack.name}]\\n\\n${message}`
      : message;

    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message: fullMessage }),
      });

      if (!res.ok) {
        let detail = "Impossible d’envoyer le message. Réessayez.";
        try {
          const data: unknown = await res.json();
          if (
            typeof data === "object" &&
            data !== null &&
            "detail" in data &&
            typeof data.detail === "string"
          ) {
            detail = data.detail;
          }
        } catch {
          // La réponse peut être vide ou ne pas contenir de JSON.
        }
        setErrorMessage(detail);
        setStatus("error");
        return;
      }

      setStatus("sent");
    } catch {
      setErrorMessage("Connexion au serveur impossible. Vérifiez votre connexion puis réessayez.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <motion.div
        className="flex flex-col items-center py-12 text-center"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-300/[0.08] text-emerald-200">
          <Send className="h-6 w-6" />
        </span>
        <h3 className="mt-5 text-xl font-semibold text-white">Message envoyé</h3>
        <p className="mt-2 max-w-sm text-sm leading-6 text-white/50">
          Merci de nous avoir contactés. Votre demande a bien été transmise à l&apos;équipe ATLAS.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-xs font-medium text-white/60">
          Votre nom
          <input
            type="text"
            required
            maxLength={120}
            placeholder="Nom et prénom"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={fieldClass}
            autoComplete="name"
          />
        </label>
        <label className="flex flex-col gap-2 text-xs font-medium text-white/60">
          Votre email
          <input
            type="email"
            required
            placeholder="vous@entreprise.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldClass}
            autoComplete="email"
          />
        </label>
      </div>

      <label className="flex flex-col gap-2 text-xs font-medium text-white/60">
        Service concerné
        <select
          value={packSlug}
          onChange={(e) => setPackSlug(e.target.value)}
          className={fieldClass}
          aria-label="Pack choisi"
        >
          <option value="">Choisir un service (facultatif)</option>
          {packs.map((p) => (
            <option key={p.slug} value={p.slug} className="bg-[#090910]">
              {p.name}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-xs font-medium text-white/60">
        Parlez-nous de votre projet
        <textarea
          rows={5}
          required
          maxLength={4900}
          placeholder="Votre besoin, votre idée ou le défi que vous souhaitez relever..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${fieldClass} min-h-36 resize-y leading-6`}
        />
      </label>

      {status === "error" && (
        <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/[0.06] px-4 py-3 text-sm text-red-200">
          {errorMessage}
        </p>
      )}

      <motion.button
        type="submit"
        disabled={status === "sending"}
        className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a10] transition duration-200 hover:-translate-y-0.5 hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-60"
        whileTap={{ scale: 0.99 }}
      >
        {status === "sending" ? "Envoi en cours..." : "Envoyer ma demande"}
        {status !== "sending" && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
      </motion.button>
      <p className="text-center text-[10px] leading-5 text-white/30">
        En envoyant ce formulaire, vous nous transmettez les informations nécessaires pour répondre à votre demande.
      </p>
    </form>
  );
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(124,92,255,.09),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="mb-12 max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-2 sm:text-xs">
            <span className="h-px w-8 bg-accent-2/70" />
            Faisons connaissance
          </p>
          <h2 className="text-4xl font-semibold leading-[1.03] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
            Le prochain chapitre
            <span className="block text-white/45">commence ici.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
            Dites-nous ce que vous souhaitez construire. Nous prendrons le temps de comprendre votre besoin et de voir comment ATLAS peut vous accompagner.
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-[0.78fr_1.22fr] lg:gap-6">
          <motion.aside
            className="relative flex min-h-[24rem] flex-col overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#0d0d14] p-6 sm:p-8 lg:p-9"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
          >
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-20 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
            <div className="relative flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-accent-2">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">ATLAS Studio</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-white/35">Digital · Design · Print</p>
              </div>
            </div>

            <div className="relative my-10 flex flex-1 items-center justify-center">
              <div aria-hidden="true" className="absolute h-52 w-52 rounded-full border border-white/[0.08]" />
              <div aria-hidden="true" className="absolute h-40 w-40 rotate-45 rounded-[2.5rem] border border-accent/25" />
              <div aria-hidden="true" className="absolute h-28 w-28 rounded-full bg-accent/15 blur-2xl" />
              <div className="relative flex h-24 w-24 items-center justify-center rounded-[1.8rem] border border-white/10 bg-[#090910] shadow-[0_25px_60px_-30px_rgba(124,92,255,.8)]">
                <span className="text-3xl font-semibold tracking-[-0.08em] text-white">A<span className="text-accent-2">.</span></span>
              </div>
              <span className="absolute left-1/2 top-2 -translate-x-1/2 rounded-full border border-white/10 bg-[#11111a] px-3 py-1.5 text-[9px] uppercase tracking-[0.17em] text-white/45">Point G · Bamako</span>
            </div>

            <div className="relative flex flex-col gap-4 border-t border-white/[0.09] pt-6">
              <a href={`mailto:${COMPANY.email}`} className="group flex items-center gap-3 text-sm text-white/60 transition hover:text-white">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 text-accent-2 transition group-hover:border-accent-2/30"><Mail className="h-4 w-4" /></span>
                <span className="min-w-0"><span className="block text-[10px] text-white/35">Email</span><span className="break-all">{COMPANY.email}</span></span>
              </a>
              <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="group flex items-center gap-3 text-sm text-white/60 transition hover:text-white">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 text-accent-2 transition group-hover:border-accent-2/30"><Phone className="h-4 w-4" /></span>
                <span><span className="block text-[10px] text-white/35">Téléphone</span><span>{COMPANY.phone}</span></span>
              </a>
              <div className="flex items-center gap-3 text-sm text-white/60">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 text-accent-2"><MapPin className="h-4 w-4" /></span>
                <span><span className="block text-[10px] text-white/35">Nous trouver</span><span>{COMPANY.address}</span></span>
              </div>
            </div>
          </motion.aside>

          <motion.div
            className="rounded-[1.7rem] border border-white/10 bg-white/[0.025] p-5 sm:p-8 lg:p-10"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            <div className="mb-8 flex items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <p className="text-sm font-semibold text-white">Parlons de votre projet</p>
                <p className="mt-1 text-xs text-white/40">Complétez les informations ci-dessous et décrivez votre besoin.</p>
              </div>
              <span className="hidden rounded-full border border-white/10 px-3 py-1.5 text-[9px] uppercase tracking-[0.15em] text-white/35 sm:inline-flex">Nouveau projet</span>
            </div>
            <Suspense fallback={<p className="py-8 text-sm text-white/45">Chargement du formulaire...</p>}>
              <ContactForm />
            </Suspense>
          </motion.div>
        </div>
      </div>
    </section>
  );
}