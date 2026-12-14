import { getSession } from "@/lib/auth/session";
import { saveImage, UploadError } from "@/lib/media";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return Response.json({ error: "Non autorisé" }, { status: 401 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }

  const files = form.getAll("files").filter((f): f is File => f instanceof File);
  if (files.length === 0) return Response.json({ error: "Aucun fichier reçu." }, { status: 400 });
  if (files.length > 12) return Response.json({ error: "12 fichiers maximum par envoi." }, { status: 400 });

  try {
    const urls: string[] = [];
    for (const file of files) urls.push(await saveImage(file));
    return Response.json({ urls });
  } catch (error) {
    if (error instanceof UploadError) return Response.json({ error: error.message }, { status: 400 });
    console.error("[upload]", error);
    return Response.json({ error: "Erreur lors de l'envoi du fichier." }, { status: 500 });
  }
}
