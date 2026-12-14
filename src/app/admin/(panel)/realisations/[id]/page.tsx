import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/ui";
import { DeleteButton } from "@/components/admin/actions";
import { ProjectForm } from "@/components/admin/forms/ProjectForm";
import { adminCategories, adminGet } from "@/lib/data/admin";
import { deleteProject } from "@/lib/actions/admin/projects";

export const metadata: Metadata = { title: "Modifier la réalisation" };
export const instant = false;

export default async function EditProjectPage({ params }: PageProps<"/admin/realisations/[id]">) {
  const { id } = await params;
  const [project, categories] = await Promise.all([adminGet("projects", id), adminCategories("project")]);
  if (!project) notFound();
  return (
    <>
      <AdminPageHeader
        title={project.title}
        description="Modifier la réalisation"
        back={{ href: "/admin/realisations", label: "Réalisations" }}
        action={<DeleteButton compact={false} itemLabel={project.title} onDelete={deleteProject.bind(null, project.id)} redirectTo="/admin/realisations" />}
      />
      <ProjectForm project={project} categories={categories} />
    </>
  );
}
