import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/ui";
import { DeleteButton } from "@/components/admin/actions";
import { ArticleForm } from "@/components/admin/forms/ArticleForm";
import { adminCategories, adminGet, adminSettings } from "@/lib/data/admin";
import { deleteArticle } from "@/lib/actions/admin/articles";

export const metadata: Metadata = { title: "Modifier l'article" };
export const instant = false;

export default async function EditArticlePage({ params }: PageProps<"/admin/articles/[id]">) {
  const { id } = await params;
  const [article, categories, settings] = await Promise.all([adminGet("articles", id), adminCategories("article"), adminSettings()]);
  if (!article) notFound();
  return (
    <>
      <AdminPageHeader
        title={article.title}
        description="Modifier l'article"
        back={{ href: "/admin/articles", label: "Articles" }}
        action={<DeleteButton compact={false} itemLabel={article.title} onDelete={deleteArticle.bind(null, article.id)} redirectTo="/admin/articles" />}
      />
      <ArticleForm article={article} categories={categories} defaultAuthor={settings.companyName} />
    </>
  );
}
