import fs from "node:fs/promises";
import path from "node:path";
import { connection } from "next/server";
import { MIME_BY_EXT, uploadsDir } from "@/lib/media";

export async function GET(_request: Request, { params }: RouteContext<"/media/[...path]">) {
  await connection();
  const segments = (await params).path;
  const filePath = path.resolve(uploadsDir, ...segments);

  if (!filePath.startsWith(uploadsDir + path.sep)) {
    return new Response("Introuvable", { status: 404 });
  }

  const ext = path.extname(filePath).slice(1).toLowerCase();
  const mime = MIME_BY_EXT[ext];
  if (!mime) return new Response("Introuvable", { status: 404 });

  try {
    const file = await fs.readFile(filePath);
    return new Response(new Uint8Array(file), {
      headers: {
        "Content-Type": mime,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Introuvable", { status: 404 });
  }
}
