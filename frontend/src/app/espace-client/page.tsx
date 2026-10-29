"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { logout, fetchMe, type User } from "@/lib/auth";
import Dashboard from "@/components/client-area/Dashboard";

export default function EspaceClientPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    const timeout = window.setTimeout(() => {
      if (!active) return;
      setError("Le serveur met trop de temps à répondre. Vérifiez votre connexion puis réessayez.");
      setLoading(false);
    }, 15000);

    fetchMe()
      .then((me) => {
        if (!active) return;
        if (me) {
          setUser(me);
        } else {
          router.replace("/connexion");
        }
      })
      .catch(() => {
        if (!active) return;
        setError("Impossible de vérifier votre session. Le serveur API est peut-être indisponible.");
      })
      .finally(() => {
        if (!active) return;
        window.clearTimeout(timeout);
        setLoading(false);
      });

    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, [router, retryKey]);

  async function handleLogout() {
    await logout();
    router.replace("/connexion");
  }

  if (!user) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center text-muted">
        {loading ? "Vérification de votre session..." : error ?? "Redirection vers la connexion..."}
        {!loading && error && (
          <button
            type="button"
            onClick={() => setRetryKey((key) => key + 1)}
            className="rounded-full border border-white/15 px-5 py-2 text-sm text-white hover:border-accent"
          >
            Réessayer
          </button>
        )}
      </main>
    );
  }

  return <Dashboard user={user} onLogout={handleLogout} />;
}