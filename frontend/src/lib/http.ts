export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

// Tous les appels à l'API passent par ici : le navigateur envoie
// et reçoit le cookie de session (httpOnly) automatiquement.
export function apiFetch(
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  return fetch(`${API_URL}${path}`, { ...init, credentials: "include" });
}