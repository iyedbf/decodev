import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/ui";
import { ProductForm } from "@/components/admin/forms/ProductForm";
import { adminCategories } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Nouvel objet" };
export const instant = false;

export default async function NewProductPage() {
  const categories = await adminCategories("product");
  return (
    <>
      <AdminPageHeader title="Nouvel objet" back={{ href: "/admin/collection", label: "Collection" }} />
      <ProductForm categories={categories} />
    </>
  );
}
