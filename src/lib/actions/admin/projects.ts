"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { getStore } from "@/lib/data/store";
import { uniqueSlug } from "@/lib/data/admin";
import { bool, json, str } from "@/lib/form-data";
import { sanitizeRichText } from "@/lib/sanitize";
import { slugify } from "@/lib/utils";
import { fieldErrors, projectSchema } from "@/lib/validation";
import type { ActionState, Project } from "@/types";
import { fail, invalidate, nowIso } from "../helpers";

export async function saveProject(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = str(fd, "id");
  const parsed = projectSchema.safeParse({
    title: str(fd, "title"),
    slug: str(fd, "slug"),
    categoryId: str(fd, "categoryId"),
    location: str(fd, "location"),
    year: str(fd, "year"),
    excerpt: str(fd, "excerpt"),
    description: str(fd, "description"),
    coverImage: str(fd, "coverImage"),
    gallery: json<string[]>(fd, "gallery", []),
    beforeImage: str(fd, "beforeImage"),
    afterImage: str(fd, "afterImage"),
    isIllustration: bool(fd, "isIllustration"),
    published: bool(fd, "published"),
    featured: bool(fd, "featured"),
    sortOrder: str(fd, "sortOrder") || 0,
  });
  if (!parsed.success) return fail("Certains champs sont à corriger.", fieldErrors(parsed.error));

  const data = parsed.data;
  const slug = await uniqueSlug("projects", data.slug || slugify(data.title), id || undefined);
  const payload = {
    ...data,
    slug,
    categoryId: data.categoryId || null,
    description: sanitizeRichText(data.description),
    updatedAt: nowIso(),
  };

  const store = getStore();
  if (id) {
    const updated = await store.update("projects", id, payload);
    if (!updated) return fail("Réalisation introuvable.");
  } else {
    const project: Project = { id: crypto.randomUUID(), createdAt: nowIso(), ...payload };
    await store.insert("projects", project);
  }
  invalidate("projects");
  redirect(`/admin/realisations?ok=${id ? "updated" : "created"}`);
}

export async function toggleProjectPublished(id: string, published: boolean) {
  await requireAdmin();
  await getStore().update("projects", id, { published, updatedAt: nowIso() });
  invalidate("projects");
}

export async function deleteProject(id: string) {
  await requireAdmin();
  await getStore().remove("projects", id);
  invalidate("projects");
}
