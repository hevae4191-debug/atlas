import { getToken } from "@/lib/auth";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

export type TicketInput = {
  subject: string;
  projectId: string | null;
  message: string;
};

export async function createTicket(input: TicketInput): Promise<void> {
  const token = getToken();
  if (!token) {
    throw new Error("Session expirée. Reconnectez-vous.");
  }

  const res = await fetch(`${API_URL}/tickets`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      subject: input.subject,
      project_id: input.projectId,
      message: input.message,
    }),
  });

  if (res.status === 401) {
    throw new Error("Session expirée. Reconnectez-vous.");
  }
  if (!res.ok) {
    throw new Error("L'envoi a échoué. Réessayez dans un instant.");
  }
}