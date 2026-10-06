import { getToken } from "@/lib/auth";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

export type TicketStatus = "ouvert" | "en_cours" | "resolu";

export type ContactMessageItem = {
  id: number;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

export type AdminTicket = {
  id: number;
  subject: string;
  project_id: string | null;
  message: string;
  status: TicketStatus;
  created_at: string;
  user_id: number;
  user_name: string;
  user_email: string;
};

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  if (!token) {
    throw new Error("Session expirée. Reconnectez-vous.");
  }

  const res = await fetch(`${API_URL}${path}`, {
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
    } catch {
      // réponse sans JSON : message par défaut
    }
    throw new Error(detail);
  }
  return res.json();
}

export const fetchContactMessages = () =>
  request<ContactMessageItem[]>("/admin/messages");

export const fetchAdminTickets = () =>
  request<AdminTicket[]>("/admin/tickets");

export const setTicketStatus = (id: number, status: TicketStatus) =>
  request<AdminTicket>(`/admin/tickets/${id}/status`, {
    method: "PUT",
    body: JSON.stringify({ status }),
  });