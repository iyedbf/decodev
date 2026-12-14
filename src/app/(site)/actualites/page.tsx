import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight, Search, X } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { GridSkeleton } from "@/components/ui/Skeletons";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { getCategories, getPublishedArticles } from "@/lib/data/queries";
import { cn, formatDate, readingTime, stripHtml } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Actualités & conseils déco",
  description:
    "Conseils de décoration intérieure, tendances, guides sur les enseignes et façades de boutiques : le journal de Décor et Développement.",
  alternates: { canonical: "/actualites" },
};

const PER_PAGE = 6;

export default function NewsPage({ searchParams }: PageProps<"/actualites">) {
  return (
    <>
      <PageHero
        eyebrow="Le journal"
        title={
          <>
            Actualités <em>& conseils</em>
          </>
        }
        description="Idées, tendances et guides pratiques pour vos intérieurs, vos enseignes et vos façades."
        image="/images/interieur/salon-naturel.jpg"
        imageAlt="Salon naturel avec plantes et miroir"
        crumbs={[{ label: "Actualités" }]}
      />
      <section className="bg-paper py-16 lg:py-24">
        <div className="container-site">
          <Suspense fallback={<GridSkeleton />}>
            <NewsList searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

function buildHref(params: { q?: string; categorie?: string; page?: number }) {
  const sp = new URLSearchParams();
  if (params.q) sp.set("q", params.q);
  if (params.categorie) sp.set("categorie", params.categorie);
  if (params.page && params.page > 1) sp.set("page", String(params.page));
  const qs = sp.toString();
  return `/actualites${qs ? `?${qs}` : ""}#articles`;
}

async function NewsList({ searchParams }: Pick<PageProps<"/actualites">, "searchParams">) {
  const sp = await searchParams;
  const q = (typeof sp.q === "string" ? sp.q : "").trim().slice(0, 80);
  const categorie = typeof sp.categorie === "string" ? sp.categorie : "";
  const page = Math.max(1, Number(typeof sp.page === "string" ? sp.page : 1) || 1);

  const [articles, categories] = await Promise.all([getPublishedArticles(), getCategories("article")]);
  const activeCategory = categories.find((c) => c.slug === categorie) ?? null;
  const filtering = Boolean(q || activeCategory);

  const featured = !filtering ? (articles.find((a) => a.featured) ?? articles[0]) : null;
  const needle = q
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  const normalize = (s: string) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  const list = articles
    .filter((a) => a.id !== featured?.id)
    .filter((a) => !activeCategory || a.categoryId === activeCategory.id)
    .filter((a) => !needle || normalize(`${a.title} ${a.excerpt} ${stripHtml(a.content)}`).includes(needle));

  const totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const pageItems = list.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  return (
    <>
      {featured && current === 1 && (
        <Link href={`/actualites/${featured.slug}`} prefetch className="group mb-20 grid overflow-hidden bg-espresso text-ivory lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[480px]">
            <Image src={featured.coverImage} alt={featured.title} fill sizes="(min-width: 1024px) 50vw, 100vw" priority className="img-zoom object-cover" />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <p className="eyebrow text-ivory/60">À la une · {featured.category?.name}</p>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] text-ivory sm:text-5xl">{featured.title}</h2>
            <p className="mt-6 leading-relaxed text-ivory/75">{featured.excerpt}</p>
            <p className="mt-6 text-xs tracking-[0.16em] text-ivory/50 uppercase">
              {formatDate(featured.publishedAt)} · {readingTime(featured.content)} min de lecture
            </p>
            <span className="link-line mt-10 self-start text-ivory">
              Lire l&apos;article <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </Link>
      )}

      <div id="articles" className="scroll-mt-28 mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Catégories d'articles" className="scrollbar-none -mx-5 overflow-x-auto px-5 lg:mx-0 lg:px-0">
          <ul className="flex gap-2">
            {[{ slug: "", name: "Tous" }, ...categories].map((c) => {
              const selected = (activeCategory?.slug ?? "") === c.slug;
              return (
                <li key={c.slug || "all"} className="shrink-0">
                  <Link
                    href={buildHref({ q, categorie: c.slug })}
                    scroll={false}
                    aria-current={selected ? "page" : undefined}
                    className={cn(
                      "inline-flex border px-4 py-2 text-[0.68rem] font-semibold tracking-[0.18em] uppercase transition-colors",
                      selected ? "border-espresso bg-espresso text-ivory" : "border-espresso/15 text-ink/70 hover:border-espresso hover:text-espresso",
                    )}
                  >
                    {c.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <form action="/actualites" role="search" className="relative w-full lg:w-80">
          {activeCategory && <input type="hidden" name="categorie" value={activeCategory.slug} />}
          <label htmlFor="recherche" className="sr-only">
            Rechercher un article
          </label>
          <input
            id="recherche"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Rechercher un article…"
            className="field pr-10"
          />
          <button type="submit" aria-label="Lancer la recherche" className="absolute top-1/2 right-0 -translate-y-1/2 p-2 text-stone hover:text-espresso">
            <Search className="h-4 w-4" />
          </button>
        </form>
      </div>

      {filtering && (
        <div className="mb-10 flex flex-wrap items-center gap-3 text-sm text-ink/70">
          <span>
            {list.length} résultat{list.length > 1 ? "s" : ""}
            {q && (
              <>
                {" "}
                pour « <strong className="text-espresso">{q}</strong> »
              </>
            )}
            {activeCategory && (
              <>
                {" "}
                dans <strong className="text-espresso">{activeCategory.name}</strong>
              </>
            )}
          </span>
          <Link href="/actualites#articles" className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.14em] text-bronze-dark uppercase">
            <X className="h-3.5 w-3.5" /> Réinitialiser
          </Link>
        </div>
      )}

      {pageItems.length > 0 ? (
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-espresso/20 py-20 text-center">
          <p className="font-display text-2xl text-espresso">Aucun article trouvé</p>
          <p className="mt-2 text-sm text-stone">Essayez un autre mot-clé ou une autre catégorie.</p>
        </div>
      )}

      {totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-16 flex items-center justify-center gap-2">
          {current > 1 && (
            <Link href={buildHref({ q, categorie, page: current - 1 })} aria-label="Page précédente" className="flex h-11 w-11 items-center justify-center border border-espresso/15 hover:bg-espresso hover:text-ivory">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          )}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <Link
              key={n}
              href={buildHref({ q, categorie, page: n })}
              aria-current={n === current ? "page" : undefined}
              className={cn(
                "flex h-11 w-11 items-center justify-center border text-sm",
                n === current ? "border-espresso bg-espresso text-ivory" : "border-espresso/15 hover:border-espresso",
              )}
            >
              {n}
            </Link>
          ))}
          {current < totalPages && (
            <Link href={buildHref({ q, categorie, page: current + 1 })} aria-label="Page suivante" className="flex h-11 w-11 items-center justify-center border border-espresso/15 hover:bg-espresso hover:text-ivory">
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
