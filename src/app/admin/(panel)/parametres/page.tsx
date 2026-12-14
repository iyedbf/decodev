import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/ui";
import { SettingsForm } from "@/components/admin/forms/SettingsForm";
import { adminSettings } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Paramètres" };
export const instant = false;

export default async function AdminSettingsPage() {
  const settings = await adminSettings();
  return (
    <>
      <AdminPageHeader title="Paramètres du site" description="Coordonnées, réseaux sociaux, textes de l'accueil et de la page À propos, mentions légales." />
      <SettingsForm settings={settings} />
    </>
  );
}
