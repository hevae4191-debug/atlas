import { getToken } from "@/lib/auth";
import type { Project } from "@/data/projects";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

export type AdminClient = {
  id: number;
  email: string;
  full_name: string;
};

export type AdminProject = Project & { user_id: number };

export type ProjectPayload = Omit<Project, "id"> & { user_id: number };

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  if (!token) {
    throw new Error("Session expirée. Reconnectez-vous.");
  }

  const res = await fetch(`${API_URL}/admin${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(init.headers ?? {}),
    },
  });

  if (res.status === 401) {
    throw new Error("Session expirée. Reconnectez-vous.");
  }
  if (res.status === 403) {
    throw new Error("Accès réservé aux administrateurs.");
  }
  if (!res.ok) {
    let detail = "L'opération a échoué.";
    try {
      const data = await res.json();
      if (typeof data.detail === "string") detail = data.detail;
      else if (Array.isArray(data.detail) && data.detail[0]?.msg)
        detail = String(data.detail[0].msg);
    } catch {
      // réponse sans JSON : message par défaut
    }
    throw new Error(detail);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const fetchClients = () => request<AdminClient[]>("/clients");

export const fetchAllProjects = () => request<AdminProject[]>("/projects");

export const createProject = (payload: ProjectPayload) =>
  request<AdminProject>("/projects", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const updateProject = (slug: string, payload: ProjectPayload) =>
  request<AdminProject>(`/projects/${slug}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });

export const deleteProject = (slug: string) =>
  request<void>(`/projects/${slug}`, { method: "DELETE" });