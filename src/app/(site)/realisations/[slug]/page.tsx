import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Gallery } from "@/components/ui/Gallery";
import { Reveal } from "@/components/ui/Reveal";
import { DraftNotice } from "@/components/ui/DraftNotice";
import { DetailSkeleton } from "@/components/ui/Skeletons";
import { JsonLd } from "@/components/ui/JsonLd";
import { BeforeAfter } from "@/components/portfolio/BeforeAfter";
import { CtaSection } from "@/components/sections/CtaSection";
import { getProjectBySlug, getPublishedProjects, getSettings } from "@/lib/data/queries";
import { toStaticParams } from "@/lib/static-params";
import { absoluteUrl } from "@/lib/utils";

export async function generateStaticParams() {
  return toStaticParams(await getPublishedProjects());
}

export async function generateMetadata({ params }: PageProps<"/realisations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = await getProjectBySlug(slug);
  if (!data) return { title: "Réalisation introuvable", robots: { index: false } };
  const { project } = data;
  return {
    title: project.title,
    description: project.excerpt,
    alternates: { canonical: `/realisations/${project.slug}` },
    openGraph: { title: project.title, description: project.excerpt, images: [{ url: project.coverImage }] },
  };
}

export default function ProjectPage({ params }: PageProps<"/realisations/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

async function ProjectDetail({ params }: Pick<PageProps<"/realisations/[slug]">, "params">) {
  const { slug } = await params;
  const [data, settings] = await Promise.all([getProjectBySlug(slug), getSettings()]);
  if (!data) notFound();
  const { project, prev, next } = data;

  const facts = [
    { label: "Catégorie", value: project.category?.name },
    { label: "Lieu", value: project.location },
    { label: "Année", value: project.year },
  ].filter((f) => f.value);

  return (
    <>
      <PageHero
        size="lg"
        eyebrow={project.category?.name ?? "Réalisation"}
        title={project.title}
        description={project.excerpt}
        image={project.coverImage}
        imageAlt={project.title}
        crumbs={[{ label: "Réalisations", href: "/realisations" }, { label: project.title }]}
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <dl className="divide-y divide-espresso/10 border-y border-espresso/10">
              {facts.map((f) => (
                <div key={f.label} className="flex justify-between gap-4 py-4 text-sm lg:flex-col lg:gap-1">
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="font-medium text-espresso">{f.value}</dd>
                </div>
              ))}
            </dl>
            <Link href="/contact?type=devis#formulaire" className="btn-primary mt-8 w-full">
              Un projet similaire ?
            </Link>
          </aside>
          <Reveal className="lg:col-span-8 lg:col-start-5">
            {project.isIllustration && (
              <DraftNotice className="mb-10">
                Visuel d&apos;illustration : ce projet présente une ambiance type et ne constitue pas une réalisation de l&apos;entreprise.
              </DraftNotice>
            )}
            <div className="prose-compact text-[1.05rem]" dangerouslySetInnerHTML={{ __html: project.description }} />
          </Reveal>
        </div>
      </section>

      {project.beforeImage && project.afterImage && (
        <section className="bg-ivory py-20 lg:py-28">
          <div className="container-site">
            <Reveal className="mb-10">
              <p className="eyebrow mb-4">Transformation</p>
              <h2 className="display-title text-4xl sm:text-5xl">
                Avant <em>/ après</em>
              </h2>
            </Reveal>
            <BeforeAfter before={project.beforeImage} after={project.afterImage} alt={project.title} />
          </div>
        </section>
      )}

      {project.gallery.length > 0 && (
        <section className="bg-ivory py-20 lg:py-28">
          <div className="container-site">
            <Reveal className="mb-10">
              <p className="eyebrow mb-4">Galerie</p>
              <h2 className="display-title text-4xl sm:text-5xl">
                En <em>détails</em>
              </h2>
            </Reveal>
            <Gallery images={[project.coverImage, ...project.gallery]} alt={project.title} />
          </div>
        </section>
      )}

      {(prev || next) && (
        <nav aria-label="Navigation entre les réalisations" className="grid border-t border-espresso/10 md:grid-cols-2">
          {[
            { item: prev, label: "Projet précédent", icon: <ArrowLeft className="h-4 w-4" />, align: "left" as const },
            { item: next, label: "Projet suivant", icon: <ArrowRight className="h-4 w-4" />, align: "right" as const },
          ].map(({ item, label, icon, align }) =>
            item ? (
              <Link
                key={label}
                href={`/realisations/${item.slug}`}
                prefetch
                className="group relative flex min-h-[240px] items-end overflow-hidden bg-espresso p-8 text-ivory lg:p-12"
              >
                <Image src={item.coverImage} alt="" fill sizes="50vw" className="img-zoom object-cover opacity-45" />
                <div className={`relative w-full ${align === "right" ? "md:text-right" : ""}`}>
                  <p className={`eyebrow mb-3 flex items-center gap-2 text-ivory/70 ${align === "right" ? "md:justify-end" : ""}`}>
                    {align === "left" && icon}
                    {label}
                    {align === "right" && icon}
                  </p>
                  <p className="font-display text-3xl leading-tight uppercase">{item.title}</p>
                </div>
              </Link>
            ) : null,
          )}
        </nav>
      )}

      <CtaSection phone={settings.phone} image="/images/objets/vase-anneau.jpg" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.excerpt,
          image: [project.coverImage, ...project.gallery].map((src) => absoluteUrl(src)),
          url: absoluteUrl(`/realisations/${project.slug}`),
          creator: { "@id": absoluteUrl("/#entreprise") },
        }}
      />
    </>
  );
}
