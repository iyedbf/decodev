import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { Article, Category, CategoryType, Product, Project, Service } from "@/types";
import { getStore } from "./store";

/** Tags de cache invalidés après chaque modification dans l'administration. */
export const TAGS = {
  settings: "settings",
  categories: "categories",
  services: "services",
  projects: "projects",
  articles: "articles",
  products: "products",
} as const;

export type WithCategory<T> = T & { category: Category | null };

function attach<T extends { categoryId: string | null }>(items: T[], categories: Category[]): WithCategory<T>[] {
  return items.map((item) => ({
    ...item,
    category: categories.find((c) => c.id === item.categoryId) ?? null,
  }));
}

const bySort = <T extends { sortOrder: number }>(a: T, b: T) => a.sortOrder - b.sortOrder;

export async function getSettings() {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.settings);
  return getStore().getSettings();
}

async function allCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.categories);
  const items = await getStore().list("categories");
  return items.sort(bySort);
}

export async function getCategories(type: CategoryType): Promise<Category[]> {
  const items = await allCategories();
  return items.filter((c) => c.type === type);
}

/* ---------------- Services ---------------- */

export async function getPublishedServices(): Promise<WithCategory<Service>[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.services, TAGS.categories);
  const [services, categories] = await Promise.all([getStore().list("services"), allCategories()]);
  return attach(services.filter((s) => s.published).sort(bySort), categories);
}

export async function getServiceBySlug(slug: string) {
  const services = await getPublishedServices();
  const index = services.findIndex((s) => s.slug === slug);
  if (index === -1) return null;
  return {
    service: services[index],
    others: services.filter((s) => s.slug !== slug).slice(0, 3),
  };
}

/* ---------------- Réalisations ---------------- */

export async function getPublishedProjects(): Promise<WithCategory<Project>[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.projects, TAGS.categories);
  const [projects, categories] = await Promise.all([getStore().list("projects"), allCategories()]);
  return attach(projects.filter((p) => p.published).sort(bySort), categories);
}

export async function getProjectBySlug(slug: string) {
  const projects = await getPublishedProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return {
    project: projects[index],
    prev: projects.length > 1 ? prev : null,
    next: projects.length > 1 ? next : null,
  };
}

/* ---------------- Articles ---------------- */

export async function getPublishedArticles(): Promise<WithCategory<Article>[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.articles, TAGS.categories);
  const [articles, categories] = await Promise.all([getStore().list("articles"), allCategories()]);
  const published = articles
    .filter((a) => a.status === "published" && a.publishedAt)
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
  return attach(published, categories);
}

export async function getArticleBySlug(slug: string) {
  const articles = await getPublishedArticles();
  const article = articles.find((a) => a.slug === slug);
  if (!article) return null;
  const sameCategory = articles.filter((a) => a.id !== article.id && a.categoryId === article.categoryId);
  const others = articles.filter((a) => a.id !== article.id && a.categoryId !== article.categoryId);
  return { article, related: [...sameCategory, ...others].slice(0, 3) };
}

/* ---------------- Collection (articles décoratifs) ---------------- */

export async function getPublishedProducts(): Promise<WithCategory<Product>[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.products, TAGS.categories);
  const [products, categories] = await Promise.all([getStore().list("products"), allCategories()]);
  return attach(products.filter((p) => p.published).sort(bySort), categories);
}

export async function getProductBySlug(slug: string) {
  const products = await getPublishedProducts();
  const product = products.find((p) => p.slug === slug);
  if (!product) return null;
  const related = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => Number(b.categoryId === product.categoryId) - Number(a.categoryId === product.categoryId))
    .slice(0, 4);
  return { product, related };
}
