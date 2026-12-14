import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { WithCategory } from "@/lib/data/queries";
import type { Service } from "@/types";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  index,
  className,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  service: WithCategory<Service>;
  index: number;
  className?: string;
  sizes?: string;
}) {
  return (
    <Link href={`/services/${service.slug}`} prefetch className={cn("group block", className)}>
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <Image src={service.coverImage} alt={service.title} fill sizes={sizes} className="img-zoom object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
        <span className="absolute top-5 left-5 font-display text-lg text-ivory/90 italic">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="absolute right-5 bottom-5 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-ivory text-espresso opacity-0 transition-all duration-500 ease-(--ease-out-soft) group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
      <div className="pt-6">
        {service.category && <p className="eyebrow mb-3">{service.category.name}</p>}
        <h3 className="font-display text-[1.7rem] leading-tight font-medium uppercase">{service.title}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/70">{service.excerpt}</p>
        <span className="link-line mt-5">
          Découvrir <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
