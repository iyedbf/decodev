import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { DraftNotice } from "@/components/ui/DraftNotice";
import { CollectionGrid } from "@/components/collection/CollectionGrid";
import { CtaSection } from "@/components/sections/CtaSection";
import { getCategories, getPublishedProducts, getSettings } from "@/lib/data/queries";

export const metadata: Metadata = {
  title: "Collection d'objets décoratifs",
  description:
    "Vases, céramiques, luminaires, bougies, tableaux, tapis et mobilier d'appoint : découvrez la sélection d'objets décoratifs de Décor et Développement en Tunisie.",
  alternates: { canonical: "/collection" },
};

export default async function CollectionPage() {
  const [settings, products, categories] = await Promise.all([
    getSettings(),
    getPublishedProducts(),
    getCategories("product"),
  ]);

  return (
    <>
      <PageHero
        eyebrow="La collection"
        title={
          <>
            Objets <em>décoratifs</em>
          </>
        }
        description="Une sélection d'articles pour donner du caractère à vos intérieurs. Disponibilités et tarifs sur simple demande."
        image="/images/objets/vases-terre.jpg"
        imageAlt="Vases en céramique et tiges séchées"
        crumbs={[{ label: "Collection" }]}
      />
      <section className="bg-paper py-20 lg:py-28">
        <div className="container-site">
          {settings.showDraftNotice && (
            <DraftNotice className="mb-12">
              Catalogue en cours de constitution : les visuels présentés sont des illustrations. Contactez-nous pour connaître les articles
              disponibles.
            </DraftNotice>
          )}
          {products.length > 0 ? (
            <CollectionGrid products={products} categories={categories} />
          ) : (
            <p className="py-20 text-center text-stone">La collection sera bientôt disponible.</p>
          )}
        </div>
      </section>
      <CtaSection phone={settings.phone} image="/images/objets/bougie-ambre.jpg" />
    </>
  );
}
