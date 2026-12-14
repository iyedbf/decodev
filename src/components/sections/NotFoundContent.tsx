import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function NotFoundContent() {
  return (
    <section className="relative isolate flex min-h-[88svh] items-center overflow-hidden bg-espresso text-ivory">
      <Image
        src="/images/hero/arches-lumiere.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={70}
        className="-z-20 object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso via-espresso/70 to-espresso/40" />
      <div className="container-site pt-32 pb-20">
        <p className="eyebrow text-ivory/60">Erreur 404</p>
        <h1 className="display-title mt-6 max-w-3xl text-5xl text-ivory sm:text-7xl">
          Page <em>introuvable</em>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/75">
          La page que vous recherchez n&apos;existe pas ou a été déplacée. Poursuivez votre visite depuis l&apos;une de nos rubriques.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/" className="btn-light">
            Retour à l&apos;accueil <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/services" className="btn-outline-light">
            Nos services
          </Link>
          <Link href="/contact" className="btn-outline-light">
            Nous contacter
          </Link>
        </div>
      </div>
    </section>
  );
}
