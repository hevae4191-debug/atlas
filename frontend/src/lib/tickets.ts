import { getToken } from "@/lib/auth";
import { apiFetch } from "@/lib/http";

export type TicketInput = {
  subject: string;
  projectId: string | null;
  message: string;
};

export async function createTicket(input: TicketInput): Promise<void> {
  const token = getToken();

  const res = await apiFetch("/tickets", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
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