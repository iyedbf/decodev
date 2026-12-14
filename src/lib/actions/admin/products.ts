"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { getStore } from "@/lib/data/store";
import { uniqueSlug } from "@/lib/data/admin";
import { bool, json, str } from "@/lib/form-data";
import { sanitizeRichText } from "@/lib/sanitize";
import { slugify } from "@/lib/utils";
import { fieldErrors, productSchema } from "@/lib/validation";
import type { ActionState, Product } from "@/types";
import { fail, invalidate, nowIso } from "../helpers";

export async function saveProduct(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = str(fd, "id");
  const parsed = productSchema.safeParse({
    name: str(fd, "name"),
    slug: str(fd, "slug"),
    categoryId: str(fd, "categoryId"),
    excerpt: str(fd, "excerpt"),
    description: str(fd, "description"),
    images: json<string[]>(fd, "images", []),
    materials: str(fd, "materials"),
    dimensions: str(fd, "dimensions"),
    priceLabel: str(fd, "priceLabel"),
    published: bool(fd, "published"),
    featured: bool(fd, "featured"),
    sortOrder: str(fd, "sortOrder") || 0,
  });
  if (!parsed.success) return fail("Certains champs sont à corriger.", fieldErrors(parsed.error));

  const data = parsed.data;
  const slug = await uniqueSlug("products", data.slug || slugify(data.name), id || undefined);
  const payload = {
    ...data,
    slug,
    categoryId: data.categoryId || null,
    description: sanitizeRichText(data.description),
    updatedAt: nowIso(),
  };

  const store = getStore();
  if (id) {
    const updated = await store.update("products", id, payload);
    if (!updated) return fail("Article introuvable.");
  } else {
    const product: Product = { id: crypto.randomUUID(), createdAt: nowIso(), ...payload };
    await store.insert("products", product);
  }
  invalidate("products");
  redirect(`/admin/collection?ok=${id ? "updated" : "created"}`);
}

export async function toggleProductPublished(id: string, published: boolean) {
  await requireAdmin();
  await getStore().update("products", id, { published, updatedAt: nowIso() });
  invalidate("products");
}

export async function deleteProduct(id: string) {
  await requireAdmin();
  await getStore().remove("products", id);
  invalidate("products");
}
