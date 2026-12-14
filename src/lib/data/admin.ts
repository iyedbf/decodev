import "server-only";
import { requireAdmin } from "@/lib/auth/session";
import type { CategoryType, CollectionName, DashboardStats, EntityOf } from "@/types";
import { getStore } from "./store";

/** Lectures non mises en cache, réservées à l'administration. */

export async function adminList<C extends CollectionName>(collection: C): Promise<EntityOf<C>[]> {
  await requireAdmin();
  return getStore().list(collection);
}

export async function adminGet<C extends CollectionName>(collection: C, id: string): Promise<EntityOf<C> | null> {
  await requireAdmin();
  return getStore().get(collection, id);
}

export async function adminCategories(type: CategoryType) {
  const categories = await adminList("categories");
  return categories.filter((c) => c.type === type).sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function adminSettings() {
  await requireAdmin();
  return getStore().getSettings();
}

export async function getDashboardStats(): Promise<DashboardStats> {
  await requireAdmin();
  const store = getStore();
  const [articles, services, projects, products, inquiries] = await Promise.all([
    store.list("articles"),
    store.list("services"),
    store.list("projects"),
    store.list("products"),
    store.list("inquiries"),
  ]);
  return {
    articles: articles.length,
    publishedArticles: articles.filter((a) => a.status === "published").length,
    services: services.length,
    projects: projects.length,
    products: products.length,
    inquiries: inquiries.length,
    newInquiries: inquiries.filter((i) => i.status === "new").length,
  };
}

/** Garantit l'unicité d'un slug dans une collection. */
export async function uniqueSlug(collection: CollectionName, base: string, excludeId?: string): Promise<string> {
  const items = (await getStore().list(collection)) as { id: string; slug?: string }[];
  const taken = new Set(items.filter((i) => i.id !== excludeId).map((i) => i.slug));
  let slug = base || "element";
  let n = 2;
  while (taken.has(slug)) slug = `${base}-${n++}`;
  return slug;
}
