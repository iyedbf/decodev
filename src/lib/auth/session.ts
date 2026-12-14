import "server-only";
import { timingSafeEqual, createHash } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { SESSION_COOKIE, SESSION_DURATION_S, signSession, verifySession, type SessionPayload } from "./token";

export const DEV_ADMIN = { email: "admin@decor-dev.tn", password: "admin1234" };

export function usesSupabaseAuth(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

export function devCredentialsActive(): boolean {
  return (
    process.env.NODE_ENV !== "production" &&
    !usesSupabaseAuth() &&
    !process.env.ADMIN_EMAIL &&
    !process.env.ADMIN_PASSWORD
  );
}

function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

function isAllowedEmail(email: string): boolean {
  const allow = (process.env.ADMIN_ALLOWED_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return allow.length === 0 || allow.includes(email.toLowerCase());
}

/** Vérifie les identifiants : Supabase Auth si configuré, sinon variables d'environnement. */
export async function verifyCredentials(email: string, password: string): Promise<{ ok: boolean; name?: string }> {
  const normalized = email.trim().toLowerCase();

  if (usesSupabaseAuth()) {
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await supabase.auth.signInWithPassword({ email: normalized, password });
    if (error || !data.user) return { ok: false };
    if (!isAllowedEmail(normalized)) return { ok: false };
    await supabase.auth.signOut();
    return { ok: true, name: (data.user.user_metadata?.full_name as string) || normalized };
  }

  const envEmail = process.env.ADMIN_EMAIL;
  const envPassword = process.env.ADMIN_PASSWORD;
  if (envEmail && envPassword) {
    const ok = safeEqual(normalized, envEmail.trim().toLowerCase()) && safeEqual(password, envPassword);
    return { ok, name: "Administrateur" };
  }

  if (devCredentialsActive()) {
    const ok = safeEqual(normalized, DEV_ADMIN.email) && safeEqual(password, DEV_ADMIN.password);
    return { ok, name: "Administrateur (dev)" };
  }

  return { ok: false };
}

export async function createSession(user: { email: string; name: string }) {
  const token = await signSession({ sub: user.email, name: user.name });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION_S,
  });
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function getSession(): Promise<SessionPayload | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return verifySession(token);
}

/** À appeler dans chaque Server Action / Route Handler d'administration. */
export async function requireAdmin(): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return session;
}
