import { AdminPageHeader } from "@/components/admin/ui";

export default function AdminNotFound() {
  return (
    <AdminPageHeader
      title="Élément introuvable"
      description="Cet élément n'existe pas ou a été supprimé."
      back={{ href: "/admin", label: "Tableau de bord" }}
    />
  );
}
