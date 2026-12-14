import Image from "next/image";
import Link from "next/link";
import type { WithCategory } from "@/lib/data/queries";
import type { Article } from "@/types";
import { cn, formatDate, readingTime } from "@/lib/utils";

export function ArticleCard({ article, className }: { article: WithCategory<Article>; className?: string }) {
  return (
    <article className={cn("group", className)}>
      <Link href={`/actualites/${article.slug}`} prefetch className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-sand">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="img-zoom object-cover"
          />
          {article.category && (
            <span className="absolute top-4 left-4 bg-ivory px-3 py-1.5 text-[0.6rem] font-semibold tracking-[0.18em] text-espresso uppercase">
              {article.category.name}
            </span>
          )}
        </div>
        <div className="pt-6">
          <p className="text-[0.7rem] font-medium tracking-[0.16em] text-stone uppercase">
            <time dateTime={article.publishedAt ?? undefined}>{formatDate(article.publishedAt)}</time>
            <span className="mx-2">·</span>
            {readingTime(article.content)} min de lecture
          </p>
          <h3 className="mt-3 font-display text-[1.6rem] leading-[1.15] font-medium transition-colors group-hover:text-bronze-dark">
            {article.title}
          </h3>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink/70">{article.excerpt}</p>
        </div>
      </Link>
    </article>
  );
}
