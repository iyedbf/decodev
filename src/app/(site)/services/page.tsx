import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { CtaSection } from "@/components/sections/CtaSection";
import { getCategories, getPublishedServices, getSettings } from "@/lib/data/queries";

export const metadata: Metadata = {
  title: "Nos services",
  description:
    "Décoration intérieure, objets décoratifs, enseignes et signalétique, façades et habillage, panneaux et agencement de boutiques en Tunisie (Ezzahra, Ben Arous, Grand Tunis).",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const [settings, services, categories] = await Promise.all([
    getSettings(),
    getPublishedServices(),
    getCategories("service"),
  ]);

  const groups = categories
    .map((c) => ({ category: c, items: services.filter((s) => s.categoryId === c.id) }))
    .filter((g) => g.items.length > 0);
  const uncategorized = services.filter((s) => !s.categoryId || !categories.some((c) => c.id === s.categoryId));
  if (uncategorized.length) groups.push({ category: { id: "autres", name: "Autres services", description: "", slug: "autres", type: "service", sortOrder: 99, createdAt: "" }, items: uncategorized });

  let index = 0;

  return (
    <>
      <PageHero
        eyebrow="Nos services"
        title={
          <>
            Du détail <em>à la façade</em>
          </>
        }
        description="Intérieur, objets, enseignes, façades et espaces commerciaux : des prestations pensées pour mettre en valeur vos lieux, à Ezzahra et dans toute la Tunisie."
        image="/images/hero/arches-lumiere.jpg"
        imageAlt="Lumière naturelle à travers des fenêtres en arche"
        crumbs={[{ label: "Services" }]}
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">Introduction</p>
            </Reveal>
            <Reveal delay={0.1} className="text-lg leading-relaxed text-ink/75 lg:col-span-7">
              <p>
                Chaque lieu a son identité. Nos services couvrent l&apos;ensemble de sa mise en valeur : l&apos;ambiance intérieure, le choix des objets,
                la visibilité d&apos;un commerce depuis la rue et la qualité de sa façade. Sélectionnez une prestation pour en découvrir le détail.
              </p>
              {categories.length > 0 && (
                <ul className="mt-8 flex flex-wrap gap-3">
                  {groups.map((g) => (
                    <li key={g.category.id}>
                      <a href={`#${g.category.slug}`} className="inline-flex border border-espresso/20 px-4 py-2 text-[0.68rem] font-semibold tracking-[0.18em] uppercase transition-colors hover:bg-espresso hover:text-ivory">
                        {g.category.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {groups.map((group, gi) => (
        <section key={group.category.id} id={group.category.slug} className={gi % 2 === 0 ? "scroll-mt-24 bg-ivory py-20 lg:py-28" : "scroll-mt-24 bg-paper py-20 lg:py-28"}>
          <div className="container-site">
            <SectionHeading
              eyebrow={`0${gi + 1} — ${group.category.name}`}
              title={<em>{group.category.name}</em>}
              description={group.category.description || undefined}
              className="mb-14"
            />
            <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((service, i) => (
                <Reveal as="li" key={service.id} delay={(i % 3) * 0.08}>
                  <ServiceCard service={service} index={index++} />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {services.length === 0 && (
        <section className="bg-ivory py-24">
          <p className="container-site text-center text-stone">Les services seront présentés ici prochainement.</p>
        </section>
      )}

      <section className="bg-sand py-16">
        <Reveal className="container-site flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="font-display text-3xl leading-tight text-espresso md:text-4xl">
            Vous ne trouvez pas <em>votre besoin</em> ?
          </p>
          <Link href="/contact" className="btn-primary">
            Parlons-en <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      <CtaSection phone={settings.phone} image="/images/objets/vases-blancs.jpg" />
    </>
  );
}
