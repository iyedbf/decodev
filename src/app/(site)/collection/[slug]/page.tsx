import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { Skeleton } from "@/components/ui/Skeletons";
import { ProductCard } from "@/components/cards/ProductCard";
import { ProductGallery } from "@/components/collection/ProductGallery";
import { getProductBySlug, getPublishedProducts, getSettings } from "@/lib/data/queries";
import { toStaticParams } from "@/lib/static-params";
import { absoluteUrl, formatPhone, phoneHref } from "@/lib/utils";

export async function generateStaticParams() {
  return toStaticParams(await getPublishedProducts());
}

export async function generateMetadata({ params }: PageProps<"/collection/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = await getProductBySlug(slug);
  if (!data) return { title: "Objet introuvable", robots: { index: false } };
  const { product } = data;
  return {
    title: product.name,
    description: product.excerpt,
    alternates: { canonical: `/collection/${product.slug}` },
    openGraph: { title: product.name, description: product.excerpt, images: product.images.slice(0, 1).map((url) => ({ url })) },
  };
}

function ProductSkeleton() {
  return (
    <div className="bg-espresso pt-[88px]">
      <div className="bg-paper">
        <div className="container-site grid gap-12 py-16 lg:grid-cols-2">
          <Skeleton className="aspect-[4/5] w-full" />
          <div className="space-y-5 pt-10">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductPage({ params }: PageProps<"/collection/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

async function ProductDetail({ params }: Pick<PageProps<"/collection/[slug]">, "params">) {
  const { slug } = await params;
  const [data, settings] = await Promise.all([getProductBySlug(slug), getSettings()]);
  if (!data) notFound();
  const { product, related } = data;
  const inquiryHref = `/contact?type=devis&demande=${encodeURIComponent("Objets décoratifs")}&sujet=${encodeURIComponent(`Collection : ${product.name}`)}#formulaire`;

  const specs = [
    { label: "Catégorie", value: product.category?.name },
    { label: "Matières", value: product.materials },
    { label: "Dimensions", value: product.dimensions },
    { label: "Prix", value: product.priceLabel },
  ].filter((s) => s.value);

  return (
    <>
      {/* Bandeau sombre sous l'en-tête transparent */}
      <div className="bg-espresso pt-[88px]" />
      <section className="bg-paper pt-10 pb-20 lg:pb-28">
        <div className="container-site">
          <Breadcrumbs
            tone="dark"
            items={[{ label: "Collection", href: "/collection" }, { label: product.name }]}
            className="mb-10"
          />
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <ProductGallery images={product.images} alt={product.name} />
            </div>
            <Reveal className="lg:col-span-5">
              {product.category && <p className="eyebrow mb-4">{product.category.name}</p>}
              <h1 className="display-title text-4xl sm:text-5xl">{product.name}</h1>
              <p className="mt-6 text-[1.02rem] leading-relaxed text-ink/75">{product.excerpt}</p>

              {specs.length > 0 && (
                <dl className="mt-10 divide-y divide-espresso/10 border-y border-espresso/10">
                  {specs.map((s) => (
                    <div key={s.label} className="flex justify-between gap-6 py-4 text-sm">
                      <dt className="text-stone">{s.label}</dt>
                      <dd className="text-right font-medium text-espresso">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {product.description && (
                <div className="prose-compact mt-8" dangerouslySetInnerHTML={{ __html: product.description }} />
              )}

              <div className="mt-10 space-y-4">
                <Link href={inquiryHref} className="btn-primary w-full">
                  <MessageCircle className="h-4 w-4" /> Demander des informations
                </Link>
                <a href={phoneHref(settings.phone)} className="btn-outline w-full">
                  <Phone className="h-4 w-4" /> {formatPhone(settings.phone)}
                </a>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-stone">
                Disponibilité, tarifs et délais communiqués sur demande. Visuel d&apos;illustration non contractuel.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-ivory py-20 lg:py-28">
          <div className="container-site">
            <div className="mb-12 flex items-end justify-between gap-6">
              <h2 className="display-title text-4xl sm:text-5xl">
                Vous aimerez <em>aussi</em>
              </h2>
              <Link href="/collection" className="link-line hidden sm:inline-flex">
                Toute la collection <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {related.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.excerpt,
          image: product.images.map((src) => absoluteUrl(src)),
          url: absoluteUrl(`/collection/${product.slug}`),
          ...(product.category ? { category: product.category.name } : {}),
          ...(product.materials ? { material: product.materials } : {}),
          brand: { "@type": "Brand", name: settings.companyName },
        }}
      />
    </>
  );
}
