import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  image?: string;
  imageAlt?: string;
  crumbs: Crumb[];
  size?: "md" | "lg";
  children?: ReactNode;
}

/** Bannière des pages intérieures (image immersive + voile sombre). */
export function PageHero({ eyebrow, title, description, image, imageAlt = "", crumbs, size = "md", children }: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative isolate flex items-end overflow-hidden bg-espresso text-ivory",
        size === "lg" ? "min-h-[78svh]" : image ? "min-h-[62svh] lg:min-h-[68svh]" : "min-h-[44svh]",
      )}
    >
      {image && (
        <>
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            quality={80}
            className="-z-20 animate-[fade-up_1.4s_var(--ease-out-soft)_both] object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso/90 via-espresso/45 to-espresso/35" />
        </>
      )}
      <div className="container-site w-full pt-36 pb-14 lg:pb-20">
        <Breadcrumbs items={crumbs} className="mb-8 animate-fade-up" />
        {eyebrow && <p className="eyebrow mb-5 animate-fade-up text-ivory/70 [animation-delay:80ms]">{eyebrow}</p>}
        <h1 className="display-title max-w-4xl animate-fade-up text-[2.6rem] text-ivory [animation-delay:140ms] sm:text-6xl lg:text-[4.6rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-7 max-w-2xl animate-fade-up text-base leading-relaxed text-ivory/80 [animation-delay:220ms] sm:text-lg">
            {description}
          </p>
        )}
        {children && <div className="mt-9 animate-fade-up [animation-delay:300ms]">{children}</div>}
      </div>
    </section>
  );
}
