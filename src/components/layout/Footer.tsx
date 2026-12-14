import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { SocialLinksList } from "@/components/brand/SocialIcons";
import { legalNav, mainNav } from "@/config/site";
import { formatPhone, phoneHref } from "@/lib/utils";
import type { SiteSettings } from "@/types";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer({ settings, services }: { settings: SiteSettings; services: { title: string; slug: string }[] }) {
  const address = [settings.address, settings.city, settings.region, settings.country].filter(Boolean).join(", ");
  const hasSocial = Object.values(settings.social).some(Boolean);

  return (
    <footer className="relative overflow-hidden bg-sand text-espresso">
      <div className="container-site grid gap-14 pt-20 pb-14 md:grid-cols-12 lg:pt-24">
        <div className="md:col-span-12 lg:col-span-4">
          <Link href="/" aria-label="Accueil" className="inline-flex h-32">
            <Logo variant="stacked" customSrc={settings.logoUrl || undefined} />
          </Link>
          {settings.footerText && (
            <p className="mt-7 max-w-sm text-sm leading-relaxed text-ink/70">{settings.footerText}</p>
          )}
          {hasSocial && <SocialLinksList social={settings.social} className="mt-8" />}
        </div>

        <nav aria-label="Plan du site" className="md:col-span-4 lg:col-span-2">
          <p className="eyebrow mb-6">Menu</p>
          <ul className="space-y-3 text-[0.78rem] font-semibold tracking-[0.14em] uppercase">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-bronze-dark">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="md:col-span-4 lg:col-span-3">
          <p className="eyebrow mb-6">Services</p>
          <ul className="space-y-3 text-sm text-ink/80">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="transition-colors hover:text-bronze-dark">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4 lg:col-span-3">
          <p className="eyebrow mb-6">Contact</p>
          <address className="space-y-3 text-sm text-ink/80 not-italic">
            {address && (
              <p>
                {address}
                {!settings.addressConfirmed && <span className="mt-1 block text-xs text-stone">(adresse en cours de confirmation)</span>}
              </p>
            )}
            <p>
              <a href={phoneHref(settings.phone)} className="font-semibold text-espresso transition-colors hover:text-bronze-dark">
                +216 {formatPhone(settings.phone)}
              </a>
            </p>
            <p>
              <a href={`mailto:${settings.email}`} className="break-all transition-colors hover:text-bronze-dark">
                {settings.email}
              </a>
            </p>
            {settings.openingHours && <p className="text-stone">{settings.openingHours}</p>}
          </address>
        </div>
      </div>

      <Link
        href="/contact"
        aria-label="Nous contacter"
        className="group block border-y border-espresso/10 py-6 select-none"
      >
        <div className="flex w-max animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused]">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} aria-hidden={k === 1} className="flex items-center">
              {Array.from({ length: 4 }).map((__, i) => (
                <span
                  key={i}
                  className="flex items-center gap-8 pr-8 font-display text-[3.5rem] leading-none font-normal text-espresso/25 uppercase transition-colors duration-700 group-hover:text-espresso/45 sm:text-[5.5rem] lg:text-[7rem]"
                >
                  Prenons <em className="font-light italic normal-case">contact</em>
                  <span className="text-[0.4em]">·</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </Link>

      <div className="container-site flex flex-col gap-4 py-7 text-xs text-ink/60 md:flex-row md:items-center md:justify-between">
        <p>
          © <CopyrightYear /> {settings.legalName || settings.companyName}. Tous droits réservés.
        </p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {legalNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="underline-offset-4 hover:text-espresso hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/contact?type=devis#formulaire" className="inline-flex items-center gap-1 font-semibold text-espresso">
              Demander un devis <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
