import type { MetadataRoute } from "next";
import { getPublishedArticles, getPublishedProducts, getPublishedProjects, getPublishedServices } from "@/lib/data/queries";
import { absoluteUrl } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, projects, articles, products] = await Promise.all([
    getPublishedServices(),
    getPublishedProjects(),
    getPublishedArticles(),
    getPublishedProducts(),
  ]);

  const statics: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/services"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/realisations"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/collection"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/actualites"), changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/a-propos"), changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.7 },
    { url: absoluteUrl("/mentions-legales"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/politique-confidentialite"), changeFrequency: "yearly", priority: 0.2 },
  ];

  return [
    ...statics,
    ...services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}`), lastModified: s.updatedAt, priority: 0.8, images: [absoluteUrl(s.coverImage)] })),
    ...projects.map((p) => ({ url: absoluteUrl(`/realisations/${p.slug}`), lastModified: p.updatedAt, priority: 0.6, images: [absoluteUrl(p.coverImage)] })),
    ...products.map((p) => ({ url: absoluteUrl(`/collection/${p.slug}`), lastModified: p.updatedAt, priority: 0.6, images: p.images.slice(0, 1).map((i) => absoluteUrl(i)) })),
    ...articles.map((a) => ({ url: absoluteUrl(`/actualites/${a.slug}`), lastModified: a.updatedAt, priority: 0.6, images: [absoluteUrl(a.coverImage)] })),
  ];
}
