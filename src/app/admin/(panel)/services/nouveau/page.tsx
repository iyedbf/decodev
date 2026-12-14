import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/ui";
import { ServiceForm } from "@/components/admin/forms/ServiceForm";
import { adminCategories } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Nouveau service" };
export const instant = false;

export default async function NewServicePage() {
  const categories = await adminCategories("service");
  return (
    <>
      <AdminPageHeader title="Nouveau service" back={{ href: "/admin/services", label: "Services" }} />
      <ServiceForm categories={categories} />
    </>
  );
}
