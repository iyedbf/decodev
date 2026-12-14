"use client";

import { FileText, Loader2, Send } from "lucide-react";
import { saveArticle } from "@/lib/actions/admin/articles";
import type { Article, Category } from "@/types";
import { EditorShell } from "../form/EditorShell";
import { FormSection, SelectInput, TextArea, TextInput, TitleSlugFields, Toggle } from "../form/fields";
import { ImageField } from "../form/ImageField";
import { RichTextEditor } from "../form/RichTextEditor";
import { useFormAction } from "../form/use-form-action";
import { Badge } from "../ui";

/** Convertit une date ISO en valeur pour <input type="datetime-local"> (heure de Tunis). */
function toLocalInput(iso: string | null | undefined) {
  if (!iso) return "";
  const d = new Date(iso);
  const parts = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Africa/Tunis",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
  return parts.replace(" ", "T");
}

export function ArticleForm({ article, categories, defaultAuthor }: { article?: Article; categories: Category[]; defaultAuthor: string }) {
  const { state, pending, onSubmit, error } = useFormAction(saveArticle);
  const a = article;
  const isPublished = a?.status === "published";

  return (
    <EditorShell
      onSubmit={onSubmit}
      state={state}
      pending={pending}
      cancelHref="/admin/articles"
      viewHref={isPublished ? `/actualites/${a!.slug}` : undefined}
      extraActions={
        <>
          <button type="submit" name="intent" value="draft" disabled={pending} className="btn-sm border border-espresso/15 px-4 py-2.5 hover:bg-linen">
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
            {isPublished ? "Repasser en brouillon" : "Enregistrer le brouillon"}
          </button>
          <button type="submit" name="intent" value="publish" disabled={pending} className="btn-sm bg-espresso px-5 py-2.5 text-ivory hover:bg-ink">
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {isPublished ? "Mettre à jour" : "Publier"}
          </button>
        </>
      }
      main={
        <>
          {a && <input type="hidden" name="id" value={a.id} />}
          <FormSection title="Article">
            <TitleSlugFields defaultTitle={a?.title} defaultSlug={a?.slug} basePath="/actualites" error={error} />
            <TextArea
              name="excerpt"
              label="Chapeau / extrait"
              required
              rows={3}
              maxLength={320}
              counter
              defaultValue={a?.excerpt}
              error={error("excerpt")}
              hint="Affiché sous le titre et sur les cartes d'articles."
            />
          </FormSection>
          <RichTextEditor
            name="content"
            label="Contenu"
            defaultValue={a?.content}
            error={error("content")}
            hint="Utilisez « Titre de section » pour structurer l'article : c'est aussi meilleur pour le référencement."
          />
          <FormSection title="Référencement (SEO)" description="Optionnel : par défaut, le titre et l'extrait sont utilisés.">
            <TextInput name="seoTitle" label="Titre SEO" maxLength={70} defaultValue={a?.seoTitle} error={error("seoTitle")} hint="70 caractères max." />
            <TextArea name="seoDescription" label="Description SEO" rows={2} maxLength={170} counter defaultValue={a?.seoDescription} error={error("seoDescription")} />
          </FormSection>
        </>
      }
      aside={
        <>
          <FormSection title="Publication">
            <div className="flex items-center justify-between text-sm">
              <span className="text-stone">Statut actuel</span>
              <Badge tone={isPublished ? "success" : "neutral"}>{isPublished ? "Publié" : "Brouillon"}</Badge>
            </div>
            <TextInput
              name="publishedAt"
              label="Date de publication"
              type="datetime-local"
              defaultValue={toLocalInput(a?.publishedAt)}
              error={error("publishedAt")}
              hint="Laisser vide pour utiliser la date de publication effective."
            />
            <Toggle name="featured" label="Article à la une" description="Mis en avant en tête de la page Actualités." defaultChecked={a?.featured ?? false} />
            <SelectInput
              name="categoryId"
              label="Catégorie"
              emptyLabel="— Sans catégorie —"
              defaultValue={a?.categoryId ?? ""}
              options={categories.map((c) => ({ value: c.id, label: c.name }))}
            />
            <TextInput name="author" label="Auteur" required defaultValue={a?.author ?? defaultAuthor} error={error("author")} />
          </FormSection>
          <FormSection title="Image de couverture">
            <ImageField name="coverImage" label="Couverture" required defaultValue={a?.coverImage} error={error("coverImage")} />
          </FormSection>
        </>
      }
    />
  );
}
