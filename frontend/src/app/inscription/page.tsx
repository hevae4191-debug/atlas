"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { register } from "@/lib/auth";

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent";

export default function InscriptionPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await register(email, fullName, password);
      router.push("/espace-client");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Inscription impossible.");
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <motion.div
        aria-hidden
        className="absolute -bottom-32 right-1/4 h-[26rem] w-[26rem] rounded-full bg-accent-2/20 blur-[120px]"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="relative z-10 w-full max-w-md rounded-3xl border border-border bg-surface p-8 md:p-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <Link href="/" className="text-sm text-muted hover:text-foreground">
          ← Retour au site
        </Link>
        <h1 className="mt-6 text-3xl font-bold tracking-tight">
          Créer un compte
        </h1>
        <p className="mt-2 text-muted">
          Rejoignez l&apos;Espace Client ATLAS.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
          <input
            type="text"
            required
            maxLength={120}
            placeholder="Votre nom complet"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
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
          <input
            type="password"
            required
            minLength={8}
            maxLength={128}
            placeholder="Mot de passe (8 caractères minimum)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={fieldClass}
          />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <motion.button
            type="submit"
            disabled={loading}
            className="rounded-full bg-accent px-7 py-3 font-medium text-white disabled:opacity-60"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {loading ? "Création..." : "Créer mon compte"}
          </motion.button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          Déjà un compte ?{" "}
          <Link href="/connexion" className="text-accent-2 hover:underline">
            Se connecter
          </Link>
        </p>
      </motion.div>
    </main>
  );
}