"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { clearToken, fetchMe, type User } from "@/lib/auth";

export default function EspaceClientPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    let active = true;
    fetchMe().then((me) => {
      if (!active) return;
      if (me) {
        setUser(me);
      } else {
        router.replace("/connexion");
      }
    });
    return () => {
      active = false;
    };
  }, [router]);

  function handleLogout() {
    clearToken();
    router.replace("/connexion");
  }

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center text-muted">
        Chargement...
      </main>
    );
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <motion.div
        aria-hidden
        className="absolute -top-32 left-1/3 h-[26rem] w-[26rem] rounded-full bg-accent/25 blur-[120px]"
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="relative z-10 w-full max-w-lg rounded-3xl border border-border bg-surface p-10 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <p className="text-sm uppercase tracking-[0.3em] text-accent-2">
          Espace Client
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight">
          Bienvenue, {user.full_name}
        </h1>
        <p className="mt-3 text-muted">{user.email}</p>
        <p className="mt-6 text-sm text-muted">
          Votre tableau de bord arrive bientôt.
        </p>

        <motion.button
          type="button"
          onClick={handleLogout}
          className="mt-8 rounded-full border border-border px-7 py-3 font-medium text-foreground"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Se déconnecter
        </motion.button>
      </motion.div>
    </main>
  );
}