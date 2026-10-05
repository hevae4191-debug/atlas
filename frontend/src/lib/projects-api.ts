import { getToken } from "@/lib/auth";
import type { Project } from "@/data/projects";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

export async function fetchProjects(): Promise<Project[]> {
  const token = getToken();
  if (!token) {
    throw new Error("Session expirée. Reconnectez-vous.");
  }

  const res = await fetch(`${API_URL}/projects`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (res.status === 401) {
    throw new Error("Session expirée. Reconnectez-vous.");
  }
  if (!res.ok) {
    throw new Error("Impossible de charger vos projets.");
  }
  return res.json();
}