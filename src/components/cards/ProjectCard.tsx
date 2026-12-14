import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { WithCategory } from "@/lib/data/queries";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  className,
  imageClassName,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  project: WithCategory<Project>;
  className?: string;
  imageClassName?: string;
  sizes?: string;
}) {
  return (
    <Link href={`/realisations/${project.slug}`} prefetch className={cn("group relative block overflow-hidden bg-sand", className)}>
      <div className={cn("relative h-full min-h-[280px] w-full", imageClassName)}>
        <Image src={project.coverImage} alt={project.title} fill sizes={sizes} className="img-zoom object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/10 to-transparent transition-opacity duration-700 lg:opacity-70 lg:group-hover:opacity-100" />
      {project.isIllustration && (
        <span className="absolute top-4 left-4 bg-ivory/85 px-2.5 py-1 text-[0.6rem] font-semibold tracking-[0.18em] text-espresso uppercase backdrop-blur">
          Illustration
        </span>
      )}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-ivory">
        <div className="transition-transform duration-700 ease-(--ease-out-soft) lg:translate-y-3 lg:group-hover:translate-y-0">
          {project.category && <p className="eyebrow mb-2 text-ivory/70">{project.category.name}</p>}
          <h3 className="font-display text-2xl leading-tight font-medium text-ivory uppercase">{project.title}</h3>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ivory/50 transition-all duration-500 group-hover:bg-ivory group-hover:text-espresso">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
