"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { clearToken, fetchMe, type User } from "@/lib/auth";
import Dashboard from "@/components/client-area/Dashboard";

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

  return <Dashboard user={user} onLogout={handleLogout} />;
}