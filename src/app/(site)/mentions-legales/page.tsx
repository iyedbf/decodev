import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { getSettings } from "@/lib/data/queries";
import { formatPhone, phoneHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site Décor et Développement.",
  alternates: { canonical: "/mentions-legales" },
};

const TODO = <em className="text-stone">à compléter</em>;

export default async function LegalPage() {
  const s = await getSettings();
  return (
    <>
      <PageHero title="Mentions légales" crumbs={[{ label: "Mentions légales" }]} />
      <section className="bg-paper py-20 lg:py-28">
        <div className="container-site">
          <div className="prose-article mx-auto">
            <h2>Éditeur du site</h2>
            <p>
              <strong>{s.legalName || s.companyName}</strong>
              <br />
              {s.address}, {s.city} — {s.region}, {s.country}
              {!s.addressConfirmed && (
                <>
                  {" "}
                  <em className="text-stone">(adresse en cours de confirmation)</em>
                </>
              )}
              <br />
              Téléphone : <a href={phoneHref(s.phone)}>{formatPhone(s.phone)}</a>
              <br />
              E-mail : <a href={`mailto:${s.email}`}>{s.email}</a>
            </p>
            {s.legalInfo ? (
              <p className="whitespace-pre-line">{s.legalInfo}</p>
            ) : (
              <p>Forme juridique, identifiant fiscal et registre du commerce : {TODO}.</p>
            )}

            <h2>Hébergement</h2>
            <p>Hébergeur du site : {TODO} (nom, adresse et contact de l&apos;hébergeur retenu lors de la mise en ligne).</p>

            <h2>Propriété intellectuelle</h2>
            <p>
              Le logo, la charte graphique et les textes de ce site sont la propriété de {s.companyName}. Toute reproduction sans
              autorisation préalable est interdite. Certaines photographies présentées sont des visuels d&apos;illustration issus de banques
              d&apos;images libres de droits (Unsplash, Pexels) et ne constituent pas des réalisations de l&apos;entreprise.
            </p>

            <h2>Responsabilité</h2>
            <p>
              Les informations publiées sur ce site sont fournies à titre indicatif et peuvent être modifiées à tout moment. Les visuels
              des produits et réalisations ne sont pas contractuels. Les tarifs et disponibilités sont communiqués sur demande.
            </p>

            <h2>Données personnelles</h2>
            <p>
              Le traitement des données transmises via les formulaires est détaillé dans notre{" "}
              <Link href="/politique-confidentialite">politique de confidentialité</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
