"use client";

import { saveService } from "@/lib/actions/admin/services";
import type { Category, Service } from "@/types";
import { EditorShell } from "../form/EditorShell";
import { FormSection, SelectInput, TextArea, TextInput, TitleSlugFields, Toggle } from "../form/fields";
import { GalleryField } from "../form/GalleryField";
import { ImageField } from "../form/ImageField";
import { RichTextEditor } from "../form/RichTextEditor";
import { useFormAction } from "../form/use-form-action";

export function ServiceForm({ service, categories }: { service?: Service; categories: Category[] }) {
  const { state, pending, onSubmit, error } = useFormAction(saveService);
  const s = service;

  return (
    <EditorShell
      onSubmit={onSubmit}
      state={state}
      pending={pending}
      cancelHref="/admin/services"
      viewHref={s?.published ? `/services/${s.slug}` : undefined}
      main={
        <>
          {s && <input type="hidden" name="id" value={s.id} />}
          <FormSection title="Informations principales">
            <TitleSlugFields defaultTitle={s?.title} defaultSlug={s?.slug} basePath="/services" error={error} />
            <TextArea
              name="excerpt"
              label="Résumé"
              required
              rows={3}
              maxLength={300}
              counter
              defaultValue={s?.excerpt}
              error={error("excerpt")}
              hint="Affiché sur les cartes et en introduction."
            />
            <RichTextEditor name="description" label="Description détaillée" defaultValue={s?.description} error={error("description")} />
          </FormSection>
          <FormSection title="Prestations incluses" description="Une prestation par ligne : elles s'affichent sous forme de liste sur la page du service.">
            <TextArea
              name="features"
              label="Liste des prestations"
              rows={6}
              defaultValue={s?.features.join("\n")}
              error={error("features")}
              placeholder={"Conseil et conception\nChoix des matériaux\nSuivi de pose"}
            />
          </FormSection>
          <FormSection title="Galerie">
            <GalleryField name="gallery" label="Photos du service" defaultValue={s?.gallery} max={24} error={error("gallery")} />
          </FormSection>
          <FormSection title="Référencement (SEO)" description="Optionnel : par défaut, le titre et le résumé sont utilisés.">
            <TextInput name="seoTitle" label="Titre SEO" maxLength={70} defaultValue={s?.seoTitle} error={error("seoTitle")} hint="70 caractères max." />
            <TextArea name="seoDescription" label="Description SEO" rows={2} maxLength={170} counter defaultValue={s?.seoDescription} error={error("seoDescription")} />
          </FormSection>
        </>
      }
      aside={
        <>
          <FormSection title="Publication">
            <Toggle name="published" label="Publié sur le site" description="Visible dans le catalogue des services." defaultChecked={s?.published ?? false} />
            <Toggle name="featured" label="Mis en avant" description="Affiché en priorité sur l'accueil." defaultChecked={s?.featured ?? false} />
            <SelectInput
              name="categoryId"
              label="Catégorie"
              emptyLabel="— Sans catégorie —"
              defaultValue={s?.categoryId ?? ""}
              options={categories.map((c) => ({ value: c.id, label: c.name }))}
              error={error("categoryId")}
            />
            <TextInput name="sortOrder" label="Ordre d'affichage" type="number" min={0} defaultValue={s?.sortOrder ?? 0} error={error("sortOrder")} hint="Les plus petits nombres apparaissent en premier." />
          </FormSection>
          <FormSection title="Image principale">
            <ImageField name="coverImage" label="Visuel de couverture" required defaultValue={s?.coverImage} error={error("coverImage")} />
          </FormSection>
        </>
      }
    />
  );
}
