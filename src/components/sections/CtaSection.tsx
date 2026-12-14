import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { formatPhone, phoneHref } from "@/lib/utils";

/** « Bring intention into your space » — invitation à demander un devis. */
export function CtaSection({ phone, image = "/images/objets/vase-blanc-plante.jpg" }: { phone: string; image?: string }) {
  return (
    <section className="bg-paper py-24 lg:py-32">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-6 lg:col-start-2 lg:text-center">
          <p className="eyebrow mb-6">Votre projet</p>
          <h2 className="display-title text-[2.5rem] sm:text-5xl lg:text-[3.8rem]">
            Donnons forme
            <br />à <em>vos idées</em>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-[0.98rem] leading-relaxed text-ink/70">
            Décrivez-nous votre besoin : décoration d&apos;un intérieur, enseigne, façade ou choix d&apos;objets. Nous vous recontactons pour en
            parler.
          </p>
          <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center lg:justify-center">
            <Link href="/contact?type=devis#formulaire" className="btn-primary">
              Demander un devis <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={phoneHref(phone)} className="link-line">
              <Phone className="h-3.5 w-3.5" /> {formatPhone(phone)}
            </a>
          </div>
        </Reveal>
        <ImageReveal className="relative mx-auto aspect-[3/4] w-full max-w-sm lg:col-span-3 lg:col-start-9">
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 25vw, 80vw" className="object-cover" />
        </ImageReveal>
      </div>
    </section>
  );
}
