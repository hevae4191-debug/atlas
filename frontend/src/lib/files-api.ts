import { apiFetch } from "@/lib/http";
import { triggerBlobDownload } from "@/lib/download";

export async function downloadFile(
  deliverableId: number,
  fileName: string,
): Promise<void> {
  const res = await apiFetch(`/files/${deliverableId}`);

  if (res.status === 401) {
    throw new Error("Session expirée. Reconnectez-vous.");
  }
  if (res.status === 404) {
    throw new Error("Fichier introuvable.");
  }
  if (!res.ok) {
    throw new Error("Téléchargement impossible. Réessayez.");
  }

  triggerBlobDownload(await res.blob(), fileName);
}