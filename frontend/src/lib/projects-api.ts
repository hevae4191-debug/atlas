import { getToken } from "@/lib/auth";
import { apiFetch } from "@/lib/http";
import type { Project } from "@/data/projects";

export async function fetchProjects(): Promise<Project[]> {
  const token = getToken();

  const res = await apiFetch("/projects", {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  if (res.status === 401) {
    throw new Error("Session expirée. Reconnectez-vous.");
  }
  if (!res.ok) {
    throw new Error("Impossible de charger vos projets.");
  }
  return res.json();
}