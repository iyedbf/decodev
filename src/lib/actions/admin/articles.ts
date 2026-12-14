"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { getStore } from "@/lib/data/store";
import { uniqueSlug } from "@/lib/data/admin";
import { bool, str } from "@/lib/form-data";
import { sanitizeRichText } from "@/lib/sanitize";
import { slugify } from "@/lib/utils";
import { articleSchema, fieldErrors } from "@/lib/validation";
import type { ActionState, Article } from "@/types";
import { fail, invalidate, nowIso } from "../helpers";

export async function saveArticle(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = str(fd, "id");
  const intent = str(fd, "intent");
  const parsed = articleSchema.safeParse({
    title: str(fd, "title"),
    slug: str(fd, "slug"),
    categoryId: str(fd, "categoryId"),
    excerpt: str(fd, "excerpt"),
    content: str(fd, "content"),
    coverImage: str(fd, "coverImage"),
    author: str(fd, "author"),
    status: intent === "publish" ? "published" : intent === "draft" ? "draft" : str(fd, "status") || "draft",
    featured: bool(fd, "featured"),
    publishedAt: str(fd, "publishedAt"),
    seoTitle: str(fd, "seoTitle"),
    seoDescription: str(fd, "seoDescription"),
  });
  if (!parsed.success) return fail("Certains champs sont à corriger.", fieldErrors(parsed.error));

  const data = parsed.data;
  const store = getStore();
  const existing = id ? await store.get("articles", id) : null;
  if (id && !existing) return fail("Article introuvable.");

  const slug = await uniqueSlug("articles", data.slug || slugify(data.title), id || undefined);
  // Saisie « datetime-local » sans fuseau : heure de Tunis (UTC+1, sans heure d'été).
  const rawDate = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(data.publishedAt) ? `${data.publishedAt}+01:00` : data.publishedAt;
  const chosenDate = rawDate ? new Date(rawDate) : null;
  const publishedAt =
    data.status === "published"
      ? chosenDate && !Number.isNaN(chosenDate.getTime())
        ? chosenDate.toISOString()
        : existing?.publishedAt || nowIso()
      : existing?.publishedAt ?? null;

  const payload = {
    ...data,
    slug,
    categoryId: data.categoryId || null,
    content: sanitizeRichText(data.content),
    publishedAt,
    updatedAt: nowIso(),
  };

  if (existing) {
    await store.update("articles", existing.id, payload);
  } else {
    const article: Article = { id: crypto.randomUUID(), createdAt: nowIso(), ...payload };
    await store.insert("articles", article);
  }
  invalidate("articles");
  redirect(`/admin/articles?ok=${data.status === "published" ? "published" : "draft"}`);
}

export async function setArticleStatus(id: string, status: Article["status"]) {
  await requireAdmin();
  const store = getStore();
  const article = await store.get("articles", id);
  if (!article) return;
  await store.update("articles", id, {
    status,
    publishedAt: status === "published" ? article.publishedAt || nowIso() : article.publishedAt,
    updatedAt: nowIso(),
  });
  invalidate("articles");
}

export async function toggleArticlePublished(id: string, published: boolean) {
  await setArticleStatus(id, published ? "published" : "draft");
}

export async function deleteArticle(id: string) {
  await requireAdmin();
  await getStore().remove("articles", id);
  invalidate("articles");
}
