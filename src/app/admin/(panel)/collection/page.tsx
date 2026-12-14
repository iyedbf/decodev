import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Pencil, Star } from "lucide-react";
import { AdminPageHeader, AdminTable, EmptyState, NewButton, PublishedBadge } from "@/components/admin/ui";
import { DeleteButton, PublishToggle } from "@/components/admin/actions";
import { adminCategories, adminList } from "@/lib/data/admin";
import { deleteProduct, toggleProductPublished } from "@/lib/actions/admin/products";

export const metadata: Metadata = { title: "Collection" };
export const instant = false;

export default async function AdminProductsPage() {
  const [products, categories] = await Promise.all([adminList("products"), adminCategories("product")]);
  const sorted = [...products].sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name));
  const catName = (id: string | null) => categories.find((c) => c.id === id)?.name ?? "—";

  return (
    <>
      <AdminPageHeader
        title="Collection"
        description="Les objets décoratifs présentés dans le catalogue."
        action={<NewButton href="/admin/collection/nouveau" label="Nouvel objet" />}
      />
      {sorted.length === 0 ? (
        <EmptyState title="Catalogue vide" action={<NewButton href="/admin/collection/nouveau" label="Ajouter un objet" />} />
      ) : (
        <AdminTable head={["Objet", "Catégorie", "Prix", "Statut", "Actions"]}>
          {sorted.map((p) => (
            <tr key={p.id} className="hover:bg-linen/40">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-sm bg-linen">
                    {p.images[0] && <Image src={p.images[0]} alt="" fill sizes="48px" className="object-cover" />}
                  </div>
                  <div className="min-w-0">
                    <Link href={`/admin/collection/${p.id}`} className="flex items-center gap-1.5 font-medium hover:text-bronze-dark">
                      {p.name}
                      {p.featured && <Star className="h-3.5 w-3.5 fill-bronze text-bronze" aria-label="Mis en avant" />}
                    </Link>
                    <p className="text-xs text-stone">{[p.materials, p.dimensions].filter(Boolean).join(" · ") || `${p.images.length} image(s)`}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-xs">{catName(p.categoryId)}</td>
              <td className="px-4 py-3 text-xs text-stone">{p.priceLabel || "—"}</td>
              <td className="px-4 py-3">
                <PublishedBadge published={p.published} />
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-1.5">
                  {p.published && (
                    <Link href={`/collection/${p.slug}`} target="_blank" aria-label={`Voir ${p.name} sur le site`} title="Voir sur le site" className="btn-sm px-2.5 text-stone hover:text-espresso">
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  <PublishToggle published={p.published} onToggle={toggleProductPublished.bind(null, p.id)} />
                  <Link href={`/admin/collection/${p.id}`} className="btn-sm border border-espresso/15 px-2.5 hover:bg-linen" aria-label={`Modifier ${p.name}`} title="Modifier">
                    <Pencil className="h-3.5 w-3.5" />
                  </Link>
                  <DeleteButton itemLabel={p.name} onDelete={deleteProduct.bind(null, p.id)} />
                </div>
              </td>
            </tr>
          ))}
        </AdminTable>
      )}
    </>
  );
}
