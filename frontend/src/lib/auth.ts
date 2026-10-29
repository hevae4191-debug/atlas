import { apiFetch } from "@/lib/http";

export type User = {
  id: number;
  email: string;
  full_name: string;
  role: string;
};

// La session vit dans un cookie httpOnly : le navigateur l'envoie tout seul
// et aucun script ne peut le lire. Ces deux fonctions sont conservées pour
// compatibilité avec les fichiers qui les appellent encore.
export function getToken(): string | null {
  return null;
}

export function clearToken(): void {
  // Nettoie l'ancien jeton d'avant le passage au cookie, s'il reste.
  if (typeof window !== "undefined") {
    window.localStorage.removeItem("atlas_token");
  }
}

async function readError(res: Response, fallback: string): Promise<string> {
  try {
    const data = await res.json();
    if (typeof data.detail === "string") return data.detail;
  } catch {
    // réponse sans JSON : on garde le message par défaut
  }
  return fallback;
}

export async function login(email: string, password: string): Promise<void> {
  const res = await apiFetch("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error(await readError(res, "Connexion impossible."));
  clearToken();
}

export async function register(
  email: string,
  fullName: string,
  password: string,
): Promise<void> {
  const res = await apiFetch("/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, full_name: fullName, password }),
  });
  if (!res.ok) throw new Error(await readError(res, "Inscription impossible."));
  clearToken();
}

export async function logout(): Promise<void> {
  clearToken();
  try {
    await apiFetch("/auth/logout", { method: "POST" });
  } catch {
    // le cookie expirera de toute façon
  }
}

export async function fetchMe(): Promise<User | null> {
  const res = await apiFetch("/users/me");
  if (!res.ok) return null;
  return res.json();
}

export async function updateMe(full_name: string): Promise<User> {
  const res = await apiFetch("/users/me", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ full_name }),
  });
  if (!res.ok) throw new Error(await readError(res, "Impossible d'enregistrer votre profil."));
  return res.json();
}
