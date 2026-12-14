import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Pencil, Star } from "lucide-react";
import { AdminPageHeader, AdminTable, EmptyState, NewButton, PublishedBadge } from "@/components/admin/ui";
import { DeleteButton, PublishToggle } from "@/components/admin/actions";
import { adminCategories, adminList } from "@/lib/data/admin";
import { deleteService, toggleServicePublished } from "@/lib/actions/admin/services";

export const metadata: Metadata = { title: "Services" };
export const instant = false;

export default async function AdminServicesPage() {
  const [services, categories] = await Promise.all([adminList("services"), adminCategories("service")]);
  const sorted = [...services].sort((a, b) => a.sortOrder - b.sortOrder || a.title.localeCompare(b.title));
  const catName = (id: string | null) => categories.find((c) => c.id === id)?.name ?? "—";

  return (
    <>
      <AdminPageHeader
        title="Services"
        description="Les prestations présentées sur le site. Seuls les services publiés sont visibles par les visiteurs."
        action={<NewButton href="/admin/services/nouveau" label="Nouveau service" />}
      />
      {sorted.length === 0 ? (
        <EmptyState title="Aucun service" description="Ajoutez votre première prestation." action={<NewButton href="/admin/services/nouveau" label="Créer un service" />} />
      ) : (
        <AdminTable head={["Service", "Catégorie", "Ordre", "Statut", "Actions"]}>
          {sorted.map((s) => (
            <tr key={s.id} className="hover:bg-linen/40">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-sm bg-linen">
                    {s.coverImage && <Image src={s.coverImage} alt="" fill sizes="64px" className="object-cover" />}
                  </div>
                  <div className="min-w-0">
                    <Link href={`/admin/services/${s.id}`} className="flex items-center gap-1.5 font-medium hover:text-bronze-dark">
                      {s.title}
                      {s.featured && <Star className="h-3.5 w-3.5 fill-bronze text-bronze" aria-label="Mis en avant" />}
                    </Link>
                    <p className="line-clamp-1 max-w-md text-xs text-stone">{s.excerpt}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-xs">{catName(s.categoryId)}</td>
              <td className="px-4 py-3 text-xs text-stone">{s.sortOrder}</td>
              <td className="px-4 py-3">
                <PublishedBadge published={s.published} />
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-1.5">
                  {s.published && (
                    <Link href={`/services/${s.slug}`} target="_blank" title="Voir sur le site" aria-label={`Voir ${s.title} sur le site`} className="btn-sm px-2.5 text-stone hover:text-espresso">
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  <PublishToggle published={s.published} onToggle={toggleServicePublished.bind(null, s.id)} />
                  <Link href={`/admin/services/${s.id}`} className="btn-sm border border-espresso/15 px-2.5 hover:bg-linen" aria-label={`Modifier ${s.title}`} title="Modifier">
                    <Pencil className="h-3.5 w-3.5" />
                  </Link>
                  <DeleteButton itemLabel={s.title} onDelete={deleteService.bind(null, s.id)} />
                </div>
              </td>
            </tr>
          ))}
        </AdminTable>
      )}
    </>
  );
}
