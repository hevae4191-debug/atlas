/**
 * Start a browser download from a Blob and revoke its temporary URL after
 * the browser has had time to begin consuming it.
 */
export function triggerBlobDownload(blob: Blob, requestedName: string): void {
  const filename =
    requestedName
      .replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_")
      .trim()
      .slice(0, 240) || "download";

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();

  // Revoking synchronously can race the browser's download navigation.
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
