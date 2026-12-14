import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Skeleton } from "@/components/ui/Skeletons";
import { SocialLinksList } from "@/components/brand/SocialIcons";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { getSettings } from "@/lib/data/queries";
import { formatPhone, phoneHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact & demande de devis",
  description:
    "Contactez Décor et Développement à Ezzahra (Ben Arous) : décoration intérieure, objets décoratifs, enseignes, façades et panneaux. Téléphone, e-mail et formulaire de devis.",
  alternates: { canonical: "/contact" },
};

function FormSkeleton() {
  return (
    <div className="space-y-8">
      <Skeleton className="h-12 w-full" />
      <div className="grid gap-8 sm:grid-cols-2">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-36 w-full" />
    </div>
  );
}

export default async function ContactPage() {
  const s = await getSettings();
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(s.mapQuery || `${s.city}, ${s.region}, ${s.country}`)}&output=embed`;
  const fullAddress = [s.address, s.city, s.region].filter(Boolean).join(", ");

  const items = [
    { icon: Phone, label: "Téléphone", value: formatPhone(s.phone), href: phoneHref(s.phone) },
    ...(s.phoneSecondary
      ? [{ icon: Phone, label: "Téléphone secondaire", value: formatPhone(s.phoneSecondary), href: phoneHref(s.phoneSecondary) }]
      : []),
    { icon: Mail, label: "E-mail", value: s.email, href: `mailto:${s.email}` },
    { icon: MapPin, label: "Adresse", value: fullAddress, note: s.addressConfirmed ? undefined : "Adresse en cours de confirmation" },
    ...(s.openingHours ? [{ icon: Clock, label: "Horaires", value: s.openingHours }] : []),
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Parlons de <em>votre projet</em>
          </>
        }
        description="Une question, un projet d'aménagement, une enseigne ou une façade à créer ? Écrivez-nous ou appelez-nous."
        image="/images/interieur/console-miroir.jpg"
        imageAlt="Console et miroir dans une entrée décorée"
        crumbs={[{ label: "Contact" }]}
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-4">Coordonnées</p>
            <h2 className="display-title text-4xl">
              {s.companyName.split(" ")[0]} <em>{s.companyName.split(" ").slice(1).join(" ")}</em>
            </h2>
            <ul className="mt-10 space-y-7">
              {items.map(({ icon: Icon, label, value, href, note }) => (
                <li key={label} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-espresso/15 text-bronze">
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-stone uppercase">{label}</p>
                    {href ? (
                      <a href={href} className="mt-1 block break-all text-[1.02rem] text-espresso hover:text-bronze-dark">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 text-[1.02rem] whitespace-pre-line text-espresso">{value}</p>
                    )}
                    {note && <p className="mt-1 text-xs text-stone italic">{note}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <SocialLinksList social={s.social} className="mt-10 text-espresso" />
          </Reveal>

          <div id="formulaire" className="scroll-mt-28 lg:col-span-8">
            <div className="border border-espresso/10 bg-ivory p-6 sm:p-10 lg:p-14">
              <p className="eyebrow mb-4">Formulaire</p>
              <h2 className="display-title mb-3 text-4xl">
                Contact <em>ou devis</em>
              </h2>
              <p className="mb-10 text-sm text-stone">Les champs marqués d&apos;un astérisque sont obligatoires. Réponse par téléphone ou e-mail.</p>
              <Suspense fallback={<FormSkeleton />}>
                <InquiryForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Localisation" className="bg-sand">
        <div className="relative h-[420px] w-full grayscale-[0.6] sepia-[0.15] lg:h-[520px]">
          <iframe
            title={`Carte : ${s.companyName}, ${s.city}`}
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </section>
    </>
  );
}
