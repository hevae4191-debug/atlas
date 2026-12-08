"use client";

import Image from "next/image";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, LockKeyhole, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import { register } from "@/lib/auth";
import { safeNext } from "@/lib/next-path";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[#090910] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-accent/60 focus:ring-2 focus:ring-accent/15";

function InscriptionForm() {
  const router = useRouter();
  const params = useSearchParams();
  const valid = safeNext(params.get("next"), "");
  const next = valid || "/espace-client";
  const suffix = valid ? `?next=${encodeURIComponent(valid)}` : "";
  const isFreelance = valid === "/espace-freelance";
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const reduceMotion = useReducedMotion();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await register(email, fullName, password);
      router.push(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Inscription impossible.");
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07070b] px-5 py-6 sm:px-8 lg:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute -right-48 -top-28 h-[34rem] w-[34rem] rounded-full bg-accent-2/[0.07] blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-52 left-0 h-[34rem] w-[34rem] rounded-full bg-accent/10 blur-3xl" />
      <div className="relative mx-auto flex min-h-[calc(100svh-3rem)] max-w-7xl flex-col">
        <Link href="/" className="group inline-flex w-fit items-center gap-2 text-xs font-medium text-white/45 transition hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          Retour au site
        </Link>

        <div className="my-auto grid gap-5 py-10 lg:grid-cols-[1fr_0.85fr] lg:items-stretch lg:gap-6">
          <motion.section
            className="relative hidden min-h-[34rem] overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d0d14] p-10 lg:flex lg:flex-col lg:justify-between xl:p-14"
            initial={reduceMotion ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
          >
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(34,211,238,.12),transparent_48%)]" />
            <div aria-hidden="true" className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)] [background-size:46px_46px]" />
            <div className="relative flex items-center gap-3">
              <span className="relative block h-11 w-11 overflow-hidden rounded-xl border border-white/10 bg-black">
                <Image src="/logo.jpeg" alt="" fill sizes="44px" className="object-contain p-0.5" priority />
              </span>
              <span>
                <span className="block text-lg font-semibold tracking-[0.16em] text-white">ATLAS</span>
                <span className="mt-0.5 block text-[9px] uppercase tracking-[0.22em] text-white/35">Studio digital</span>
              </span>
            </div>

            <div className="relative py-14">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-2/20 bg-accent-2/[0.07] text-accent-2"><Sparkles className="h-5 w-5" /></span>
              <h1 className="mt-7 max-w-xl text-5xl font-semibold leading-[1.02] tracking-[-0.05em] text-white xl:text-6xl">
                Rejoignez
                <span className="block text-white/40">l&apos;écosystème ATLAS.</span>
              </h1>
              <p className="mt-5 max-w-md text-sm leading-7 text-white/50">
                {isFreelance
                  ? "Créez votre compte, complétez votre profil et proposez vos services après validation."
                  : "Un compte pour suivre vos projets, retrouver vos livrables et garder vos échanges au même endroit."}
              </p>
              <div className="mt-8 flex flex-col gap-3 text-xs text-white/45">
                <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent-2" /> Un profil lié à votre compte</span>
                <span className="flex items-center gap-2"><LockKeyhole className="h-4 w-4 text-accent-2" /> Un espace personnel</span>
              </div>
            </div>

            <div className="relative flex items-center justify-between border-t border-white/[0.08] pt-5 text-[10px] uppercase tracking-[0.15em] text-white/25">
              <span>Imaginer · Créer · Déployer</span>
              <span>Bamako, Mali</span>
            </div>
          </motion.section>

          <motion.section
            className="relative flex min-h-[34rem] flex-col justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025] p-6 sm:p-9 lg:p-10 xl:p-12"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.08, ease: "easeOut" }}
          >
            <div className="mb-8 lg:hidden">
              <span className="relative inline-block h-11 w-11 overflow-hidden rounded-xl border border-white/10 bg-black">
                <Image src="/logo.jpeg" alt="Logo ATLAS" fill sizes="44px" className="object-contain p-0.5" priority />
              </span>
            </div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-2">{isFreelance ? "Rejoindre la marketplace" : "Commencer avec ATLAS"}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">{isFreelance ? "Devenir freelance" : "Créer un compte"}</h2>
            <p className="mt-3 text-sm leading-6 text-white/45">
              {isFreelance
                ? "Créez votre compte, puis complétez votre profil. ATLAS le valide avant la publication de vos prestations."
                : "Créez votre espace personnel pour retrouver vos projets et vos échanges."}
            </p>

            <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
              <label className="flex flex-col gap-2 text-xs font-medium text-white/60">
                Nom complet
                <span className="relative">
                  <UserRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                  <input type="text" required maxLength={120} autoComplete="name" placeholder="Nom et prénom" value={fullName} onChange={(event) => setFullName(event.target.value)} className={`${fieldClass} pl-11`} />
                </span>
              </label>
              <label className="flex flex-col gap-2 text-xs font-medium text-white/60">
                Adresse e-mail
                <input type="email" required autoComplete="email" placeholder="vous@entreprise.com" value={email} onChange={(event) => setEmail(event.target.value)} className={fieldClass} />
              </label>
              <label className="flex flex-col gap-2 text-xs font-medium text-white/60">
                Mot de passe
                <input type="password" required minLength={8} maxLength={128} autoComplete="new-password" placeholder="8 caractères minimum" value={password} onChange={(event) => setPassword(event.target.value)} className={fieldClass} />
                <span className="text-[10px] leading-5 text-white/30">Choisissez un mot de passe d&apos;au moins 8 caractères.</span>
              </label>
              <p className="text-[11px] leading-5 text-white/35">
                En créant un compte, vous acceptez les{" "}
                <Link href="/legal/conditions" className="text-white/65 underline underline-offset-4 hover:text-white">conditions d&apos;utilisation</Link>
                {" "}et la{" "}
                <Link href="/legal/confidentialite" className="text-white/65 underline underline-offset-4 hover:text-white">politique de confidentialité</Link>.
              </p>
              {error && <p role="alert" className="rounded-xl border border-red-300/20 bg-red-300/[0.05] px-4 py-3 text-sm text-red-200">{error}</p>}
              <motion.button type="submit" disabled={loading} className="group mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a10] transition duration-200 hover:-translate-y-0.5 hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-60" whileTap={reduceMotion ? undefined : { scale: 0.99 }}>
                {loading ? "Création en cours…" : "Créer mon compte"}
                {!loading && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
              </motion.button>
            </form>

            <p className="mt-7 text-center text-sm text-white/40">
              Déjà un compte ?{" "}
              <Link href={`/connexion${suffix}`} className="font-semibold text-white/80 transition hover:text-white">Se connecter</Link>
            </p>
          </motion.section>
        </div>
        <p className="pb-2 text-center text-[10px] text-white/25">© {new Date().getFullYear()} ATLAS · Bamako, Mali</p>
      </div>
    </main>
  );
}

export default function InscriptionPage() {
  return <Suspense fallback={<main className="min-h-screen bg-[#07070b]" />}><InscriptionForm /></Suspense>;
}