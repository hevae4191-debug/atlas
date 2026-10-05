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

export type UploadedFile = {
  id: number;
  name: string;
  kind: string;
  size: string | null;
  isInvoice: boolean;
};

async function readDetail(res: Response): Promise<string> {
  let detail = "L'opération a échoué.";
  try {
    const data = await res.json();
    if (typeof data.detail === "string") detail = data.detail;
    else if (Array.isArray(data.detail) && data.detail[0]?.msg)
      detail = String(data.detail[0].msg);
  } catch {
    // réponse sans JSON : message par défaut
  }
  return detail;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  if (!token) {
    throw new Error("Session expirée. Reconnectez-vous.");
  }

  const isForm = init.body instanceof FormData;
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      ...(isForm ? {} : { "Content-Type": "application/json" }),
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
    throw new Error(await readDetail(res));
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const fetchClients = () => request<AdminClient[]>("/admin/clients");

export const fetchAllProjects = () =>
  request<AdminProject[]>("/admin/projects");

export const createProject = (payload: ProjectPayload) =>
  request<AdminProject>("/admin/projects", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const updateProject = (slug: string, payload: ProjectPayload) =>
  request<AdminProject>(`/admin/projects/${slug}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });

export const deleteProject = (slug: string) =>
  request<void>(`/admin/projects/${slug}`, { method: "DELETE" });

export function uploadFile(
  slug: string,
  file: File,
  isInvoice: boolean,
): Promise<UploadedFile> {
  const form = new FormData();
  form.append("file", file);
  form.append("is_invoice", String(isInvoice));
  return request<UploadedFile>(`/admin/projects/${slug}/files`, {
    method: "POST",
    body: form,
  });
}

export const deleteFile = (deliverableId: number) =>
  request<void>(`/admin/files/${deliverableId}`, { method: "DELETE" });