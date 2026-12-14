"use client";

import { saveProduct } from "@/lib/actions/admin/products";
import type { Category, Product } from "@/types";
import { EditorShell } from "../form/EditorShell";
import { FormSection, SelectInput, TextArea, TextInput, TitleSlugFields, Toggle } from "../form/fields";
import { GalleryField } from "../form/GalleryField";
import { RichTextEditor } from "../form/RichTextEditor";
import { useFormAction } from "../form/use-form-action";

export function ProductForm({ product, categories }: { product?: Product; categories: Category[] }) {
  const { state, pending, onSubmit, error } = useFormAction(saveProduct);
  const p = product;

  return (
    <EditorShell
      onSubmit={onSubmit}
      state={state}
      pending={pending}
      cancelHref="/admin/collection"
      viewHref={p?.published ? `/collection/${p.slug}` : undefined}
      main={
        <>
          {p && <input type="hidden" name="id" value={p.id} />}
          <FormSection title="Article">
            <TitleSlugFields titleName="name" titleLabel="Nom de l'objet" defaultTitle={p?.name} defaultSlug={p?.slug} basePath="/collection" error={error} />
            <TextArea name="excerpt" label="Résumé" required rows={3} maxLength={300} counter defaultValue={p?.excerpt} error={error("excerpt")} />
            <RichTextEditor name="description" label="Description" defaultValue={p?.description} error={error("description")} />
          </FormSection>
          <FormSection title="Photos" description="La première photo sert de vignette ; la deuxième apparaît au survol.">
            <GalleryField name="images" label="Images" defaultValue={p?.images} max={20} error={error("images")} />
          </FormSection>
          <FormSection title="Caractéristiques">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextInput name="materials" label="Matières" placeholder="Ex. Céramique émaillée" defaultValue={p?.materials} error={error("materials")} />
              <TextInput name="dimensions" label="Dimensions" placeholder="Ex. H 30 × Ø 18 cm" defaultValue={p?.dimensions} error={error("dimensions")} />
            </div>
            <TextInput
              name="priceLabel"
              label="Mention de prix"
              defaultValue={p?.priceLabel ?? "Prix sur demande"}
              error={error("priceLabel")}
              hint="Texte libre : « Prix sur demande », « À partir de … DT »… N'indiquez un prix que s'il est validé."
            />
          </FormSection>
        </>
      }
      aside={
        <FormSection title="Publication">
          <Toggle name="published" label="Publié sur le site" defaultChecked={p?.published ?? false} />
          <Toggle name="featured" label="Mis en avant" description="Affiché dans le carrousel de l'accueil." defaultChecked={p?.featured ?? false} />
          <SelectInput
            name="categoryId"
            label="Catégorie"
            emptyLabel="— Sans catégorie —"
            defaultValue={p?.categoryId ?? ""}
            options={categories.map((c) => ({ value: c.id, label: c.name }))}
          />
          <TextInput name="sortOrder" label="Ordre d'affichage" type="number" min={0} defaultValue={p?.sortOrder ?? 0} error={error("sortOrder")} />
        </FormSection>
      }
    />
  );
}
