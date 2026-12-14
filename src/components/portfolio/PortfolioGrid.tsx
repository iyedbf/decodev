"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectCard } from "@/components/cards/ProjectCard";
import type { WithCategory } from "@/lib/data/queries";
import type { Category, Project } from "@/types";
import { cn } from "@/lib/utils";

/** Motif « bento » répété toutes les 6 réalisations (grille 12 colonnes). */
const bento = [
  "lg:col-span-7 lg:row-span-2",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-4 lg:row-span-2",
  "lg:col-span-4 lg:row-span-2",
  "lg:col-span-4 lg:row-span-2",
];

interface PortfolioGridProps {
  projects: WithCategory<Project>[];
  categories: Category[];
  tone?: "light" | "dark";
  limit?: number;
}

export function PortfolioGrid({ projects, categories, tone = "light", limit }: PortfolioGridProps) {
  const [active, setActive] = useState<string>("all");

  const usedCategories = useMemo(
    () => categories.filter((c) => projects.some((p) => p.categoryId === c.id)),
    [categories, projects],
  );

  const filtered = useMemo(() => {
    const list = active === "all" ? projects : projects.filter((p) => p.categoryId === active);
    return limit ? list.slice(0, limit) : list;
  }, [active, projects, limit]);

  const chip = (selected: boolean) =>
    cn(
      "relative px-4 py-2 text-[0.68rem] font-semibold tracking-[0.18em] uppercase transition-colors duration-300",
      tone === "dark"
        ? selected
          ? "text-espresso"
          : "text-ivory/70 hover:text-ivory"
        : selected
          ? "text-ivory"
          : "text-ink/60 hover:text-espresso",
    );

  return (
    <div>
      <div role="tablist" aria-label="Filtrer par catégorie" className="scrollbar-none -mx-5 mb-10 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {[{ id: "all", name: "Tous" }, ...usedCategories].map((c) => {
          const selected = active === c.id;
          const count = c.id === "all" ? projects.length : projects.filter((p) => p.categoryId === c.id).length;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(c.id)}
              className={cn(chip(selected), "shrink-0")}
            >
              {selected && (
                <motion.span
                  layoutId={`chip-${tone}`}
                  className={cn("absolute inset-0 -z-0", tone === "dark" ? "bg-ivory" : "bg-espresso")}
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <span className="relative">
                {c.name} <sup className="ml-0.5 opacity-60">{count}</sup>
              </span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="grid auto-rows-[340px] grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[300px] lg:grid-cols-12 lg:auto-rows-[260px] lg:gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={cn(bento[i % bento.length])}
            >
              <ProjectCard
                project={project}
                className="h-full"
                sizes={i % 6 === 0 ? "(min-width: 1024px) 58vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {filtered.length === 0 && (
        <p className={cn("py-16 text-center text-sm", tone === "dark" ? "text-ivory/60" : "text-stone")}>
          Aucune réalisation dans cette catégorie pour le moment.
        </p>
      )}
    </div>
  );
}
