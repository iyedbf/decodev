import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { CtaSection } from "@/components/sections/CtaSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { DraftNotice } from "@/components/ui/DraftNotice";
import {
  getCategories,
  getPublishedArticles,
  getPublishedProducts,
  getPublishedProjects,
  getPublishedServices,
  getSettings,
} from "@/lib/data/queries";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [settings, services, projects, projectCategories, articles, products] = await Promise.all([
    getSettings(),
    getPublishedServices(),
    getPublishedProjects(),
    getCategories("project"),
    getPublishedArticles(),
    getPublishedProducts(),
  ]);

  const featuredServices = services.filter((s) => s.featured).slice(0, 6);
  const featuredProjects = projects.filter((p) => p.featured);
  const featuredProducts = products.filter((p) => p.featured).length >= 4 ? products.filter((p) => p.featured) : products;
  const gallery = settings.about.gallery;

  return (
    <>
      <HeroSection {...settings.hero} />

      {/* Présentation */}
      <section id="presentation" className="scroll-mt-20 bg-paper pt-24 pb-24 lg:pt-32 lg:pb-32">
        <div className="container-site">
          <div className="grid grid-cols-12 items-end gap-3 sm:gap-5">
            <ImageReveal className="relative col-span-3 aspect-[3/5] overflow-hidden">
              <Image src={gallery[0] ?? settings.about.image} alt="" fill sizes="25vw" className="object-cover" />
            </ImageReveal>
            <ImageReveal delay={0.1} className="relative col-span-6 aspect-[4/3] overflow-hidden">
              <Image src={settings.about.image} alt="Intérieur aux tons naturels" fill sizes="50vw" className="object-cover" />
            </ImageReveal>
            <ImageReveal delay={0.2} className="relative col-span-3 aspect-[3/5] overflow-hidden">
              <Image src={gallery[1] ?? settings.about.image} alt="" fill sizes="25vw" className="object-cover" />
            </ImageReveal>
          </div>

          <div className="mt-20 grid gap-12 lg:mt-28 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="eyebrow mb-5">Qui sommes-nous</p>
              <h2 className="display-title text-[2.6rem] sm:text-6xl lg:text-[4.2rem]">
                L&apos;intérieur
                <br />
                <em>et l&apos;extérieur</em>
                <br />
                d&apos;un même regard
              </h2>
            </Reveal>
            <Reveal delay={0.15} className="space-y-6 text-[0.98rem] leading-relaxed text-ink/75 lg:col-span-5 lg:col-start-8 lg:pt-16">
              <p>{settings.about.intro}</p>
              <p>{settings.about.vision}</p>
              <Link href="/a-propos" className="link-line">
                En savoir plus <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="container-site">
          <div className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Nos services"
              title={
                <>
                  Ce que nous <em>imaginons</em> pour vous
                </>
              }
              description="Décoration intérieure, objets décoratifs, enseignes, façades et aménagement d'espaces commerciaux."
            />
            <Reveal delay={0.1}>
              <Link href="/services" className="btn-outline shrink-0">
                Tous les services <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service, i) => (
              <Reveal as="li" key={service.id} delay={(i % 3) * 0.08}>
                <ServiceCard service={service} index={i} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Réalisations */}
      <section className="bg-espresso py-24 text-ivory lg:py-32">
        <div className="container-site">
          <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              tone="light"
              eyebrow="Réalisations"
              title={
                <>
                  Des espaces <em>qui racontent</em>
                </>
              }
              description="Ambiances intérieures, enseignes, façades et commerces : un aperçu des univers que nous aimons composer."
            />
            <Reveal delay={0.1}>
              <Link href="/realisations" className="btn-outline-light shrink-0">
                Voir le portfolio <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <PortfolioGrid projects={featuredProjects} categories={projectCategories} tone="dark" limit={6} />
          {projects.some((p) => p.isIllustration) && (
            <p className="mt-8 text-xs text-ivory/50">
              Les projets marqués « Illustration » présentent des ambiances types et seront remplacés par les réalisations de l&apos;entreprise.
            </p>
          )}
        </div>
      </section>

      {/* Collection d'objets décoratifs */}
      {featuredProducts.length > 0 && (
        <section className="overflow-hidden bg-paper py-24 lg:py-32">
          <div className="container-site">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <SectionHeading
                className="lg:col-span-7"
                eyebrow="La collection"
                title={
                  <>
                    Objets <em>de caractère</em>
                  </>
                }
                description="Vases, luminaires, bougies, tableaux et mobilier d'appoint : une sélection d'articles décoratifs pour finaliser vos espaces."
              />
              <Reveal delay={0.1} className="lg:col-span-5 lg:text-right">
                <Link href="/collection" className="link-line">
                  Parcourir la collection <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Reveal>
            </div>
            <div className="mt-6">
              <ProductCarousel products={featuredProducts.slice(0, 8)} />
            </div>
          </div>
        </section>
      )}

      {/* Pourquoi nous choisir */}
      <section className="bg-sand py-24 lg:py-32">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Pourquoi nous choisir"
              title={
                <>
                  Une approche <em>attentive</em>
                </>
              }
              description="Nos engagements pour chaque projet, quelle que soit sa taille."
            />
            <ImageReveal className="relative mt-12 hidden aspect-[4/5] overflow-hidden lg:block">
              <Image src="/images/interieur/console-miroir.jpg" alt="Console et miroir dans une entrée lumineuse" fill sizes="40vw" className="object-cover" />
            </ImageReveal>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7 lg:pt-6">
            {settings.whyUs.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 0.06} className="group border-t border-espresso/15 py-9 last:border-b">
                <div className="flex gap-6 sm:gap-10">
                  <span className="font-display text-xl text-bronze italic">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-[1.7rem] leading-tight font-medium uppercase transition-colors group-hover:text-bronze-dark sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink/70">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Actualités */}
      {articles.length > 0 && (
        <section className="bg-ivory py-24 lg:py-32">
          <div className="container-site">
            <div className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Actualités & conseils"
                title={
                  <>
                    Le <em>journal</em>
                  </>
                }
                description="Conseils de décoration, tendances et guides pratiques autour des enseignes et façades."
              />
              <Reveal delay={0.1}>
                <Link href="/actualites" className="btn-outline shrink-0">
                  Tous les articles <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>
            <div className="grid gap-x-6 gap-y-14 md:grid-cols-3">
              {articles.slice(0, 3).map((article, i) => (
                <Reveal key={article.id} delay={i * 0.08}>
                  <ArticleCard article={article} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection phone={settings.phone} />

      {settings.showDraftNotice && (
        <div className="container-site bg-paper pb-10">
          <DraftNotice>
            Site en cours de finalisation : les textes et visuels sont provisoires et seront validés par Décor et Développement.
          </DraftNotice>
        </div>
      )}
    </>
  );
}
