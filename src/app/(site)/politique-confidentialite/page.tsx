import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { getSettings } from "@/lib/data/queries";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Comment Décor et Développement collecte et protège les données transmises via son site.",
  alternates: { canonical: "/politique-confidentialite" },
};

export default async function PrivacyPage() {
  const s = await getSettings();
  return (
    <>
      <PageHero title="Confidentialité" eyebrow="Vos données" crumbs={[{ label: "Politique de confidentialité" }]} />
      <section className="bg-paper py-20 lg:py-28">
        <div className="container-site">
          <div className="prose-article mx-auto">
            <p>
              {s.companyName} attache une grande importance à la protection de vos données personnelles. Cette page explique quelles
              informations sont collectées via ce site et comment elles sont utilisées, conformément à la loi organique tunisienne
              n° 2004-63 relative à la protection des données à caractère personnel.
            </p>

            <h2>Données collectées</h2>
            <p>
              Lorsque vous utilisez le formulaire de contact ou de demande de devis, nous recueillons : votre nom et prénom, votre numéro
              de téléphone, votre adresse e-mail, le type de demande, le sujet et la description de votre projet.
            </p>

            <h2>Finalité</h2>
            <p>
              Ces informations servent uniquement à répondre à votre demande et à assurer le suivi de votre projet. Elles ne sont ni
              vendues, ni cédées à des tiers à des fins commerciales.
            </p>

            <h2>Durée de conservation</h2>
            <p>Les demandes sont conservées le temps nécessaire à leur traitement et au suivi de la relation commerciale.</p>

            <h2>Sécurité</h2>
            <p>
              Les données sont stockées sur une infrastructure sécurisée, accessible uniquement aux personnes habilitées de
              l&apos;entreprise via un espace d&apos;administration protégé.
            </p>

            <h2>Cookies</h2>
            <p>
              Le site public n&apos;utilise pas de cookies publicitaires ni de traceurs de mesure d&apos;audience. Un cookie technique est
              utilisé uniquement pour l&apos;authentification de l&apos;espace d&apos;administration. La carte intégrée est fournie par
              Google Maps, qui peut déposer ses propres cookies lors de son affichage.
            </p>

            <h2>Vos droits</h2>
            <p>
              Vous pouvez demander l&apos;accès, la rectification ou la suppression de vos données en écrivant à{" "}
              <a href={`mailto:${s.email}`}>{s.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
