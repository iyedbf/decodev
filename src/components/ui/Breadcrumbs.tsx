import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { absoluteUrl, cn } from "@/lib/utils";
import { JsonLd } from "./JsonLd";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, className, tone = "light" }: { items: Crumb[]; className?: string; tone?: "light" | "dark" }) {
  const all: Crumb[] = [{ label: "Accueil", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Fil d'Ariane" className={className}>
        <ol
          className={cn(
            "flex flex-wrap items-center gap-1.5 text-[0.68rem] font-medium tracking-[0.16em] uppercase",
            tone === "light" ? "text-ivory/70" : "text-stone",
          )}
        >
          {all.map((c, i) => (
            <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3 w-3 opacity-60" aria-hidden />}
              {c.href && i < all.length - 1 ? (
                <Link href={c.href} className={cn("transition-colors", tone === "light" ? "hover:text-ivory" : "hover:text-espresso")}>
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className={cn("line-clamp-1", tone === "light" ? "text-ivory" : "text-espresso")}>
                  {c.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: absoluteUrl(c.href) } : {}),
          })),
        }}
      />
    </>
  );
}
