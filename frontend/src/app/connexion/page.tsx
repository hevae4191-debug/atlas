"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { login } from "@/lib/auth";
import { safeNext } from "@/lib/next-path";

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent";

function ConnexionForm() {
  const router = useRouter();
  const params = useSearchParams();
  const valid = safeNext(params.get("next"), "");
  const next = valid || "/espace-client";
  const suffix = valid ? `?next=${encodeURIComponent(valid)}` : "";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      router.push(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connexion impossible.");
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <motion.div
        aria-hidden
        className="absolute -top-32 left-1/4 h-[26rem] w-[26rem] rounded-full bg-accent/25 blur-[120px]"
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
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
        <h1 className="mt-6 text-3xl font-bold tracking-tight">Connexion</h1>
        <p className="mt-2 text-muted">
          {valid === "/espace-freelance"
            ? "Accédez à votre espace freelance."
            : "Accédez à votre Espace Client."}
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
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
            placeholder="Votre mot de passe"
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
            {loading ? "Connexion..." : "Se connecter"}
          </motion.button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          Pas encore de compte ?{" "}
          <Link
            href={`/inscription${suffix}`}
            className="text-accent-2 hover:underline"
          >
            Créer un compte
          </Link>
        </p>
      </motion.div>
    </main>
  );
}

export default function ConnexionPage() {
  return (
    <Suspense fallback={null}>
      <ConnexionForm />
    </Suspense>
  );
}