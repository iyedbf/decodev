"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createSession, destroySession, verifyCredentials } from "@/lib/auth/session";
import { rateLimit } from "@/lib/rate-limit";
import { fieldErrors, loginSchema } from "@/lib/validation";
import { str } from "@/lib/form-data";
import type { ActionState } from "@/types";

async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
}

export async function loginAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = loginSchema.safeParse({ email: str(formData, "email"), password: str(formData, "password") });
  if (!parsed.success) return { ok: false, message: "Vérifiez les champs.", errors: fieldErrors(parsed.error) };

  const limit = rateLimit(`login:${await clientIp()}`, 8, 15 * 60 * 1000);
  if (!limit.ok) {
    return { ok: false, message: `Trop de tentatives. Réessayez dans ${Math.ceil(limit.retryAfterS / 60)} min.` };
  }

  const result = await verifyCredentials(parsed.data.email, parsed.data.password);
  if (!result.ok) return { ok: false, message: "Identifiants incorrects." };

  await createSession({ email: parsed.data.email.toLowerCase(), name: result.name ?? "Administrateur" });

  const next = str(formData, "next");
  redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}
