export const ACCEPTED_IMAGES = "image/jpeg,image/png,image/webp,image/avif,image/gif";

export async function uploadImages(files: FileList | File[]): Promise<string[]> {
  const fd = new FormData();
  for (const f of Array.from(files)) fd.append("files", f);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const data = (await res.json().catch(() => ({}))) as { urls?: string[]; error?: string };
  if (res.status === 401) throw new Error("Session expirée : reconnectez-vous.");
  if (!res.ok || !data.urls) throw new Error(data.error || "Échec de l'envoi.");
  return data.urls;
}
