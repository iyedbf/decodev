import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/ui";
import { DeleteButton } from "@/components/admin/actions";
import { ServiceForm } from "@/components/admin/forms/ServiceForm";
import { adminCategories, adminGet } from "@/lib/data/admin";
import { deleteService } from "@/lib/actions/admin/services";

export const metadata: Metadata = { title: "Modifier le service" };
export const instant = false;

export default async function EditServicePage({ params }: PageProps<"/admin/services/[id]">) {
  const { id } = await params;
  const [service, categories] = await Promise.all([adminGet("services", id), adminCategories("service")]);
  if (!service) notFound();
  return (
    <>
      <AdminPageHeader
        title={service.title}
        description="Modifier le service"
        back={{ href: "/admin/services", label: "Services" }}
        action={<DeleteButton compact={false} itemLabel={service.title} onDelete={deleteService.bind(null, service.id)} redirectTo="/admin/services" />}
      />
      <ServiceForm service={service} categories={categories} />
    </>
  );
}
