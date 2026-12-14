import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { CtaSection } from "@/components/sections/CtaSection";
import { getPublishedServices, getSettings } from "@/lib/data/queries";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez Décor et Développement, entreprise tunisienne d'Ezzahra (Ben Arous) : notre vision, notre mission, nos valeurs et notre savoir-faire en décoration, enseignes et façades.",
  alternates: { canonical: "/a-propos" },
};

export default async function AboutPage() {
  const [settings, services] = await Promise.all([getSettings(), getPublishedServices()]);
  const { about } = settings;

  return (
    <>
      <PageHero
        eyebrow="À propos"
        title={
          <>
            Une maison <em>de décoration</em>
          </>
        }
        description={about.intro}
        image="/images/hero/lounge-arches.jpg"
        imageAlt="Salon élégant aux fenêtres en arche"
        crumbs={[{ label: "À propos" }]}
      />

      {/* Présentation & histoire */}
      <section className="bg-paper py-24 lg:py-32">
        <div className="container-site grid gap-16 lg:grid-cols-12 lg:items-center">
          <ImageReveal className="relative aspect-[4/5] overflow-hidden lg:col-span-5">
            <Image src={about.image} alt="Intérieur aux lignes douces" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </ImageReveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading
              eyebrow="Notre histoire"
              title={
                <>
                  D&apos;Ezzahra, <em>pour vos espaces</em>
                </>
              }
            />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-[0.98rem] leading-relaxed text-ink/75">
              {about.history.split(/\n{2,}/).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="bg-espresso py-24 text-ivory lg:py-32">
        <div className="container-site">
          <div className="grid gap-px overflow-hidden bg-ivory/10 md:grid-cols-2">
            {[
              { label: "Vision", title: "Ce qui nous guide", text: about.vision },
              { label: "Mission", title: "Ce que nous faisons", text: about.mission },
            ].map((block, i) => (
              <Reveal key={block.label} delay={i * 0.1} className="bg-espresso p-10 lg:p-16">
                <p className="eyebrow mb-6 text-ivory/50">{block.label}</p>
                <h2 className="display-title text-4xl text-ivory lg:text-5xl">
                  <em>{block.title}</em>
                </h2>
                <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-ivory/75">{block.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="bg-sand py-24 lg:py-32">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="Nos valeurs"
            title={
              <>
                Les principes <em>qui nous animent</em>
              </>
            }
          />
          <ul className="mt-16 grid gap-px bg-espresso/10 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((value, i) => (
              <Reveal as="li" key={value.title} delay={i * 0.07} className="bg-sand p-8 lg:p-10">
                <span className="font-display text-lg text-bronze italic">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-display text-3xl font-medium uppercase">{value.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink/70">{value.description}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Expertise */}
      <section className="bg-paper py-24 lg:py-32">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Expertise & savoir-faire"
              title={
                <>
                  Nos <em>domaines</em>
                </>
              }
              description={about.expertise}
            />
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {services.map((s, i) => (
              <Reveal as="li" key={s.id} delay={i * 0.05}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex items-center justify-between gap-6 border-t border-espresso/15 py-6 transition-colors last:border-b hover:text-bronze-dark"
                >
                  <span className="flex items-baseline gap-6">
                    <span className="font-display text-base text-stone italic">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-2xl font-medium uppercase sm:text-3xl">{s.title}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 -translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Galerie */}
      {about.gallery.length > 0 && (
        <section className="bg-ivory pb-24 lg:pb-32">
          <div className="container-site">
            <SectionHeading
              eyebrow="Galerie"
              title={
                <>
                  Nos <em>inspirations</em>
                </>
              }
              className="mb-14"
            />
            <div className="columns-2 gap-4 md:columns-3 lg:gap-5 [&>*]:mb-4 lg:[&>*]:mb-5">
              {about.gallery.map((src, i) => (
                <ImageReveal key={src} delay={(i % 3) * 0.08} className="relative break-inside-avoid overflow-hidden">
                  <Image
                    src={src}
                    alt=""
                    width={900}
                    height={i % 3 === 1 ? 1200 : 700}
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="h-auto w-full object-cover"
                    style={{ aspectRatio: i % 3 === 1 ? "3 / 4" : "4 / 3" }}
                  />
                </ImageReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection phone={settings.phone} image="/images/objets/vase-coquillage.jpg" />
    </>
  );
}
