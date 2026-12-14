"use client";

import { saveProject } from "@/lib/actions/admin/projects";
import type { Category, Project } from "@/types";
import { EditorShell } from "../form/EditorShell";
import { FormSection, SelectInput, TextArea, TextInput, TitleSlugFields, Toggle } from "../form/fields";
import { GalleryField } from "../form/GalleryField";
import { ImageField } from "../form/ImageField";
import { RichTextEditor } from "../form/RichTextEditor";
import { useFormAction } from "../form/use-form-action";

export function ProjectForm({ project, categories }: { project?: Project; categories: Category[] }) {
  const { state, pending, onSubmit, error } = useFormAction(saveProject);
  const p = project;

  return (
    <EditorShell
      onSubmit={onSubmit}
      state={state}
      pending={pending}
      cancelHref="/admin/realisations"
      viewHref={p?.published ? `/realisations/${p.slug}` : undefined}
      main={
        <>
          {p && <input type="hidden" name="id" value={p.id} />}
          <FormSection title="Projet">
            <TitleSlugFields defaultTitle={p?.title} defaultSlug={p?.slug} basePath="/realisations" error={error} />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextInput name="location" label="Lieu" placeholder="Ex. Ezzahra, Ben Arous" defaultValue={p?.location} error={error("location")} />
              <TextInput name="year" label="Année" placeholder="Ex. 2026" maxLength={10} defaultValue={p?.year} error={error("year")} />
            </div>
            <TextArea name="excerpt" label="Résumé" required rows={3} maxLength={300} counter defaultValue={p?.excerpt} error={error("excerpt")} />
            <RichTextEditor name="description" label="Description du projet" defaultValue={p?.description} error={error("description")} />
          </FormSection>
          <FormSection title="Photos du projet" description="Ajoutez plusieurs photos : elles composent la galerie de la page projet.">
            <GalleryField name="gallery" label="Galerie" defaultValue={p?.gallery} max={40} error={error("gallery")} />
          </FormSection>
          <FormSection title="Avant / après" description="Optionnel : le comparateur s'affiche si les deux images sont renseignées.">
            <div className="grid gap-5 sm:grid-cols-2">
              <ImageField name="beforeImage" label="Avant" aspect="aspect-[4/3]" defaultValue={p?.beforeImage} error={error("beforeImage")} />
              <ImageField name="afterImage" label="Après" aspect="aspect-[4/3]" defaultValue={p?.afterImage} error={error("afterImage")} />
            </div>
          </FormSection>
        </>
      }
      aside={
        <>
          <FormSection title="Publication">
            <Toggle name="published" label="Publié sur le site" defaultChecked={p?.published ?? false} />
            <Toggle name="featured" label="Mis en avant" description="Affiché sur la page d'accueil." defaultChecked={p?.featured ?? false} />
            <Toggle
              name="isIllustration"
              label="Visuel d'illustration"
              description="À cocher si les photos ne proviennent pas d'un projet réalisé par l'entreprise. Une mention est alors affichée."
              defaultChecked={p?.isIllustration ?? false}
            />
            <SelectInput
              name="categoryId"
              label="Catégorie"
              emptyLabel="— Sans catégorie —"
              defaultValue={p?.categoryId ?? ""}
              options={categories.map((c) => ({ value: c.id, label: c.name }))}
            />
            <TextInput name="sortOrder" label="Ordre d'affichage" type="number" min={0} defaultValue={p?.sortOrder ?? 0} error={error("sortOrder")} />
          </FormSection>
          <FormSection title="Image principale">
            <ImageField name="coverImage" label="Couverture" required aspect="aspect-[4/5]" defaultValue={p?.coverImage} error={error("coverImage")} />
          </FormSection>
        </>
      }
    />
  );
}
