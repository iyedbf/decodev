import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, Clock } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { DetailSkeleton } from "@/components/ui/Skeletons";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { CtaSection } from "@/components/sections/CtaSection";
import { getArticleBySlug, getPublishedArticles, getSettings } from "@/lib/data/queries";
import { toStaticParams } from "@/lib/static-params";
import { absoluteUrl, formatDate, readingTime } from "@/lib/utils";

export async function generateStaticParams() {
  return toStaticParams(await getPublishedArticles());
}

export async function generateMetadata({ params }: PageProps<"/actualites/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = await getArticleBySlug(slug);
  if (!data) return { title: "Article introuvable", robots: { index: false } };
  const { article } = data;
  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.excerpt;
  return {
    title,
    description,
    authors: [{ name: article.author }],
    alternates: { canonical: `/actualites/${article.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      publishedTime: article.publishedAt ?? undefined,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      images: [{ url: article.coverImage }],
    },
  };
}

export default function ArticlePage({ params }: PageProps<"/actualites/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <ArticleDetail params={params} />
    </Suspense>
  );
}

async function ArticleDetail({ params }: Pick<PageProps<"/actualites/[slug]">, "params">) {
  const { slug } = await params;
  const [data, settings] = await Promise.all([getArticleBySlug(slug), getSettings()]);
  if (!data) notFound();
  const { article, related } = data;
  const url = absoluteUrl(`/actualites/${article.slug}`);
  const minutes = readingTime(article.content);

  return (
    <>
      <ReadingProgress />
      <PageHero
        size="lg"
        eyebrow={article.category?.name ?? "Article"}
        title={<span className="normal-case">{article.title}</span>}
        image={article.coverImage}
        imageAlt={article.title}
        crumbs={[{ label: "Actualités", href: "/actualites" }, { label: article.title }]}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs tracking-[0.14em] text-ivory/75 uppercase">
          <span>Par {article.author}</span>
          <time dateTime={article.publishedAt ?? undefined}>{formatDate(article.publishedAt)}</time>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> {minutes} min de lecture
          </span>
        </div>
      </PageHero>

      <article className="bg-paper py-16 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <aside className="order-last lg:order-first lg:col-span-2">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow mb-4">Partager</p>
              <ShareButtons url={url} title={article.title} />
            </div>
          </aside>
          <div className="lg:col-span-8">
            <p className="mb-10 font-display text-2xl leading-snug text-espresso sm:text-[1.7rem]">{article.excerpt}</p>
            <div className="prose-article" dangerouslySetInnerHTML={{ __html: article.content }} />
            <div className="mt-16 flex flex-col gap-6 border-t border-espresso/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <Link href="/actualites" className="link-line">
                <ArrowLeft className="h-3.5 w-3.5" /> Tous les articles
              </Link>
              <p className="text-xs text-stone">Mis à jour le {formatDate(article.updatedAt)}</p>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-ivory py-20 lg:py-28">
          <div className="container-site">
            <h2 className="display-title mb-12 text-4xl sm:text-5xl">
              Articles <em>similaires</em>
            </h2>
            <div className="grid gap-x-6 gap-y-14 md:grid-cols-3">
              {related.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection phone={settings.phone} image="/images/objets/vases-blancs.jpg" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title,
          description: article.excerpt,
          image: absoluteUrl(article.coverImage),
          datePublished: article.publishedAt,
          dateModified: article.updatedAt,
          author: { "@type": "Organization", name: article.author },
          publisher: {
            "@type": "Organization",
            name: settings.companyName,
            logo: { "@type": "ImageObject", url: absoluteUrl("/brand/icon-512.png") },
          },
          mainEntityOfPage: url,
          ...(article.category ? { articleSection: article.category.name } : {}),
        }}
      />
    </>
  );
}
