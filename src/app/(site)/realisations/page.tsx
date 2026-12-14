import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { DraftNotice } from "@/components/ui/DraftNotice";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { CtaSection } from "@/components/sections/CtaSection";
import { getCategories, getPublishedProjects, getSettings } from "@/lib/data/queries";

export const metadata: Metadata = {
  title: "Nos réalisations",
  description:
    "Portfolio de Décor et Développement : décoration intérieure, enseignes, façades et aménagement de commerces en Tunisie.",
  alternates: { canonical: "/realisations" },
};

export default async function ProjectsPage() {
  const [settings, projects, categories] = await Promise.all([
    getSettings(),
    getPublishedProjects(),
    getCategories("project"),
  ]);
  const hasIllustrations = projects.some((p) => p.isIllustration);

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Nos <em>réalisations</em>
          </>
        }
        description="Intérieurs, enseignes, façades et commerces : parcourez les projets par catégorie et découvrez le détail de chacun."
        image="/images/exterieur/facade-blanche.jpg"
        imageAlt="Façade contemporaine aux volumes blancs"
        crumbs={[{ label: "Réalisations" }]}
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="container-site">
          {hasIllustrations && (
            <DraftNotice className="mb-12">
              Les projets marqués « Illustration » présentent des ambiances types issues de banques d&apos;images. Ils seront remplacés par les
              réalisations de l&apos;entreprise depuis l&apos;espace d&apos;administration.
            </DraftNotice>
          )}
          {projects.length > 0 ? (
            <PortfolioGrid projects={projects} categories={categories} />
          ) : (
            <p className="py-20 text-center text-stone">Les réalisations seront publiées prochainement.</p>
          )}
        </div>
      </section>

      <CtaSection phone={settings.phone} image="/images/interieur/salon-epure.jpg" />
    </>
  );
}
