import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/ui";
import { DeleteButton } from "@/components/admin/actions";
import { ProductForm } from "@/components/admin/forms/ProductForm";
import { adminCategories, adminGet } from "@/lib/data/admin";
import { deleteProduct } from "@/lib/actions/admin/products";

export const metadata: Metadata = { title: "Modifier l'objet" };
export const instant = false;

export default async function EditProductPage({ params }: PageProps<"/admin/collection/[id]">) {
  const { id } = await params;
  const [product, categories] = await Promise.all([adminGet("products", id), adminCategories("product")]);
  if (!product) notFound();
  return (
    <>
      <AdminPageHeader
        title={product.name}
        description="Modifier l'objet"
        back={{ href: "/admin/collection", label: "Collection" }}
        action={<DeleteButton compact={false} itemLabel={product.name} onDelete={deleteProduct.bind(null, product.id)} redirectTo="/admin/collection" />}
      />
      <ProductForm product={product} categories={categories} />
    </>
  );
}
