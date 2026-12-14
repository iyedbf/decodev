import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Pencil, Star } from "lucide-react";
import { AdminPageHeader, AdminTable, EmptyState, NewButton, PublishedBadge } from "@/components/admin/ui";
import { DeleteButton, PublishToggle } from "@/components/admin/actions";
import { adminCategories, adminList } from "@/lib/data/admin";
import { deleteArticle, toggleArticlePublished } from "@/lib/actions/admin/articles";
import { cn, formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Articles" };
export const instant = false;

const FILTERS = [
  { id: "", label: "Tous" },
  { id: "published", label: "Publiés" },
  { id: "draft", label: "Brouillons" },
] as const;

export default async function AdminArticlesPage({ searchParams }: PageProps<"/admin/articles">) {
  const { statut } = await searchParams;
  const filter = statut === "published" || statut === "draft" ? statut : "";
  const [articles, categories] = await Promise.all([adminList("articles"), adminCategories("article")]);
  const catName = (id: string | null) => categories.find((c) => c.id === id)?.name ?? "—";
  const sorted = [...articles]
    .filter((a) => !filter || a.status === filter)
    .sort((a, b) => (b.publishedAt ?? b.updatedAt).localeCompare(a.publishedAt ?? a.updatedAt));
  const count = (s: string) => (s ? articles.filter((a) => a.status === s).length : articles.length);

  return (
    <>
      <AdminPageHeader
        title="Articles"
        description="Le journal du site : conseils, tendances et actualités."
        action={<NewButton href="/admin/articles/nouveau" label="Nouvel article" />}
      />
      <nav aria-label="Filtrer par statut" className="mb-4 flex gap-1">
        {FILTERS.map((f) => (
          <Link
            key={f.id}
            href={f.id ? `/admin/articles?statut=${f.id}` : "/admin/articles"}
            aria-current={filter === f.id ? "page" : undefined}
            className={cn(
              "btn-sm px-3.5",
              filter === f.id ? "bg-espresso text-ivory" : "border border-espresso/10 bg-white text-ink/70 hover:text-espresso",
            )}
          >
            {f.label} <span className="opacity-60">{count(f.id)}</span>
          </Link>
        ))}
      </nav>
      {sorted.length === 0 ? (
        <EmptyState title="Aucun article" description={filter ? "Aucun article avec ce statut." : undefined} action={<NewButton href="/admin/articles/nouveau" label="Rédiger un article" />} />
      ) : (
        <AdminTable head={["Article", "Catégorie", "Date", "Statut", "Actions"]}>
          {sorted.map((a) => (
            <tr key={a.id} className="hover:bg-linen/40">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-sm bg-linen">
                    {a.coverImage && <Image src={a.coverImage} alt="" fill sizes="64px" className="object-cover" />}
                  </div>
                  <div className="min-w-0">
                    <Link href={`/admin/articles/${a.id}`} className="flex items-center gap-1.5 font-medium hover:text-bronze-dark">
                      <span className="line-clamp-1">{a.title}</span>
                      {a.featured && <Star className="h-3.5 w-3.5 shrink-0 fill-bronze text-bronze" aria-label="À la une" />}
                    </Link>
                    <p className="text-xs text-stone">Par {a.author}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-xs">{catName(a.categoryId)}</td>
              <td className="px-4 py-3 text-xs whitespace-nowrap text-stone">
                {a.publishedAt ? formatDate(a.publishedAt) : <span className="italic">Modifié le {formatDate(a.updatedAt)}</span>}
              </td>
              <td className="px-4 py-3">
                <PublishedBadge published={a.status === "published"} />
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-1.5">
                  {a.status === "published" && (
                    <Link href={`/actualites/${a.slug}`} target="_blank" aria-label={`Voir ${a.title} sur le site`} title="Voir sur le site" className="btn-sm px-2.5 text-stone hover:text-espresso">
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  <PublishToggle published={a.status === "published"} onToggle={toggleArticlePublished.bind(null, a.id)} />
                  <Link href={`/admin/articles/${a.id}`} className="btn-sm border border-espresso/15 px-2.5 hover:bg-linen" aria-label={`Modifier ${a.title}`} title="Modifier">
                    <Pencil className="h-3.5 w-3.5" />
                  </Link>
                  <DeleteButton itemLabel={a.title} onDelete={deleteArticle.bind(null, a.id)} />
                </div>
              </td>
            </tr>
          ))}
        </AdminTable>
      )}
    </>
  );
}
