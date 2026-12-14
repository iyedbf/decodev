import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/ui";
import { ProjectForm } from "@/components/admin/forms/ProjectForm";
import { adminCategories } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Nouvelle réalisation" };
export const instant = false;

export default async function NewProjectPage() {
  const categories = await adminCategories("project");
  return (
    <>
      <AdminPageHeader title="Nouvelle réalisation" back={{ href: "/admin/realisations", label: "Réalisations" }} />
      <ProjectForm categories={categories} />
    </>
  );
}
