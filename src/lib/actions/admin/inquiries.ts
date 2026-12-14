"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { getStore } from "@/lib/data/store";
import { str } from "@/lib/form-data";
import type { ActionState, InquiryStatus } from "@/types";
import { nowIso, success } from "../helpers";

const STATUSES: InquiryStatus[] = ["new", "in_progress", "done"];

export async function setInquiryStatus(id: string, status: InquiryStatus) {
  await requireAdmin();
  if (!STATUSES.includes(status)) return;
  await getStore().update("inquiries", id, { status, updatedAt: nowIso() });
  revalidatePath("/admin", "layout");
}

export async function saveInquiryNote(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = str(fd, "id");
  await getStore().update("inquiries", id, { internalNote: str(fd, "internalNote").slice(0, 4000), updatedAt: nowIso() });
  revalidatePath("/admin", "layout");
  return success("Note enregistrée.");
}

export async function deleteInquiry(id: string) {
  await requireAdmin();
  await getStore().remove("inquiries", id);
  revalidatePath("/admin", "layout");
  redirect("/admin/demandes?ok=deleted");
}
