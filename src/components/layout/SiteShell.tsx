import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import { getPublishedServices, getSettings } from "@/lib/data/queries";
import { absoluteUrl } from "@/lib/utils";

export async function SiteShell({ children }: { children: ReactNode }) {
  const [settings, services] = await Promise.all([getSettings(), getPublishedServices()]);
  const sameAs = Object.values(settings.social).filter(Boolean);

  return (
    <>
      <a
        href="#contenu"
        className="sr-only z-[70] bg-espresso px-4 py-3 text-sm text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Aller au contenu
      </a>
      <Header logoUrl={settings.logoUrl} logoLightUrl={settings.logoLightUrl} phone={settings.phone} email={settings.email} />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <Footer settings={settings} services={services.map((s) => ({ title: s.title, slug: s.slug }))} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HomeAndConstructionBusiness",
          "@id": absoluteUrl("/#entreprise"),
          name: settings.companyName,
          description: settings.footerText,
          url: absoluteUrl("/"),
          logo: absoluteUrl("/brand/icon-512.png"),
          image: absoluteUrl("/brand/og-default.jpg"),
          telephone: `+216${settings.phone.replace(/\D/g, "")}`,
          email: settings.email,
          address: {
            "@type": "PostalAddress",
            ...(settings.addressConfirmed && settings.address ? { streetAddress: settings.address } : {}),
            addressLocality: settings.city,
            addressRegion: settings.region,
            addressCountry: "TN",
          },
          areaServed: { "@type": "Country", name: "Tunisie" },
          ...(sameAs.length ? { sameAs } : {}),
          makesOffer: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, url: absoluteUrl(`/services/${s.slug}`) },
          })),
        }}
      />
    </>
  );
}
