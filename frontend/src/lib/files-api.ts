import { getToken } from "@/lib/auth";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

export async function downloadFile(
  deliverableId: number,
  fileName: string,
): Promise<void> {
  const token = getToken();
  if (!token) {
    throw new Error("Session expirée. Reconnectez-vous.");
  }

  const res = await fetch(`${API_URL}/files/${deliverableId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (res.status === 401) {
    throw new Error("Session expirée. Reconnectez-vous.");
  }
  if (res.status === 404) {
    throw new Error("Fichier introuvable.");
  }
  if (!res.ok) {
    throw new Error("Téléchargement impossible. Réessayez.");
  }

  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}