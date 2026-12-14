"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { getStore } from "@/lib/data/store";
import { uniqueSlug } from "@/lib/data/admin";
import { bool, json, lines, str } from "@/lib/form-data";
import { sanitizeRichText } from "@/lib/sanitize";
import { slugify } from "@/lib/utils";
import { fieldErrors, serviceSchema } from "@/lib/validation";
import type { ActionState, Service } from "@/types";
import { fail, invalidate, nowIso } from "../helpers";

export async function saveService(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = str(fd, "id");
  const parsed = serviceSchema.safeParse({
    title: str(fd, "title"),
    slug: str(fd, "slug"),
    categoryId: str(fd, "categoryId"),
    excerpt: str(fd, "excerpt"),
    description: str(fd, "description"),
    coverImage: str(fd, "coverImage"),
    gallery: json<string[]>(fd, "gallery", []),
    features: lines(fd, "features"),
    published: bool(fd, "published"),
    featured: bool(fd, "featured"),
    sortOrder: str(fd, "sortOrder") || 0,
    seoTitle: str(fd, "seoTitle"),
    seoDescription: str(fd, "seoDescription"),
  });
  if (!parsed.success) return fail("Certains champs sont à corriger.", fieldErrors(parsed.error));

  const data = parsed.data;
  const slug = await uniqueSlug("services", data.slug || slugify(data.title), id || undefined);
  const payload = {
    ...data,
    slug,
    categoryId: data.categoryId || null,
    description: sanitizeRichText(data.description),
    updatedAt: nowIso(),
  };

  const store = getStore();
  if (id) {
    const updated = await store.update("services", id, payload);
    if (!updated) return fail("Service introuvable.");
  } else {
    const service: Service = { id: crypto.randomUUID(), createdAt: nowIso(), ...payload };
    await store.insert("services", service);
  }
  invalidate("services");
  redirect(`/admin/services?ok=${id ? "updated" : "created"}`);
}

export async function toggleServicePublished(id: string, published: boolean) {
  await requireAdmin();
  await getStore().update("services", id, { published, updatedAt: nowIso() });
  invalidate("services");
}

export async function deleteService(id: string) {
  await requireAdmin();
  await getStore().remove("services", id);
  invalidate("services");
}
