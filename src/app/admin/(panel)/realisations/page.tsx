import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Pencil, Star } from "lucide-react";
import { AdminPageHeader, Badge, EmptyState, NewButton, PublishedBadge } from "@/components/admin/ui";
import { DeleteButton, PublishToggle } from "@/components/admin/actions";
import { adminCategories, adminList } from "@/lib/data/admin";
import { deleteProject, toggleProjectPublished } from "@/lib/actions/admin/projects";

export const metadata: Metadata = { title: "Réalisations" };
export const instant = false;

export default async function AdminProjectsPage() {
  const [projects, categories] = await Promise.all([adminList("projects"), adminCategories("project")]);
  const sorted = [...projects].sort((a, b) => a.sortOrder - b.sortOrder || b.createdAt.localeCompare(a.createdAt));
  const catName = (id: string | null) => categories.find((c) => c.id === id)?.name;
  const illustrations = projects.filter((p) => p.isIllustration).length;

  return (
    <>
      <AdminPageHeader
        title="Réalisations"
        description={
          illustrations > 0
            ? `${illustrations} projet(s) d'exemple utilisent des visuels d'illustration : remplacez-les par vos propres réalisations.`
            : "Les projets présentés dans le portfolio."
        }
        action={<NewButton href="/admin/realisations/nouveau" label="Nouvelle réalisation" />}
      />
      {sorted.length === 0 ? (
        <EmptyState title="Aucune réalisation" action={<NewButton href="/admin/realisations/nouveau" label="Ajouter un projet" />} />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {sorted.map((p) => (
            <li key={p.id} className="admin-card flex flex-col overflow-hidden">
              <Link href={`/admin/realisations/${p.id}`} className="group relative block aspect-[4/3] bg-linen">
                {p.coverImage && <Image src={p.coverImage} alt="" fill sizes="(min-width: 1280px) 33vw, 50vw" className="object-cover transition-opacity group-hover:opacity-90" />}
                <div className="absolute top-2 left-2 flex flex-wrap gap-1.5 [&>span]:rounded-full [&>span]:bg-white [&>span]:shadow-sm">
                  <span>
                    <PublishedBadge published={p.published} />
                  </span>
                  {p.isIllustration && (
                    <span>
                      <Badge tone="info">Illustration</Badge>
                    </span>
                  )}
                </div>
                {p.featured && <Star className="absolute top-2.5 right-2.5 h-4 w-4 fill-bronze text-bronze drop-shadow" aria-label="Mis en avant" />}
              </Link>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[0.68rem] font-semibold tracking-wider text-stone uppercase">
                  {[catName(p.categoryId), p.location, p.year].filter(Boolean).join(" · ") || "—"}
                </p>
                <Link href={`/admin/realisations/${p.id}`} className="mt-1 font-medium hover:text-bronze-dark">
                  {p.title}
                </Link>
                <p className="mt-0.5 text-xs text-stone">{p.gallery.length} photo(s)</p>
                <div className="mt-auto flex justify-end gap-1.5 pt-4">
                  {p.published && (
                    <Link href={`/realisations/${p.slug}`} target="_blank" aria-label={`Voir ${p.title} sur le site`} title="Voir sur le site" className="btn-sm px-2.5 text-stone hover:text-espresso">
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  <PublishToggle published={p.published} onToggle={toggleProjectPublished.bind(null, p.id)} />
                  <Link href={`/admin/realisations/${p.id}`} className="btn-sm border border-espresso/15 px-2.5 hover:bg-linen" aria-label={`Modifier ${p.title}`} title="Modifier">
                    <Pencil className="h-3.5 w-3.5" />
                  </Link>
                  <DeleteButton itemLabel={p.title} onDelete={deleteProject.bind(null, p.id)} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
