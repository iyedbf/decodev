import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import { getServiceClient } from "@/lib/data/store/supabase-store";
import { isSupabaseConfigured } from "@/lib/data/store";

export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;

const SIGNATURES: { mime: string; ext: string; test: (b: Uint8Array) => boolean }[] = [
  { mime: "image/jpeg", ext: "jpg", test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { mime: "image/png", ext: "png", test: (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 },
  { mime: "image/gif", ext: "gif", test: (b) => b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 },
  {
    mime: "image/webp",
    ext: "webp",
    test: (b) => b[0] === 0x52 && b[1] === 0x49 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50,
  },
  {
    mime: "image/avif",
    ext: "avif",
    test: (b) => String.fromCharCode(...b.slice(4, 12)).startsWith("ftypavi"),
  },
];

export const uploadsDir = path.resolve(process.cwd(), process.env.DATA_DIR || "data", "uploads");

export const MIME_BY_EXT: Record<string, string> = Object.fromEntries(SIGNATURES.map((s) => [s.ext, s.mime]));

export class UploadError extends Error {}

/** Enregistre une image (vérification de la signature binaire) et renvoie son URL publique. */
export async function saveImage(file: File): Promise<string> {
  if (file.size === 0) throw new UploadError("Fichier vide.");
  if (file.size > MAX_UPLOAD_BYTES) throw new UploadError("Image trop lourde (8 Mo maximum).");

  const bytes = new Uint8Array(await file.arrayBuffer());
  const kind = SIGNATURES.find((s) => s.test(bytes));
  if (!kind) throw new UploadError("Format non pris en charge (JPG, PNG, WebP, AVIF ou GIF).");

  const month = new Date().toISOString().slice(0, 7);
  const name = `${crypto.randomUUID()}.${kind.ext}`;

  if (isSupabaseConfigured()) {
    const bucket = process.env.SUPABASE_STORAGE_BUCKET || "media";
    const objectPath = `${month}/${name}`;
    const supabase = getServiceClient();
    const { error } = await supabase.storage.from(bucket).upload(objectPath, bytes, {
      contentType: kind.mime,
      cacheControl: "31536000",
      upsert: false,
    });
    if (error) throw new UploadError(`Échec de l'envoi : ${error.message}`);
    return supabase.storage.from(bucket).getPublicUrl(objectPath).data.publicUrl;
  }

  if (process.env.VERCEL) {
    throw new UploadError("Envoi impossible : le stockage d'images (Supabase) n'est pas encore configuré sur cet hébergement.");
  }
  const dir = path.join(uploadsDir, month);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), bytes);
  return `/media/${month}/${name}`;
}
