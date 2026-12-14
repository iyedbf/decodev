import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, Check, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Gallery } from "@/components/ui/Gallery";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DetailSkeleton } from "@/components/ui/Skeletons";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { getPublishedServices, getServiceBySlug, getSettings } from "@/lib/data/queries";
import { toStaticParams } from "@/lib/static-params";
import { absoluteUrl, formatPhone, phoneHref } from "@/lib/utils";

export async function generateStaticParams() {
  return toStaticParams(await getPublishedServices());
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = await getServiceBySlug(slug);
  if (!data) return { title: "Service introuvable", robots: { index: false } };
  const { service } = data;
  const title = service.seoTitle || `${service.title} en Tunisie`;
  const description = service.seoDescription || service.excerpt;
  return {
    title,
    description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title, description, images: [{ url: service.coverImage }] },
  };
}

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <ServiceDetail params={params} />
    </Suspense>
  );
}

async function ServiceDetail({ params }: Pick<PageProps<"/services/[slug]">, "params">) {
  const { slug } = await params;
  const [data, settings] = await Promise.all([getServiceBySlug(slug), getSettings()]);
  if (!data) notFound();
  const { service, others } = data;
  const quoteHref = `/contact?type=devis&sujet=${encodeURIComponent(service.title)}#formulaire`;

  return (
    <>
      <PageHero
        eyebrow={service.category?.name ?? "Service"}
        title={service.title}
        description={service.excerpt}
        image={service.coverImage}
        imageAlt={service.title}
        crumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
      >
        <Link href={quoteHref} className="btn-light">
          Demander un devis <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="bg-paper py-20 lg:py-28">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow mb-6">Présentation</p>
              <div className="prose-compact text-[1.05rem]" dangerouslySetInnerHTML={{ __html: service.description }} />
            </Reveal>

            {service.features.length > 0 && (
              <Reveal delay={0.1} className="mt-16">
                <h2 className="display-title text-3xl sm:text-4xl">
                  Prestations <em>proposées</em>
                </h2>
                <ul className="mt-8 grid gap-px bg-espresso/10 sm:grid-cols-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-4 bg-paper p-5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sand text-bronze-dark">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-[0.95rem] leading-relaxed text-ink/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="sticky top-28 space-y-6">
              <div className="bg-espresso p-8 text-ivory">
                <p className="eyebrow text-ivory/60">Un projet ?</p>
                <p className="mt-4 font-display text-3xl leading-tight">
                  Parlons de votre <em>{service.title.toLowerCase()}</em>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ivory/70">
                  Décrivez votre besoin, nous revenons vers vous pour en discuter et établir un devis.
                </p>
                <Link href={quoteHref} className="btn-light mt-7 w-full">
                  Demander un devis
                </Link>
                <a href={phoneHref(settings.phone)} className="mt-5 flex items-center justify-center gap-2 text-sm text-ivory/80 hover:text-ivory">
                  <Phone className="h-4 w-4" /> {formatPhone(settings.phone)}
                </a>
              </div>
              {others.length > 0 && (
                <nav aria-label="Autres services" className="border border-espresso/10 p-8">
                  <p className="eyebrow mb-5">Autres services</p>
                  <ul className="space-y-3">
                    {others.map((s) => (
                      <li key={s.id}>
                        <Link href={`/services/${s.slug}`} className="group flex items-center justify-between gap-3 text-sm font-medium text-espresso">
                          {s.title}
                          <ArrowRight className="h-3.5 w-3.5 opacity-40 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          </aside>
        </div>
      </section>

      {service.gallery.length > 0 && (
        <section className="bg-ivory py-20 lg:py-28">
          <div className="container-site">
            <SectionHeading eyebrow="Galerie" title={<>En <em>images</em></>} className="mb-12" />
            <Reveal>
              <Gallery images={service.gallery} alt={service.title} />
            </Reveal>
            <p className="mt-6 text-xs text-stone">Visuels d&apos;illustration.</p>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="bg-paper py-20 lg:py-28">
          <div className="container-site">
            <SectionHeading eyebrow="Découvrir aussi" title={<>Nos autres <em>services</em></>} className="mb-14" />
            <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((s, i) => (
                <Reveal as="li" key={s.id} delay={i * 0.08}>
                  <ServiceCard service={s} index={i} />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.excerpt,
          image: absoluteUrl(service.coverImage),
          url: absoluteUrl(`/services/${service.slug}`),
          areaServed: { "@type": "Country", name: "Tunisie" },
          provider: { "@id": absoluteUrl("/#entreprise") },
          ...(service.category ? { category: service.category.name } : {}),
        }}
      />
    </>
  );
}
