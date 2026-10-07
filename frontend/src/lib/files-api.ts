import { getToken } from "@/lib/auth";
import { apiFetch } from "@/lib/http";

export async function downloadFile(
  deliverableId: number,
  fileName: string,
): Promise<void> {
  const token = getToken();

  const res = await apiFetch(`/files/${deliverableId}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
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