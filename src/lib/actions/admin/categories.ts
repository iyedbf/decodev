"use server";

import { requireAdmin } from "@/lib/auth/session";
import { getStore } from "@/lib/data/store";
import { str } from "@/lib/form-data";
import { slugify } from "@/lib/utils";
import { categorySchema, fieldErrors } from "@/lib/validation";
import type { ActionState, Category, CategoryType } from "@/types";
import { fail, invalidate, nowIso, success, type Tag } from "../helpers";

const tagFor: Record<CategoryType, Tag> = {
  service: "services",
  project: "projects",
  article: "articles",
  product: "products",
};

export async function saveCategory(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = str(fd, "id");
  const parsed = categorySchema.safeParse({
    type: str(fd, "type"),
    name: str(fd, "name"),
    slug: str(fd, "slug"),
    description: str(fd, "description"),
    sortOrder: str(fd, "sortOrder") || 0,
  });
  if (!parsed.success) return fail("Certains champs sont à corriger.", fieldErrors(parsed.error));

  const data = parsed.data;
  const store = getStore();
  const all = await store.list("categories");
  const base = data.slug || slugify(data.name);
  let slug = base;
  let n = 2;
  while (all.some((c) => c.type === data.type && c.slug === slug && c.id !== id)) slug = `${base}-${n++}`;

  if (id) {
    await store.update("categories", id, { ...data, slug });
  } else {
    const category: Category = { id: crypto.randomUUID(), createdAt: nowIso(), ...data, slug };
    await store.insert("categories", category);
  }
  invalidate("categories", tagFor[data.type]);
  return success(id ? "Catégorie mise à jour." : "Catégorie créée.");
}

export async function deleteCategory(id: string): Promise<ActionState> {
  await requireAdmin();
  const store = getStore();
  const category = await store.get("categories", id);
  if (!category) return fail("Catégorie introuvable.");

  const collection = ({ service: "services", project: "projects", article: "articles", product: "products" } as const)[
    category.type
  ];
  const items = (await store.list(collection)) as { id: string; categoryId: string | null }[];
  const used = items.filter((i) => i.categoryId === id).length;
  if (used > 0) {
    return fail(`Impossible de supprimer : ${used} élément(s) utilisent encore cette catégorie.`);
  }
  await store.remove("categories", id);
  invalidate("categories", tagFor[category.type]);
  return success("Catégorie supprimée.");
}
