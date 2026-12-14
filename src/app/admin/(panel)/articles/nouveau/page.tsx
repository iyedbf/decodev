import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/ui";
import { ArticleForm } from "@/components/admin/forms/ArticleForm";
import { adminCategories, adminSettings } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Nouvel article" };
export const instant = false;

export default async function NewArticlePage() {
  const [categories, settings] = await Promise.all([adminCategories("article"), adminSettings()]);
  return (
    <>
      <AdminPageHeader title="Nouvel article" back={{ href: "/admin/articles", label: "Articles" }} />
      <ArticleForm categories={categories} defaultAuthor={settings.companyName} />
    </>
  );
}
