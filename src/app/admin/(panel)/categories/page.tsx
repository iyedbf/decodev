import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/ui";
import { CategoryManager } from "@/components/admin/CategoryManager";
import { adminList } from "@/lib/data/admin";
import { cn } from "@/lib/utils";
import type { CategoryType } from "@/types";

export const metadata: Metadata = { title: "Catégories" };
export const instant = false;

const TYPES: { id: CategoryType; label: string; collection: "services" | "projects" | "articles" | "products" }[] = [
  { id: "service", label: "Services", collection: "services" },
  { id: "project", label: "Réalisations", collection: "projects" },
  { id: "product", label: "Collection", collection: "products" },
  { id: "article", label: "Articles", collection: "articles" },
];

export default async function AdminCategoriesPage({ searchParams }: PageProps<"/admin/categories">) {
  const { type } = await searchParams;
  const current = TYPES.find((t) => t.id === type) ?? TYPES[0];
  const [categories, items] = await Promise.all([adminList("categories"), adminList(current.collection)]);
  const list = categories.filter((c) => c.type === current.id).sort((a, b) => a.sortOrder - b.sortOrder);
  const usage: Record<string, number> = {};
  for (const item of items as { categoryId: string | null }[]) {
    if (item.categoryId) usage[item.categoryId] = (usage[item.categoryId] ?? 0) + 1;
  }

  return (
    <>
      <AdminPageHeader
        title="Catégories"
        description="Organisez vos services, réalisations, objets et articles. Elles servent de filtres sur le site."
      />
      <nav aria-label="Type de catégorie" className="mb-4 flex flex-wrap gap-1">
        {TYPES.map((t) => (
          <Link
            key={t.id}
            href={`/admin/categories?type=${t.id}`}
            aria-current={t.id === current.id ? "page" : undefined}
            className={cn(
              "btn-sm px-3.5",
              t.id === current.id ? "bg-espresso text-ivory" : "border border-espresso/10 bg-white text-ink/70 hover:text-espresso",
            )}
          >
            {t.label} <span className="opacity-60">{categories.filter((c) => c.type === t.id).length}</span>
          </Link>
        ))}
      </nav>
      <CategoryManager key={current.id} type={current.id} categories={list} usage={usage} />
    </>
  );
}
