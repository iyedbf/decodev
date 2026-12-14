import "server-only";
import { revalidatePath, updateTag } from "next/cache";
import type { ActionState } from "@/types";
import { TAGS } from "@/lib/data/queries";

export type Tag = (typeof TAGS)[keyof typeof TAGS];

/** Invalide le cache public et rafraîchit l'administration. */
export function invalidate(...tags: Tag[]) {
  for (const tag of tags) updateTag(tag);
  revalidatePath("/admin", "layout");
}

export const fail = (message: string, errors?: ActionState["errors"]): ActionState => ({
  ok: false,
  message,
  errors,
});

export const success = (message: string, redirectTo?: string): ActionState => ({ ok: true, message, redirectTo });

export function nowIso() {
  return new Date().toISOString();
}
