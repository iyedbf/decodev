"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { getStore } from "@/lib/data/store";
import { rateLimit } from "@/lib/rate-limit";
import { fieldErrors, inquirySchema } from "@/lib/validation";
import { str } from "@/lib/form-data";
import type { ActionState, Inquiry } from "@/types";

const MIN_FILL_MS = 3000;

export async function submitInquiry(_prev: ActionState, formData: FormData): Promise<ActionState> {
  // Protection anti-spam : champ piège invisible + délai minimal de saisie + limitation par IP.
  if (str(formData, "website")) return { ok: true, message: "Merci, votre message a bien été envoyé." };

  const startedAt = Number(str(formData, "startedAt"));
  if (!startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { ok: false, message: "Envoi trop rapide. Merci de patienter quelques secondes puis de réessayer." };
  }

  const parsed = inquirySchema.safeParse({
    kind: str(formData, "kind") || "contact",
    fullName: str(formData, "fullName"),
    phone: str(formData, "phone"),
    email: str(formData, "email"),
    requestType: str(formData, "requestType"),
    subject: str(formData, "subject"),
    message: str(formData, "message"),
    consent: str(formData, "consent"),
  });
  if (!parsed.success) {
    return { ok: false, message: "Certains champs sont à corriger.", errors: fieldErrors(parsed.error) };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
  const limit = rateLimit(`inquiry:${ip}`, 5, 60 * 60 * 1000);
  if (!limit.ok) {
    return { ok: false, message: "Vous avez envoyé plusieurs demandes récemment. Merci de réessayer plus tard ou de nous appeler." };
  }

  const now = new Date().toISOString();
  const { kind, fullName, phone, email, requestType, subject, message } = parsed.data;
  const inquiry: Inquiry = {
    id: crypto.randomUUID(),
    kind,
    fullName,
    phone,
    email,
    requestType,
    subject,
    message,
    status: "new",
    internalNote: "",
    source: str(formData, "source").slice(0, 120) || "site",
    createdAt: now,
    updatedAt: now,
  };

  try {
    await getStore().insert("inquiries", inquiry);
  } catch (error) {
    console.error("[contact] enregistrement impossible", error);
    return { ok: false, message: "Une erreur technique est survenue. Merci de réessayer ou de nous contacter par téléphone." };
  }

  revalidatePath("/admin", "layout");
  return {
    ok: true,
    message:
      parsed.data.kind === "quote"
        ? "Merci ! Votre demande de devis a bien été transmise. Nous revenons vers vous rapidement."
        : "Merci ! Votre message a bien été envoyé. Nous vous répondrons dans les meilleurs délais.",
  };
}
